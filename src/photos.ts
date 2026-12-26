interface PhotoSource {
  /** Caminho sem a largura e a extensão: `/images/fotos/alunos` → `alunos-800.webp`. */
  base: string
  widths: number[]
  width: number
  height: number
}

export const PHOTOS = {
  students: { base: '/images/fotos/alunos', widths: [800, 1600], width: 1600, height: 1067 },
} satisfies Record<string, PhotoSource>

export type PhotoName = keyof typeof PHOTOS
