import React from 'react'
import { z } from 'zod/v4'
import { Text } from '../ink.js'
import { buildTool, type ToolDef } from '../Tool.js'
import type { Command, LocalCommandCall } from '../types/command.js'

export function getUnavailableMessage(name: string): string {
  return `${name} is unavailable in this restored build.`
}

export function reportUnavailableFeature(name: string): void {
  process.stderr.write(`${getUnavailableMessage(name)}\n`)
  process.exitCode = 1
}

export function createUnavailableCommand(
  name: string,
  description: string,
): Command {
  const call: LocalCommandCall = async () => ({
    type: 'text',
    value: getUnavailableMessage(name),
  })

  return {
    type: 'local',
    name,
    description,
    supportsNonInteractive: true,
    load: () => Promise.resolve({ call }),
  }
}

const unavailableToolInputSchema = z.object({}).passthrough()
const unavailableToolOutputSchema = z.object({
  message: z.string(),
})

type UnavailableToolOutput = z.infer<typeof unavailableToolOutputSchema>

export function createUnavailableTool(
  name: string,
  description: string,
  prompt: string = description,
) {
  return buildTool({
    name,
    maxResultSizeChars: 4_000,
    get inputSchema() {
      return unavailableToolInputSchema
    },
    get outputSchema() {
      return unavailableToolOutputSchema
    },
    isEnabled() {
      return false
    },
    isConcurrencySafe() {
      return true
    },
    isReadOnly() {
      return true
    },
    async description() {
      return description
    },
    async prompt() {
      return prompt
    },
    async call() {
      return {
        data: {
          message: getUnavailableMessage(name),
        },
      }
    },
    mapToolResultToToolResultBlockParam(
      output: UnavailableToolOutput,
      toolUseID: string,
    ) {
      return {
        type: 'tool_result',
        tool_use_id: toolUseID,
        content: output.message,
      }
    },
    renderToolUseMessage() {
      return <Text>{name}</Text>
    },
    renderToolResultMessage(output: UnavailableToolOutput) {
      return <Text color="warning">{output.message}</Text>
    },
  } satisfies ToolDef<typeof unavailableToolInputSchema, UnavailableToolOutput>)
}
