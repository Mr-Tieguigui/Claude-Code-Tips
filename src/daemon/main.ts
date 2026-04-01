import { reportUnavailableFeature } from '../restored/unavailable.js'

export async function daemonMain(): Promise<void> {
  reportUnavailableFeature('Daemon mode')
}
