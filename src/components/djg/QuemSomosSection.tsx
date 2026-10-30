'use client'

import React from 'react'

export const QuemSomosSection: React.FC = () => {
  return (
    <section id="quem-somos" className="py-24 bg-djg-navy-dark border-t border-white/10 relative overflow-hidden">
      {/* Decorative background ambient */}
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-djg-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Institutional Architecture Manifesto (No icons) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-7 sm:p-9 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="pb-4 border-b border-white/10">
                <h3 className="text-lg font-bold text-white">DJG Engenharia</h3>
                <p className="text-xs text-slate-400">Seriedade, Compromisso e Rigor Construtivo</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-djg-cyan">
                    Nossa Missão
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Tornar o processo de construção uma experiência segura, transparente e livre de estresse para os clientes em Palmas e região.
                  </p>
                </div>

                <div className="space-y-1 pt-3 border-t border-white/10">
                  <h4 className="text-sm font-bold text-djg-orange">
                    Nossa Filosofia
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Tratamos cada obra com o mesmo respeito e rigor com que construímos nossa própria casa. O seu patrimônio em mãos dedicadas.
                  </p>
                </div>

                <div className="space-y-1 pt-3 border-t border-white/10">
                  <h4 className="text-sm font-bold text-emerald-400">
                    Responsabilidade Técnica
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Presença ativa e contínua dos diretores nas decisões do canteiro, assegurando o cumprimento de normas da ABNT e qualidade final.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-bold uppercase tracking-wider text-djg-cyan">
              Sobre a DJG Engenharia
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Engenharia feita com a seriedade e o rigor que o seu investimento exige
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Para a <strong>DJG Engenharia</strong>, uma construção vai muito além do cálculo estrutural e da alvenaria. Trata-se da realização de um projeto de vida e da segurança do patrimônio familiar.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Com sede em Palmas - TO, atuamos com processos integrados de planejamento, compras e execução. Eliminar surpresas orçamentárias e manter o cliente informado com clareza em todas as etapas é a base da nossa reputação.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h4 className="text-sm font-bold text-white">
                  Atendimento Direto com os Donos
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sem intermediários. Você dialoga diretamente com os engenheiros responsáveis por conduzir a sua edificação.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h4 className="text-sm font-bold text-white">
                  Transparência de Custos
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Planilhas abertas, cotações com fornecedores homologados e prestação de contas organizada mês a mês.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
