import { useState } from 'react'
import { Button } from '@/components/Button'

const steps = [
  { file: 'src/App.tsx', text: 'Replace this page with your own.' },
  { file: 'src/index.css', text: 'Pick your colors and font.' },
  { file: 'index.html', text: 'Write the title people see in the browser tab.' },
]

export function App() {
  const [done, setDone] = useState<string[]>([])

  function toggle(file: string) {
    setDone(done.includes(file) ? done.filter((item) => item !== file) : [...done, file])
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-5 py-16">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Your project is running</h1>
      <p className="mt-4 text-lg text-ink-soft">
        Three files to open first. Save one and this page updates.
      </p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {steps.map((step) => (
          <li key={step.file}>
            <label className="flex cursor-pointer items-start gap-4 py-4">
              <input
                type="checkbox"
                checked={done.includes(step.file)}
                onChange={() => toggle(step.file)}
                className="mt-1 size-4 shrink-0 accent-accent"
              />
              <span>
                <code className="font-medium">{step.file}</code>
                <span className="block text-ink-soft">{step.text}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center gap-4">
        <Button onClick={() => setDone([])} disabled={done.length === 0}>
          Start again
        </Button>
        <p role="status" className="text-sm text-ink-soft">
          {done.length} of {steps.length} done
        </p>
      </div>
    </main>
  )
}
