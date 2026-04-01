export function createServerLogger() {
  return {
    info: (...args: unknown[]) => console.error(...args),
    warn: (...args: unknown[]) => console.error(...args),
    error: (...args: unknown[]) => console.error(...args),
    debug: (...args: unknown[]) => console.error(...args),
  }
}
