interface PhotoSource {
  /** Caminho sem a largura e a extensão: `/images/fotos/alunos` → `alunos-800.webp`. */
  base: string
  widths: number[]
  width: number
  height: number
}

export const PHOTOS = {
  students: { base: '/images/fotos/alunos', widths: [800, 1600], width: 1600, height: 1067 },
  classroom: { base: '/images/fotos/aula', widths: [320, 700, 1080], width: 1080, height: 607 },
  library: { base: '/images/fotos/biblioteca', widths: [320, 700, 1400], width: 1400, height: 1050 },
  teachers: { base: '/images/fotos/professores', widths: [320, 700, 1400], width: 1400, height: 1050 },
  secondary: { base: '/images/fotos/secundario', widths: [320, 850], width: 850, height: 607 },
  facade: { base: '/images/fotos/fachada', widths: [320, 800, 1600], width: 1600, height: 900 },
  mural: { base: '/images/fotos/mural', widths: [800, 1600], width: 1600, height: 1000 },
  computers: { base: '/images/fotos/informatica', widths: [320, 800, 1600], width: 1600, height: 1200 },
  radio: { base: '/images/fotos/radio', widths: [320, 800, 1600], width: 1600, height: 1200 },
  water: { base: '/images/fotos/agua', widths: [320, 800, 1600], width: 1600, height: 900 },
  tailoring: { base: '/images/fotos/alfaiataria-aula', widths: [320, 700, 1400], width: 1400, height: 1009 },
  english: { base: '/images/fotos/ingles', widths: [700, 1400], width: 1400, height: 1050 },
} satisfies Record<string, PhotoSource>

export type PhotoName = keyof typeof PHOTOS
