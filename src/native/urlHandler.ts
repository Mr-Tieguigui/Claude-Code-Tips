import { loadNativeBinding } from './loadNativeBinding.js'

type UrlHandlerNapi = {
  waitForUrlEvent(timeoutMs: number): string | null
}

let cachedModule: UrlHandlerNapi | null = null
let loadAttempted = false

function loadModule(): UrlHandlerNapi | null {
  if (cachedModule || loadAttempted) {
    return cachedModule
  }
  loadAttempted = true

  if (process.platform !== 'darwin') {
    return null
  }

  cachedModule = loadNativeBinding<UrlHandlerNapi>({
    envVar: 'URL_HANDLER_NODE_PATH',
    nativeBin: {
      name: 'url-handler',
      file: 'url-handler.node',
      platform: 'darwin',
    },
  })

  return cachedModule
}

export function waitForUrlEvent(timeoutMs: number): string | null {
  const mod = loadModule()
  if (!mod) {
    return null
  }
  return mod.waitForUrlEvent(timeoutMs)
}
