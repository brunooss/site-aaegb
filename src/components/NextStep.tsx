import { useTranslation } from 'react-i18next'
import { Link } from './Link'

interface Props {
  to: string
  label: 'projects' | 'results' | 'donate'
}

/** Fecha a página com um próximo passo, para a leitura não acabar no rodapé. */
export function NextStep({ to, label }: Props) {
  const { t } = useTranslation()
  return (
    <p className="next-step">
      <Link to={to}>{t(`next.${label}`)}</Link>
    </p>
  )
}
