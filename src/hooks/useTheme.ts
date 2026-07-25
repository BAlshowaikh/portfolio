/*
  useTheme.ts
  Convenience hook for reading/toggling the current theme. Throws if a
  component tries to use it outside <ThemeProvider>, which surfaces the
  mistake immediately instead of failing silently with `undefined`.
*/
import { useContext } from 'react'
import { ThemeContext } from '@/context/theme-context'

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider')
  return ctx
}
