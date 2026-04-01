import { loadNativeBinding } from './loadNativeBinding.js'

type ModifiersNapi = {
  getModifiers(): string[]
  isModifierPressed(modifier: string): boolean
}

let cachedModule: ModifiersNapi | null = null
let loadAttempted = false

function loadModule(): ModifiersNapi | null {
  if (cachedModule || loadAttempted) {
    return cachedModule
  }
  loadAttempted = true

  if (process.platform !== 'darwin') {
    return null
  }

  cachedModule = loadNativeBinding<ModifiersNapi>({
    envVar: 'MODIFIERS_NODE_PATH',
    nativeBin: {
      name: 'modifiers',
      file: 'modifiers.node',
      platform: 'darwin',
    },
  })

  return cachedModule
}

export function getModifiers(): string[] {
  const mod = loadModule()
  if (!mod) {
    return []
  }
  return mod.getModifiers()
}

export function isModifierPressed(modifier: string): boolean {
  const mod = loadModule()
  if (!mod) {
    return false
  }
  return mod.isModifierPressed(modifier)
}

export function prewarm(): void {
  loadModule()
}
