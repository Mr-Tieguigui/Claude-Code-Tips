import { reportUnavailableFeature } from '../restored/unavailable.js'

export async function selfHostedRunnerMain(): Promise<void> {
  reportUnavailableFeature('Self-hosted runner')
}
