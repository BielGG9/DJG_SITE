'use client'

import React from 'react'

export const DepoimentosSection: React.FC = () => {
  return (
    <section className="w-full bg-[#fcf9f3] text-[#1c1c18] py-20" id="depoimentos">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#ea580c] font-semibold">
              Depoimentos
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold tracking-tight text-[#1c1c18] mt-1">
              A Voz de Quem Constrói com a DJG
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Mariana */}
          <div className="p-6 bg-white border border-[#1c1c18]/10 flex flex-col justify-between gap-6 shadow-sm hover:border-[#ea580c]/50 transition-colors">
            <p className="text-sm italic text-[#1c1c18]/80 leading-relaxed">
              “Haviam duas pessoas com índole e caráter admiráveis. A gente se sentiu seguro e com a equipe presente do início ao fim.”
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-[#1c1c18]/5">
              <span className="w-8 h-8 rounded-full bg-[#071526] text-white flex items-center justify-center text-xs font-bold" aria-hidden="true">
                M
              </span>
              <div>
                <span className="text-xs font-bold block">Mariana</span>
                <span className="text-[0.65rem] text-[#ea580c] uppercase font-semibold">
                  Alphaville 2
                </span>
              </div>
            </div>
          </div>

          {/* Danilo */}
          <div className="p-6 bg-white border border-[#1c1c18]/10 flex flex-col justify-between gap-6 shadow-sm hover:border-[#00b4d8]/50 transition-colors">
            <p className="text-sm italic text-[#1c1c18]/80 leading-relaxed">
              “Conhecemos a DJG via nosso arquiteto. A transparência na planilha orçamentária nos deu a previsibilidade e paz necessárias.”
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-[#1c1c18]/5">
              <span className="w-8 h-8 rounded-full bg-[#0c2340] text-white flex items-center justify-center text-xs font-bold" aria-hidden="true">
                D
              </span>
              <div>
                <span className="text-xs font-bold block">Danilo</span>
                <span className="text-[0.65rem] text-[#00b4d8] uppercase font-semibold">
                  Aldeia do Sol
                </span>
              </div>
            </div>
          </div>

          {/* Paulo */}
          <div className="p-6 bg-white border border-[#1c1c18]/10 flex flex-col justify-between gap-6 shadow-sm hover:border-[#725b38]/50 transition-colors">
            <p className="text-sm italic text-[#1c1c18]/80 leading-relaxed">
              “Previsibilidade impecável. Nossa obra trouxe a certeza de um investimento protegido e acabamento de altíssimo nível.”
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-[#1c1c18]/5">
              <span className="w-8 h-8 rounded-full bg-[#725b38] text-white flex items-center justify-center text-xs font-bold" aria-hidden="true">
                P
              </span>
              <div>
                <span className="text-xs font-bold block">Paulo</span>
                <span className="text-[0.65rem] text-[#725b38] uppercase font-semibold">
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
