import { loadNativeBinding, projectRoot } from './loadNativeBinding.js'

export type ClipboardImageResult = {
  png: Buffer
  originalWidth: number
  originalHeight: number
  width: number
  height: number
}

export type NativeModule = {
  processImage: (input: Buffer) => Promise<ImageProcessor>
  readClipboardImage?: (
    maxWidth: number,
    maxHeight: number,
  ) => ClipboardImageResult | null
  hasClipboardImage?: () => boolean
}

let cachedModule: NativeModule | null = null
let loadAttempted = false

export function getNativeModule(): NativeModule | null {
  if (loadAttempted) return cachedModule
  loadAttempted = true
  cachedModule = loadNativeBinding<NativeModule>({
    rootFiles: ['image-processor.node'],
  })
  return cachedModule
}

interface ImageProcessor {
  metadata(): { width: number; height: number; format: string }
  resize(
    width: number,
    height: number,
    options?: { fit?: string; withoutEnlargement?: boolean },
  ): ImageProcessor
  jpeg(quality?: number): ImageProcessor
  png(options?: {
    compressionLevel?: number
    palette?: boolean
    colors?: number
  }): ImageProcessor
  webp(quality?: number): ImageProcessor
  toBuffer(): Promise<Buffer>
}

interface SharpInstance {
  metadata(): Promise<{ width: number; height: number; format: string }>
  resize(
    width: number,
    height: number,
    options?: { fit?: string; withoutEnlargement?: boolean },
  ): SharpInstance
  jpeg(options?: { quality?: number }): SharpInstance
  png(options?: {
    compressionLevel?: number
    palette?: boolean
    colors?: number
  }): SharpInstance
  webp(options?: { quality?: number }): SharpInstance
  toBuffer(): Promise<Buffer>
}

export function sharp(input: Buffer): SharpInstance {
  let processorPromise: Promise<ImageProcessor> | null = null
  const operations: Array<(proc: ImageProcessor) => void> = []
  let appliedOperationsCount = 0

  async function ensureProcessor(): Promise<ImageProcessor> {
    if (!processorPromise) {
      processorPromise = (async () => {
        const mod = getNativeModule()
        if (!mod) {
          throw new Error(
            `Native image processor module not available at ${projectRoot}`,
          )
        }
        return mod.processImage(input)
      })()
    }
    return processorPromise
  }

  function applyPendingOperations(proc: ImageProcessor): void {
    for (let i = appliedOperationsCount; i < operations.length; i++) {
      const op = operations[i]
      if (op) {
        op(proc)
      }
    }
    appliedOperationsCount = operations.length
  }

  const instance: SharpInstance = {
    async metadata() {
      const proc = await ensureProcessor()
      return proc.metadata()
    },

    resize(
      width: number,
      height: number,
      options?: { fit?: string; withoutEnlargement?: boolean },
    ) {
      operations.push(proc => {
        proc.resize(width, height, options)
      })
      return instance
    },

    jpeg(options?: { quality?: number }) {
      operations.push(proc => {
        proc.jpeg(options?.quality)
      })
      return instance
    },

    png(options?: {
      compressionLevel?: number
      palette?: boolean
      colors?: number
    }) {
      operations.push(proc => {
        proc.png(options)
      })
      return instance
    },

    webp(options?: { quality?: number }) {
      operations.push(proc => {
        proc.webp(options?.quality)
      })
      return instance
    },

    async toBuffer() {
      const proc = await ensureProcessor()
      applyPendingOperations(proc)
      return proc.toBuffer()
    },
  }

  return instance
}

export default sharp
