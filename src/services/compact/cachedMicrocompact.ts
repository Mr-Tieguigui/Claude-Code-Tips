type CacheEdit = {
  type: 'delete'
  cache_reference: string
}

export type CacheEditsBlock = {
  type: 'cache_edits'
  edits: CacheEdit[]
}

export type PinnedCacheEdits = {
  userMessageIndex: number
  block: CacheEditsBlock
}

export type CachedMCState = {
  registeredTools: Set<string>
  toolOrder: string[]
  deletedRefs: Set<string>
  pendingDeletions: string[]
  pinnedEdits: PinnedCacheEdits[]
}

type CachedMCConfig = {
  enabled: boolean
  supportedModels: string[]
  triggerThreshold: number
  keepRecent: number
}

const DEFAULT_CONFIG: CachedMCConfig = {
  enabled: false,
  supportedModels: [],
  triggerThreshold: 0,
  keepRecent: 0,
}

export function createCachedMCState(): CachedMCState {
  return {
    registeredTools: new Set(),
    toolOrder: [],
    deletedRefs: new Set(),
    pendingDeletions: [],
    pinnedEdits: [],
  }
}

export function isCachedMicrocompactEnabled(): boolean {
  return DEFAULT_CONFIG.enabled
}

export function isModelSupportedForCacheEditing(_model: string): boolean {
  return false
}

export function getCachedMCConfig(): CachedMCConfig {
  return DEFAULT_CONFIG
}

export function registerToolResult(
  state: CachedMCState,
  toolUseId: string,
): void {
  state.registeredTools.add(toolUseId)
}

export function registerToolMessage(
  state: CachedMCState,
  toolUseIds: string[],
): void {
  for (const id of toolUseIds) {
    if (!state.toolOrder.includes(id)) {
      state.toolOrder.push(id)
    }
  }
}

export function getToolResultsToDelete(_state: CachedMCState): string[] {
  return []
}

export function createCacheEditsBlock(
  _state: CachedMCState,
  toolUseIds: string[],
): CacheEditsBlock | null {
  if (toolUseIds.length === 0) return null
  return {
    type: 'cache_edits',
    edits: toolUseIds.map(cacheReference => ({
      type: 'delete',
      cache_reference: cacheReference,
    })),
  }
}

export function markToolsSentToAPI(state: CachedMCState): void {
  state.pendingDeletions = []
}

export function resetCachedMCState(state: CachedMCState): void {
  state.registeredTools.clear()
  state.toolOrder = []
  state.deletedRefs.clear()
  state.pendingDeletions = []
  state.pinnedEdits = []
}
