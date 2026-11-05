'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react'

export const OrcamentoForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    condominio: '',
    faseObra: '',
  })

  const [projetoReferencia, setProjetoReferencia] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const whatsappDirectNumber = '5563999464338'
  const directWhatsappUrl =
    `https://wa.me/${whatsappDirectNumber}?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20an%C3%A1lise%20de%20projeto%20com%20a%20diretoria%20da%20DJG.`

  // Escuta seleção de projeto a partir do modal de fotos
  useEffect(() => {
    const handleSetProjeto = (e: any) => {
      if (e.detail?.projeto) {
        setProjetoReferencia(e.detail.projeto)
        if (e.detail.condominio) {
          setFormData((prev) => ({
            ...prev,
            condominio: prev.condominio || `${e.detail.condominio} (Padrão ${e.detail.projeto})`,
          }))
        }
      }
    }

    window.addEventListener('djg:selecionar-projeto', handleSetProjeto)

    // Suporte a parâmetro de URL ?projeto=...
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const p = params.get('projeto')
      if (p) setProjetoReferencia(p)
    }

    return () => {
      window.removeEventListener('djg:selecionar-projeto', handleSetProjeto)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const res = await fetch('/api/solicitar-analise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.nome,
          whatsapp: formData.whatsapp,
          condominio: formData.condominio,
          faseObra: formData.faseObra,
          projetoReferencia: projetoReferencia || undefined,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Não foi possível registrar os dados.')
      }

      setSubmitted(true)
    } catch (err: any) {
      setErrorMessage(err.message || 'Erro ao conectar com os servidores. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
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
                Preencha seus dados para receber um diagnóstico de viabilidade executiva e estimativa orçamentária detalhada com a nossa diretoria de engenharia em até 24h úteis.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <span className="text-xs text-neutral-400 font-light">
                Prefere conversar diretamente sem preencher formulário?
              </span>
              <a
                className="inline-flex items-center gap-3 px-5 py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-medium uppercase tracking-wider transition-colors border border-white/15 focus-visible:ring-2 focus-visible:ring-white w-max"
                href={directWhatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Falar Direto no WhatsApp: (63) 99946-4338</span>
              </a>
            </div>
          </div>

          {/* Minimal Right Form */}
          <div className="w-full md:w-1/2 bg-[#0c0d10] p-6 sm:p-8 border border-white/10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="text-center py-8 space-y-4 animate-in fade-in duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto text-white">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-xl font-medium text-white">
                  Solicitação Recebida com Sucesso!
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed max-w-sm mx-auto font-light">
                  Obrigado, <strong className="text-white font-medium">{formData.nome}</strong>. Os detalhes do seu projeto foram registrados diretamente no sistema da diretoria de engenharia da DJG.
                </p>
                <div className="p-3 bg-white/5 border border-white/10 text-xs text-neutral-300 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-neutral-400 shrink-0" />
                  <span>Entraremos em contato no WhatsApp: <strong className="text-white font-mono">{formData.whatsapp}</strong></span>
                </div>
                <p className="text-[11px] text-neutral-400 font-light">
                  Prazo de resposta técnica: até 24h úteis.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ nome: '', whatsapp: '', condominio: '', faseObra: '' })
                      setProjetoReferencia('')
                    }}
                    className="text-xs text-neutral-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Enviar outra solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {/* Badge opcional de projeto de referência */}
                {projetoReferencia && (
                  <div className="flex items-center justify-between px-3 py-1.5 bg-white/5 border border-white/15 text-xs text-neutral-300">
                    <span className="truncate">
                      Padrão de referência: <strong className="text-white">{projetoReferencia}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setProjetoReferencia('')}
                      className="text-neutral-400 hover:text-white ml-2 cursor-pointer"
                      title="Remover referência"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {errorMessage && (
                  <div className="flex items-center gap-2 p-3 bg-red-950/40 border border-red-500/30 text-red-200 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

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
                    WhatsApp / Telefone para Contato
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
                    {isSubmitting ? 'Registrando Solicitação...' : 'Enviar Solicitação de Análise'}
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
