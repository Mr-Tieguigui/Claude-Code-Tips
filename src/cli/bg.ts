import { reportUnavailableFeature } from '../restored/unavailable.js'

export async function psHandler(): Promise<void> {
  reportUnavailableFeature('Background session listing')
}

export async function logsHandler(): Promise<void> {
  reportUnavailableFeature('Background session logs')
}

export async function attachHandler(): Promise<void> {
  reportUnavailableFeature('Background session attach')
}

export async function killHandler(): Promise<void> {
  reportUnavailableFeature('Background session kill')
}

export async function handleBgFlag(): Promise<void> {
  reportUnavailableFeature('Background sessions')
}
