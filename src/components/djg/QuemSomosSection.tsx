'use client'

import React from 'react'
import Image from 'next/image'
import { Star, ShieldCheck, HardHat, Scale } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export const QuemSomosSection: React.FC = () => {
  const depoimentos = [
    {
      nome: 'Mariana & Carlos',
      condominio: 'Alphaville 2',
      iniciais: 'M',
      corAvatar: 'bg-[#071526]',
      texto:
        '“Haviam duas pessoas com índole e caráter admiráveis à frente de tudo. A gente se sentiu seguro e com a equipe presente do primeiro traço até a entrega das chaves.”',
      area: '850 m²',
    },
    {
      nome: 'Danilo Alencar',
      condominio: 'Aldeia do Sol',
      iniciais: 'D',
      corAvatar: 'bg-[#0c2340]',
      texto:
        '“Conhecemos a DJG via indicação do nosso arquiteto. A transparência na planilha orçamentária e o cumprimento rigoroso dos prazos nos deram a previsibilidade e paz necessárias.”',
      area: '780 m²',
    },
    {
      nome: 'Paulo & Fernanda',
      condominio: 'Alphaville 1',
      iniciais: 'P',
      corAvatar: 'bg-[#725b38]',
      texto:
        '“Previsibilidade impecável. Nossa obra trouxe a certeza de um investimento protegido, acabamento de altíssimo nível e engenheiros presentes no canteiro todos os dias.”',
      area: '920 m²',
    },
  ]

  return (
    <>
      {/* 1. DEPOIMENTOS: A Voz de Quem Constrói com a DJG (Superfície Alabaster) */}
      <section
        className="w-full bg-[#fcf9f3] text-[#1c1c18] py-20 border-b border-[#1c1c18]/10"
        id="depoimentos"
      >
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <Badge
                variant="outline"
                className="rounded-none border-transparent bg-transparent px-0 py-0 text-xs uppercase tracking-widest text-[#ea580c] font-semibold"
              >
                Depoimentos Reais
              </Badge>
              <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight text-[#1c1c18] mt-1">
                A Voz de Quem Constrói com a DJG
              </h2>
            </div>
            <div
              className="flex items-center gap-1 text-[#ea580c]"
              aria-label="Avaliação 5 estrelas"
            >
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current text-[#ea580c]" aria-hidden="true" />
              ))}
              <span className="text-xs font-bold text-[#1c1c18] ml-2">5.0 em Palmas - TO</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {depoimentos.map((dep, index) => (
              <Card
                key={index}
                className="rounded-none bg-white border-[#1c1c18]/10 text-[#1c1c18] flex flex-col justify-between shadow-sm hover:border-[#ea580c]/50 transition-colors"
              >
                <CardContent className="p-6 pb-4">
                  <p className="text-sm italic text-[#1c1c18]/85 leading-relaxed">{dep.texto}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex-col items-stretch gap-3">
                  <Separator className="bg-[#1c1c18]/10" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-9">
                        <AvatarFallback className={`${dep.corAvatar} text-white text-xs font-bold`}>
                          {dep.iniciais}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <span className="text-xs font-bold block text-[#1c1c18]">{dep.nome}</span>
                        <span className="text-[0.65rem] text-[#ea580c] uppercase font-semibold">
                          {dep.condominio}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="rounded-none border-transparent bg-transparent px-0 py-0 text-[11px] font-semibold text-[#1c1c18]/50 tabular-nums"
                    >
                      {dep.area}
                    </Badge>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 2. QUEM SOMOS: Manifesto Institucional & Engenharia de Família (Dark Navy) */}
      <section
        id="quem-somos"
        className="py-24 bg-[#071526] text-white border-t border-white/10 relative overflow-hidden"
      >
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Col: Imagem Autêntica dos Fundadores e Família */}
            <div className="lg:col-span-5 relative">
              <Card className="rounded-none relative border-white/15 bg-[#0c2340] text-white overflow-hidden shadow-2xl">
                <div className="relative h-80 sm:h-96 w-full">
                  <Image
                    src="/images/djg/fundadores_familia.png"
                    alt="Fundadores da DJG Engenharia e tradição construtiva em família"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c2340] via-transparent to-transparent pointer-events-none" />
                </div>

                <Separator className="bg-white/10" />
                <CardContent className="p-6 space-y-3 bg-[#0c2340]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-headline text-lg font-bold text-white">
                        DJG Engenharia
                      </h3>
                      <p className="text-xs text-[#ea580c]">
                        Tradição, Família &amp; Rigor Técnico
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="rounded-none px-2.5 py-1 text-[11px] font-semibold bg-[#ea580c]/20 text-[#ea580c] border-[#ea580c]/30"
                    >
                      Palmas - TO
                    </Badge>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Mais de uma década unindo o compromisso da palavra com a engenharia civil de
                    alto padrão.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Right Col: Narrativa e Pilares de Condução */}
            <div className="lg:col-span-7 space-y-6">
              <Badge
                variant="outline"
                className="rounded-none border-transparent bg-transparent px-0 py-0 text-xs uppercase tracking-widest text-[#ea580c] font-semibold"
              >
                Sobre a Construtora
              </Badge>

              <h2 className="font-headline text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-tight text-balance">
                Engenharia feita com a seriedade e o respeito que o seu lar exige
              </h2>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light">
                Para a <strong>DJG Engenharia</strong>, uma construção vai muito além de metros
                quadrados e cálculos estruturais. Trata-se da materialização de um projeto de vida e
                da proteção do seu patrimônio familiar.
              </p>

              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                Com sede em Palmas - TO, nosso modelo de gestão elimina o desgaste entre
                proprietário e canteiro. Planilhas orçamentárias abertas, compras eficientes e a
                presença contínua dos diretores engenheiros asseguram a entrega de cada detalhe com
                precisão e pontualidade.
              </p>

              <Separator className="bg-white/10" />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="rounded-none bg-white/5 border-white/10 text-white shadow-none">
                  <CardContent className="p-4">
                    <HardHat className="w-5 h-5 text-[#ea580c] mb-2" aria-hidden="true" />
                    <h4 className="font-headline text-sm font-semibold text-white">
                      Diretoria em Campo
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">
                      Sem intermediários. Você fala direto com quem responde tecnicamente pela sua
                      obra.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-none bg-white/5 border-white/10 text-white shadow-none">
                  <CardContent className="p-4">
                    <Scale className="w-5 h-5 text-[#ea580c] mb-2" aria-hidden="true" />
                    <h4 className="font-headline text-sm font-semibold text-white">
                      Custos Transparentes
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">
                      Curva ABC detalhada, sem custos ocultos e prestação de contas mensal auditada.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-none bg-white/5 border-white/10 text-white shadow-none">
                  <CardContent className="p-4">
                    <ShieldCheck className="w-5 h-5 text-[#ea580c] mb-2" aria-hidden="true" />
                    <h4 className="font-headline text-sm font-semibold text-white">
                      Conformidade ABNT
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">
                      Controle tecnológico do concreto e execução conforme normas técnicas mais
                      rigorosas.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
