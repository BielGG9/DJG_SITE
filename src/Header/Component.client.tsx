'use client'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import type { Header } from '@/payload-types'
import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#071526]/85 backdrop-blur-xl border-b border-white/10 transition-all">
      {/* Top subtle bar */}
      <div className="border-b border-white/[0.06] text-xs text-white/70 py-2 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="text-white/60 tracking-wider uppercase text-[11px]">
              Palmas - TO & Região • Condomínios Fechados
            </span>
            <a
              href="https://instagram.com/djg_engenharia"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline text-white/60 hover:text-[#ea580c] transition-colors text-[11px] uppercase tracking-wider"
            >
              @djg_engenharia
            </a>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="text-white/40 hidden sm:inline text-[11px] uppercase tracking-wider">Diretoria:</span>
            <a href="tel:63992651933" className="hover:text-[#ea580c] transition-colors tabular-nums">
              (63) 99265-1933
            </a>
            <span className="text-white/20">|</span>
            <a href="tel:63984593730" className="hover:text-[#ea580c] transition-colors text-white/60 hover:text-white tabular-nums">
              (63) 98459-3730
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-6">
        <Link href="/" className="transition-transform duration-300 hover:scale-[1.01] flex items-center">
          <Logo priority="high" />
        </Link>
        <HeaderNav data={data} />
      </div>
    </header>
  )
}
