import type { CollectionConfig } from 'payload'
import { authenticated } from '../access/authenticated'
import { anyone } from '../access/anyone'

export const Obras: CollectionConfig = {
  slug: 'obras',
  labels: {
    singular: 'Obra / Residência',
    plural: 'Obras & Residências',
  },
  access: {
    create: authenticated,
    read: anyone,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'location', 'metragem', 'ordem', 'updatedAt'],
    group: 'Vitrine & Portfólio',
    description: 'Gerencie as obras exibidas no portfólio, canteiros ativos e memórias fotográficas da DJG.',
    livePreview: {
      url: () => {
        const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
        return `${serverUrl}/#obras`
      },
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Nome da Obra',
      admin: {
        placeholder: 'Ex: Villa Orla 14, Residência Alphaville 1',
        description: 'Nome de destaque da residência exibido na vitrine.',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'entregue',
      label: 'Status da Obra',
      options: [
        { label: '🏆 Obra Entregue (Vitrine Principal)', value: 'entregue' },
        { label: '🚧 Canteiro Ativo (Em Execução)', value: 'em_andamento' },
      ],
      admin: {
        description: 'Define em qual seção do site esta obra será apresentada.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'location',
          type: 'text',
          required: true,
          label: 'Localização / Condomínio',
          admin: {
            width: '50%',
            placeholder: 'Ex: Orla 14, Alphaville 2, Aldeia do Sol',
            description: 'Nome do condomínio fechado ou setor em Palmas - TO.',
          },
        },
        {
          name: 'metragem',
          type: 'text',
          required: true,
          label: 'Área Construída',
          admin: {
            width: '50%',
            placeholder: 'Ex: 1.100 m², 850 m²',
            description: 'Metragem total construída da residência.',
          },
        },
      ],
    },
    {
      name: 'conceito',
      type: 'text',
      required: true,
      label: 'Conceito Arquitetônico',
      admin: {
        placeholder: 'Ex: Piscina em Balanço & Vista Lago, Concreto Aparente & Madeira Nobre',
        description: 'Frase curta e marcante que resume os diferenciais estruturais da obra.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: '📸 Foto de Capa (Card da Vitrine)',
      admin: {
        description: 'Foto principal da obra. É esta imagem que aparece nos cards da página inicial. Recomendado: imagem paisagem (proporção 16:9 ou 4:3) de alta qualidade.',
      },
    },
    {
      name: 'descricao',
      type: 'textarea',
      required: true,
      label: 'Memorial Descritivo / Resumo do Projeto',
      admin: {
        placeholder: 'Descreva os materiais nobres, soluções técnicas, vãos livres e desafios executivos...',
        description: 'Texto exibido no modal descritivo quando o visitante clica para saber mais sobre a obra.',
      },
    },
    {
      name: 'photos',
      type: 'array',
      label: '🖼️ Álbum de Fotos & Detalhes Construtivos',
      labels: {
        singular: 'Foto do Álbum',
        plural: 'Fotos do Álbum',
      },
      admin: {
        description: 'Adicione fotos em alta resolução para compor o carrossel / álbum em tela cheia desta obra.',
        initCollapsed: false,
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Fotografia',
          admin: {
            description: 'Foto da área social, fachada, iluminação, área gourmet ou detalhes de acabamento.',
          },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              label: 'Título da Foto',
              admin: {
                width: '50%',
                placeholder: 'Ex: Fachada Principal ao Crepúsculo',
              },
            },
            {
              name: 'subtitle',
              type: 'text',
              label: 'Detalhe Técnico / Subtítulo',
              admin: {
                width: '50%',
                placeholder: 'Ex: Volumetria arrojada com balanço de concreto de 6 metros',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'ordem',
      type: 'number',
      defaultValue: 0,
      label: 'Ordem de Exibição no Site',
      admin: {
        position: 'sidebar',
        description: 'Menor número aparece primeiro no site (ex: 1 = primeiro card).',
      },
    },
  ],
}
