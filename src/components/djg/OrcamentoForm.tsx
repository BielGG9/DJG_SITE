'use client'

import React, { useState, useEffect } from 'react'
import { ArrowRight, CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const FASES_OBRA = [
  'Apenas o lote / terreno',
  'Em fase de projeto',
  'Projeto pronto (pronto p/ construir)',
  'Obra em andamento / Reforma',
  'Outro',
]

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

  // Escuta seleção de projeto a partir do modal de fotos
  useEffect(() => {
    const handleSetProjeto = (event: Event) => {
      const e = event as CustomEvent<{ projeto?: string; condominio?: string }>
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
      // eslint-disable-next-line react-hooks/set-state-in-effect -- parâmetro de URL só é lido no cliente após a montagem
      if (p) setProjetoReferencia(p)
    }

    return () => {
      window.removeEventListener('djg:selecionar-projeto', handleSetProjeto)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.faseObra) {
      setErrorMessage('Por favor, selecione a fase da obra.')
      return
    }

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
    } catch (err) {
      setErrorMessage(
        (err instanceof Error && err.message) ||
          'Erro ao conectar com os servidores. Tente novamente.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="w-full bg-[#0c0d10] text-[#f4f4f5] py-20 relative overflow-hidden"
      id="analise"
    >
      <div id="orcamento" className="scroll-mt-24" />

      <div className="w-full max-w-3xl mx-auto px-6 relative z-10">
        <Card className="rounded-none bg-[#14171d] border-white/10 text-[#f4f4f5] p-8 sm:p-12 shadow-2xl flex flex-col items-center">
          {/* Cabeçalho no Topo */}
          <CardHeader className="p-0 text-center max-w-xl mx-auto mb-8 flex flex-col items-center gap-2">
            <Badge
              variant="outline"
              className="rounded-none border-transparent bg-transparent px-0 py-0 text-[0.7rem] uppercase tracking-widest text-neutral-400 font-mono"
            >
              Atendimento Exclusivo • Diretoria Técnica
            </Badge>
            <CardTitle className="font-headline text-2xl sm:text-3xl font-medium text-white tracking-tight">
              Análise Técnica e Viabilidade do seu Projeto
            </CardTitle>
            <CardDescription className="text-sm text-neutral-400 leading-relaxed font-light">
              Preencha seus dados para receber um diagnóstico de viabilidade executiva e estimativa
              orçamentária detalhada com a nossa diretoria de engenharia em até 24h úteis.
            </CardDescription>
          </CardHeader>

          {/* Minimal Form Container */}
          <CardContent className="w-full bg-[#0c0d10] p-6 sm:p-8 border border-white/10">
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
                  Obrigado, <strong className="text-white font-medium">{formData.nome}</strong>. Os
                  detalhes do seu projeto foram registrados diretamente no sistema da diretoria de
                  engenharia da DJG.
                </p>
                <Alert className="rounded-none bg-white/5 border-white/10 text-neutral-300">
                  <ShieldCheck className="w-4 h-4 text-neutral-400" />
                  <AlertDescription className="text-xs text-neutral-300 justify-items-center">
                    <span>
                      Entraremos em contato no WhatsApp:{' '}
                      <strong className="text-white font-mono">{formData.whatsapp}</strong>
                    </span>
                  </AlertDescription>
                </Alert>
                <p className="text-[11px] text-neutral-400 font-light">
                  Prazo de resposta técnica: até 24h úteis.
                </p>
                <div className="pt-2">
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ nome: '', whatsapp: '', condominio: '', faseObra: '' })
                      setProjetoReferencia('')
                    }}
                    className="text-xs text-neutral-400 hover:text-white cursor-pointer"
                  >
                    Enviar outra solicitação
                  </Button>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {/* Badge opcional de projeto de referência */}
                {projetoReferencia && (
                  <div className="flex items-center justify-between px-3 py-1.5 bg-white/5 border border-white/15 text-xs text-neutral-300">
                    <span className="truncate">
                      Padrão de referência:{' '}
                      <strong className="text-white">{projetoReferencia}</strong>
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setProjetoReferencia('')}
                      className="size-6 text-neutral-400 hover:text-white hover:bg-white/10 ml-2 cursor-pointer"
                      title="Remover referência"
                      aria-label="Remover referência"
                    >
                      <X className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                )}

                {errorMessage && (
                  <Alert
                    variant="destructive"
                    className="rounded-none bg-red-950/40 border-red-500/30 text-red-200"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <AlertDescription className="text-xs text-red-200">
                      {errorMessage}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex flex-col gap-1.5">
                  <Label
                    className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                    htmlFor="nome"
                  >
                    Nome Completo
                  </Label>
                  <Input
                    className="h-11 rounded-none px-3.5 bg-[#14171d] border-white/15 text-white placeholder:text-neutral-500 text-sm focus-visible:border-white focus-visible:ring-white/20"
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
                  <Label
                    className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                    htmlFor="whatsapp"
                  >
                    WhatsApp / Telefone para Contato
                  </Label>
                  <Input
                    className="h-11 rounded-none px-3.5 bg-[#14171d] border-white/15 text-white placeholder:text-neutral-500 text-sm focus-visible:border-white focus-visible:ring-white/20"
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
                    <Label
                      className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                      htmlFor="condominio"
                    >
                      Condomínio / Lote
                    </Label>
                    <Input
                      className="h-11 rounded-none px-3.5 bg-[#14171d] border-white/15 text-white placeholder:text-neutral-500 text-sm focus-visible:border-white focus-visible:ring-white/20"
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
                    <Label
                      className="text-[0.7rem] uppercase tracking-wider text-neutral-400 font-medium"
                      htmlFor="faseObra"
                    >
                      Fase da Obra
                    </Label>
                    <Select
                      required
                      value={formData.faseObra}
                      onValueChange={(value) => setFormData({ ...formData, faseObra: value })}
                    >
                      <SelectTrigger
                        id="faseObra"
                        className="h-11 w-full rounded-none px-3 bg-[#14171d] border-white/15 text-white data-[placeholder]:text-neutral-500 text-sm focus:ring-white/20 focus:border-white cursor-pointer"
                      >
                        <SelectValue placeholder="Selecione a fase" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none bg-[#14171d] border-white/15 text-white">
                        {FASES_OBRA.map((fase) => (
                          <SelectItem
                            key={fase}
                            value={fase}
                            className="rounded-none focus:bg-white/10 focus:text-white cursor-pointer"
                          >
                            {fase}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  className="w-full mt-2 h-12 rounded-none bg-white hover:bg-neutral-200 text-[#0c0d10] text-xs font-semibold uppercase tracking-wider gap-2 disabled:opacity-50 cursor-pointer"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? 'Registrando Solicitação...' : 'Enviar Solicitação de Análise'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
