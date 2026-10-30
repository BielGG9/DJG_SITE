'use client'

import React from 'react'

export const ObrasShowcase: React.FC = () => {
  const obras = [
    {
      id: 'casa-ce',
      title: 'Casa C&E',
      type: 'Residência Unifamiliar de Alto Padrão',
      location: 'Palmas - TO',
      status: 'Execução e Conclusão DJG',
      metragem: 'Sobrado Contemporâneo',
      description:
        'Projeto imponente com fachada clean, amplos panos de vidro, pé-direito duplo social, esquadrias com isolamento acústico e garagem para 2 veículos.',
      highlights: [
        'Execução estrutural e acabamentos nobres',
        'Fachada contemporânea com pele de vidro',
        'Integração total entre área gourmet e living',
        'Compatibilização completa de elétrica e hidrossanitário',
      ],
    },
    {
      id: 'casa-al',
      title: 'Casa AL',
      type: 'Residência Contemporânea',
      location: 'Palmas - TO',
      status: 'Execução e Conclusão DJG',
      metragem: 'Residencial Térreo / Mezanino',
      description:
        'Residência sofisticada com linhas retas, pórtico monumental, volumetria moderna e aproveitamento inteligente de luz e ventilação natural.',
      highlights: [
        'Padrão construtivo e alvenaria estruturada',
        'Área social com pé-direito imponente',
        'Execução dentro do cronograma físico-financeiro',
        'Eficiência térmica adequada ao clima de Palmas',
      ],
    },
  ]

  return (
    <section id="obras" className="py-24 bg-djg-navy relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-djg-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-djg-cyan">
              Portfólio de Obras
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Projetos que se tornaram realidade com a assinatura DJG
            </h2>
            <p className="text-slate-300 text-base">
              Acompanhe os padrões construtivos executados por nossa equipe em Palmas. Da fundação aos acabamentos nobres, cada detalhe é conduzido com rigor técnico.
            </p>
          </div>

          <a
            href="#orcamento"
            className="inline-flex items-center self-start md:self-auto text-sm font-semibold text-djg-cyan hover:text-white transition-colors"
          >
            Consultar viabilidade da sua obra →
          </a>
        </div>

        {/* Obras Grid without icons */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {obras.map((obra) => (
            <div
              key={obra.id}
              className="group rounded-3xl overflow-hidden bg-djg-navy-dark border border-white/10 hover:border-djg-cyan/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div className="p-7 sm:p-9 space-y-6">
                {/* Top architectural badge */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-djg-orange uppercase tracking-wider">
                      {obra.metragem}
                    </span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-djg-cyan transition-colors mt-0.5">
                      {obra.title}
                    </h3>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-djg-cyan/10 text-djg-cyan border border-djg-cyan/20">
                    {obra.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{obra.location}</span>
                  <span className="text-white/20">•</span>
                  <span>{obra.type}</span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {obra.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2.5 pt-5 border-t border-white/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Destaques Construtivos:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {obra.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan mt-1.5 flex-shrink-0"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 bg-white/[0.02] border-t border-white/10">
                <a
                  href="#orcamento"
                  className="w-full inline-flex items-center justify-center py-3 px-5 rounded-xl bg-white/[0.05] hover:bg-djg-orange text-white text-sm font-semibold border border-white/10 hover:border-transparent transition-all"
                >
                  <span>Solicitar proposta para padrão similar</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
