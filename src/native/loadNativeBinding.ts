import { createRequire } from 'module'
import { dirname, join, resolve } from 'path'
import { fileURLToPath } from 'url'

const requireFromHere = createRequire(import.meta.url)
const nativeDir = dirname(fileURLToPath(import.meta.url))
export const projectRoot = resolve(nativeDir, '..', '..')

type NativeBindingOptions = {
  envVar?: string
  rootFiles?: string[]
  nativeBin?: {
    name: string
    file: string
    platform?: string
  }
}

/**
 * Centralized native binary loader for the restored workspace.
 *
 * Resolution order:
 * 1. Explicit environment override
 * 2. Known project-root file locations
 * 3. `native-bin/<name>/<arch-platform>/<file>` convention
 */
export function loadNativeBinding<T>(
  options: NativeBindingOptions,
): T | null {
  const candidates: string[] = []

  if (options.envVar && process.env[options.envVar]) {
    candidates.push(process.env[options.envVar]!)
  }

  for (const file of options.rootFiles ?? []) {
    candidates.push(join(projectRoot, file))
  }

  if (options.nativeBin) {
    const platformDir = `${process.arch}-${options.nativeBin.platform ?? process.platform}`
    candidates.push(
      join(
        projectRoot,
        'native-bin',
        options.nativeBin.name,
        platformDir,
        options.nativeBin.file,
      ),
    )
  }

  for (const candidate of candidates) {
    try {
      return requireFromHere(candidate) as T
    } catch {
      // Try the next candidate.
    }
  }

  return null
}
