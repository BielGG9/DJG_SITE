'use client'

import React, { useState, useEffect, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { ArrowRight, Menu, X, Phone, Instagram, MapPin } from 'lucide-react'
import { Logo } from '@/components/Logo/Logo'

export const HeaderNav: React.FC<{ data: HeaderType | null }> = ({ data }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  const navItems = data?.navItems || []

  // Bloqueia o scroll da página enquanto o menu imersivo estiver aberto
  useEffect(() => {
    if (menuOpen) {
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = originalOverflow
      }
    }
  }, [menuOpen])

  // Fecha o menu com tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false)
    if (href.startsWith('/#') || href.startsWith('#')) {
      const targetId = href.replace(/^\/?#/, '')
      const element = document.getElementById(targetId)
      if (element) {
        e.preventDefault()
        // Timeout para dar tempo do modal fechar e liberar o overflow
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }

  const defaultLinks = [
    { label: 'Obras Entregues', href: '/#obras', number: '01' },
    { label: 'Diferenciais Construtivos', href: '/#diferenciais', number: '02' },
    { label: 'Canteiros Ativos', href: '/#canteiros', number: '03' },
    { label: 'Depoimentos de Clientes', href: '/#depoimentos', number: '04' },
    { label: 'Solicitar Análise de Projeto', href: '/#analise', number: '05' },
  ]

  return (
    <>
      <div className="flex items-center gap-3 sm:gap-5">
        {/* CTA rápido e discreto */}
        <Link
          href="/#analise"
          onClick={(e) => handleLinkClick(e, '/#analise')}
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white text-xs font-medium uppercase tracking-wider transition-all backdrop-blur-sm cursor-pointer"
        >
          <span>Solicitar Análise</span>
          <ArrowRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
        </Link>

        {/* Botão de Menu Imersivo */}
        <button
          type="button"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-medium uppercase tracking-widest transition-all backdrop-blur-md focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        >
          <span>{menuOpen ? 'Fechar' : 'Menu'}</span>
          {menuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Overlay Imersivo / Gaveta Arquitetônica Fullscreen montada no document.body via Portal */}
      {mounted &&
        menuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[9999] bg-[#0a0b0d]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 lg:p-16 overflow-y-auto animate-in fade-in duration-200"
          >
            {/* Topo do Menu com Logo e Botão de Fechar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6 max-w-7xl w-full mx-auto">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center"
                aria-label="DJG Engenharia"
              >
                <Logo priority="high" />
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 text-neutral-400 hover:text-white border border-white/15 hover:border-white/30 text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                <span>Fechar</span>
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Conteúdo Central: Links Monumentais + Contatos Diretos */}
            <div className="max-w-7xl w-full mx-auto py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Coluna de Navegação */}
              <div className="lg:col-span-7 flex flex-col gap-2 sm:gap-4">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium mb-2">
                  Navegação
                </span>
                <nav className="flex flex-col">
                  {navItems.length > 0
                    ? navItems.map(({ link }, i) => (
                        <div
                          key={i}
                          onClick={() => setMenuOpen(false)}
                          className="border-b border-white/5 py-4 group flex items-center justify-between text-xl sm:text-2xl font-headline tracking-tight text-white/90 hover:text-white transition-colors cursor-pointer"
                        >
                          <CMSLink {...link} appearance="link" className="w-full" />
                          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-white" />
                        </div>
                      ))
                    : defaultLinks.map((item, i) => (
                        <a
                          key={i}
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className="border-b border-white/5 py-3 sm:py-4 group flex items-center justify-between text-xl sm:text-3xl font-headline tracking-tight text-white/85 hover:text-white transition-colors cursor-pointer"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-6">
                            <span className="text-xs sm:text-sm font-sans tracking-widest text-white/30 group-hover:text-white/60 transition-colors">
                              {item.number}
                            </span>
                            <span className="group-hover:translate-x-2 transition-transform duration-300">
                              {item.label}
                            </span>
                          </div>
                          <ArrowRight className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 -translate-x-3 group-hover:translate-x-0 transition-all duration-300" />
                        </a>
                      ))}
                </nav>
              </div>

              {/* Coluna de Informações e Contatos Diretos */}
              <div className="lg:col-span-5 flex flex-col gap-8 lg:pl-10 lg:border-l lg:border-white/10">
                <div className="flex flex-col gap-3">
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                    Atendimento Direto com a Diretoria
                  </span>
                  <p className="text-sm text-neutral-400 leading-relaxed font-light">
                    Sem intermediários. Acompanhamento rigoroso de engenharia civil desde o estudo de viabilidade até a entrega das chaves.
                  </p>
                </div>

                <div className="flex flex-col gap-4 text-sm">
                  <div className="flex items-start gap-3 text-white/80">
                    <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <span>Palmas - TO & Região • Condomínios Fechados</span>
                  </div>

                  <div className="flex items-start gap-3 text-white/80">
                    <Phone className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-white/40 uppercase tracking-wider">Telefones:</span>
                      <a
                        href="tel:63992651933"
                        className="hover:text-white transition-colors tabular-nums"
                      >
                        (63) 99265-1933
                      </a>
                      <a
                        href="tel:63984593730"
                        className="hover:text-white transition-colors tabular-nums"
                      >
                        (63) 98459-3730
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-white/80">
                    <Instagram className="w-4 h-4 text-neutral-400 shrink-0" />
                    <a
                      href="https://instagram.com/djg_engenharia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      @djg_engenharia
                    </a>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/#analise"
                    onClick={(e) => handleLinkClick(e, '/#analise')}
                    className="inline-flex w-full items-center justify-center gap-3 px-6 py-4 bg-white hover:bg-neutral-200 text-[#0c0d10] text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    <span>Solicitar Análise de Projeto</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Rodapé do Menu */}
            <div className="max-w-7xl w-full mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 gap-4">
              <span>© {new Date().getFullYear()} DJG Engenharia. Todos os direitos reservados.</span>
              <span className="uppercase tracking-widest text-[10px]">
                Arquitetura de Alto Padrão
              </span>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
