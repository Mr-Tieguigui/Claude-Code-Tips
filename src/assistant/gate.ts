export async function isKairosEnabled(): Promise<boolean> {
  return (
    process.env.CLAUDE_CODE_ENABLE_KAIROS === '1' ||
    process.env.CLAUDE_CODE_ASSISTANT_MODE === '1' ||
    process.env.CLAUDE_CODE_ASSISTANT_MODE === 'true'
  )
}
