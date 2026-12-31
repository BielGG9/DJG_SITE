'use client'

import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export interface HeroData {
  backgroundImageUrl?: string | null
  headline?: string | null
  headlineSecondary?: string | null
  subtitle?: string | null
  stat1Value?: string | null
  stat1Label?: string | null
  stat2Value?: string | null
  stat2Label?: string | null
}

export const HeroSection: React.FC<{ data?: HeroData | null }> = ({ data }) => {
  const bgUrl = data?.backgroundImageUrl || '/images/djg/hero_luxury_mansion.webp'
  const headline = data?.headline || 'Liberdade que mora na escolha.'
  const headlineSecondary =
    data?.headlineSecondary ||
    'Viva a sua vida e deixe a materialização do seu projeto com a DJG.'
  const subtitle =
    data?.subtitle ||
    'Arquitetura autoral executada com rigor milimétrico, presença dos diretores no canteiro e controle financeiro transparente.'
  const stat1Value = data?.stat1Value || '14 Anos'
  const stat1Label = data?.stat1Label || 'Solidez em Engenharia'
  const stat2Value = data?.stat2Value || '100%'
  const stat2Label = data?.stat2Label || 'Fidelidade ao Prazo'

  return (
    <section className="relative min-h-[92vh] flex items-end justify-start overflow-hidden bg-[#0c0d10] pt-28 sm:pt-36 pb-16 lg:pb-24">
      {/* Background Luxury Architectural Photo with Sober Gradient Veil */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgUrl}
          alt="Residência Alto Padrão DJG — Arquitetura Contemporânea"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transition-transform duration-700 ease-out"
        />
        {/* Gradiente sóbrio: transição limpa para grafite profundo sem saturações artificiais */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d10] via-[#0c0d10]/70 to-black/40 pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
        {/* Headline sóbria, elegante e sem artifícios de cor isolada */}
        <div className="max-w-4xl flex flex-col gap-4">
          <h1 className="font-headline text-4xl sm:text-5xl lg:text-7xl font-medium text-white tracking-tight leading-[1.08]">
            {headline}{' '}
            <span className="text-white/60 font-light">{headlineSecondary}</span>
          </h1>
          <p className="text-neutral-400 text-base sm:text-lg lg:text-xl max-w-2xl font-light leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Linha de Indicadores e CTA sóbria */}
        <div className="flex flex-col gap-6">
          <Separator className="bg-white/10" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-8 lg:gap-12">
              <div className="flex flex-col">
                <span className="font-headline text-3xl lg:text-4xl font-semibold text-white tabular-nums">
                  {stat1Value}
                </span>
                <span className="text-xs uppercase tracking-wider text-neutral-400">
                  {stat1Label}
                </span>
              </div>
              <Separator orientation="vertical" className="h-10 bg-white/10" />
              <div className="flex flex-col">
                <span className="font-headline text-3xl lg:text-4xl font-semibold text-white tabular-nums">
                  {stat2Value}
                </span>
                <span className="text-xs uppercase tracking-wider text-neutral-400">
                  {stat2Label}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-none h-11 px-6 bg-white hover:bg-neutral-200 text-[#0c0d10] text-xs font-semibold uppercase tracking-wider focus-visible:ring-2 focus-visible:ring-white"
              >
                <a href="#obras">
                  <span>Explorar Obras</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-none h-11 px-6 border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white hover:text-white text-xs font-semibold uppercase tracking-wider"
              >
                <a href="#analise">
                  <span>Falar com Diretoria</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
