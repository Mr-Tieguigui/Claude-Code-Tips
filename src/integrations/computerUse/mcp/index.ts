export {
  DEFAULT_GRANT_FLAGS,
  type ComputerExecutor,
  type ComputerUseHostAdapter,
  type ComputerUseSessionContext,
  type CoordinateMode,
  type CuCallToolResult,
  type CuPermissionRequest,
  type CuPermissionResponse,
  type CuSubGates,
  type DisplayGeometry,
  type FrontmostApp,
  type InstalledApp,
  type Logger,
  type ResolvePrepareCaptureResult,
  type RunningApp,
  type ScreenshotDims,
  type ScreenshotResult,
} from './types.js'

export const API_RESIZE_PARAMS = {}

export function targetImageSize(width: number, height: number) {
  return [width, height] as const
}

export function buildComputerUseTools(
  _capabilities?: Record<string, unknown>,
  _coordinateMode?: string,
  _installedAppNames?: string[],
) {
  return [] as Array<{ name: string }>
}

export function createComputerUseMcpServer() {
  return {
    async connect() {},
    setRequestHandler() {},
    async close() {},
  }
}

export function bindSessionContext() {
  return async () => ({
    is_error: true,
    content: [
      {
        type: 'text',
        text: 'Computer use is unavailable in the restored development build.',
      },
    ],
  })
}
