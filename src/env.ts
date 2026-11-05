import { z } from 'zod'

/**
 * Validação centralizada de variáveis de ambiente.
 * Garante que segredos de servidor nunca vazem para o cliente
 * e que a aplicação falhe imediatamente na inicialização se faltar alguma chave crítica.
 */

const serverEnvSchema = z.object({
  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL é obrigatória')
    .refine(
      (url) => url.startsWith('postgres://') || url.startsWith('postgresql://') || url.startsWith('mongodb://'),
      'DATABASE_URL deve ser uma URL válida de PostgreSQL ou MongoDB'
    ),
  PAYLOAD_SECRET: z
    .string()
    .min(16, 'PAYLOAD_SECRET deve ter no mínimo 16 caracteres para segurança criptográfica'),
  CRON_SECRET: z.string().optional(),
  PREVIEW_SECRET: z.string().optional(),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
})

const clientEnvSchema = z.object({
  NEXT_PUBLIC_SERVER_URL: z.string().url('NEXT_PUBLIC_SERVER_URL deve ser uma URL válida'),
})

const isServer = typeof window === 'undefined'

// No servidor, valida tanto server quanto client env. No browser, valida apenas client env.
export const env = isServer
  ? {
      ...serverEnvSchema.parse(process.env),
      ...clientEnvSchema.parse(process.env),
    }
  : clientEnvSchema.parse({
      NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
    })
