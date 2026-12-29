import { EMAILS } from './contacts'

/**
 * Endereço do Google Apps Script que recebe os formulários (veja docs/formularios).
 * Enquanto for null, o formulário abre o e-mail da pessoa com a mensagem pronta.
 */
export const FORM_ENDPOINT: string | null = null

export interface Field {
  name: string
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select'
  required?: boolean
  autoComplete?: string
  /** O texto de ajuda fica em `take_part.hints.<name>`. */
  hint?: boolean
}

export interface FormSpec {
  to: string
  fields: Field[]
}

const NAME: Field = { name: 'name', required: true, autoComplete: 'name' }
const EMAIL: Field = { name: 'email', type: 'email', required: true, autoComplete: 'email' }
const PHONE: Field = { name: 'phone', type: 'tel', autoComplete: 'tel' }
const PLACE: Field = { name: 'place', required: true }
const MESSAGE: Field = { name: 'message', type: 'textarea' }

/** Cada formulário abre em /participar?como=<slug>. Os textos ficam em `take_part.forms.<chave>`. */
export const FORMS = {
  volunteer: {
    to: EMAILS.association,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      PLACE,
      { name: 'area', type: 'select', required: true },
      { name: 'period', required: true, hint: true },
      { name: 'languages' },
      { name: 'experience', type: 'textarea', required: true },
      { name: 'reference', hint: true },
      MESSAGE,
    ],
  },
  team: {
    to: EMAILS.association,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: 'group', required: true, autoComplete: 'organization' },
      PLACE,
      { name: 'people', required: true },
      { name: 'period', required: true, hint: true },
      { name: 'plan', type: 'textarea', required: true, hint: true },
    ],
  },
  church: {
    to: EMAILS.association,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: 'church', required: true, autoComplete: 'organization' },
      PLACE,
      { name: 'interest', type: 'select', required: true },
      MESSAGE,
    ],
  },
  partner: {
    to: EMAILS.association,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: 'organization', required: true, autoComplete: 'organization' },
      PLACE,
      { name: 'support', type: 'select', required: true },
      { ...MESSAGE, required: true },
    ],
  },
  student: {
    to: EMAILS.school,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      PLACE,
      { name: 'child', type: 'select', required: true },
      { name: 'level', type: 'select', required: true },
      MESSAGE,
    ],
  },
  pray: {
    to: EMAILS.association,
    fields: [
      { ...NAME, required: false },
      { ...EMAIL, required: false },
      { ...MESSAGE, required: true },
    ],
  },
  abroad: {
    to: EMAILS.association,
    fields: [NAME, EMAIL, PLACE, MESSAGE],
  },
  article: {
    to: EMAILS.association,
    fields: [
      NAME,
      EMAIL,
      { name: 'bio', required: true, hint: true },
      { name: 'theme', type: 'select', required: true },
      { name: 'title', required: true },
      { name: 'text', type: 'textarea', required: true, hint: true },
    ],
  },
} satisfies Record<string, FormSpec>

export type FormKey = keyof typeof FORMS

/** Formulários oferecidos em /participar, com o valor de `como` no endereço. */
export const TAKE_PART: { slug: string; key: FormKey }[] = [
  { slug: 'voluntario', key: 'volunteer' },
  { slug: 'equipe', key: 'team' },
  { slug: 'igreja', key: 'church' },
  { slug: 'parceria', key: 'partner' },
  { slug: 'apadrinhar', key: 'student' },
  { slug: 'oracao', key: 'pray' },
]

export interface Submission {
  form: FormKey
  subject: string
  language: string
  /** Pares de rótulo e resposta, na ordem do formulário. */
  answers: [label: string, value: string][]
  /** Campo invisível: só robôs preenchem. */
  website: string
}

export async function submitForm(submission: Submission): Promise<void> {
  if (!FORM_ENDPOINT) throw new Error('Formulário sem endereço de envio')
  // text/plain evita a consulta prévia de CORS, que o Apps Script não responde.
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(submission),
  })
  const result = (await response.json()) as { ok?: boolean }
  if (!result.ok) throw new Error('O envio não foi aceito')
}
