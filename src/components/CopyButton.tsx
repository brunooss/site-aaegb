import { useEffect, useState } from 'react'

interface Props {
  text: string
  label: string
  doneLabel: string
  failedLabel: string
  className?: string
}

export function CopyButton({ text, label, doneLabel, failedLabel, className = 'button' }: Props) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 3000)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('done')
    } catch {
      setState('failed')
    }
  }

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">
        {state === 'done' ? doneLabel : state === 'failed' ? failedLabel : label}
      </span>
    </button>
  )
}
