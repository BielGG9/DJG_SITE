'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export const OrcamentoForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    condominio: '',
    faseObra: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [whatsappGeneratedUrl, setWhatsappGeneratedUrl] = useState('')

  const whatsappBaseNumber = '5563999464338'
  const defaultWhatsappUrl =
    `https://wa.me/${whatsappBaseNumber}?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20an%C3%A1lise%20de%20projeto%20com%20a%20diretoria%20da%20DJG.`

  const generateWhatsAppUrl = (data: typeof formData) => {
    const lines = [
      'Olá! Gostaria de solicitar uma análise técnica de viabilidade com a diretoria da DJG Engenharia.',
      '',
      '*Dados da Solicitação:*',
      `• *Nome:* ${data.nome.trim()}`,
      `• *WhatsApp:* ${data.whatsapp.trim()}`,
      `• *Condomínio / Lote:* ${data.condominio.trim()}`,
      `• *Fase da Obra:* ${data.faseObra || 'Não informada'}`,
    ]

    return `https://wa.me/${whatsappBaseNumber}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const url = generateWhatsAppUrl(formData)
    setWhatsappGeneratedUrl(url)

    // Redireciona para o WhatsApp com os dados preenchidos
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer')
    }

    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section className="w-full bg-[#0c0d10] text-[#f4f4f5] py-20 relative overflow-hidden" id="analise">
      <div id="orcamento" className="scroll-mt-24" />

      <div className="w-full max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="bg-[#14171d] border border-white/10 p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left Callout */}
          <div className="md:w-1/2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 border border-white/15 bg-[#0c0d10] overflow-hidden rounded-sm flex-shrink-0">
                <Image
                  alt="DJG Engenharia"
                  src="/images/stitch/logo_stitch.png"
                  fill
                  className="object-contain p-1"
                  sizes="44px"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-2xl sm:text-3xl font-medium text-white tracking-tight">
                Análise Técnica e Viabilidade do seu Projeto
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed font-light">
                Receba um diagnóstico de viabilidade executiva e estimativa orçamentária detalhada diretamente com a diretoria de engenharia em até 24h úteis.
              </p>
            </div>

            <div className="pt-2">
              <a
                className="inline-flex items-center gap-3 px-5 py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-medium uppercase tracking-wider transition-colors border border-white/15 focus-visible:ring-2 focus-visible:ring-white"
                href={defaultWhatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Falar no WhatsApp: (63) 99946-4338</span>
              </a>
            </div>
          </div>

          {/* Minimal Right Form */}
          <div className="w-full md:w-1/2 bg-[#0c0d10] p-6 sm:p-8 border border-white/10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="text-center py-8 space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-white mx-auto" aria-hidden="true" />
                <h3 className="font-headline text-xl font-medium text-white">
                  Solicitação Pronta para Envio
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mx-auto font-light">
                  Os dados do seu projeto foram estruturados para atendimento direto com os diretores de engenharia da DJG.
                </p>
                <div className="pt-2">
                  <a
                    href={whatsappGeneratedUrl || defaultWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-neutral-200 text-[#0c0d10] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Abrir no WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                    htmlFor="nome"
                  >
                    Nome Completo
                  </label>
                  <input
                    className="w-full h-11 px-3.5 bg-[#14171d] border border-white/15 text-white text-sm focus:border-white focus:outline-none transition-colors"
                    id="nome"
                    name="nome"
                    autoComplete="name"
                    placeholder="Nome e Sobrenome"
                    required
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                    htmlFor="whatsapp"
                  >
                    WhatsApp / Telefone
                  </label>
                  <input
                    className="w-full h-11 px-3.5 bg-[#14171d] border border-white/15 text-white text-sm focus:border-white focus:outline-none transition-colors"
                    id="whatsapp"
                    name="whatsapp"
                    autoComplete="tel"
                    placeholder="(63) 99999-9999"
                    required
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                      htmlFor="condominio"
                    >
                      Condomínio / Lote
                    </label>
                    <input
                      className="w-full h-11 px-3.5 bg-[#14171d] border border-white/15 text-white text-sm focus:border-white focus:outline-none transition-colors"
                      id="condominio"
                      name="condominio"
                      placeholder="Ex: Alphaville"
                      required
                      type="text"
                      value={formData.condominio}
                      onChange={(e) => setFormData({ ...formData, condominio: e.target.value })}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                      htmlFor="faseObra"
                    >
                      Fase da Obra
                    </label>
                    <select
                      className="w-full h-11 px-3 bg-[#14171d] border border-white/15 text-white text-sm focus:border-white focus:outline-none transition-colors cursor-pointer"
                      id="faseObra"
                      name="faseObra"
                      required
                      value={formData.faseObra}
                      onChange={(e) => setFormData({ ...formData, faseObra: e.target.value })}
                    >
                      <option value="" disabled className="bg-[#14171d] text-white/50">
                        Selecione a fase
                      </option>
                      <option value="Apenas o lote / terreno" className="bg-[#14171d] text-white">
                        Apenas o lote / terreno
                      </option>
                      <option value="Em fase de projeto" className="bg-[#14171d] text-white">
                        Em fase de projeto
                      </option>
                      <option value="Projeto pronto (pronto p/ construir)" className="bg-[#14171d] text-white">
                        Projeto pronto (pronto p/ construir)
                      </option>
                      <option value="Obra em andamento / Reforma" className="bg-[#14171d] text-white">
                        Obra em andamento / Reforma
                      </option>
                      <option value="Outro" className="bg-[#14171d] text-white">
                        Outro
                      </option>
                    </select>
                  </div>
                </div>

                <button
                  className="w-full mt-2 py-3.5 bg-white hover:bg-neutral-200 text-[#0c0d10] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? 'Preparando...' : 'Solicitar Análise Técnica'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
