import { reportUnavailableFeature } from '../restored/unavailable.js'

export async function runConnectHeadless(): Promise<void> {
  reportUnavailableFeature('Headless direct connect')
}
