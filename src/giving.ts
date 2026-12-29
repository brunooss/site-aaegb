import { PIX_KEY } from './contacts'

/** Dados do recebedor no código PIX. */
export const PIX_RECEIVER = {
  key: PIX_KEY.replace(/\D/g, ''),
  name: 'MAOS QUE COMPARTILHAM',
  city: 'FORTALEZA',
}

/** Os valores de "adote um aluno" ficam em `donate.amounts`, nos arquivos de idioma. */
/** Os mesmos valores em dólar, da carta da escola aos padrinhos (com os selos do 7º ao 12º ano). */
export const STUDENT_USD = [17, 27, 31, 45, 53]

export const SUGGESTED_AMOUNTS = [50, 100, 200]

/**
 * Páginas de pagamento com cartão, criadas no painel do serviço escolhido
 * (Asaas, Mercado Pago, Stripe...). Enquanto o endereço for null, a opção não aparece no site.
 */
export const CARD_LINKS: Record<Frequency | 'student' | 'abroad', string | null> = {
  student: null,
  monthly: null,
  once: null,
  abroad: null,
}

export type Frequency = 'monthly' | 'once'
export const PURPOSES = ['student', 'general', 'fund'] as const
export type Purpose = (typeof PURPOSES)[number]
