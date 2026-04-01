import { resolve } from 'path'
import React, { useEffect } from 'react'
import { Box, Text } from '../../ink.js'

type NewInstallWizardProps = {
  defaultDir: string
  onInstalled: (dir: string) => void
  onCancel: () => void
  onError: (message: string) => void
}

export async function computeDefaultInstallDir(): Promise<string> {
  return resolve(process.cwd(), '.claude', 'assistant')
}

export function NewInstallWizard({
  defaultDir,
  onCancel,
}: NewInstallWizardProps): React.ReactNode {
  void defaultDir

  useEffect(() => {
    onCancel()
  }, [onCancel])

  return (
    <Box flexDirection="column">
      <Text color="warning">
        Assistant install wizard is unavailable in this restored build.
      </Text>
    </Box>
  )
}
