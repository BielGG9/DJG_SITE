import React from 'react'
import Link from 'next/link'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import {
  Image as ImageIcon,
  ExternalLink,
  Plus,
  Sparkles,
  Upload,
  ArrowRight,
  Database,
  Home,
  MessageSquare,
  Briefcase,
  Compass,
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
  let obrasCount = 0
  let leadsCount = 0
  let depoimentosCount = 0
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
    const [mediaRes, obrasRes, leadsRes, depoimentosRes] = await Promise.all([
      payload.count({ collection: 'media' }).catch(() => ({ totalDocs: 0 })),
      payload.count({ collection: 'obras' }).catch(() => ({ totalDocs: 0 })),
      payload.count({ collection: 'leads' }).catch(() => ({ totalDocs: 0 })),
      payload.count({ collection: 'depoimentos' }).catch(() => ({ totalDocs: 0 })),
    ])

    mediaCount = mediaRes.totalDocs
    obrasCount = obrasRes.totalDocs
    leadsCount = leadsRes.totalDocs
    depoimentosCount = depoimentosRes.totalDocs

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
            <span>DJG Engenharia — Painel Exclusivo</span>
          </div>
          <h1 className="djg-header__title">Central do Portfólio & Obras</h1>
          <p className="djg-header__subtitle">
            Gerencie as residências da vitrine, fotos de canteiros ativos, depoimentos e orçamentos recebidos.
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
          <Link href="/admin/collections/obras/create" className="djg-btn djg-btn--primary">
            <Plus size={15} />
            <span>Cadastrar Nova Obra</span>
          </Link>
        </div>
      </header>

      {/* Grid de Métricas & Ações Rápidas Customizado para DJG */}
      <section className="djg-stats-grid">
        {/* Card 1: Obras & Residências */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <Home size={20} />
            </div>
            <Link
              href="/admin/collections/obras/create"
              className="djg-card__quick-add"
              title="Cadastrar nova residência"
            >
              <Plus size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{obrasCount}</span>
            <span className="djg-card__label">Obras no Portfólio</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/obras" className="djg-card__link">
              <span>Gerenciar vitrine de obras</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Card 2: Leads / Orçamentos Recebidos */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <Briefcase size={20} />
            </div>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{leadsCount}</span>
            <span className="djg-card__label">Orçamentos Recebidos</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/leads" className="djg-card__link">
              <span>Ver contatos & propostas</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Card 3: Fotos & Mídias */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <ImageIcon size={20} />
            </div>
            <Link
              href="/admin/collections/media/create"
              className="djg-card__quick-add"
              title="Fazer novo upload de imagem"
            >
              <Upload size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{mediaCount}</span>
            <span className="djg-card__label">Fotos no Acervo</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/media" className="djg-card__link">
              <span>Abrir galeria de mídia</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Card 4: Depoimentos de Clientes */}
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <MessageSquare size={20} />
            </div>
            <Link
              href="/admin/collections/depoimentos/create"
              className="djg-card__quick-add"
              title="Cadastrar depoimento"
            >
              <Plus size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{depoimentosCount}</span>
            <span className="djg-card__label">Depoimentos Publicados</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/depoimentos" className="djg-card__link">
              <span>Gerenciar avaliações</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* GUIA VISUAL: ONDE CADA FOTO APARECE NO SITE? */}
      <section className="djg-section djg-guide-section">
        <div className="djg-section__header">
          <div className="djg-section__title-group">
            <Compass size={18} className="djg-section__icon" />
            <div>
              <h2 className="djg-section__title">Guia Visual: Onde cada foto aparece no site?</h2>
              <p className="djg-section__desc">
                Entenda visualmente onde as imagens cadastradas no painel são exibidas para os visitantes.
              </p>
            </div>
          </div>
        </div>

        <div className="djg-guide-grid">
          {/* Card 1: Foto de Capa da Obra */}
          <div className="djg-guide-card">
            <div className="djg-guide-card__badge">1. Vitrine Principal da Home</div>
            <div className="djg-guide-card__wireframe">
              <div className="djg-wf-card">
                <div className="djg-wf-card__img">
                  <span>📸 FOTO DE CAPA</span>
                </div>
                <div className="djg-wf-card__content">
                  <div className="djg-wf-card__pill">Orla 14 • 1.100 m²</div>
                  <div className="djg-wf-card__title">Villa Orla 14</div>
                  <div className="djg-wf-card__sub">Piscina em Balanço & Vista Lago</div>
                </div>
              </div>
            </div>
            <h3 className="djg-guide-card__title">Foto de Capa da Obra</h3>
            <p className="djg-guide-card__desc">
              É a imagem principal que chama a atenção do cliente na grade de obras da página inicial.
            </p>
            <div className="djg-guide-card__specs">
              <span><strong>Onde cadastrar:</strong> Campo &quot;Foto de Capa&quot; em Obras & Residências</span>
              <span><strong>Formato ideal:</strong> Horizontal (16:9 ou 4:3), mín. 1200×800 px</span>
            </div>
          </div>

          {/* Card 2: Álbum / Memorial */}
          <div className="djg-guide-card">
            <div className="djg-guide-card__badge">2. Modal em Tela Cheia (Detalhes)</div>
            <div className="djg-guide-card__wireframe">
              <div className="djg-wf-modal">
                <div className="djg-wf-modal__main">
                  <span>🖼️ FOTO AMPLIADA EM ALTA DEFINIÇÃO</span>
                </div>
                <div className="djg-wf-modal__thumbs">
                  <div className="active">Fachada</div>
                  <div>Living</div>
                  <div>Gourmet</div>
                </div>
              </div>
            </div>
            <h3 className="djg-guide-card__title">Álbum de Fotos da Residência</h3>
            <p className="djg-guide-card__desc">
              Fotos que o visitante navega ao clicar no botão &quot;Memorial Fotográfico&quot; da obra (fachada, living, gourmet).
            </p>
            <div className="djg-guide-card__specs">
              <span><strong>Onde cadastrar:</strong> Lista &quot;Álbum de Fotos&quot; dentro de cada Obra</span>
              <span><strong>Formato ideal:</strong> Alta resolução (1920×1080 px ou superior)</span>
            </div>
          </div>

          {/* Card 3: Banner Monumental Hero */}
          <div className="djg-guide-card">
            <div className="djg-guide-card__badge">3. Topo do Site (Hero)</div>
            <div className="djg-guide-card__wireframe">
              <div className="djg-wf-hero">
                <div className="djg-wf-hero__bg">
                  <span>🏛️ FOTO PANORÂMICA DE ABERTURA</span>
                </div>
                <div className="djg-wf-hero__text">
                  <div className="title">Liberdade que mora na escolha...</div>
                  <div className="bar" />
                </div>
              </div>
            </div>
            <h3 className="djg-guide-card__title">Banner Imersivo de Abertura</h3>
            <p className="djg-guide-card__desc">
              Foto que ocupa toda a tela inicial do site, com gradiente sóbrio que valoriza o impacto arquitetônico.
            </p>
            <div className="djg-guide-card__specs">
              <span><strong>Onde cadastrar:</strong> Categoria &quot;Banners & Capas&quot; em Mídias</span>
              <span><strong>Formato ideal:</strong> Panorâmico (1920×1080 px ou 2560 px)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Mídias Recentes */}
      <section className="djg-section">
        <div className="djg-section__header">
          <div className="djg-section__title-group">
            <Sparkles size={18} className="djg-section__icon" />
            <h2 className="djg-section__title">Fotos Recentes no Acervo</h2>
          </div>
          <Link href="/admin/collections/media" className="djg-link-all">
            <span>Ver todas ({mediaCount})</span>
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
                      // eslint-disable-next-line @next/next/no-img-element -- asset estático renderizado no painel admin do Payload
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
