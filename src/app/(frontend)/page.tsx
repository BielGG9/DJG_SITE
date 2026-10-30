import type { Metadata } from 'next'
import React from 'react'
import { HeroSection } from '@/components/djg/HeroSection'
import { DiferenciaisSection } from '@/components/djg/DiferenciaisSection'
import { ObrasShowcase } from '@/components/djg/ObrasShowcase'
import { ServicosSection } from '@/components/djg/ServicosSection'
import { QuemSomosSection } from '@/components/djg/QuemSomosSection'
import { OrcamentoForm } from '@/components/djg/OrcamentoForm'
import { FloatingWhatsApp } from '@/components/djg/FloatingWhatsApp'

export const metadata: Metadata = {
  title: 'DJG Engenharia | Do Projeto à Realidade — Obras de Alto Padrão em Palmas - TO',
  description:
    'Do projeto à realização do seu sonho. Construção civil de alto padrão, reformas e soluções inteligentes com compromisso, seriedade e previsibilidade financeira.',
  openGraph: {
    title: 'DJG Engenharia | Obras e Reformas de Alto Padrão',
    description: 'Transformando ideias em obras com rigor técnico e diretores presentes no canteiro.',
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-djg-navy-dark text-white selection:bg-djg-cyan selection:text-djg-navy-dark">
      <HeroSection />
      <DiferenciaisSection />
      <ObrasShowcase />
      <ServicosSection />
      <QuemSomosSection />
      <OrcamentoForm />
      <FloatingWhatsApp />
    </main>
  )
}
