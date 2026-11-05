import { HeaderClient } from './Component.client'
import React from 'react'

export async function Header() {
  // O site institucional utiliza a navegação oficial configurada no HeaderNav.
  // Evita chamadas de banco desnecessárias no SSR que causam unhandledRejection quando o banco estiver offline.
  return <HeaderClient data={null} />
}
