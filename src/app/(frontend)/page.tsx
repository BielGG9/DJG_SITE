import type { Metadata } from 'next'
import React from 'react'
import { HeroSection } from '@/components/djg/HeroSection'
import { DiferenciaisSection } from '@/components/djg/DiferenciaisSection'
import { ObrasShowcase } from '@/components/djg/ObrasShowcase'
import { DepoimentosSection } from '@/components/djg/DepoimentosSection'
import { OrcamentoForm } from '@/components/djg/OrcamentoForm'
import { FloatingWhatsApp } from '@/components/djg/FloatingWhatsApp'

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

export default function HomePage() {
  return (
    <main className="w-full bg-[#0c0d10] text-[#f4f4f5] selection:bg-white/20 selection:text-white">
      <HeroSection />
      <DiferenciaisSection />
      <ObrasShowcase />
      <DepoimentosSection />
      <OrcamentoForm />
      <FloatingWhatsApp />
    </main>
  )
}
