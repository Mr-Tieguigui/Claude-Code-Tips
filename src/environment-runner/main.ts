import { reportUnavailableFeature } from '../restored/unavailable.js'

export async function environmentRunnerMain(): Promise<void> {
  reportUnavailableFeature('Environment runner')
}
