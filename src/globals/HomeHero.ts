import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { authenticated } from '../access/authenticated'

export const HomeHero: GlobalConfig = {
  slug: 'home-hero',
  label: 'Página Inicial (Hero)',
  admin: {
    group: 'Site & Portfólio',
    description: 'Edite a foto panorâmica de abertura, os textos principais e os indicadores do topo do site.',
  },
  access: {
    read: () => true,
    update: authenticated,
  },
  hooks: {
    afterChange: [
      ({ req: { context } }) => {
        if (!context.disableRevalidate) {
          revalidatePath('/')
        }
      },
    ],
  },
  fields: [
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto Panorâmica de Abertura (Hero)',
      admin: {
        description:
          'Imagem principal exibida no topo do site. Recomendado: horizontal em alta resolução (1920×1080 px). Se vazio, usa a imagem padrão da DJG.',
      },
    },
    {
      name: 'headline',
      type: 'text',
      label: 'Título Principal (Destaque)',
      defaultValue: 'Liberdade que mora na escolha.',
      admin: {
        placeholder: 'Ex: Liberdade que mora na escolha.',
      },
    },
    {
      name: 'headlineSecondary',
      type: 'text',
      label: 'Complemento do Título (Tom Suave)',
      defaultValue: 'Viva a sua vida e deixe a materialização do seu projeto com a DJG.',
      admin: {
        placeholder: 'Ex: Viva a sua vida e deixe a materialização do seu projeto com a DJG.',
      },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtítulo / Descrição',
      defaultValue:
        'Arquitetura autoral executada com rigor milimétrico, presença dos diretores no canteiro e controle financeiro transparente.',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'stat1Value',
          type: 'text',
          label: 'Indicador 1 — Valor',
          defaultValue: '14 Anos',
          admin: { width: '25%' },
        },
        {
          name: 'stat1Label',
          type: 'text',
          label: 'Indicador 1 — Legenda',
          defaultValue: 'Solidez em Engenharia',
          admin: { width: '25%' },
        },
        {
          name: 'stat2Value',
          type: 'text',
          label: 'Indicador 2 — Valor',
          defaultValue: '100%',
          admin: { width: '25%' },
        },
        {
          name: 'stat2Label',
          type: 'text',
          label: 'Indicador 2 — Legenda',
          defaultValue: 'Fidelidade ao Prazo',
          admin: { width: '25%' },
        },
      ],
    },
  ],
  versions: false,
}
