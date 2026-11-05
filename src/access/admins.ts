import type { AccessArgs } from 'payload'
import type { User } from '@/payload-types'
import { checkRole } from './checkRole'

export const admins = ({ req: { user } }: AccessArgs<User>): boolean => {
  return checkRole(['admin'], user)
}
