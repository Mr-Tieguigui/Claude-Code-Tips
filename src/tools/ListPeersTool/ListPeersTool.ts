import { createUnavailableTool } from '../../restored/unavailable.js'

export const ListPeersTool = createUnavailableTool(
  'list_peers',
  'Peer discovery is unavailable in this restored build',
)
