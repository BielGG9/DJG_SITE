'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export const OrcamentoForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    condominio: '',
    metragem: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 500)
  }

  const whatsappUrl =
    'https://wa.me/5563999464338?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20an%C3%A1lise%20de%20projeto%20com%20a%20diretoria%20da%20DJG.'

  return (
    <section className="w-full bg-[#071526] text-white py-20 relative overflow-hidden" id="analise">
      <div id="orcamento" className="scroll-mt-24" />

      <div className="w-full max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="bg-[#0c2340] border border-white/10 p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left Callout */}
          <div className="md:w-1/2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 border border-white/15 bg-[#071526] overflow-hidden rounded-sm flex-shrink-0">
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
              <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Análise Técnica e Viabilidade do seu Projeto
              </h2>
              <p className="text-sm text-white/70 leading-relaxed font-light">
                Receba um diagnóstico de viabilidade executiva e estimativa orçamentária detalhada com a nossa diretoria de engenharia em até 24h úteis.
              </p>
            </div>

            <div className="pt-2">
              <a
                className="inline-flex items-center gap-3 px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors border border-white/10 focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Falar Direto no WhatsApp: (63) 99946-4338</span>
              </a>
            </div>
          </div>

          {/* Minimal Right Form */}
          <div className="w-full md:w-1/2 bg-[#071526] p-6 sm:p-8 border border-white/10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="text-center py-8 space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-[#00b4d8] mx-auto" aria-hidden="true" />
                <h3 className="font-headline text-xl font-bold text-white">
                  Solicitação Enviada com Sucesso
                </h3>
                <p className="text-sm text-white/70 leading-relaxed max-w-sm mx-auto">
                  Nossa diretoria entrará em contato em breve para apresentar a análise de viabilidade do seu projeto.
                </p>
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ea580c] text-white text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Falar no WhatsApp Agora</span>
                  </a>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[0.7rem] uppercase tracking-wider text-white/70 font-semibold"
                    htmlFor="nome"
                  >
                    Nome Completo
                  </label>
                  <input
                    className="w-full h-11 px-3.5 bg-[#0c2340] border border-white/15 text-white text-sm focus:border-[#ea580c] focus:outline-none transition-colors"
                    id="nome"
                    name="nome"
                    autoComplete="name"
                    placeholder="Dr. Roberto Alencar"
                    required
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[0.7rem] uppercase tracking-wider text-white/70 font-semibold"
                    htmlFor="whatsapp"
                  >
                    WhatsApp / Telefone
                  </label>
                  <input
                    className="w-full h-11 px-3.5 bg-[#0c2340] border border-white/15 text-white text-sm focus:border-[#ea580c] focus:outline-none transition-colors"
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

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[0.7rem] uppercase tracking-wider text-white/70 font-semibold"
                      htmlFor="condominio"
                    >
                      Condomínio / Lote
                    </label>
                    <input
                      className="w-full h-11 px-3.5 bg-[#0c2340] border border-white/15 text-white text-sm focus:border-[#ea580c] focus:outline-none transition-colors"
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
                      className="text-[0.7rem] uppercase tracking-wider text-white/70 font-semibold"
                      htmlFor="metragem"
                    >
                      Metragem (m²)
                    </label>
                    <input
                      className="w-full h-11 px-3.5 bg-[#0c2340] border border-white/15 text-white text-sm focus:border-[#ea580c] focus:outline-none transition-colors"
                      id="metragem"
                      name="metragem"
                      placeholder="Ex: 850"
                      type="text"
                      value={formData.metragem}
                      onChange={(e) => setFormData({ ...formData, metragem: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  className="w-full mt-2 py-3.5 bg-[#ea580c] hover:bg-[#ea580c]/90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_10px_20px_-5px_rgba(234,88,12,0.4)] flex items-center justify-center gap-2 disabled:opacity-50"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? 'Enviando Solicitação...' : 'Solicitar Análise de Projeto'}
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
