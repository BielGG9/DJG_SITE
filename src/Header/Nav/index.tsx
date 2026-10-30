'use client'

import React, { useState } from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'

export const HeaderNav: React.FC<{ data: HeaderType | null }> = ({ data }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navItems = data?.navItems || []

  const defaultLinks = [
    { label: 'Obras Entregues', href: '/#obras' },
    { label: 'Diferenciais', href: '/#diferenciais' },
    { label: 'Canteiros Ativos', href: '/#canteiros' },
    { label: 'Depoimentos', href: '/#depoimentos' },
  ]

  return (
    <>
      <div className="flex items-center gap-4 lg:gap-8">
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide text-white/80">
          {navItems.length > 0
            ? navItems.map(({ link }, i) => (
                <CMSLink
                  key={i}
                  {...link}
                  appearance="link"
                  className="text-white/80 hover:text-[#ea580c] transition-colors"
                />
              ))
            : defaultLinks.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="text-white/80 hover:text-[#ea580c] transition-colors relative py-1"
                >
                  {item.label}
                </Link>
              ))}
        </nav>

        <a
          href="/#analise"
          className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-[0_10px_25px_-5px_rgba(234,88,12,0.4)] focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071526]"
        >
          <span>Solicitar Análise</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Menu de navegação'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-[#ea580c] transition-colors focus-visible:ring-2 focus-visible:ring-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#071526] border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl z-50">
          <nav className="flex flex-col gap-2">
            {defaultLinks.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-white/90 hover:text-[#ea580c] py-2.5 border-b border-white/5 font-headline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href="/#analise"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#ea580c] text-white text-xs font-semibold uppercase tracking-wider mt-2"
          >
            <span>Solicitar Análise de Projeto</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  )
}
