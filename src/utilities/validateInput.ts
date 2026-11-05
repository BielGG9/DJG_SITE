import { z } from 'zod'

/**
 * Validação e higienização estrita de inputs (Item 14).
 * Previne XSS, injeções e payloads anômalos em dados submetidos por usuários.
 */

// Sanitiza strings removendo tags HTML perigosas e caracteres nulos
export function sanitizeString(input: string): string {
  if (typeof input !== 'string') return ''
  return input
    .replace(/\0/g, '') // Remove bytes nulos
    .replace(/<[^>]*>?/gm, '') // Remove tags HTML para evitar XSS
    .trim()
}

// Schema de validação para formulário de contato / lead
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'O nome deve ter pelo menos 2 caracteres')
    .max(100, 'O nome deve ter no máximo 100 caracteres')
    .transform(sanitizeString),
  email: z
    .string()
    .email('E-mail inválido')
    .max(255, 'E-mail muito longo')
    .toLowerCase()
    .trim(),
  phone: z
    .string()
    .max(20, 'Telefone muito longo')
    .optional()
    .transform((val) => (val ? sanitizeString(val) : undefined)),
  message: z
    .string()
    .min(5, 'A mensagem deve conter pelo menos 5 caracteres')
    .max(2000, 'A mensagem não pode exceder 2000 caracteres')
    .transform(sanitizeString),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
