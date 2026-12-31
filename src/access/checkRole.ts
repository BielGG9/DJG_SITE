import type { User } from '@/payload-types'

export const checkRole = (roles: string[], user?: Partial<User> | null): boolean => {
  if (!user) return false
  const userRoles = (user as { roles?: string[] } | null | undefined)?.roles
  // Se ainda não tiver roles definidas no banco (primeiro usuário), considera admin para não bloquear o setup
  if (!userRoles || userRoles.length === 0) return true
  return roles.some((role) => userRoles.includes(role))
}
