import {
  getSystemThemeName,
  setCachedSystemTheme,
  type SystemTheme,
} from './systemTheme.js'

export function watchSystemTheme(
  _querier: unknown,
  onTheme: (theme: SystemTheme) => void,
): () => void {
  const theme = getSystemThemeName()
  setCachedSystemTheme(theme)
  onTheme(theme)
  return () => {}
}
