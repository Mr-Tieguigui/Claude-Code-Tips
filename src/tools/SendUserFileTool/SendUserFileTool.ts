import { createUnavailableTool } from '../../restored/unavailable.js'
import { SEND_USER_FILE_TOOL_NAME } from './prompt.js'

export const SendUserFileTool = createUnavailableTool(
  SEND_USER_FILE_TOOL_NAME,
  'Sending files to the user is unavailable in this restored build',
)
