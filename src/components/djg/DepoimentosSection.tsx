'use client'

import React from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export interface DepoimentoItem {
  nome: string
  iniciais: string
  condominio: string
  texto: string
  fotoUrl?: string | null
}

const defaultDepoimentos: DepoimentoItem[] = [
  {
    nome: 'Mariana',
    iniciais: 'M',
    condominio: 'Alphaville 2',
    texto:
      '“Haviam dois engenheiros com índole e compromisso admiráveis. A gente se sentiu seguro e com a diretoria presente do início ao fim.”',
  },
  {
    nome: 'Danilo',
    iniciais: 'D',
    condominio: 'Aldeia do Sol',
    texto:
      '“Conhecemos a DJG via nosso arquiteto. A transparência na planilha orçamentária nos deu a previsibilidade e tranquilidade necessárias.”',
  },
  {
    nome: 'Paulo',
    iniciais: 'P',
    condominio: 'Alphaville 1',
    texto:
      '“Previsibilidade impecável. Nossa obra trouxe a certeza de um investimento protegido e acabamento de altíssimo nível.”',
  },
]

export const DepoimentosSection: React.FC<{ depoimentosFromCMS?: DepoimentoItem[] }> = ({
  depoimentosFromCMS,
}) => {
  const depoimentos =
    depoimentosFromCMS && depoimentosFromCMS.length > 0 ? depoimentosFromCMS : defaultDepoimentos

  return (
    <section
      className="w-full bg-[#0c0d10] text-[#f4f4f5] py-20 border-b border-white/10"
      id="depoimentos"
    >
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
        <div className="flex items-center justify-between">
          <div>
            <Badge
              variant="outline"
              className="rounded-none border-transparent bg-transparent px-0 py-0 text-xs uppercase tracking-widest text-neutral-400 font-medium"
            >
              Depoimentos de Proprietários
            </Badge>
            <h2 className="font-headline text-2xl sm:text-4xl font-medium tracking-tight text-white mt-1">
              A Voz de Quem Constrói com a DJG
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {depoimentos.map((dep, idx) => (
            <Card
              key={`${dep.nome}-${idx}`}
              className="rounded-none bg-[#14171d] border-white/10 text-[#f4f4f5] flex flex-col justify-between hover:border-white/25 transition-colors shadow-none"
            >
              <CardContent className="p-6 pb-4">
                <p className="text-sm italic text-neutral-300 leading-relaxed font-light">
                  {dep.texto}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex-col items-stretch gap-3">
                <Separator className="bg-white/10" />
                <div className="flex items-center gap-3">
                  <Avatar className="size-8">
                    {dep.fotoUrl && <AvatarImage src={dep.fotoUrl} alt={dep.nome} />}
                    <AvatarFallback className="bg-white/10 text-white text-xs font-medium">
                      {dep.iniciais}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <span className="text-xs font-medium text-white block">{dep.nome}</span>
                    <span className="text-[0.65rem] text-neutral-400 uppercase font-medium tracking-wider">
                      {dep.condominio}
                    </span>
                  </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
