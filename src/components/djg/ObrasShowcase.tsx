'use client'

import React from 'react'
import Image from 'next/image'
import { ArrowUpRight, BookOpen } from 'lucide-react'

export const ObrasShowcase: React.FC = () => {
  const obrasEntregues = [
    {
      id: 'alphaville-1',
      title: 'Residência Alphaville 1',
      location: 'Alphaville 1',
      metragem: '850 m²',
      conceito: 'Concreto Aparente & Madeira Nobre',
      image: '/images/stitch/hero_residencia.png',
    },
    {
      id: 'villa-orla-14',
      title: 'Villa Orla 14',
      location: 'Orla 14',
      metragem: '1.100 m²',
      conceito: 'Piscina em Balanço & Vista Lago',
      image: '/images/stitch/villa_orla14.png',
    },
    {
      id: 'alphaville-2',
      title: 'Mansão Alphaville 2',
      location: 'Alphaville 2',
      metragem: '920 m²',
      conceito: 'Linhas Contemporâneas Puras',
      image: '/images/stitch/mansao_alphaville2.png',
    },
    {
      id: 'aldeia-do-sol',
      title: 'Residencial Aldeia do Sol',
      location: 'Aldeia do Sol',
      metragem: '780 m²',
      conceito: 'Pé-Direito Duplo 7m Integrado',
      image: '/images/stitch/aldeia_do_sol.png',
    },
    {
      id: 'polinesia',
      title: 'Residência Polinésia',
      location: 'Polinésia',
      metragem: '650 m²',
      conceito: 'Conceito Resort Privativo',
      image: '/images/stitch/canteiro_diretoria.png',
    },
    {
      id: 'mirante',
      title: 'Mansão Mirante',
      location: 'Alphaville Mirante',
      metragem: '1.050 m²',
      conceito: 'Estrutura Metálica & Vidro',
      image: '/images/stitch/hero_residencia.png',
    },
  ]

  const canteirosAtivos = [
    {
      nome: 'Casa AG',
      condominio: 'Alphaville',
      fase: 'Estrutura',
      progresso: 62,
      progressoCor: 'bg-[#00b4d8]',
      badgeCor: 'bg-[#00b4d8] text-black',
      image: '/images/stitch/hero_residencia.png',
    },
    {
      nome: 'Casa MG',
      condominio: 'Aldeia do Sol',
      fase: 'Acabamento',
      progresso: 88,
      progressoCor: 'bg-[#ea580c]',
      badgeCor: 'bg-[#ea580c] text-white',
      image: '/images/stitch/aldeia_do_sol.png',
    },
    {
      nome: 'Casa MJ&G',
      condominio: 'Orla 14',
      fase: 'Fundação',
      progresso: 25,
      progressoCor: 'bg-[#00b4d8]',
      badgeCor: 'bg-[#00b4d8] text-black',
      image: '/images/stitch/villa_orla14.png',
    },
    {
      nome: 'Casa F&C',
      condominio: 'Alphaville 2',
      fase: 'Cobertura',
      progresso: 50,
      progressoCor: 'bg-[#00b4d8]',
      badgeCor: 'bg-[#00b4d8] text-black',
      image: '/images/stitch/mansao_alphaville2.png',
    },
  ]

  return (
    <>
      {/* 1. OBRAS ENTREGUES: GALERIA ARQUITETÔNICA EDITORIAL (Superfície Alabaster) */}
      <section className="w-full bg-[#fcf9f3] text-[#1c1c18] py-24" id="obras">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
          {/* Header Section: Minimal & Editorial */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#1c1c18]/10">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#ea580c] font-semibold">
                Galeria de Obras Entregues
              </span>
              <h2 className="font-headline text-3xl sm:text-5xl font-semibold tracking-tight text-[#1c1c18] mt-2">
                Residências Monumentais
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider uppercase text-[#1c1c18]/60">
              <span>Alphaville</span>
              <span aria-hidden="true">•</span>
              <span>Orla 14</span>
              <span aria-hidden="true">•</span>
              <span>Aldeia do Sol</span>
              <span aria-hidden="true">•</span>
              <span>Polinésia</span>
            </div>
          </div>

          {/* High-Impact Visual Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {obrasEntregues.map((obra) => (
              <a
                key={obra.id}
                href="#analise"
                className="group relative overflow-hidden bg-[#071526] h-[380px] cursor-pointer border border-black/10 hover:border-[#ea580c]/60 transition-all duration-300 block focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:ring-offset-2"
              >
                <Image
                  src={obra.image}
                  alt={obra.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-5 left-5 z-10">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-semibold tracking-widest uppercase border border-white/20">
                    {obra.location}
                  </span>
                </div>
                <div className="absolute top-5 right-5 z-10">
                  <span className="px-2.5 py-1 bg-[#ea580c] text-white text-xs font-bold tracking-wider uppercase tabular-nums">
                    {obra.metragem}
                  </span>
                </div>

                {/* Bottom Card Title & Concepts */}
                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-xl font-semibold text-white tracking-tight group-hover:text-[#fedeb2] transition-colors">
                      {obra.title}
                    </h3>
                    <span className="text-xs uppercase tracking-widest text-[#00b4d8] font-medium mt-1 inline-block">
                      {obra.conceito}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#ea580c] group-hover:border-[#ea580c] transition-all shrink-0"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Bottom Action Button */}
          <div className="flex justify-center pt-4">
            <a
              href="#analise"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#071526] hover:bg-[#0c2340] text-white text-xs font-semibold uppercase tracking-wider transition-all focus-visible:ring-2 focus-visible:ring-[#ea580c] focus-visible:ring-offset-2"
            >
              <BookOpen className="w-4 h-4 text-[#ea580c]" aria-hidden="true" />
              <span>Solicitar Portfólio Completo em Alta Resolução</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. CANTEIROS ATIVOS (Live Progress Cards com Vistorias Auditadas) */}
      <section className="w-full bg-[#071526] text-white py-20 border-t border-b border-white/10" id="canteiros">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#ea580c] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-pulse" />
                Tempo Real // Canteiros Ativos
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-1">
                Engenharia em Execução
              </h2>
            </div>
            <span className="text-xs text-white/50 tracking-wider uppercase">
              Vistorias Auditadas Semanalmente pela Diretoria
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {canteirosAtivos.map((canteiro, idx) => (
              <div
                key={idx}
                className="bg-[#0c2340] border border-white/10 overflow-hidden group hover:border-[#00b4d8]/40 transition-colors"
              >
                <div className="h-48 relative overflow-hidden bg-black/40">
                  <Image
                    src={canteiro.image}
                    alt={`${canteiro.nome} em ${canteiro.condominio}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/70 backdrop-blur-sm text-[0.65rem] font-semibold uppercase text-white">
                    {canteiro.condominio}
                  </span>
                  <span
                    className={`absolute bottom-3 right-3 px-2 py-0.5 text-xs font-bold tabular-nums ${canteiro.badgeCor}`}
                  >
                    {canteiro.progresso}%
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-headline text-lg font-semibold text-white">
                      {canteiro.nome}
                    </span>
                    <span className="text-xs text-white/50">{canteiro.fase}</span>
                  </div>
                  <div
                    className="w-full h-1 bg-white/10 overflow-hidden"
                    role="progressbar"
                    aria-valuenow={canteiro.progresso}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progresso da obra ${canteiro.nome}: ${canteiro.progresso}%`}
                  >
                    <div
                      className={`h-full ${canteiro.progressoCor} transition-all duration-500`}
                      style={{ width: `${canteiro.progresso}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
