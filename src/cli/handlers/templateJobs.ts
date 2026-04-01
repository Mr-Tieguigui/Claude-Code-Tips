import { reportUnavailableFeature } from '../../restored/unavailable.js'

export async function templatesMain(): Promise<void> {
  reportUnavailableFeature('Template jobs')
}
