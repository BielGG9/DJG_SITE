'use client'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import type { Header } from '@/payload-types'
import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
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
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Background Gradient with semi-transparency letting the page background show through */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071526]/95 via-[#0c2340]/75 to-transparent backdrop-blur-[6px] border-b border-white/[0.07] pointer-events-none"></div>

      {/* Top subtle bar without icons */}
      <div className="relative z-10 border-b border-white/[0.06] text-xs text-slate-300 py-2 px-4 sm:px-6">
        <div className="container max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="text-slate-400">
              Palmas - TO & Região
            </span>
            <a
              href="https://instagram.com/djg_engenharia"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline text-slate-400 hover:text-white transition-colors"
            >
              @djg_engenharia
            </a>
          </div>

          <div className="flex items-center gap-4 text-slate-300 text-xs">
            <span className="text-slate-400 hidden sm:inline">Central:</span>
            <a href="tel:63992651933" className="hover:text-djg-cyan transition-colors font-medium">
              (63) 99265-1933
            </a>
            <span className="text-white/20">|</span>
            <a href="tel:63984593730" className="hover:text-djg-cyan transition-colors text-slate-400 hover:text-white">
              (63) 98459-3730
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar: Taller, spacious & refined, without extra buttons */}
      <div className="relative z-10 container max-w-7xl mx-auto py-5 sm:py-6 px-4 sm:px-6 flex items-center justify-between">
        <Link href="/" className="transition-transform duration-300 hover:scale-[1.02] flex items-center">
          <Logo priority="high" />
        </Link>
        <HeaderNav data={data} />
      </div>
    </header>
  )
}
