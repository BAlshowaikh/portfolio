/*
  App.tsx
  Root component. Placeholder shell for now — renders the ThemeToggle to
  confirm the whole chain (Tailwind + fonts + theme context) works end to
  end. Real layout/sections get built in over the following steps.
*/
import { ThemeToggle } from '@/components/common/ThemeToggle'

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center">
      <ThemeToggle />
    </main>
  )
}

export default App
