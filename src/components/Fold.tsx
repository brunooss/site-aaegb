import { useState, type ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
  /** Já aparece aberto em telas largas, onde há espaço. */
  openOnDesktop?: boolean
}

export function Fold({ title, children, openOnDesktop = false }: Props) {
  const [startsOpen] = useState(
    () => openOnDesktop && window.matchMedia('(min-width: 900px)').matches,
  )
  return (
    <details open={startsOpen}>
      <summary>{title}</summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}
