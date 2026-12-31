import type { Metadata } from 'next'
import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { HeroSection, type HeroData } from '@/components/djg/HeroSection'
import { DiferenciaisSection } from '@/components/djg/DiferenciaisSection'
import {
  ObrasShowcase,
  type ObraItem,
  type CanteiroItem,
} from '@/components/djg/ObrasShowcase'
import { DepoimentosSection, type DepoimentoItem } from '@/components/djg/DepoimentosSection'
import { OrcamentoForm } from '@/components/djg/OrcamentoForm'
import { FloatingWhatsApp } from '@/components/djg/FloatingWhatsApp'
import type { Media } from '@/payload-types'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'DJG Engenharia | Residencial Alto Padrão em Palmas - TO',
  description:
    'Liberdade que mora na escolha. Viva a sua vida e deixe a materialização do seu sonho com a DJG. Obras de alto padrão com diretoria presente no canteiro e previsibilidade financeira absoluta.',
  openGraph: {
    title: 'DJG Engenharia | Residencial Alto Padrão',
    description:
      'Arquitetura autoral executada com rigor milimétrico, diretoria presente no canteiro e previsibilidade financeira absoluta.',
  },
}

function resolveMediaUrl(media: number | Media | null | undefined): string | null {
  if (!media || typeof media !== 'object') return null
  return media.url || null
}

export default async function HomePage() {
  let heroData: HeroData | null = null
  const obrasEntregues: ObraItem[] = []
  const canteirosAtivos: CanteiroItem[] = []
  let depoimentos: DepoimentoItem[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const [heroRes, obrasRes, depoimentosRes] = await Promise.all([
      payload.findGlobal({ slug: 'home-hero', depth: 1 }).catch(() => null),
      payload
        .find({
          collection: 'obras',
          sort: 'ordem',
          limit: 50,
          depth: 1,
        })
        .catch(() => ({ docs: [] })),
      payload
        .find({
          collection: 'depoimentos',
          sort: 'ordem',
          limit: 20,
          depth: 1,
        })
        .catch(() => ({ docs: [] })),
    ])

    if (heroRes) {
      heroData = {
        backgroundImageUrl: resolveMediaUrl(heroRes.backgroundImage),
        headline: heroRes.headline,
        headlineSecondary: heroRes.headlineSecondary,
        subtitle: heroRes.subtitle,
        stat1Value: heroRes.stat1Value,
        stat1Label: heroRes.stat1Label,
        stat2Value: heroRes.stat2Value,
        stat2Label: heroRes.stat2Label,
      }
    }

    for (const doc of obrasRes.docs) {
      const coverUrl = resolveMediaUrl(doc.coverImage)
      if (!coverUrl) continue

      if (doc.status === 'em_andamento') {
        canteirosAtivos.push({
          nome: doc.title,
          condominio: doc.location,
          fase: doc.fase || 'Em execução',
          progresso: typeof doc.progresso === 'number' ? doc.progresso : 50,
          image: coverUrl,
        })
      } else {
        const albumPhotos = (doc.photos || [])
          .map((p) => {
            const url = resolveMediaUrl(p.image)
            if (!url) return null
            return {
              url,
              title: p.title || doc.title,
              subtitle: p.subtitle || '',
            }
          })
          .filter((p): p is NonNullable<typeof p> => p !== null)

        obrasEntregues.push({
          id: String(doc.id),
          title: doc.title,
          location: doc.location,
          metragem: doc.metragem,
          conceito: doc.conceito || '',
          coverImage: coverUrl,
          descricao: doc.descricao || '',
          photos:
            albumPhotos.length > 0
              ? albumPhotos
              : [{ url: coverUrl, title: doc.title, subtitle: doc.conceito || '' }],
        })
      }
    }

    depoimentos = depoimentosRes.docs.map((doc) => ({
      nome: doc.nome,
      iniciais: doc.nome.trim().charAt(0).toUpperCase() || 'D',
      condominio: doc.local,
      texto: doc.depoimento.startsWith('“') ? doc.depoimento : `“${doc.depoimento}”`,
      fotoUrl: resolveMediaUrl(doc.foto),
    }))
  } catch {
    // Fallback gracioso para os dados padrão quando o banco não está acessível
  }

  return (
    <main className="w-full bg-[#0c0d10] text-[#f4f4f5] selection:bg-white/20 selection:text-white">
      <HeroSection data={heroData} />
      <DiferenciaisSection />
      <ObrasShowcase obrasFromCMS={obrasEntregues} canteirosFromCMS={canteirosAtivos} />
      <DepoimentosSection depoimentosFromCMS={depoimentos} />
      <OrcamentoForm />
      <FloatingWhatsApp />
    </main>
  )
}
