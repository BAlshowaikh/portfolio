/*
  theme-context.ts
  The React context object and Theme type for dark/light theming.
  Kept separate from ThemeContext.tsx (which holds the provider component)
  because a file that exports both a component and a plain value breaks
  Vite's fast-refresh (react-refresh/only-export-components).
*/
import { createContext } from 'react'

export type Theme = 'dark' | 'light'

export interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
