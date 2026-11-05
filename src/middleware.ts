import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ==============================================================================
// RATE LIMITING & BOT MITIGATION (Itens 11 e 12)
// Janela deslizante de limitação por IP em memória para rotas de API.
// ==============================================================================

interface RateLimitRecord {
  count: number
  resetTime: number
}

const rateLimitMap = new Map<string, RateLimitRecord>()

// Limpa entradas expiradas periodicamente a cada 5 minutos
const CLEANUP_INTERVAL = 5 * 60 * 1000
let lastCleanup = Date.now()

function checkRateLimit(
  ip: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfter?: number } {
  const now = Date.now()

  // Limpeza de memória
  if (now - lastCleanup > CLEANUP_INTERVAL) {
    for (const [key, record] of rateLimitMap.entries()) {
      if (now > record.resetTime) {
        rateLimitMap.delete(key)
      }
    }
    lastCleanup = now
  }

  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, {
      count: 1,
      resetTime: now + windowMs,
    })
    return { allowed: true, remaining: limit - 1 }
  }

  if (record.count >= limit) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000)
    return { allowed: false, remaining: 0, retryAfter }
  }

  record.count += 1
  return { allowed: true, remaining: limit - record.count }
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Aplica rate limiting em rotas de API e submissão
  if (pathname.startsWith('/api')) {
    // Obter IP confiável a partir de headers de proxy (Vercel, Cloudflare, etc.)
    const forwardedFor = request.headers.get('x-forwarded-for')
    const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1'

    // Limites específicos: rotas sensíveis de formulário vs API geral
    const isFormSubmission = pathname.includes('/form-submissions')
    const limit = isFormSubmission ? 10 : 100 // 10 envios de formulário por minuto, 100 requisições gerais de API
    const windowMs = 60 * 1000 // 1 minuto

    const key = `${ip}:${isFormSubmission ? 'form' : 'api'}`
    const { allowed, remaining, retryAfter } = checkRateLimit(key, limit, windowMs)

    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas requisições. Por favor, aguarde alguns instantes antes de tentar novamente.',
          retryAfter,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(retryAfter || 60),
            'X-RateLimit-Limit': String(limit),
            'X-RateLimit-Remaining': '0',
          },
        }
      )
    }

    const response = NextResponse.next()
    response.headers.set('X-RateLimit-Limit', String(limit))
    response.headers.set('X-RateLimit-Remaining', String(remaining))
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*'],
}
