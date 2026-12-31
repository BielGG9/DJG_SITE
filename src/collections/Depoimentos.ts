import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { authenticated } from '../access/authenticated'
import { anyone } from '../access/anyone'

const revalidateHome = ({ req: { context } }: { req: { context: Record<string, unknown> } }) => {
  if (!context.disableRevalidate) {
    revalidatePath('/')
  }
}

export const Depoimentos: CollectionConfig = {
  slug: 'depoimentos',
  labels: {
    singular: 'Depoimento de Cliente',
    plural: 'Depoimentos de Clientes',
  },
  access: {
    create: authenticated,
    read: anyone,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'local', 'ordem', 'updatedAt'],
    group: 'Site & Portfólio',
    description: 'Gerencie os depoimentos e avaliações de proprietários exibidos na página inicial.',
  },
  hooks: {
    afterChange: [revalidateHome],
    afterDelete: [revalidateHome],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'nome',
          type: 'text',
          required: true,
          label: 'Nome do Proprietário',
          admin: {
            width: '50%',
            placeholder: 'Ex: Mariana, Danilo, Paulo',
          },
        },
        {
          name: 'local',
          type: 'text',
          required: true,
          label: 'Condomínio / Empreendimento',
          admin: {
            width: '50%',
            placeholder: 'Ex: Alphaville 2, Aldeia do Sol, Polinésia',
          },
        },
      ],
    },
    {
      name: 'depoimento',
      type: 'textarea',
      required: true,
      label: 'Texto do Depoimento',
      admin: {
        description: 'A mensagem compartilhada pelo cliente sobre a transparência, presença em obra e qualidade executiva.',
      },
    },
    {
      name: 'foto',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto do Proprietário (Opcional)',
      admin: {
        description: 'Se não informada, o site gerará automaticamente um avatar elegante com a inicial do nome.',
      },
    },
    {
      name: 'ordem',
      type: 'number',
      defaultValue: 0,
      label: 'Ordem de Exibição',
      admin: {
        position: 'sidebar',
        description: 'Menor número aparece primeiro no carrossel de depoimentos.',
      },
    },
  ],
}
