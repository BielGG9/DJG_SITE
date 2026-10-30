'use client'

import React from 'react'

export const ServicosSection: React.FC = () => {
  const servicos = [
    {
      num: '01',
      title: 'Construção Residencial de Alto Padrão',
      subtitle: 'Da fundação à entrega das chaves',
      desc: 'Execução completa do seu imóvel com os mais elevados padrões de qualidade, controle tecnológico de materiais e acompanhamento diário.',
      itens: [
        'Casas térreas e sobrados contemporâneos',
        'Controle minucioso de cronograma e custos',
        'Acabamentos refinados e instalações especiais',
      ],
    },
    {
      num: '02',
      title: 'Reformas e Soluções Inteligentes',
      subtitle: 'Modernização e valorização do seu imóvel',
      desc: 'Reformas residenciais e comerciais planejadas para minimizar transtornos, otimizar custos e entregar resultados funcionais e sofisticados.',
      itens: [
        'Retrofit e readequação de layouts',
        'Troca completa de revestimentos e iluminação',
        'Reforços estruturais e ampliação de ambientes',
      ],
    },
    {
      num: '03',
      title: 'Gestão e Planejamento Físico-Financeiro',
      subtitle: 'Previsibilidade orçamentária rigorosa',
      desc: 'Mapeamento detalhado de cada compra, cotação estratégica com fornecedores parceiros e relatórios transparentes de evolução da obra.',
      itens: [
        'Curva ABC e fluxo financeiro programado',
        'Negociação direta com fornecedores para economia',
        'Relatórios periódicos de avanço fotográfico e financeiro',
      ],
    },
    {
      num: '04',
      title: 'Compatibilização de Projetos de Engenharia',
      subtitle: 'Zero retrabalho no canteiro de obras',
      desc: 'Análise técnica cruzada entre projetos arquitetônicos, estruturais, elétricos e hidrossanitários para eliminar interferências antes da execução.',
      itens: [
        'Detecção antecipada de conflitos de tubulações',
        'Economia de material e eliminação de quebra-quebra',
        'Maior segurança e durabilidade para a edificação',
      ],
    },
  ]

  return (
    <section id="servicos" className="py-24 bg-gradient-to-b from-[#081b33] via-djg-navy to-djg-navy-dark relative">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-djg-cyan">
            Soluções Completas de Engenharia
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tudo o que a sua obra precisa, em um único parceiro de confiança
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Da concepção do projeto estrutural até o último detalhe do acabamento, garantimos competência técnica e tranquilidade para você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicos.map((servico, index) => (
            <div
              key={index}
              className="rounded-2xl p-8 bg-djg-navy-dark/90 border border-white/10 hover:border-djg-cyan/40 transition-all duration-300 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black text-djg-cyan">
                    {servico.num}
                  </span>
                  <span className="text-xs font-semibold text-djg-orange uppercase tracking-wider">
                    {servico.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {servico.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {servico.desc}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  {servico.itens.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <a
                  href="#orcamento"
                  className="inline-flex items-center text-sm font-semibold text-djg-cyan hover:text-white transition-colors"
                >
                  Consultar viabilidade deste serviço →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
