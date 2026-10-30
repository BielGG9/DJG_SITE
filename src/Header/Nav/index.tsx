'use client'

import React from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []

  const defaultLinks = [
    { label: 'Início', href: '/' },
    { label: 'Obras', href: '/#obras' },
    { label: 'Serviços', href: '/#servicos' },
    { label: 'Sobre a DJG', href: '/#quem-somos' },
    { label: 'Contato', href: '/#orcamento' },
  ]

  return (
    <nav className="flex gap-6 lg:gap-8 items-center text-sm font-medium tracking-wide">
      {navItems.length > 0
        ? navItems.map(({ link }, i) => {
            return (
              <CMSLink
                key={i}
                {...link}
                appearance="link"
                className="text-slate-300 hover:text-white transition-colors"
              />
            )
          })
        : defaultLinks.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="text-slate-300 hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-djg-cyan hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </Link>
          ))}
    </nav>
  )
}
