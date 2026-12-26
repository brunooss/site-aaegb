import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { navigate } from '../router'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

/** Link interno: troca de página sem recarregar, mas ainda abre em nova aba com Ctrl ou ⌘. */
export function Link({ to, onClick, ...props }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handleClick} {...props} />
}
