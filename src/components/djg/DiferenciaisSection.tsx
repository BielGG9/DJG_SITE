'use client'

import React from 'react'

export const DiferenciaisSection: React.FC = () => {
  const cards = [
    {
      num: '01',
      badge: 'Comodidade Total',
      title: 'Você não gerencia a obra. Nós gerenciamos para você.',
      description:
        'Esqueça a rotina estressante de negociar diárias com prestadores, comprar cimento de última hora ou resolver imprevistos. Nossa equipe assume o controle operacional de ponta a ponta.',
      borderColor: 'border-djg-cyan/30',
      numColor: 'text-djg-cyan',
    },
    {
      num: '02',
      badge: 'Sem Surpresas',
      title: 'Previsibilidade Financeira Real',
      description:
        'Planejamento de custos detalhado antes de colocar o primeiro tijolo. Você sabe exatamente quanto vai investir em cada fase, sem sustos no fluxo de caixa nem desperdício de insumos.',
      borderColor: 'border-emerald-500/30',
      numColor: 'text-emerald-400',
    },
    {
      num: '03',
      badge: 'Acompanhamento Real',
      title: 'Diretores Presentes em Todas as Etapas',
      description:
        'Na DJG, o engenheiro responsável não visita a sua obra esporadicamente: nós estamos com presença física e ativa no canteiro, assegurando conformidade de projeto e acabamento impecável.',
      borderColor: 'border-djg-orange/30',
      numColor: 'text-djg-orange',
    },
    {
      num: '04',
      badge: 'Alta Fidelidade',
      title: 'Do Render 3D à Entrega da Chave',
      description:
        'Respeito absoluto ao projeto arquitetônico contratado. Esquadrias, iluminação, revestimentos e volumetria executados para que a sua casa real seja exatamente como você sonhou.',
      borderColor: 'border-blue-500/30',
      numColor: 'text-sky-400',
    },
  ]

  return (
    <section className="py-20 bg-slate-900/60 border-y border-white/5 relative">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-djg-cyan">
            Por que escolher a DJG Engenharia
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Construir a sua casa não precisa ser uma experiência desgastante
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Combinamos rigor técnico de engenharia civil com o cuidado e a transparência que a realização do seu lar exige.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 bg-djg-navy/70 border ${card.borderColor} backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-2xl font-black ${card.numColor} tracking-tight`}>
                    {card.num}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">
                  {card.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
