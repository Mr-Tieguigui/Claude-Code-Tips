import { createUnavailableTool } from '../../restored/unavailable.js'
import { DESCRIPTION, SLEEP_TOOL_NAME, SLEEP_TOOL_PROMPT } from './prompt.js'

export const SleepTool = createUnavailableTool(
  SLEEP_TOOL_NAME,
  DESCRIPTION,
  SLEEP_TOOL_PROMPT,
)
