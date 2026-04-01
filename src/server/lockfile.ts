type RunningServerInfo = {
  pid: number
  httpUrl: string
}

type LockInfo = {
  pid: number
  port: number
  host: string
  httpUrl: string
  startedAt: number
}

export async function probeRunningServer(): Promise<RunningServerInfo | null> {
  return null
}

export async function writeServerLock(_info: LockInfo): Promise<void> {}

export async function removeServerLock(): Promise<void> {}
