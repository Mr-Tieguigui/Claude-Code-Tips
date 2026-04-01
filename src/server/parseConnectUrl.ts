export function parseConnectUrl(ccUrl: string): {
  serverUrl: string
  authToken: string | undefined
} {
  if (ccUrl.startsWith('cc://')) {
    const parsed = new URL(ccUrl)
    const authToken =
      parsed.searchParams.get('token') ||
      parsed.password ||
      parsed.username ||
      undefined
    const protocol = parsed.searchParams.get('protocol') || 'http'
    const pathname = parsed.pathname === '/' ? '' : parsed.pathname
    return {
      serverUrl: `${protocol}://${parsed.host}${pathname}`,
      authToken,
    }
  }

  if (ccUrl.startsWith('cc+unix://')) {
    const raw = ccUrl.slice('cc+unix://'.length)
    const queryIndex = raw.indexOf('?')
    const socketPath = decodeURIComponent(
      queryIndex === -1 ? raw : raw.slice(0, queryIndex),
    ).replace(/^\/+/, '/')
    const params = new URLSearchParams(
      queryIndex === -1 ? '' : raw.slice(queryIndex + 1),
    )
    return {
      serverUrl: `unix://${socketPath}`,
      authToken: params.get('token') || undefined,
    }
  }

  throw new Error(`Unsupported connect URL: ${ccUrl}`)
}
