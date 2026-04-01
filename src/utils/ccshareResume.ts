import type { LogOption } from '../types/logs.js'

export function parseCcshareId(value: string): string | null {
  const match = /(?:^|\/)ccshare\/([A-Za-z0-9._-]+)$/.exec(value)
  return match?.[1] ?? null
}

export async function loadCcshare(_id: string): Promise<LogOption | null> {
  return null
}
