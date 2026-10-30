'use client'

import React from 'react'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-djg-navy-dark via-djg-navy to-[#081b33] text-white pt-36 sm:pt-44 pb-20 lg:pt-48 lg:pb-32">
      {/* Background architectural grid ambient */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px]"></div>

      {/* Subtle light accents */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-djg-cyan/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-djg-orange/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Top pill badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-djg-cyan font-medium backdrop-blur-md">
              <span>Engenharia Civil, Obras e Reformas de Alto Padrão em Palmas - TO</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Do projeto à realidade:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-djg-cyan via-sky-200 to-white">
                Transformando ideias
              </span>{' '}
              em obras de alto padrão.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Você não precisa se desgastar gerenciando obras e empreiteiros. A <strong>DJG Engenharia</strong> assume a responsabilidade técnica e executiva completa do seu projeto, garantindo previsibilidade financeira e a presença dos diretores no canteiro.
            </p>

            {/* Feature bullets without icons */}
            <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-300 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                <span>Previsibilidade orçamentária rigorosa</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                <span>Acompanhamento direto da diretoria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                <span>Fidelidade integral ao projeto 3D</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                <span>Gestão inteligente de compras e insumos</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#orcamento"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-djg-orange to-amber-600 hover:from-amber-600 hover:to-djg-orange text-white font-semibold text-base shadow-xl shadow-orange-950/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Solicitar Análise de Projeto</span>
              </a>

              <a
                href="#obras"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-medium text-base backdrop-blur-md transition-all"
              >
                <span>Conhecer Nossas Obras</span>
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Blueprint Layout (Clean typography, no icons) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-transparent p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
                {/* Header of technical card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Padrão Construtivo DJG
                    </h3>
                    <p className="text-xs text-slate-400">Engenharia de Precisão</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Palmas - TO
                  </span>
                </div>

                {/* 3 Technical Metric Blocks without icons */}
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-djg-navy-dark/80 border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-white">Compatibilização Técnica</h4>
                      <span className="text-[11px] font-bold text-djg-cyan">01</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Cruzamento de projetos arquitetônico, estrutural e hidráulico para eliminar surpresas e retrabalho em obra.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-djg-navy-dark/80 border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-white">Cronograma Físico-Financeiro</h4>
                      <span className="text-[11px] font-bold text-djg-orange">02</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Planejamento estruturado por etapas. Total controle sobre cada desembolso e data de conclusão.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-djg-navy-dark/80 border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-white">Diretoria em Campo</h4>
                      <span className="text-[11px] font-bold text-emerald-400">03</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Acompanhamento diário e responsabilidade técnica direta, assegurando a qualidade de cada acabamento.
                    </p>
                  </div>
                </div>

                {/* Bottom quote note */}
                <div className="pt-2 text-center">
                  <p className="text-xs text-slate-400 italic">
                    &ldquo;Seriedade e compromisso do primeiro traço até a entrega das chaves.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
