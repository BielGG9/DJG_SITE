import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Mídia / Imagem',
    plural: 'Mídias & Imagens',
  },
  admin: {
    defaultColumns: ['filename', 'category', 'alt', 'filesize', 'updatedAt'],
    group: 'Vitrine & Portfólio',
    description: 'Biblioteca geral de fotografias arquitetônicas, plantas e arquivos do site.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Texto Alternativo (Alt)',
      admin: {
        description: 'Descrição da imagem para acessibilidade e otimização nos motores de busca (SEO).',
      },
    },
    {
      name: 'category',
      type: 'select',
      label: 'Categoria da Imagem',
      defaultValue: 'projects',
      options: [
        { label: 'Obras & Projetos', value: 'projects' },
        { label: 'Banners & Capas', value: 'banners' },
        { label: 'Institucional & Equipe', value: 'institutional' },
        { label: 'Identidade Visual & Logos', value: 'branding' },
        { label: 'Geral / Outros', value: 'general' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'caption',
      type: 'richText',
      label: 'Legenda',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    // Upload to the public/media directory in Next.js making them publicly accessible even outside of Payload
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
    // Item 16: Restringir uploads (MIME whitelist para prevenir execução de scripts/malware)
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/avif',
      'application/pdf',
    ],
  },
}
