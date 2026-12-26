import { PHOTOS, type PhotoName } from '../photos'

interface Props {
  name: PhotoName
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}

export function Photo({ name, alt, sizes, className, priority = false }: Props) {
  const { base, widths, width, height } = PHOTOS[name]
  return (
    <img
      className={className}
      src={`${base}-${widths[widths.length - 1]}.webp`}
      srcSet={widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
