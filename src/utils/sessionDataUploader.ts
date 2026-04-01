import type { Message } from '../types/message.js'

export function createSessionTurnUploader() {
  return async (_messages: Message[]): Promise<void> => {}
}
