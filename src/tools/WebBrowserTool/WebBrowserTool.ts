import { createUnavailableTool } from '../../restored/unavailable.js'

export const WebBrowserTool = createUnavailableTool(
  'web_browser',
  'Embedded web browsing is unavailable in this restored build',
)
