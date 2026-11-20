import React from 'react'
import Link from 'next/link'
import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  return (
    <footer className="w-full bg-[#0c0d10] text-[#f4f4f5] border-t border-white/10" id="contato">
      <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36 py-20 lg:py-28 xl:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-start">
          {/* Col 1: Logo & Descrição — Posicionada no canto esquerdo com largura delimitada */}
          <div className="flex flex-col lg:col-span-4 xl:col-span-4 max-w-sm">
            <Link href="/" className="inline-block mb-5" aria-label="DJG Engenharia — Início">
              <Logo priority="auto" />
            </Link>
            <p className="text-sm lg:text-xs text-neutral-400 leading-relaxed font-light">
              Do projeto à realidade: construções residenciais com rigor técnico e diretoria presente no canteiro em Palmas - TO.
            </p>
          </div>

          {/* Col 2: Navegue no site — Posicionada no quadrante intermediário */}
          <div className="flex flex-col lg:col-span-2 xl:col-span-2 lg:justify-self-center">
            <h4 className="text-white font-medium mb-5 text-base tracking-wide font-headline">
              Navegue no site
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-neutral-400">
              <li>
                <Link className="hover:text-white transition-colors" href="/#obras">
                  Obras Entregues
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/#diferenciais">
                  Pilares Inegociáveis
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/#canteiros">
                  Canteiros Ativos
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/#depoimentos">
                  Depoimentos
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/#analise">
                  Solicitar Análise
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contato — Posicionada no quadrante intermediário */}
          <div className="flex flex-col lg:col-span-3 xl:col-span-3 lg:justify-self-center">
            <h4 className="text-white font-medium mb-5 text-base tracking-wide font-headline">
              Contato
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-neutral-400">
              <a
                className="hover:text-white transition-colors"
                href="mailto:comercial@djgengenharia.com"
              >
                comercial@djgengenharia.com
              </a>

              <a
                className="flex items-center gap-2 hover:text-white transition-colors text-white/90 font-medium"
                href="https://wa.me/5563992651933"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="tabular-nums">(63) 99265-1933 (WhatsApp)</span>
              </a>

              <a
                className="hover:text-white transition-colors text-neutral-400 tabular-nums"
                href="tel:63984593730"
              >
                (63) 98459-3730
              </a>

              <div className="flex items-center gap-4 pt-2 text-neutral-400">
                <a
                  aria-label="Instagram DJG Engenharia"
                  className="hover:text-white transition-colors"
                  href="https://instagram.com/djg_engenharia"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Localização — Totalmente posicionada no canto direito */}
          <div className="flex flex-col lg:col-span-3 xl:col-span-3 lg:items-end w-full">
            <div className="w-full max-w-sm">
              <h4 className="text-white font-medium mb-5 text-base tracking-wide font-headline">
                Localização
              </h4>
              <div className="relative rounded-sm overflow-hidden border border-white/10 h-36 bg-[#14171d] group w-full">
                <div className="absolute inset-0 bg-[#0c0d10]">
                  <svg
                    className="w-full h-full opacity-40"
                    preserveAspectRatio="xMidYMid slice"
                    viewBox="0 0 300 180"
                    aria-hidden="true"
                  >
                    <rect fill="#14171d" height="180" width="300" />
                    <path
                      d="M110 0 C115 50, 125 120, 140 180"
                      fill="none"
                      stroke="#27272a"
                      strokeOpacity="0.8"
                      strokeWidth="40"
                    />
                    <path d="M0 45 L300 65" fill="none" stroke="#3f3f46" strokeWidth="1.5" />
                    <path d="M0 115 L300 135" fill="none" stroke="#3f3f46" strokeWidth="1.5" />
                    <path d="M70 0 L90 180" fill="none" stroke="#3f3f46" strokeWidth="1.5" />
                    <path d="M220 0 L210 180" fill="none" stroke="#3f3f46" strokeWidth="2" />
                    <circle cx="145" cy="75" fill="#ffffff" r="4" />
                    <circle
                      cx="145"
                      cy="75"
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity="0.4"
                      strokeWidth="3"
                      r="8"
                    />
                    <text
                      fill="#ffffff"
                      fontFamily="sans-serif"
                      fontSize="8"
                      fontWeight="500"
                      x="160"
                      y="78"
                    >
                      Orla 14 Residence
                    </text>
                    <text
                      fill="#a1a1aa"
                      fontFamily="sans-serif"
                      fontSize="8"
                      x="165"
                      y="120"
                    >
                      Palmas
                    </text>
                  </svg>
                </div>

                <a
                  className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-black/80 backdrop-blur-sm text-[0.65rem] font-medium text-white uppercase tracking-wider flex items-center gap-1 border border-white/20 hover:bg-white hover:text-black transition-colors z-10"
                  href="https://maps.google.com/?q=Orla+14+Palmas+TO"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Abrir no Google Maps</span>
                </a>

                <span className="absolute bottom-2 right-2 text-[0.6rem] text-neutral-400 z-10 font-medium tracking-wider uppercase">
                  Palmas - TO
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-8 text-center">
        <p className="text-xs text-neutral-500 tracking-wider">
          © {new Date().getFullYear()} DJG Engenharia — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
