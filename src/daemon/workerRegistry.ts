import { reportUnavailableFeature } from '../restored/unavailable.js'

export async function runDaemonWorker(): Promise<void> {
  reportUnavailableFeature('Daemon workers')
}
