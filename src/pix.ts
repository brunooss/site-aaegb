/** Monta o código PIX "copia e cola" estático, no formato BR Code do Banco Central. */

export interface PixData {
  /** Chave sem pontuação. */
  key: string
  /** Até 25 letras, sem acento. O app do banco mostra o titular real da chave. */
  name: string
  /** Até 15 letras, sem acento. */
  city: string
  /** Em reais. Sem valor, a pessoa digita no app do banco. */
  amount?: number
}

const field = (id: string, value: string) => `${id}${String(value.length).padStart(2, '0')}${value}`

/** CRC16-CCITT, exigido no fim do código. */
export function crc16(text: string): string {
  let crc = 0xffff
  for (const char of text) {
    crc ^= char.charCodeAt(0) << 8
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

export function pixCode({ key, name, city, amount }: PixData): string {
  const body = [
    field('00', '01'),
    field('26', field('00', 'br.gov.bcb.pix') + field('01', key)),
    field('52', '0000'),
    field('53', '986'),
    amount ? field('54', amount.toFixed(2)) : '',
    field('58', 'BR'),
    field('59', name),
    field('60', city),
    field('62', field('05', '***')),
    '6304',
  ].join('')
  return body + crc16(body)
}

/** Aceita "50", "50,5", "1.200", "1.200,00" e "1,200.00". Devolve null se não for um valor válido. */
export function parseAmount(text: string): number | null {
  const clean = text.replace(/[R$\s]/g, '')
  const match =
    /^(\d+)(?:[.,](\d{1,2}))?$/.exec(clean) ??
    /^([1-9]\d{0,2}(?:\.\d{3})+)(?:,(\d{1,2}))?$/.exec(clean) ??
    /^([1-9]\d{0,2}(?:,\d{3})+)(?:\.(\d{1,2}))?$/.exec(clean)
  if (!match) return null
  const whole = match[1].replace(/[.,]/g, '')
  const value = Number(`${whole}.${match[2] ?? '0'}`)
  return value > 0 && value <= 1_000_000 ? value : null
}
