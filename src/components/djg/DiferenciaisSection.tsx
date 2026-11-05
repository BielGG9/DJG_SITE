'use client'

import React from 'react'

export const DiferenciaisSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0c0d10] text-[#f4f4f5] py-16 sm:py-20 border-b border-white/10" id="diferenciais">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {/* Pilar 01 */}
          <div className="py-6 md:py-4 md:pr-10 flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium">
              Gestão & Custos
            </span>
            <h3 className="font-headline text-xl sm:text-2xl font-medium text-white tracking-tight">
              Previsibilidade Financeira
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              Curva ABC detalhada, relatórios de medição quinzenais e gestão de insumos transparente, eliminando surpresas orçamentárias.
            </p>
          </div>

          {/* Pilar 02 */}
          <div className="py-6 md:py-4 md:px-10 flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium">
              Presença Técnica
            </span>
            <h3 className="font-headline text-xl sm:text-2xl font-medium text-white tracking-tight">
              Diretoria no Canteiro
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              Engenheiros sócios com acompanhamento diário da execução, garantindo alinhamento de cronograma e validação de cada etapa construtiva.
            </p>
          </div>

          {/* Pilar 03 */}
          <div className="py-6 md:py-4 md:pl-10 flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium">
              Padrão Construtivo
            </span>
            <h3 className="font-headline text-xl sm:text-2xl font-medium text-white tracking-tight">
              Fidelidade Arquitetônica
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              Execução fiel aos projetos executivos, estruturais e de interiores, com atenção minuciosa aos detalhes de acabamento e balanços.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
