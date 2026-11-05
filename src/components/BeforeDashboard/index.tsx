import React from 'react'
import Link from 'next/link'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import {
  Image as ImageIcon,
  FileText,
  ExternalLink,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Upload,
  ArrowRight,
  Database,
  Layers,
} from 'lucide-react'
import { SeedButton } from './SeedButton'
import './index.css'

function formatBytes(bytes?: number | null): string {
  if (!bytes) return ''
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export default async function BeforeDashboard() {
  let mediaCount = 0
  let pagesCount = 0
  let postsCount = 0
  let recentMedia: Array<{
    id: string | number
    alt?: string | null
    filename?: string | null
    url?: string | null
    thumbnailURL?: string | null
    filesize?: number | null
    createdAt?: string | null
  }> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const [mediaRes, pagesRes, postsRes] = await Promise.all([
      payload.count({ collection: 'media' }).catch(() => ({ totalDocs: 0 })),
      payload.count({ collection: 'pages' }).catch(() => ({ totalDocs: 0 })),
      payload.count({ collection: 'posts' }).catch(() => ({ totalDocs: 0 })),
    ])

    mediaCount = mediaRes.totalDocs
    pagesCount = pagesRes.totalDocs
    postsCount = postsRes.totalDocs

    const recent = await payload.find({
      collection: 'media',
      limit: 6,
      sort: '-createdAt',
      overrideAccess: true,
    }).catch(() => ({ docs: [] }))

    recentMedia = (recent.docs as typeof recentMedia) || []
  } catch {
    // Fallback gracioso se o banco estiver indisponível temporariamente
  }

  return (
    <div className="djg-dashboard">
      {/* Top Banner / Header do Studio */}
      <header className="djg-header">
        <div className="djg-header__info">
          <div className="djg-header__badge">
            <span className="djg-badge-pulse" />
            <span>Painel de Controle DJG</span>
          </div>
          <h1 className="djg-header__title">Central de Gestão e Mídias</h1>
          <p className="djg-header__subtitle">
            Gerencie o acervo visual, páginas e publicações do seu portfólio de forma rápida e intuitiva.
          </p>
        </div>

        <div className="djg-header__actions">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="djg-btn djg-btn--outline"
          >
            <span>Ver Site ao Vivo</span>
            <ExternalLink size={15} />
          </a>
          <Link href="/admin/collections/media/create" className="djg-btn djg-btn--primary">
            <Upload size={15} />
            <span>Upload de Imagem</span>
          </Link>
        </div>
      </header>

      {/* Grid de Métricas & Ações Rápidas */}
      <section className="djg-stats-grid">
        {/* Card: Media / Imagens */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <ImageIcon size={20} />
            </div>
            <Link
              href="/admin/collections/media/create"
              className="djg-card__quick-add"
              title="Fazer novo upload"
            >
              <Plus size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{mediaCount}</span>
            <span className="djg-card__label">Imagens & Mídias</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/media" className="djg-card__link">
              <span>Abrir galeria de mídia</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Card: Páginas */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <Layers size={20} />
            </div>
            <Link
              href="/admin/collections/pages/create"
              className="djg-card__quick-add"
              title="Criar nova página"
            >
              <Plus size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{pagesCount}</span>
            <span className="djg-card__label">Páginas Estruturadas</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/pages" className="djg-card__link">
              <span>Gerenciar páginas</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Card: Posts / Artigos */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <FileText size={20} />
            </div>
            <Link
              href="/admin/collections/posts/create"
              className="djg-card__quick-add"
              title="Novo post"
            >
              <Plus size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{postsCount}</span>
            <span className="djg-card__label">Posts & Artigos</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/posts" className="djg-card__link">
              <span>Ver publicações</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Card: Globais (Header & Footer) */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <SlidersHorizontal size={20} />
            </div>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">Configurações</span>
            <span className="djg-card__label">Navegação do Site</span>
          </div>
          <div className="djg-card__footer djg-card__footer--split">
            <Link href="/admin/globals/header" className="djg-card__link">
              <span>Header</span>
              <ArrowRight size={14} />
            </Link>
            <span className="djg-card__sep">•</span>
            <Link href="/admin/globals/footer" className="djg-card__link">
              <span>Footer</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Seção de Mídias Recentes */}
      <section className="djg-section">
        <div className="djg-section__header">
          <div className="djg-section__title-group">
            <Sparkles size={18} className="djg-section__icon" />
            <h2 className="djg-section__title">Galeria de Uploads Recentes</h2>
          </div>
          <Link href="/admin/collections/media" className="djg-link-all">
            <span>Ver todas as imagens ({mediaCount})</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentMedia && recentMedia.length > 0 ? (
          <div className="djg-media-grid">
            {recentMedia.map((item) => {
              const displayUrl = item.thumbnailURL || item.url || ''
              return (
                <Link
                  key={item.id}
                  href={`/admin/collections/media/${item.id}`}
                  className="djg-media-item"
                >
                  <div className="djg-media-item__preview">
                    {displayUrl ? (
                      <img
                        src={displayUrl}
                        alt={item.alt || item.filename || 'Imagem'}
                        className="djg-media-item__img"
                      />
                    ) : (
                      <div className="djg-media-item__fallback">
                        <ImageIcon size={28} />
                      </div>
                    )}
                  </div>
                  <div className="djg-media-item__meta">
                    <span className="djg-media-item__name" title={item.filename || ''}>
                      {item.alt || item.filename || `Mídia #${item.id}`}
                    </span>
                    {item.filesize ? (
                      <span className="djg-media-item__size">{formatBytes(item.filesize)}</span>
                    ) : null}
                  </div>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="djg-empty-media">
            <div className="djg-empty-media__icon">
              <Upload size={32} />
            </div>
            <h3>Nenhuma imagem cadastrada ainda</h3>
            <p>Comece a alimentar o acervo do portfólio enviando fotografias, banners e identidades visuais.</p>
            <Link href="/admin/collections/media/create" className="djg-btn djg-btn--primary">
              <Plus size={16} />
              <span>Fazer Primeiro Upload</span>
            </Link>
          </div>
        )}
      </section>

      {/* Rodapé do Dashboard com Seed / Ferramentas de Apoio */}
      <footer className="djg-footer-panel">
        <div className="djg-footer-panel__content">
          <div className="djg-footer-panel__left">
            <Database size={16} />
            <span>Dados de Demonstração:</span>
          </div>
          <div className="djg-footer-panel__actions">
            <SeedButton />
          </div>
        </div>
      </footer>
    </div>
  )
}
