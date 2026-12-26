import { useTranslation } from 'react-i18next'
import { PHOTOS, type PhotoName } from '../photos'

interface Props {
  name: PhotoName
  sizes: string
  className?: string
  priority?: boolean
  /** Só ambientação: leitores de tela ignoram. */
  decorative?: boolean
}

export function Photo({ name, sizes, className, priority = false, decorative = false }: Props) {
  const { t } = useTranslation()
  const { base, widths, width, height } = PHOTOS[name]
  return (
    <img
      className={className}
      src={`${base}-${widths[widths.length - 1]}.webp`}
      srcSet={widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={decorative ? '' : t(`photos.${name}`)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
