import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export async function Footer() {
  return (
    <footer className="w-full bg-[#071526] text-white border-t border-white/10" id="contato">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Col 1: Logo */}
          <div className="flex flex-col">
            <Link href="/" className="inline-block mb-4">
              <div className="relative w-14 h-14 rounded-sm overflow-hidden bg-white/5 border border-white/10">
                <Image
                  alt="DJG Engenharia"
                  src="/images/stitch/footer_logo.png"
                  fill
                  className="object-contain p-1"
                  sizes="56px"
                />
              </div>
            </Link>
            <p className="text-xs text-white/50 leading-relaxed">
              Do projeto à realidade: construções e obras com rigor técnico e diretoria presente no canteiro em Palmas - TO.
            </p>
          </div>

          {/* Col 2: Navegue no site */}
          <div className="flex flex-col">
            <h4 className="text-white font-semibold mb-4 text-base tracking-wide font-headline">
              Navegue no site
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-white/60">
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

          {/* Col 3: Contato */}
          <div className="flex flex-col">
            <h4 className="text-white font-semibold mb-4 text-base tracking-wide font-headline">
              Contato
            </h4>
            <div className="flex flex-col gap-3 text-xs text-white/60">
              <a
                className="hover:text-white transition-colors"
                href="mailto:comercial@djgengenharia.com"
              >
                comercial@djgengenharia.com
              </a>

              <a
                className="flex items-center gap-2 hover:text-white transition-colors text-white/90 font-medium"
                href="https://wa.me/5563999464338"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg className="w-4 h-4 fill-current shrink-0 text-[#25D366]" viewBox="0 0 24 24">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.53c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.24-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.59.21-1.09.15-1.19-.07-.09-.23-.15-.48-.27z" />
                </svg>
                <span className="tabular-nums">(63) 99946-4338</span>
              </a>

              <a
                className="hover:text-white transition-colors text-white/70 tabular-nums"
                href="tel:63992651933"
              >
                (63) 99265-1933
              </a>

              <div className="flex items-center gap-4 pt-2 text-white/70">
                <a
                  aria-label="Instagram DJG Engenharia"
                  className="hover:text-[#ea580c] transition-colors"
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

          {/* Col 4: Localização com Mapa Blueprint SVG de Palmas */}
          <div className="flex flex-col">
            <h4 className="text-white font-semibold mb-4 text-base tracking-wide font-headline">
              Localização
            </h4>
            <div className="relative rounded-sm overflow-hidden border border-white/15 h-36 bg-[#0c2340] group">
              <div className="absolute inset-0 bg-[#071526]">
                <svg
                  className="w-full h-full opacity-60"
                  preserveAspectRatio="xMidYMid slice"
                  viewBox="0 0 300 180"
                  aria-hidden="true"
                >
                  <rect fill="#0c2340" height="180" width="300" />
                  <path
                    d="M110 0 C115 50, 125 120, 140 180"
                    fill="none"
                    stroke="#00b4d8"
                    strokeOpacity="0.35"
                    strokeWidth="40"
                  />
                  <path d="M0 45 L300 65" fill="none" stroke="#1c2d42" strokeWidth="3" />
                  <path d="M0 115 L300 135" fill="none" stroke="#1c2d42" strokeWidth="3" />
                  <path d="M70 0 L90 180" fill="none" stroke="#1c2d42" strokeWidth="3" />
                  <path d="M220 0 L210 180" fill="none" stroke="#1c2d42" strokeWidth="4" />
                  <circle cx="145" cy="75" fill="#ea580c" r="5" />
                  <circle
                    cx="145"
                    cy="75"
                    fill="none"
                    stroke="#ea580c"
                    strokeOpacity="0.4"
                    strokeWidth="6"
                    r="9"
                  />
                  <text
                    fill="#fedeb2"
                    fontFamily="sans-serif"
                    fontSize="8"
                    fontWeight="bold"
                    x="160"
                    y="78"
                  >
                    Orla 14 Residence
                  </text>
                  <text
                    fill="#ffffff"
                    fillOpacity="0.7"
                    fontFamily="sans-serif"
                    fontSize="9"
                    fontWeight="bold"
                    x="165"
                    y="120"
                  >
                    Palmas
                  </text>
                  <text
                    fill="#00b4d8"
                    fillOpacity="0.7"
                    fontFamily="sans-serif"
                    fontSize="7"
                    x="100"
                    y="150"
                  >
                    Lago de Palmas
                  </text>
                </svg>
              </div>

              <a
                className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-black/70 backdrop-blur-sm text-[0.65rem] font-semibold text-white uppercase tracking-wider flex items-center gap-1 border border-white/20 hover:bg-[#ea580c] transition-colors z-10"
                href="https://maps.google.com/?q=Orla+14+Palmas+TO"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Abrir no Google Maps</span>
              </a>

              <span className="absolute bottom-2 right-2 text-[0.6rem] text-white/50 z-10 font-medium tracking-wider uppercase">
                Palmas - TO
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center">
        <p className="text-xs text-white/40 tracking-wider">
          © {new Date().getFullYear()} DJG Engenharia — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
