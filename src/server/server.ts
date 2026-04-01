import { createServer } from 'http'

type ServerConfig = {
  port: number
  host: string
  unix?: string
}

type StartedServer = {
  port: number
  stop: (force?: boolean) => void
}

export function startServer(
  config: ServerConfig,
  _sessionManager: unknown,
  _logger: unknown,
): StartedServer {
  const httpServer = createServer((_req, res) => {
    res.statusCode = 501
    res.setHeader('content-type', 'application/json')
    res.end(
      JSON.stringify({
        error:
          'Direct-connect server endpoints are unavailable in this restored build.',
      }),
    )
  })

  const started: StartedServer = {
    port: config.port,
    stop() {
      httpServer.close()
    },
  }

  if (config.unix) {
    httpServer.listen(config.unix)
  } else {
    httpServer.listen(config.port, config.host)
  }

  httpServer.on('listening', () => {
    const address = httpServer.address()
    if (address && typeof address === 'object' && 'port' in address) {
      started.port = address.port
    }
  })

  return started
}
