import React, { useEffect } from 'react'
import { Box, Text } from '../../ink.js'
import type { AgentMemoryScope } from '../../tools/AgentTool/agentMemory.js'

type Props = {
  agentType: string
  scope: AgentMemoryScope
  snapshotTimestamp: string
  onComplete: (choice: 'merge' | 'keep' | 'replace') => void
  onCancel: () => void
}

export function buildMergePrompt(
  agentType: string,
  _scope: AgentMemoryScope,
): string {
  return `A pending memory snapshot exists for ${agentType}. Review and merge it manually if needed.`
}

export function SnapshotUpdateDialog({
  agentType,
  snapshotTimestamp,
  onComplete,
}: Props): React.ReactNode {
  useEffect(() => {
    onComplete('keep')
  }, [onComplete])

  return (
    <Box flexDirection="column">
      <Text color="warning">
        Snapshot update dialog is unavailable in this restored build.
      </Text>
      <Text dimColor>{agentType}</Text>
      <Text dimColor>{snapshotTimestamp}</Text>
    </Box>
  )
}
