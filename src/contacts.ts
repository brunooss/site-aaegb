export const EMAILS = {
  /** Associação: voluntariado, igrejas, parcerias. */
  association: 'aaegbissau@gmail.com',
  /** Escola Betel: alunos, doações para a escola, relatório. */
  school: 'aaegbbetelcacine@gmail.com',
} as const

export const PIX_KEY = '37.747.064/0001-60'

export const LINKS = {
  /** Mãos Que Compartilham: capta recursos no Brasil e presta contas do apadrinhamento. */
  instagram: 'https://www.instagram.com/maosquecompartilham/',
  youtube: 'https://www.youtube.com/channel/UCWhKQkB8Q7U8QULtUKTv9-Q',
  schoolMap: 'https://www.google.com/maps/search/?api=1&query=11.1225534%2C-15.0150843',
  census: 'https://www.odemocratagb.com/?p=59408',
  /** Cacineföreningen, na Suécia: recebe por Swish e bankgiro. */
  swedenStudent: 'https://cacine.se/stodja-ett-barns-skolgang/',
  swedenGift: 'https://cacine.se/engagera-dig/ge-en-gava/',
  videoId: 'nInRgZrVanc',
} as const

export function mailto(to: string, subject: string, body = ''): string {
  const query = [`subject=${encodeURIComponent(subject)}`]
  if (body) query.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`)
  return `mailto:${to}?${query.join('&')}`
}
