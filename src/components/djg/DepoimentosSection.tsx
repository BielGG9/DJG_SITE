'use client'

import React from 'react'

export const DepoimentosSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0c0d10] text-[#f4f4f5] py-20 border-b border-white/10" id="depoimentos">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
              Depoimentos de Proprietários
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl font-medium tracking-tight text-white mt-1">
              A Voz de Quem Constrói com a DJG
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mariana */}
          <div className="p-6 bg-[#14171d] border border-white/10 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors">
            <p className="text-sm italic text-neutral-300 leading-relaxed font-light">
              “Haviam dois engenheiros com índole e compromisso admiráveis. A gente se sentiu seguro e com a diretoria presente do início ao fim.”
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <span className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center text-xs font-medium" aria-hidden="true">
                M
              </span>
              <div>
                <span className="text-xs font-medium text-white block">Mariana</span>
                <span className="text-[0.65rem] text-neutral-400 uppercase font-medium tracking-wider">
                  Alphaville 2
                </span>
              </div>
            </div>
          </div>

          {/* Danilo */}
          <div className="p-6 bg-[#14171d] border border-white/10 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors">
            <p className="text-sm italic text-neutral-300 leading-relaxed font-light">
              “Conhecemos a DJG via nosso arquiteto. A transparência na planilha orçamentária nos deu a previsibilidade e tranquilidade necessárias.”
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <span className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center text-xs font-medium" aria-hidden="true">
                D
              </span>
              <div>
                <span className="text-xs font-medium text-white block">Danilo</span>
                <span className="text-[0.65rem] text-neutral-400 uppercase font-medium tracking-wider">
                  Aldeia do Sol
                </span>
              </div>
            </div>
          </div>

          {/* Paulo */}
          <div className="p-6 bg-[#14171d] border border-white/10 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors">
            <p className="text-sm italic text-neutral-300 leading-relaxed font-light">
              “Previsibilidade impecável. Nossa obra trouxe a certeza de um investimento protegido e acabamento de altíssimo nível.”
            </p>
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <span className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center text-xs font-medium" aria-hidden="true">
                P
              </span>
              <div>
                <span className="text-xs font-medium text-white block">Paulo</span>
                <span className="text-[0.65rem] text-neutral-400 uppercase font-medium tracking-wider">
                  Alphaville 1
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
