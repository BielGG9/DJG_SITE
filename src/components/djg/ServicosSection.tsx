'use client'

import React from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export const ServicosSection: React.FC = () => {
  const servicos = [
    {
      num: '01',
      title: 'Construção Residencial de Alto Padrão',
      subtitle: 'Da fundação à entrega das chaves',
      desc: 'Execução completa do seu imóvel com os mais elevados padrões construtivos, controle tecnológico de materiais e acompanhamento diário dos engenheiros.',
      itens: [
        'Casas térreas e sobrados contemporâneos em condomínios fechados',
        'Controle minucioso de cronograma físico-financeiro e insumos',
        'Acabamentos refinados, esquadrias especiais e pé-direito duplo',
      ],
    },
    {
      num: '02',
      title: 'Reformas e Soluções Inteligentes',
      subtitle: 'Modernização e valorização patrimonial',
      desc: 'Reformas residenciais e corporativas planejadas para eliminar transtornos, otimizar custos e entregar resultados funcionais e sofisticados.',
      itens: [
        'Retrofit e readequação de layouts arquitetônicos',
        'Substituição completa de revestimentos, pisos e iluminação técnica',
        'Reforços estruturais e ampliação de áreas gourmet e living',
      ],
    },
    {
      num: '03',
      title: 'Gestão e Planejamento Físico-Financeiro',
      subtitle: 'Previsibilidade orçamentária rigorosa',
      desc: 'Mapeamento detalhado de cada aquisição, cotação estratégica com fornecedores parceiros homologados e relatórios transparentes de evolução.',
      itens: [
        'Curva ABC e fluxo financeiro programado por etapa',
        'Negociação direta com fornecedores para máxima economia de insumos',
        'Relatórios periódicos de avanço fotográfico e financeiro',
      ],
    },
    {
      num: '04',
      title: 'Compatibilização de Projetos de Engenharia',
      subtitle: 'Zero retrabalho no canteiro de obras',
      desc: 'Análise técnica cruzada entre projetos arquitetônicos, estruturais, elétricos e hidrossanitários para eliminar interferências antes da alvenaria.',
      itens: [
        'Detecção antecipada de conflitos entre vigas e tubulações',
        'Economia direta de material e eliminação de desperdício em obra',
        'Maior segurança estrutural e durabilidade para a edificação',
      ],
    },
  ]

  return (
    <section
      id="servicos"
      className="py-24 bg-[#071526] text-white border-t border-white/10 relative"
    >
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge
            variant="outline"
            className="rounded-none border-transparent bg-transparent px-0 py-0 text-xs uppercase tracking-widest text-[#ea580c] font-semibold"
          >
            Soluções de Engenharia
          </Badge>
          <h2 className="font-headline text-3xl sm:text-5xl font-semibold text-white tracking-tight text-balance">
            Tudo o que a sua edificação precisa, em um único parceiro responsável
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-light leading-relaxed">
            Da concepção do planejamento estrutural até o último detalhe do acabamento nobre,
            garantimos rigor técnico e tranquilidade executiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicos.map((servico, index) => (
            <Card
              key={index}
              className="rounded-none p-8 bg-[#0c2340] border-white/10 hover:border-[#ea580c]/50 text-white transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <CardHeader className="p-0 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-headline text-3xl sm:text-4xl font-bold text-[#ea580c] tabular-nums">
                      {servico.num}
                    </span>
                    <Badge
                      variant="outline"
                      className="rounded-none border-transparent bg-transparent px-0 py-0 text-[11px] font-semibold text-white/60 uppercase tracking-wider"
                    >
                      {servico.subtitle}
                    </Badge>
                  </div>
                  <CardTitle className="font-headline text-2xl font-bold text-white">
                    {servico.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0">
                  <p className="text-sm text-white/70 leading-relaxed mb-6 font-light">
                    {servico.desc}
                  </p>
                  <Separator className="bg-white/10 mb-4" />
                  <div className="space-y-3">
                    {servico.itens.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80"
                      >
                        <Check
                          className="w-4 h-4 text-[#ea580c] flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="p-0 pt-6 mt-6 flex-col items-start gap-6">
                <Separator className="bg-white/10" />
                <Button
                  asChild
                  variant="link"
                  size="clear"
                  className="text-xs font-semibold uppercase tracking-wider text-[#ea580c] hover:text-white hover:no-underline gap-2"
                >
                  <a href="#analise">
                    <span>Consultar viabilidade deste serviço</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
