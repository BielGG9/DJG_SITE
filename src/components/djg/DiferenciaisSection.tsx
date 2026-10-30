'use client'

import React from 'react'
import { Wallet, HardHat, Compass } from 'lucide-react'

export const DiferenciaisSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0c2340] text-white py-12 border-b border-white/10" id="diferenciais">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 hover:border-[#ea580c]/50 transition-all">
            <span className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#ea580c]/15 text-[#ea580c]">
              <Wallet className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="text-[0.65rem] uppercase tracking-widest text-[#fedeb2] font-semibold">
                Pilar 01
              </span>
              <span className="font-headline text-lg font-semibold text-white">
                Previsibilidade Financeira
              </span>
              <span className="text-xs text-white/60">
                Curva ABC rigorosa e sem custos imprevistos.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 hover:border-[#00b4d8]/50 transition-all">
            <span className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#00b4d8]/15 text-[#00b4d8]">
              <HardHat className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="text-[0.65rem] uppercase tracking-widest text-[#00b4d8] font-semibold">
                Pilar 02
              </span>
              <span className="font-headline text-lg font-semibold text-white">
                Diretoria no Canteiro
              </span>
              <span className="text-xs text-white/60">
                Engenheiros sócios em vistoria e gestão direta diária.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-white/5 border border-white/10 hover:border-[#fedeb2]/50 transition-all">
            <span className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#fedeb2]/15 text-[#fedeb2]">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="text-[0.65rem] uppercase tracking-widest text-[#fedeb2] font-semibold">
                Pilar 03
              </span>
              <span className="font-headline text-lg font-semibold text-white">
                Fidelidade Autoral
              </span>
              <span className="text-xs text-white/60">
                Execução minuciosa e fiel ao projeto arquitetônico 3D.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
