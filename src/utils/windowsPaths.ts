import memoize from 'lodash-es/memoize.js'
import * as path from 'path'
import * as pathWin32 from 'path/win32'
import { getCwd } from './cwd.js'
import { logForDebugging } from './debug.js'
import { execSync_DEPRECATED } from './execSyncWrapper.js'
import { memoizeWithLRU } from './memoize.js'
import { getPlatform } from './platform.js'

/**
 * Check if a file or directory exists on Windows using the dir command
 * @param path - The path to check
 * @returns true if the path exists, false otherwise
 */
function checkPathExists(path: string): boolean {
  try {
    execSync_DEPRECATED(`dir "${path}"`, { stdio: 'pipe' })
    return true
  } catch {
    return false
  }
}

function filterExecutableCandidates(candidatePaths: string[]): string[] {
  const cwd = getCwd().toLowerCase()
  const seen = new Set<string>()
  const filteredPaths: string[] = []

  for (const candidatePath of candidatePaths) {
    // Normalize and compare paths to ensure we're not in current directory
    const normalizedPath = path.resolve(candidatePath).toLowerCase()
    const pathDir = path.dirname(normalizedPath).toLowerCase()

    // Skip if the executable is in the current working directory
    if (pathDir === cwd || normalizedPath.startsWith(cwd + path.sep)) {
      logForDebugging(
        `Skipping potentially malicious executable in current directory: ${candidatePath}`,
      )
      continue
    }

    if (seen.has(normalizedPath)) {
      continue
    }

    seen.add(normalizedPath)
    filteredPaths.push(candidatePath)
  }

  return filteredPaths
}

/**
 * Find an executable using where.exe on Windows
 * @param executable - The name of the executable to find
 * @returns Matching paths ordered by where.exe output
 */
function findExecutableCandidates(executable: string): string[] {
  // For git, check common installation locations first
  if (executable === 'git') {
    const defaultLocations = [
      // check 64 bit before 32 bit
      'C:\\Program Files\\Git\\cmd\\git.exe',
      'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
      // intentionally don't look for C:\Program Files\Git\mingw64\bin\git.exe
      // because that directory is the "raw" tools with no environment setup
    ]

    for (const location of defaultLocations) {
      if (checkPathExists(location)) {
        return [location]
      }
    }
  }

  // Fall back to where.exe
  try {
    const result = execSync_DEPRECATED(`where.exe ${executable}`, {
      stdio: 'pipe',
      encoding: 'utf8',
    }).trim()

    // SECURITY: Filter out any results from the current directory
    // to prevent executing malicious git.bat/cmd/exe files
    const paths = result.split('\r\n').filter(Boolean)
    return filterExecutableCandidates(paths)
  } catch {
    return []
  }
}

function findExecutable(executable: string): string | null {
  return findExecutableCandidates(executable)[0] ?? null
}

function isKnownUnsupportedBashPath(candidatePath: string): boolean {
  const normalizedPath = path.resolve(candidatePath).toLowerCase()
  return (
    normalizedPath.endsWith('\\windows\\system32\\bash.exe') ||
    normalizedPath.includes('\\windowsapps\\bash.exe')
  )
}

function isUsableBashPath(candidatePath: string): boolean {
  if (!checkPathExists(candidatePath)) {
    return false
  }

  try {
    execSync_DEPRECATED(`"${candidatePath}" --version`, {
      stdio: 'pipe',
      encoding: 'utf8',
    })
    return true
  } catch {
    return false
  }
}

function findBashPathFromPath(): string | null {
  const bashCandidates = filterExecutableCandidates([
    ...findExecutableCandidates('bash.exe'),
    ...findExecutableCandidates('bash'),
  ])

  for (const candidatePath of bashCandidates) {
    if (isKnownUnsupportedBashPath(candidatePath)) {
      logForDebugging(
        `Skipping unsupported Windows bash shim: ${candidatePath}`,
      )
      continue
    }

    if (isUsableBashPath(candidatePath)) {
      return candidatePath
    }
  }

  return null
}

function resolveGitBashPath(): string | null {
  if (process.env.CLAUDE_CODE_GIT_BASH_PATH) {
    if (isUsableBashPath(process.env.CLAUDE_CODE_GIT_BASH_PATH)) {
      return process.env.CLAUDE_CODE_GIT_BASH_PATH
    }

    logForDebugging(
      `Configured CLAUDE_CODE_GIT_BASH_PATH is not usable: "${process.env.CLAUDE_CODE_GIT_BASH_PATH}"`,
      { level: 'warn' },
    )
    return null
  }

  const gitPath = findExecutable('git')
  if (gitPath) {
    const bashPath = pathWin32.join(gitPath, '..', '..', 'bin', 'bash.exe')
    if (isUsableBashPath(bashPath)) {
      return bashPath
    }
  }

  return findBashPathFromPath()
}

/**
 * If Windows, set SHELL to the best available bash path when one is usable.
 * This is used by BashTool and Shell.ts for user shell commands.
 * COMSPEC is left unchanged for system process execution. Startup does not
 * hard-fail if bash is unavailable; bash-specific features still do.
 */
export function setShellIfWindows(): void {
  if (getPlatform() === 'windows') {
    const gitBashPath = resolveGitBashPath()
    if (gitBashPath) {
      process.env.SHELL = gitBashPath
      logForDebugging(`Using bash path: "${gitBashPath}"`)
      return
    }

    delete process.env.SHELL
    logForDebugging(
      'No usable bash.exe found on Windows startup. Continuing without SHELL; bash features will require Git for Windows or CLAUDE_CODE_GIT_BASH_PATH.',
      { level: 'warn' },
    )
  }
}

/**
 * Find a usable Windows bash path, exiting the process if no compatible
 * bash.exe is available for bash-only features.
 */
export const findGitBashPath = memoize((): string => {
  const gitBashPath = resolveGitBashPath()
  if (gitBashPath) {
    return gitBashPath
  }

  if (process.env.CLAUDE_CODE_GIT_BASH_PATH) {
    // biome-ignore lint/suspicious/noConsole:: intentional console output
    console.error(
      `Claude Code was unable to use CLAUDE_CODE_GIT_BASH_PATH "${process.env.CLAUDE_CODE_GIT_BASH_PATH}"`,
    )
  } else {
    // biome-ignore lint/suspicious/noConsole:: intentional console output
    console.error(
      'Claude Code on Windows requires a bash-compatible shell. Install Git for Windows (https://git-scm.com/downloads/win), or set CLAUDE_CODE_GIT_BASH_PATH to a working bash.exe such as C:\\Program Files\\Git\\bin\\bash.exe.',
    )
  }
  // eslint-disable-next-line custom-rules/no-process-exit
  process.exit(1)
})

/** Convert a Windows path to a POSIX path using pure JS. */
export const windowsPathToPosixPath = memoizeWithLRU(
  (windowsPath: string): string => {
    // Handle UNC paths: \\server\share -> //server/share
    if (windowsPath.startsWith('\\\\')) {
      return windowsPath.replace(/\\/g, '/')
    }
    // Handle drive letter paths: C:\Users\foo -> /c/Users/foo
    const match = windowsPath.match(/^([A-Za-z]):[/\\]/)
    if (match) {
      const driveLetter = match[1]!.toLowerCase()
      return '/' + driveLetter + windowsPath.slice(2).replace(/\\/g, '/')
    }
    // Already POSIX or relative — just flip slashes
    return windowsPath.replace(/\\/g, '/')
  },
  (p: string) => p,
  500,
)

/** Convert a POSIX path to a Windows path using pure JS. */
export const posixPathToWindowsPath = memoizeWithLRU(
  (posixPath: string): string => {
    // Handle UNC paths: //server/share -> \\server\share
    if (posixPath.startsWith('//')) {
      return posixPath.replace(/\//g, '\\')
    }
    // Handle /cygdrive/c/... format
    const cygdriveMatch = posixPath.match(/^\/cygdrive\/([A-Za-z])(\/|$)/)
    if (cygdriveMatch) {
      const driveLetter = cygdriveMatch[1]!.toUpperCase()
      const rest = posixPath.slice(('/cygdrive/' + cygdriveMatch[1]).length)
      return driveLetter + ':' + (rest || '\\').replace(/\//g, '\\')
    }
    // Handle /c/... format (MSYS2/Git Bash)
    const driveMatch = posixPath.match(/^\/([A-Za-z])(\/|$)/)
    if (driveMatch) {
      const driveLetter = driveMatch[1]!.toUpperCase()
      const rest = posixPath.slice(2)
      return driveLetter + ':' + (rest || '\\').replace(/\//g, '\\')
    }
    // Already Windows or relative — just flip slashes
    return posixPath.replace(/\//g, '\\')
  },
  (p: string) => p,
  500,
)
