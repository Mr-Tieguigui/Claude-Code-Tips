import { reportUnavailableFeature } from '../../restored/unavailable.js'

export async function logHandler(): Promise<void> {
  reportUnavailableFeature('Ant log export')
}

export async function errorHandler(): Promise<void> {
  reportUnavailableFeature('Ant error inspection')
}

export async function exportHandler(): Promise<void> {
  reportUnavailableFeature('Ant export')
}

export async function taskCreateHandler(): Promise<void> {
  reportUnavailableFeature('Ant task create')
}

export async function taskListHandler(): Promise<void> {
  reportUnavailableFeature('Ant task list')
}

export async function taskGetHandler(): Promise<void> {
  reportUnavailableFeature('Ant task get')
}

export async function taskUpdateHandler(): Promise<void> {
  reportUnavailableFeature('Ant task update')
}

export async function taskDirHandler(): Promise<void> {
  reportUnavailableFeature('Ant task directory')
}

export async function completionHandler(): Promise<void> {
  reportUnavailableFeature('Shell completion generation')
}
