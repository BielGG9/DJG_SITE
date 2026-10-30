'use client'

import React from 'react'
import Image from 'next/image'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-end justify-start overflow-hidden bg-[#071526] pt-28 sm:pt-36 pb-16 lg:pb-24">
      {/* Background Luxury Architectural Photo with Gradient Veil */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/stitch/hero_residencia.png"
          alt="Residência Alto Padrão DJG"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 transform motion-safe:animate-pulse transition-transform duration-1000"
          style={{ animationDuration: '8s' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071526] via-[#071526]/60 to-[#071526]/30 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,180,216,0.15),transparent_60%)] pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/15 w-max">
          <span className="w-2 h-2 rounded-full bg-[#00b4d8] animate-ping motion-reduce:animate-none" />
          <span className="text-xs uppercase tracking-widest text-[#00b4d8] font-semibold">
            Condomínios Fechados de Alto Padrão
          </span>
        </div>

        {/* Minimal Monumental Headline */}
        <div className="max-w-4xl flex flex-col gap-4">
          <h1 className="font-headline text-4xl sm:text-5xl lg:text-7xl font-semibold text-white tracking-tight leading-[1.08]">
            Liberdade que mora na escolha. Viva a sua vida e deixe a{' '}
            <span className="text-[#fedeb2] font-normal italic">materialização do seu sonho</span>{' '}
            com a DJG.
          </h1>
          <p className="text-white/80 text-base sm:text-lg lg:text-xl max-w-2xl font-light">
            Arquitetura autoral executada com rigor milimétrico, diretoria presente no canteiro e previsibilidade financeira absoluta.
          </p>
        </div>

        {/* Metrics & Quick CTA Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t border-white/15">
          <div className="flex items-center gap-8 lg:gap-12">
            <div className="flex flex-col">
              <span className="font-headline text-3xl lg:text-4xl font-bold text-[#ea580c] tabular-nums">
                14 Anos
              </span>
              <span className="text-xs uppercase tracking-wider text-white/60">
                De Tradição & Solidez
              </span>
            </div>
            <div className="w-px h-10 bg-white/15" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-headline text-3xl lg:text-4xl font-bold text-[#00b4d8] tabular-nums">
                100%
              </span>
              <span className="text-xs uppercase tracking-wider text-white/60">
                No Prazo Contratual
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider transition-all border border-white/15 focus-visible:ring-2 focus-visible:ring-white"
              href="#obras"
            >
              <span>Explorar Obras</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
