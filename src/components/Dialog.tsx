import { useEffect, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

interface Props {
  label: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}

/** Janela sobre a página. O <dialog> nativo cuida do foco e da tecla Esc. */
export function Dialog({ label, onClose, children, wide = false }: Props) {
  const { t } = useTranslation()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const opener = document.activeElement
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => {
      dialog?.close()
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={wide ? 'dialog dialog-wide' : 'dialog'}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" onClick={onClose}>
          {t('form.close')}
        </button>
        {children}
      </div>
    </dialog>
  )
}
