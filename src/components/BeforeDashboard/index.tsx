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
  Home,
  MessageSquare,
  Briefcase,
  LayoutTemplate,
} from 'lucide-react'
import './index.css'

function formatBytes(bytes?: number | null): string {
  if (!bytes) return ''
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

const LEAD_STATUS_LABELS: Record<string, string> = {
  novo: 'Novo',
  em_contato: 'Em contato',
  proposta_enviada: 'Proposta enviada',
  fechado: 'Fechado',
  arquivado: 'Arquivado',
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
  }> = []
  let recentLeads: Array<{
    id: string | number
    nome: string
    condominio: string
    faseObra: string
    status?: string | null
    createdAt?: string | null
  }> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const [mediaRes, obrasRes, leadsRes, depoimentosRes, recentMediaRes, recentLeadsRes] =
      await Promise.all([
        payload.count({ collection: 'media' }).catch(() => ({ totalDocs: 0 })),
        payload.count({ collection: 'obras' }).catch(() => ({ totalDocs: 0 })),
        payload.count({ collection: 'leads' }).catch(() => ({ totalDocs: 0 })),
        payload.count({ collection: 'depoimentos' }).catch(() => ({ totalDocs: 0 })),
        payload
          .find({
            collection: 'media',
            limit: 6,
            sort: '-createdAt',
            overrideAccess: true,
          })
          .catch(() => ({ docs: [] })),
        payload
          .find({
            collection: 'leads',
            limit: 5,
            sort: '-createdAt',
            overrideAccess: true,
          })
          .catch(() => ({ docs: [] })),
      ])

    mediaCount = mediaRes.totalDocs
    obrasCount = obrasRes.totalDocs
    leadsCount = leadsRes.totalDocs
    depoimentosCount = depoimentosRes.totalDocs
    recentMedia = (recentMediaRes.docs as typeof recentMedia) || []
    recentLeads = (recentLeadsRes.docs as typeof recentLeads) || []
  } catch {
    // Fallback gracioso se o banco estiver indisponível temporariamente
  }

  return (
    <div className="djg-dashboard">
      {/* Cabeçalho compacto com ações diretas */}
      <header className="djg-header">
        <div className="djg-header__info">
          <div className="djg-header__badge">
            <span className="djg-badge-pulse" />
            <span>DJG Engenharia — Painel Administrativo</span>
          </div>
          <h1 className="djg-header__title">Central do Site &amp; Portfólio</h1>
          <p className="djg-header__subtitle">
            Obras, canteiros ativos, depoimentos, topo do site e solicitações de orçamento — tudo
            publicado diretamente na página inicial.
          </p>
        </div>

        <div className="djg-header__actions">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="djg-btn djg-btn--outline"
          >
            <span>Ver Site</span>
            <ExternalLink size={15} />
          </a>
          <Link href="/admin/globals/home-hero" className="djg-btn djg-btn--outline">
            <LayoutTemplate size={15} />
            <span>Editar Topo (Hero)</span>
          </Link>
          <Link href="/admin/collections/obras/create" className="djg-btn djg-btn--primary">
            <Plus size={15} />
            <span>Nova Obra</span>
          </Link>
        </div>
      </header>

      {/* Grid de Métricas & Ações Rápidas */}
      <section className="djg-stats-grid">
        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <Home size={20} />
            </div>
            <Link
              href="/admin/collections/obras/create"
              className="djg-card__quick-add"
              title="Cadastrar nova obra"
            >
              <Plus size={15} />
            </Link>
          </div>
          <div className="djg-card__body">
            <span className="djg-card__count">{obrasCount}</span>
            <span className="djg-card__label">Obras &amp; Canteiros</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/obras" className="djg-card__link">
              <span>Gerenciar vitrine</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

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
              <span>Ver contatos &amp; propostas</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="djg-card">
          <div className="djg-card__top">
            <div className="djg-card__icon-wrapper">
              <ImageIcon size={20} />
            </div>
            <Link
              href="/admin/collections/media/create"
              className="djg-card__quick-add"
              title="Enviar nova imagem"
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
              <span>Abrir biblioteca</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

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
            <span className="djg-card__label">Depoimentos</span>
          </div>
          <div className="djg-card__footer">
            <Link href="/admin/collections/depoimentos" className="djg-card__link">
              <span>Gerenciar avaliações</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Últimos Orçamentos Recebidos */}
      <section className="djg-section">
        <div className="djg-section__header">
          <div className="djg-section__title-group">
            <Briefcase size={18} className="djg-section__icon" />
            <h2 className="djg-section__title">Últimas Solicitações de Análise</h2>
          </div>
          <Link href="/admin/collections/leads" className="djg-link-all">
            <span>Ver todos ({leadsCount})</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentLeads.length > 0 ? (
          <div className="djg-leads-list">
            {recentLeads.map((lead) => (
              <Link
                key={lead.id}
                href={`/admin/collections/leads/${lead.id}`}
                className="djg-lead-row"
              >
                <div className="djg-lead-row__main">
                  <span className="djg-lead-row__name">{lead.nome}</span>
                  <span className="djg-lead-row__meta">
                    {lead.condominio} • {lead.faseObra}
                  </span>
                </div>
                <span className={`djg-lead-badge djg-lead-badge--${lead.status || 'novo'}`}>
                  {LEAD_STATUS_LABELS[lead.status || 'novo'] || 'Novo'}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="djg-empty-inline">
            Nenhuma solicitação de orçamento recebida ainda. Os formulários enviados no site
            aparecerão aqui automaticamente.
          </p>
        )}
      </section>

      {/* Fotos Recentes no Acervo */}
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

        {recentMedia.length > 0 ? (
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
            <p>
              Comece a alimentar o acervo enviando fotografias de obras, banners e depoimentos.
            </p>
            <Link href="/admin/collections/media/create" className="djg-btn djg-btn--primary">
              <Plus size={16} />
              <span>Fazer Primeiro Upload</span>
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
