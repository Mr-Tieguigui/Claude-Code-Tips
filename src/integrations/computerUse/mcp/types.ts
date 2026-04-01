export const DEFAULT_GRANT_FLAGS = {
  accessibility: false,
  screenRecording: false,
  clipboardRead: false,
  clipboardWrite: false,
  systemKeyCombos: false,
}

export type CoordinateMode =
  | 'pixels'
  | 'normalized'
  | 'screen'
  | 'viewport'

export type CuSubGates = Record<string, boolean>

export type Logger = {
  silly?(message: string, ...args: unknown[]): void
  debug?(message: string, ...args: unknown[]): void
  info(message: string, ...args: unknown[]): void
  warn(message: string, ...args: unknown[]): void
  error(message: string, ...args: unknown[]): void
}

export type ComputerUseHostAdapter = {
  serverName: string
  logger: Logger
  executor: ComputerExecutor
  ensureOsPermissions: () => Promise<Record<string, unknown>>
  isDisabled: () => boolean
  getSubGates: () => CuSubGates
  getAutoUnhideEnabled: () => boolean
  cropRawPatch: () => null
}

export type ResolvedApp = {
  bundleId: string
  displayName: string
}

export type CuPermissionRequest = {
  tccState?: {
    accessibility: boolean
    screenRecording: boolean
  }
  apps: Array<{
    requestedName: string
    resolved?: ResolvedApp
    alreadyGranted?: boolean
  }>
  requestedFlags: {
    clipboardRead: boolean
    clipboardWrite: boolean
    systemKeyCombos: boolean
  }
  willHide?: string[]
  reason?: string
}

export type CuPermissionResponse = {
  granted: Array<{
    bundleId: string
    displayName: string
    grantedAt: number
  }>
  denied: Array<{
    bundleId: string
    reason: 'user_denied' | 'not_installed'
  }>
  flags: typeof DEFAULT_GRANT_FLAGS
}

export type DisplayGeometry = {
  id: number
  width: number
  height: number
  scaleFactor: number
  originX: number
  originY: number
}

export type FrontmostApp = {
  bundleId?: string
  displayName?: string
}

export type InstalledApp = {
  bundleId?: string
  displayName: string
  path?: string
}

export type RunningApp = {
  bundleId?: string
  displayName: string
}

export type ScreenshotDims = {
  width: number
  height: number
  displayWidth?: number
  displayHeight?: number
  displayId?: number
  originX?: number
  originY?: number
}

export type ScreenshotResult = {
  base64: string
  width: number
  height: number
  displayWidth: number
  displayHeight: number
  displayId: number
  originX: number
  originY: number
}

export type ResolvePrepareCaptureResult = ScreenshotResult & {
  hidden: string[]
  activated?: string
  autoResolved: boolean
}

export type CuCallToolResult = {
  is_error?: boolean
  content?: Array<{ type: string; text?: string }>
  telemetry?: Record<string, unknown>
}

export type ComputerUseSessionContext = Record<string, unknown>

export type ComputerExecutor = Record<string, unknown> & {
  capabilities: Record<string, unknown>
  listInstalledApps: () => Promise<InstalledApp[]>
}
