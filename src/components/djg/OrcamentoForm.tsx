'use client'

import React, { useState } from 'react'

export const OrcamentoForm: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    servico: 'Construção Residencial do Zero',
    estagio: 'Já tenho o terreno e o projeto arquitetônico',
    mensagem: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="orcamento" className="py-24 bg-gradient-to-b from-djg-navy-dark via-djg-navy to-[#071526] relative">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent backdrop-blur-xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Col: Explanatory */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-djg-orange/15 border border-djg-orange/30 text-xs font-semibold text-orange-400">
                <span>Análise de Projeto e Orçamento</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Dê o primeiro passo para a sua construção
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Envie as informações básicas da sua ideia. Nossa equipe técnica avaliará a viabilidade do projeto e retornará com uma análise prévia personalizada.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                  <span>Sem custo e sem compromisso</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                  <span>Retorno técnico em até 24h úteis</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-djg-cyan flex-shrink-0"></span>
                  <span>Atendimento consultivo com engenheiro</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-slate-400 mb-1">Central de Atendimento Telefônico:</p>
                <div className="flex flex-col gap-1 text-sm font-semibold text-slate-200">
                  <a href="tel:63992651933" className="hover:text-djg-cyan transition-colors">
                    (63) 99265-1933
                  </a>
                  <a href="tel:63984593730" className="hover:text-djg-cyan transition-colors text-slate-400">
                    (63) 98459-3730
                  </a>
                </div>
              </div>
            </div>

            {/* Right Col: Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">
                    Recebido
                  </span>
                  <h3 className="text-xl font-bold text-white">Solicitação Recebida com Sucesso!</h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
                    Obrigado, <strong>{formData.nome}</strong>. Nossa equipe técnica entrará em contato pelo número <strong>{formData.telefone}</strong> para dar andamento à sua análise de projeto.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-djg-cyan hover:underline pt-2 inline-block"
                  >
                    Enviar nova solicitação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Seu Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Ex: Carlos Eduardo"
                      className="w-full px-4 py-3 rounded-xl bg-djg-navy/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-djg-cyan focus:ring-1 focus:ring-djg-cyan transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Telefone / Celular *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder="(63) 99999-9999"
                        className="w-full px-4 py-3 rounded-xl bg-djg-navy/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-djg-cyan focus:ring-1 focus:ring-djg-cyan transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        E-mail (Opcional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="seuemail@exemplo.com"
                        className="w-full px-4 py-3 rounded-xl bg-djg-navy/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-djg-cyan focus:ring-1 focus:ring-djg-cyan transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Tipo de Serviço *
                      </label>
                      <select
                        value={formData.servico}
                        onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-djg-navy border border-white/15 text-white text-sm focus:outline-none focus:border-djg-cyan focus:ring-1 focus:ring-djg-cyan transition-colors"
                      >
                        <option value="Construção Residencial do Zero">Construção Residencial do Zero</option>
                        <option value="Reforma de Alto Padrão">Reforma de Alto Padrão</option>
                        <option value="Gestão e Execução de Obra">Gestão Completa de Obra</option>
                        <option value="Compatibilização de Projetos">Compatibilização de Projetos</option>
                        <option value="Outro Serviço">Outro Serviço</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Estágio Atual *
                      </label>
                      <select
                        value={formData.estagio}
                        onChange={(e) => setFormData({ ...formData, estagio: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-djg-navy border border-white/15 text-white text-sm focus:outline-none focus:border-djg-cyan focus:ring-1 focus:ring-djg-cyan transition-colors"
                      >
                        <option value="Já tenho o terreno e o projeto arquitetônico">Já tenho terreno e projeto</option>
                        <option value="Tenho terreno, mas preciso de projeto">Tenho terreno, falta projeto</option>
                        <option value="Ainda vou comprar o terreno">Ainda vou comprar o terreno</option>
                        <option value="Imóvel pronto para reforma">Imóvel pronto para reforma</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Observações ou Detalhes (Opcional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      placeholder="Conte sobre localização, metragem desejada ou particularidades da sua obra..."
                      className="w-full px-4 py-3 rounded-xl bg-djg-navy/80 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-djg-cyan focus:ring-1 focus:ring-djg-cyan transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-djg-orange to-amber-600 hover:from-amber-600 hover:to-djg-orange text-white font-bold text-base shadow-lg shadow-orange-950/30 transition-all flex items-center justify-center transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Enviar Solicitação de Análise</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
