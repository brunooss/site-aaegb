interface PhotoSource {
  /** Caminho sem a largura e a extensão: `/images/fotos/alunos` → `alunos-800.webp`. */
  base: string
  widths: number[]
  width: number
  height: number
}

export const PHOTOS = {
  students: { base: '/images/fotos/alunos', widths: [800, 1600], width: 1600, height: 1067 },
  classroom: { base: '/images/fotos/aula', widths: [700, 1080], width: 1080, height: 607 },
  library: { base: '/images/fotos/biblioteca', widths: [700, 1400], width: 1400, height: 1050 },
  teachers: { base: '/images/fotos/professores', widths: [700, 1400], width: 1400, height: 1050 },
  yard: { base: '/images/fotos/patio', widths: [700, 1400], width: 1400, height: 1296 },
  secondary: { base: '/images/fotos/secundario', widths: [850], width: 850, height: 607 },
  english: { base: '/images/fotos/ingles', widths: [700, 1400], width: 1400, height: 1050 },
} satisfies Record<string, PhotoSource>

export type PhotoName = keyof typeof PHOTOS
