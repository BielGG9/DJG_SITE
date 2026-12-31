import type { CollectionConfig, FieldAccess } from 'payload'

import { admins } from '../../access/admins'
import { adminsOrSelf } from '../../access/adminsOrSelf'
import { checkRole } from '../../access/checkRole'

const adminFieldAccess: FieldAccess = ({ req: { user } }) => {
  return checkRole(['admin'], user)
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Usuário',
    plural: 'Usuários',
  },
  access: {
    admin: admins,
    create: admins,
    delete: admins,
    read: adminsOrSelf,
    update: adminsOrSelf,
  },
  admin: {
    defaultColumns: ['name', 'email', 'roles'],
    useAsTitle: 'name',
    group: 'Comercial & Acesso',
    description: 'Gerencie os usuários e administradores com acesso a este painel.',
  },
  auth: {
    // Item 11: Rate Limiting & Proteção contra Força Bruta
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000, // Bloqueio de 10 minutos após 5 tentativas
    tokenExpiration: 7200, // Token expira em 2 horas
    // Item 9: Cookies Seguros
    cookies: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
    },
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    // Item 7 & 8: RBAC e Prevenção contra Mass Assignment
    // Apenas administradores podem visualizar e alterar papéis (roles)
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['admin'],
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'User', value: 'user' },
      ],
      access: {
        read: adminFieldAccess,
        create: adminFieldAccess,
        update: adminFieldAccess,
      },
    },
  ],
  timestamps: true,
  versions: false,
}
