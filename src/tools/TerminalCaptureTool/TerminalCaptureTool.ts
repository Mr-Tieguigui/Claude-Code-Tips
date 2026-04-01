import { createUnavailableTool } from '../../restored/unavailable.js'
import { TERMINAL_CAPTURE_TOOL_NAME } from './prompt.js'

export const TerminalCaptureTool = createUnavailableTool(
  TERMINAL_CAPTURE_TOOL_NAME,
  'Terminal capture is unavailable in this restored build',
)
