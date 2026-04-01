import React, { useEffect } from 'react'
import { Box, Text } from '../ink.js'
import type { AssistantSession } from './sessionDiscovery.js'

type Props = {
  sessions: AssistantSession[]
  onSelect: (id: string) => void
  onCancel: () => void
}

export function AssistantSessionChooser({
  sessions,
  onSelect,
  onCancel,
}: Props): React.ReactNode {
  useEffect(() => {
    const first = sessions[0]
    if (first?.id) {
      onSelect(first.id)
      return
    }
    onCancel()
  }, [sessions, onCancel, onSelect])

  return (
    <Box flexDirection="column">
      <Text color="warning">
        Assistant session picker is unavailable in this restored build.
      </Text>
    </Box>
  )
}
