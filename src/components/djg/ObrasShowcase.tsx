'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight,
  BookOpen,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Layers,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'

export interface ObraPhoto {
  url: string
  title: string
  subtitle: string
}

export interface ObraItem {
  id: string
  title: string
  location: string
  metragem: string
  conceito: string
  coverImage: string
  descricao: string
  photos: ObraPhoto[]
}

export const ObrasShowcase: React.FC = () => {
  const [selectedObraIndex, setSelectedObraIndex] = useState<number | null>(null)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number>(0)

  const obrasEntregues: ObraItem[] = [
    {
      id: 'villa-orla-14',
      title: 'Villa Orla 14',
      location: 'Orla 14',
      metragem: '1.100 m²',
      conceito: 'Piscina em Balanço & Vista Lago',
      coverImage: '/images/stitch/villa_orla14.webp',
      descricao:
        'Projeto escultural debruçado sobre o lago de Palmas com esquadrias minimalistas do chão ao teto, deck panorâmico em cumaru e balanços estruturais arrojados.',
      photos: [
        {
          url: '/images/stitch/villa_orla14.webp',
          title: 'Fachada Monumental e Piscina em Balanço',
          subtitle: 'Volumetria arrojada com integração direta ao espelho do lago',
        },
        {
          url: '/images/djg/hero_luxury_mansion.webp',
          title: 'Deck Gourmet & Iluminação Cênica ao Entardecer',
          subtitle: 'Forro ripado em madeira freijó nobre e piscina de borda infinita',
        },
        {
          url: '/images/stitch/mansao_alphaville2.webp',
          title: 'Living Social com Pé-Direito Duplo',
          subtitle: 'Grandes panos de vidro do chão ao teto e ventilação cruzada',
        },
        {
          url: '/images/stitch/hero_residencia.webp',
          title: 'Vista Noturna & Esquadrias Minimalistas',
          subtitle: 'Conceito arquitetônico iluminado revelando espaços sociais integrados',
        },
      ],
    },
    {
      id: 'alphaville-1',
      title: 'Residência Alphaville 1',
      location: 'Alphaville 1',
      metragem: '850 m²',
      conceito: 'Concreto Aparente & Madeira Nobre',
      coverImage: '/images/djg/hero_luxury_mansion.webp',
      descricao:
        'Residência contemporânea com balanços de concreto maciço, brises de madeira natural e integração total entre o living de pé-direito duplo e a área de lazer.',
      photos: [
        {
          url: '/images/djg/hero_luxury_mansion.webp',
          title: 'Fachada Principal ao Crepúsculo',
          subtitle: 'Planos horizontais de concreto aparente e iluminação quente',
        },
        {
          url: '/images/stitch/mansao_alphaville2.webp',
          title: 'Hall de Entrada & Living Aberto',
          subtitle: 'Mármores nobres e integração visual fluida com o jardim',
        },
        {
          url: '/images/stitch/villa_orla14.webp',
          title: 'Área de Lazer e Convivência Externa',
          subtitle: 'Piscina aquecida revestida em pedra hijau vulcânica',
        },
        {
          url: '/images/stitch/aldeia_do_sol.webp',
          title: 'Paisagismo Tropical & Fachada Posterior',
          subtitle: 'Privacidade absoluta planejada para condomínio fechado',
        },
      ],
    },
    {
      id: 'alphaville-2',
      title: 'Mansão Alphaville 2',
      location: 'Alphaville 2',
      metragem: '920 m²',
      conceito: 'Linhas Contemporâneas Puras',
      coverImage: '/images/stitch/mansao_alphaville2.webp',
      descricao:
        'Arquitetura retilínea monumental, iluminação zenital personalizada, revestimentos em mármore travertino romano e automação residencial completa de última geração.',
      photos: [
        {
          url: '/images/stitch/mansao_alphaville2.webp',
          title: 'Fachada Retilínea Escultural',
          subtitle: 'Composição de blocos monolíticos em mármore travertino e vidro',
        },
        {
          url: '/images/stitch/aldeia_do_sol.webp',
          title: 'Living com Pé-Direito Monumental',
          subtitle: 'Iluminação zenital valorizando a amplitude espacial de 8 metros',
        },
        {
          url: '/images/djg/hero_luxury_mansion.webp',
          title: 'Área Gourmet e Espelho d’Água',
          subtitle: 'Bancadas em ilha de granito escovado e churrasqueira integrada',
        },
        {
          url: '/images/stitch/polinesia.webp',
          title: 'Suíte Presidencial com Sacada Privativa',
          subtitle: 'Conforto térmico avançado e vista panorâmica para a serra',
        },
      ],
    },
    {
      id: 'aldeia-do-sol',
      title: 'Residencial Aldeia do Sol',
      location: 'Aldeia do Sol',
      metragem: '780 m²',
      conceito: 'Pé-Direito Duplo 7m Integrado',
      coverImage: '/images/stitch/aldeia_do_sol.webp',
      descricao:
        'Living imponente com pé-direito duplo de 7 metros, ventilação cruzada planejada sob medida para o clima de Palmas e paisagismo tropical integrado.',
      photos: [
        {
          url: '/images/stitch/aldeia_do_sol.webp',
          title: 'Fachada Frontal Imponente',
          subtitle: 'Esquadrias em alumínio preto fosco com vidro laminado acústico',
        },
        {
          url: '/images/stitch/villa_orla14.webp',
          title: 'Piscina Integrada com Prainha e Spa',
          subtitle: 'Área de relaxamento revestida com pedra natural antiderrapante',
        },
        {
          url: '/images/djg/hero_luxury_mansion.webp',
          title: 'Cozinha Gourmet & Sala de Jantar',
          subtitle: 'Marcenaria de alto padrão sob medida e integração completa',
        },
        {
          url: '/images/stitch/mansao_alphaville2.webp',
          title: 'Jardim de Inverno Interno',
          subtitle: 'Biofilia arquitetônica proporcionando frescor e luz natural',
        },
      ],
    },
    {
      id: 'polinesia',
      title: 'Residência Polinésia',
      location: 'Polinésia',
      metragem: '650 m²',
      conceito: 'Conceito Resort Privativo',
      coverImage: '/images/stitch/polinesia.webp',
      descricao:
        'Conceito exclusivo de resort residencial privativo com pedras naturais, sauna submersa integrada à piscina, deck de cumaru e atmosfera de refúgio particular.',
      photos: [
        {
          url: '/images/stitch/polinesia.webp',
          title: 'Fachada Balinesa Contemporânea',
          subtitle: 'Madeiras nobres combinadas com paredes revestidas em pedra moledo',
        },
        {
          url: '/images/djg/hero_luxury_mansion.webp',
          title: 'Piscina Resort com Sauna Panorâmica',
          subtitle: 'Transição perfeita entre o interior da sauna e a lâmina de água',
        },
        {
          url: '/images/stitch/villa_orla14.webp',
          title: 'Pergolado e Lounges Exteriores',
          subtitle: 'Espaço de contemplação e descanso com paisagismo exuberante',
        },
        {
          url: '/images/stitch/aldeia_do_sol.webp',
          title: 'Living Climatizado & Suítes Térreas',
          subtitle: 'Acessibilidade universal com circulações amplas e confortáveis',
        },
      ],
    },
    {
      id: 'mirante',
      title: 'Mansão Mirante',
      location: 'Alphaville Mirante',
      metragem: '1.050 m²',
      conceito: 'Estrutura Metálica & Vidro',
      coverImage: '/images/stitch/hero_residencia.webp',
      descricao:
        'Fusão precisa de engenharia civil pesada com estruturas metálicas aparentes, grandes panos de vidro duplo e terraço mirante com vista 360° para Palmas.',
      photos: [
        {
          url: '/images/stitch/hero_residencia.webp',
          title: 'Fachada Monumental com Estrutura Aparente',
          subtitle: 'Vãos livres de 14 metros sem pilares intermediários',
        },
        {
          url: '/images/stitch/villa_orla14.webp',
          title: 'Rooftop Mirante Panorâmico',
          subtitle: 'Vista privilegiada do horizonte de Palmas e do lago',
        },
        {
          url: '/images/djg/hero_luxury_mansion.webp',
          title: 'Piscina Suspensa de Borda Infinita',
          subtitle: 'Engenharia de balanço estrutural projetando o espelho d’água',
        },
        {
          url: '/images/stitch/mansao_alphaville2.webp',
          title: 'Living Social Integrado ao Terraço',
          subtitle: 'Esquadrias retráteis que embutem totalmente na alvenaria',
        },
      ],
    },
  ]

  const activeObra = selectedObraIndex !== null ? obrasEntregues[selectedObraIndex] : null
  const currentPhoto =
    activeObra && activeObra.photos[selectedPhotoIndex]
      ? activeObra.photos[selectedPhotoIndex]
      : null

  const openGallery = (obraIndex: number) => {
    setSelectedObraIndex(obraIndex)
    setSelectedPhotoIndex(0)
  }

  const photoCount = activeObra?.photos.length ?? 0
  const obraCount = obrasEntregues.length

  const nextPhoto = () => {
    if (photoCount === 0) return
    setSelectedPhotoIndex((prev) => (prev + 1) % photoCount)
  }

  const prevPhoto = () => {
    if (photoCount === 0) return
    setSelectedPhotoIndex((prev) => (prev - 1 + photoCount) % photoCount)
  }

  const nextObra = () => {
    setSelectedObraIndex((prev) => (prev === null ? null : (prev + 1) % obraCount))
    setSelectedPhotoIndex(0)
  }

  const prevObra = () => {
    setSelectedObraIndex((prev) => (prev === null ? null : (prev - 1 + obraCount) % obraCount))
    setSelectedPhotoIndex(0)
  }

  const generateProjectWhatsAppUrl = (obra: ObraItem, photo?: ObraPhoto | null) => {
    const whatsappBase = '5563992651933'
    const photoContext = photo ? ` (Ref. Visual: ${photo.title})` : ''
    const msg = `Olá! Estive no site da DJG Engenharia e me encantei com a *${obra.title}* (${obra.location} • ${obra.metragem})${photoContext}.\n\nGostaria de solicitar uma análise técnica e estimativa orçamentária para construir nesse mesmo padrão de acabamento.`
    return `https://wa.me/${whatsappBase}?text=${encodeURIComponent(msg)}`
  }

  const handleSelectProjectForForm = (obra: ObraItem) => {
    setSelectedObraIndex(null)
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('djg:selecionar-projeto', {
          detail: {
            projeto: obra.title,
            condominio: obra.location,
          },
        })
      )
      setTimeout(() => {
        const target = document.getElementById('analise')
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }

  // Controles de teclado (setas esquerda/direita; Escape e scroll lock gerenciados pelo Radix Dialog)
  useEffect(() => {
    if (selectedObraIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (photoCount === 0) return
      if (e.key === 'ArrowRight') setSelectedPhotoIndex((prev) => (prev + 1) % photoCount)
      if (e.key === 'ArrowLeft')
        setSelectedPhotoIndex((prev) => (prev - 1 + photoCount) % photoCount)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedObraIndex, photoCount])

  const canteirosAtivos = [
    {
      nome: 'Casa AG',
      condominio: 'Alphaville',
      fase: 'Estrutura',
      progresso: 62,
      progressoCor: 'bg-white/90',
      badgeCor: 'bg-black/75 backdrop-blur-md text-white border border-white/20',
      image: '/images/stitch/hero_residencia.png',
    },
    {
      nome: 'Casa MG',
      condominio: 'Aldeia do Sol',
      fase: 'Acabamento',
      progresso: 88,
      progressoCor: 'bg-white/90',
      badgeCor: 'bg-black/75 backdrop-blur-md text-white border border-white/20',
      image: '/images/stitch/aldeia_do_sol.png',
    },
    {
      nome: 'Casa MJ&G',
      condominio: 'Orla 14',
      fase: 'Fundação',
      progresso: 25,
      progressoCor: 'bg-white/90',
      badgeCor: 'bg-black/75 backdrop-blur-md text-white border border-white/20',
      image: '/images/stitch/villa_orla14.png',
    },
    {
      nome: 'Casa F&C',
      condominio: 'Alphaville 2',
      fase: 'Cobertura',
      progresso: 50,
      progressoCor: 'bg-white/90',
      badgeCor: 'bg-black/75 backdrop-blur-md text-white border border-white/20',
      image: '/images/stitch/mansao_alphaville2.png',
    },
  ]

  return (
    <>
      {/* 1. OBRAS ENTREGUES: GALERIA ARQUITETÔNICA EDITORIAL (Monolítico Grafite) */}
      <section className="w-full bg-[#0c0d10] text-[#f4f4f5] py-24 border-b border-white/10" id="obras">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
          {/* Header Section: Minimal & Editorial */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-medium">
                Portfólio de Obras Entregues
              </span>
              <h2 className="font-headline text-3xl sm:text-5xl font-medium tracking-tight text-white mt-2">
                Residências Monumentais
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Clique em qualquer residência para abrir o acervo fotográfico e especificações da obra.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider uppercase text-neutral-400">
              <span>Alphaville</span>
              <span aria-hidden="true">•</span>
              <span>Orla 14</span>
              <span aria-hidden="true">•</span>
              <span>Aldeia do Sol</span>
              <span aria-hidden="true">•</span>
              <span>Polinésia</span>
            </div>
          </div>

          {/* High-Impact Visual Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {obrasEntregues.map((obra, index) => (
              <button
                key={obra.id}
                type="button"
                onClick={() => openGallery(index)}
                aria-label={`Abrir galeria de fotos de ${obra.title}`}
                className="group relative overflow-hidden bg-[#14171d] h-[380px] cursor-pointer border border-white/10 hover:border-white/30 transition-all duration-300 block text-left w-full focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              >
                <Image
                  src={obra.coverImage}
                  alt={obra.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="rounded-none px-3 py-1 bg-black/70 backdrop-blur-md text-white text-xs font-medium tracking-widest uppercase border-white/15"
                  >
                    {obra.location}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="rounded-none px-2.5 py-1 bg-white/10 backdrop-blur-md text-white/90 text-xs font-medium border-white/15 gap-1.5"
                  >
                    <Layers className="w-3 h-3 text-neutral-400" />
                    {obra.photos.length} Fotos
                  </Badge>
                </div>
                <div className="absolute top-5 right-5 z-10">
                  <Badge
                    variant="outline"
                    className="rounded-none px-2.5 py-1 bg-white/10 backdrop-blur-md text-white text-xs font-medium tracking-wider uppercase tabular-nums border-white/15"
                  >
                    {obra.metragem}
                  </Badge>
                </div>

                {/* Bottom Card Title & Concepts */}
                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-xl font-medium text-white tracking-tight">
                      {obra.title}
                    </h3>
                    <span className="text-xs uppercase tracking-widest text-neutral-400 font-light mt-1 inline-block">
                      {obra.conceito}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black group-hover:border-white transition-all shrink-0"
                    title="Ver álbum de fotos desta residência"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom Action Button */}
          <div className="flex justify-center pt-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-none h-auto px-8 py-4 bg-white/5 hover:bg-white/10 border-white/15 text-white hover:text-white text-xs font-medium uppercase tracking-wider gap-2.5 focus-visible:ring-2 focus-visible:ring-white"
            >
              <a href="#analise">
                <BookOpen className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                <span>Solicitar Portfólio Completo em Alta Resolução</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Modal Flutuante / Galeria de Fotos da Residência Selecionada (shadcn Dialog) */}
      <Dialog
        open={Boolean(activeObra && currentPhoto)}
        onOpenChange={(open) => {
          if (!open) setSelectedObraIndex(null)
        }}
      >
        {activeObra && currentPhoto && (
          <DialogContent
            showCloseButton={false}
            className="w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-5xl sm:max-w-5xl bg-[#14171d] border-white/15 rounded-xl shadow-2xl p-0 gap-0 flex flex-col overflow-hidden max-h-[92vh] select-none"
          >
            {/* Header do Modal com Identificação da Casa e Ações */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0f1115] shrink-0 gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <DialogTitle className="font-headline text-base sm:text-lg font-medium text-white truncate">
                  {activeObra.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-neutral-400 font-light hidden sm:inline whitespace-nowrap">
                  • {activeObra.location} ({activeObra.metragem})
                </DialogDescription>
              </div>

              {/* Controles de Navegação entre Obras e Fechar */}
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                <div className="hidden md:flex items-center border border-white/10 bg-white/5 text-xs text-neutral-300 rounded-sm overflow-hidden">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={prevObra}
                    className="h-7 rounded-none px-2.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer"
                    title="Obra anterior"
                  >
                    ← Anterior
                  </Button>
                  <Separator orientation="vertical" className="h-5 bg-white/10" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={nextObra}
                    className="h-7 rounded-none px-2.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white cursor-pointer"
                    title="Próxima obra"
                  >
                    Próxima →
                  </Button>
                </div>

                <span className="text-xs text-neutral-400 tabular-nums">
                  {selectedPhotoIndex + 1} / {activeObra.photos.length}
                </span>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setSelectedObraIndex(null)}
                  aria-label="Fechar galeria"
                  className="size-8 rounded-full bg-transparent text-neutral-400 hover:text-white hover:bg-white/10 border-white/10 hover:border-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Palco Central da Foto com Altura Garantida e Setas nos Dois Lados */}
            <div className="relative w-full h-[320px] sm:h-[440px] md:h-[520px] bg-black/95 flex items-center justify-center overflow-hidden">
              {/* Seta Esquerda */}
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  prevPhoto()
                }}
                aria-label="Foto anterior deste projeto (seta esquerda)"
                className="absolute left-3 sm:left-4 z-20 size-10 sm:size-11 rounded-full bg-black/80 hover:bg-white hover:text-black border-white/25 hover:border-white text-white shadow-xl backdrop-blur-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </Button>

              {/* Imagem em Exibição com Chave Única e Carregamento Imediato */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  key={`${activeObra.id}-${selectedPhotoIndex}-${currentPhoto.url}`}
                  src={currentPhoto.url}
                  alt={`${activeObra.title} — ${currentPhoto.title}`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain select-none"
                />
              </div>

              {/* Seta Direita */}
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  nextPhoto()
                }}
                aria-label="Próxima foto deste projeto (seta direita)"
                className="absolute right-3 sm:right-4 z-20 size-10 sm:size-11 rounded-full bg-black/80 hover:bg-white hover:text-black border-white/25 hover:border-white text-white shadow-xl backdrop-blur-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </Button>

              {/* Legenda sutil no rodapé da foto */}
              <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none z-10">
                <p className="text-xs sm:text-sm text-white font-medium">{currentPhoto.title}</p>
                {currentPhoto.subtitle && (
                  <p className="text-[11px] sm:text-xs text-neutral-400 font-light mt-0.5">
                    {currentPhoto.subtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Barra Inferior com Miniaturas sem Barra de Rolagem */}
            <div className="px-4 sm:px-6 py-3 border-t border-white/10 bg-[#0f1115] flex items-center justify-between gap-4 shrink-0 overflow-x-hidden">
              {/* Miniaturas de fotos desta obra */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-full py-0.5 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {activeObra.photos.map((photo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className={`relative w-14 h-9 sm:w-16 sm:h-11 rounded-sm overflow-hidden shrink-0 border transition-all cursor-pointer ${
                      selectedPhotoIndex === idx
                        ? 'border-white ring-2 ring-white/40 scale-105'
                        : 'border-white/15 opacity-50 hover:opacity-100'
                    }`}
                    title={photo.title}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Duas Opções Claras: WhatsApp Direto OU Preencher Análise no Site */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Opção A: WhatsApp com Mensagem Parametrizada da Obra */}
                <Button
                  asChild
                  size="sm"
                  className="h-9 px-3 sm:px-4 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold uppercase tracking-wider rounded-sm shadow-lg shrink-0"
                >
                  <a
                    href={generateProjectWhatsAppUrl(activeObra, currentPhoto)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Falar no WhatsApp sobre esta residência"
                  >
                    <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                      <path d="M12.031 2C6.495 2 2 6.494 2 12.029c0 1.954.557 3.864 1.614 5.518L2 22l4.613-1.579a9.97 9.97 0 005.418 1.579h.004c5.535 0 10.029-4.495 10.029-10.03 0-2.68-1.043-5.197-2.937-7.091A9.957 9.957 0 0012.031 2zm0 18.36a8.318 8.318 0 01-4.242-1.16l-.304-.18-3.155 1.08.846-3.076-.198-.315a8.314 8.314 0 01-1.278-4.38c0-4.604 3.746-8.35 8.353-8.35a8.293 8.293 0 015.908 2.447 8.296 8.296 0 012.443 5.903c0 4.605-3.748 8.35-8.351 8.35zm4.577-6.242c-.251-.126-1.483-.732-1.713-.815-.23-.084-.397-.126-.564.126-.168.251-.649.815-.796.983-.146.167-.293.188-.544.063-.251-.126-1.06-.391-2.02-1.246-.747-.666-1.252-1.489-1.398-1.74-.147-.251-.016-.387.11-.512.112-.113.251-.293.376-.439.126-.147.168-.251.251-.418.084-.168.042-.314-.021-.44-.063-.125-.565-1.36-.774-1.862-.204-.49-.412-.423-.565-.431l-.481-.008c-.168 0-.44.063-.67.314-.23.251-.879.858-.879 2.093s.9 2.428 1.025 2.595c.126.168 1.77 2.702 4.288 3.79.6.259 1.068.414 1.433.53.603.191 1.152.164 1.585.1 0.484-.072 1.483-.607 1.693-1.193.21-.586.21-1.088.147-1.193-.063-.105-.23-.168-.481-.293z" />
                    </svg>
                    <span className="hidden sm:inline">WhatsApp Deste Padrão</span>
                    <span className="sm:hidden">WhatsApp</span>
                  </a>
                </Button>

                {/* Opção B: Preencher Formulário com a Casa Pré-selecionada */}
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSelectProjectForForm(activeObra)}
                  className="h-9 px-3 sm:px-4 bg-white hover:bg-neutral-200 text-[#0c0d10] text-xs font-semibold uppercase tracking-wider rounded-sm shrink-0 cursor-pointer"
                  title="Preencher dados da análise técnica no site"
                >
                  <span className="hidden sm:inline">Preencher Análise</span>
                  <span className="sm:hidden">Formulário</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* 2. CANTEIROS ATIVOS */}
      <section
        className="w-full bg-[#0c0d10] text-[#f4f4f5] py-20 border-t border-b border-white/10"
        id="canteiros"
      >
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                Canteiros Ativos em Andamento
              </div>
              <h2 className="font-headline text-3xl sm:text-4xl font-medium tracking-tight text-white mt-1">
                Engenharia em Execução
              </h2>
            </div>
            <span className="text-xs text-neutral-400 tracking-wider uppercase">
              Vistorias Auditadas Semanalmente pela Diretoria
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {canteirosAtivos.map((canteiro, idx) => (
              <Card
                key={idx}
                className="rounded-none bg-[#14171d] border-white/10 overflow-hidden group hover:border-white/25 transition-colors shadow-none"
              >
                <div className="h-48 relative overflow-hidden bg-black/40">
                  <Image
                    src={canteiro.image}
                    alt={`${canteiro.nome} em ${canteiro.condominio}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <Badge
                    variant="outline"
                    className="absolute top-3 left-3 rounded-none px-2 py-0.5 bg-black/70 backdrop-blur-sm text-[0.65rem] font-medium uppercase text-white border-white/10"
                  >
                    {canteiro.condominio}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`absolute bottom-3 right-3 rounded-none px-2 py-0.5 text-xs font-medium tabular-nums ${canteiro.badgeCor}`}
                  >
                    {canteiro.progresso}%
                  </Badge>
                </div>

                <CardContent className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-headline text-lg font-medium text-white">
                      {canteiro.nome}
                    </span>
                    <span className="text-xs text-neutral-400">{canteiro.fase}</span>
                  </div>
                  <Progress
                    value={canteiro.progresso}
                    aria-label={`Progresso da obra ${canteiro.nome}: ${canteiro.progresso}%`}
                    className="h-1 rounded-none bg-white/10"
                    indicatorClassName={`${canteiro.progressoCor} duration-500`}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
