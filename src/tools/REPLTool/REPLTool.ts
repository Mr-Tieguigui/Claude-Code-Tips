import { createUnavailableTool } from '../../restored/unavailable.js'
import { REPL_TOOL_NAME } from './constants.js'

export const REPLTool = createUnavailableTool(
  REPL_TOOL_NAME,
  'The REPL wrapper tool is unavailable in this restored build',
)
