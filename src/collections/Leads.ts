import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: {
    singular: 'Lead / Orçamento',
    plural: 'Leads de Orçamento',
  },
  access: {
    create: anyone,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'whatsapp', 'condominio', 'faseObra', 'status', 'createdAt'],
    group: 'Comercial & Orçamentos',
    description: 'Solicitações de análise e orçamentos enviados através do site.',
  },
  fields: [
    {
      name: 'nome',
      type: 'text',
      required: true,
      label: 'Nome do Cliente',
    },
    {
      name: 'whatsapp',
      type: 'text',
      required: true,
      label: 'WhatsApp / Telefone',
    },
    {
      name: 'condominio',
      type: 'text',
      required: true,
      label: 'Condomínio ou Lote',
    },
    {
      name: 'faseObra',
      type: 'select',
      required: true,
      label: 'Fase da Obra',
      options: [
        { label: 'Apenas o lote / terreno', value: 'Apenas o lote / terreno' },
        { label: 'Em fase de projeto', value: 'Em fase de projeto' },
        { label: 'Projeto pronto (pronto p/ construir)', value: 'Projeto pronto (pronto p/ construir)' },
        { label: 'Obra em andamento / Reforma', value: 'Obra em andamento / Reforma' },
        { label: 'Outro', value: 'Outro' },
      ],
    },
    {
      name: 'projetoReferencia',
      type: 'text',
      label: 'Projeto de Referência (Opcional)',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'novo',
      label: 'Status Comercial',
      options: [
        { label: 'Novo Lead', value: 'novo' },
        { label: 'Em Contato', value: 'em_contato' },
        { label: 'Proposta Enviada', value: 'proposta_enviada' },
        { label: 'Fechado', value: 'fechado' },
        { label: 'Arquivado', value: 'arquivado' },
      ],
    },
    {
      name: 'observacoes',
      type: 'textarea',
      label: 'Anotações Internas da Diretoria',
    },
  ],
  timestamps: true,
}
