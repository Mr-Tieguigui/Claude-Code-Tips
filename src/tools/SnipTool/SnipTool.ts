import { createUnavailableTool } from '../../restored/unavailable.js'
import { SNIP_TOOL_NAME } from './prompt.js'

export const SnipTool = createUnavailableTool(
  SNIP_TOOL_NAME,
  'Conversation snipping is unavailable in this restored build',
)
