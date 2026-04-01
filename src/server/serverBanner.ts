type ServerConfig = {
  port: number
  host: string
  unix?: string
}

export function printBanner(
  config: ServerConfig,
  _authToken: string,
  actualPort: number,
): void {
  const target = config.unix
    ? `unix:${config.unix}`
    : `http://${config.host}:${actualPort}`
  process.stderr.write(
    `Restored placeholder Claude Code server listening at ${target}\n`,
  )
}
