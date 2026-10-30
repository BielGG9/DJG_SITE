import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)().catch(() => null)
  const navItems = footerData?.navItems || []

  return (
    <footer id="contato" className="mt-auto border-t border-white/10 bg-djg-navy-dark text-slate-300">
      <div className="container max-w-7xl mx-auto py-12 lg:py-16 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand info */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Do projeto à realidade: transformamos ideias em obras sólidas de alto padrão. Seriedade, previsibilidade financeira e diretores presentes no canteiro.
            </p>
            <div className="pt-2">
              <a
                href="https://instagram.com/djg_engenharia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-djg-cyan hover:underline"
              >
                Instagram: @djg_engenharia
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-djg-cyan transition-colors">
                  Página Inicial
                </Link>
              </li>
              <li>
                <Link href="/#obras" className="hover:text-djg-cyan transition-colors">
                  Portfólio de Obras
                </Link>
              </li>
              <li>
                <Link href="/#servicos" className="hover:text-djg-cyan transition-colors">
                  Soluções de Engenharia
                </Link>
              </li>
              <li>
                <Link href="/#quem-somos" className="hover:text-djg-cyan transition-colors">
                  Sobre a DJG
                </Link>
              </li>
              <li>
                <Link href="/#orcamento" className="hover:text-djg-cyan transition-colors">
                  Solicitar Proposta
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">
              Especialidades
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Construção Residencial de Alto Padrão</li>
              <li>Reformas Inteligentes & Corporativas</li>
              <li>Gestão & Compatibilização de Projetos</li>
              <li>Planejamento Físico-Financeiro</li>
              <li>Responsabilidade Técnica em Campo</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">
              Atendimento
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Telefones</span>
                <a href="tel:63992651933" className="hover:text-white transition-colors text-slate-200">
                  (63) 99265-1933
                </a>
                <a href="tel:63984593730" className="hover:text-white transition-colors">
                  (63) 98459-3730
                </a>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Localização</span>
                <span className="text-slate-300">Palmas, Tocantins e Região</span>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Horário</span>
                <span className="text-slate-300">Segunda a Sexta: 08h às 18h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DJG Engenharia — Palmas - TO. Todos os direitos reservados.</p>
          <p className="text-slate-400">
            Seriedade, compromisso e rigor de engenharia.
          </p>
        </div>
      </div>
    </footer>
  )
}
