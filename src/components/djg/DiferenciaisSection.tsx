'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'

const pilares = [
  {
    eyebrow: 'Gestão & Custos',
    title: 'Previsibilidade Financeira',
    description:
      'Curva ABC detalhada, relatórios de medição quinzenais e gestão de insumos transparente, eliminando surpresas orçamentárias.',
    padding: 'py-6 md:py-4 md:pr-10',
  },
  {
    eyebrow: 'Presença Técnica',
    title: 'Diretoria no Canteiro',
    description:
      'Engenheiros sócios com acompanhamento diário da execução, garantindo alinhamento de cronograma e validação de cada etapa construtiva.',
    padding: 'py-6 md:py-4 md:px-10',
  },
  {
    eyebrow: 'Padrão Construtivo',
    title: 'Fidelidade Arquitetônica',
    description:
      'Execução fiel aos projetos executivos, estruturais e de interiores, com atenção minuciosa aos detalhes de acabamento e balanços.',
    padding: 'py-6 md:py-4 md:pl-10',
  },
]

export const DiferenciaisSection: React.FC = () => {
  return (
    <section
      className="w-full bg-[#0c0d10] text-[#f4f4f5] py-16 sm:py-20 border-b border-white/10"
      id="diferenciais"
    >
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {pilares.map((pilar) => (
            <div key={pilar.title} className={`${pilar.padding} flex flex-col gap-3`}>
              <Badge
                variant="outline"
                className="rounded-none border-transparent bg-transparent px-0 py-0 text-[11px] uppercase tracking-widest text-neutral-400 font-medium"
              >
                {pilar.eyebrow}
              </Badge>
              <h3 className="font-headline text-xl sm:text-2xl font-medium text-white tracking-tight">
                {pilar.title}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed font-light">
                {pilar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
