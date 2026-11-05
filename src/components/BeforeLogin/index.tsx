import React from 'react'

const BeforeLogin: React.FC = () => {
  return (
    <div style={{ marginBottom: '1.75rem', textAlign: 'center' }}>
      <h2
        style={{
          margin: '0 0 0.35rem 0',
          fontSize: '1.2rem',
          fontWeight: 600,
          letterSpacing: '-0.01em',
          color: 'var(--theme-elevation-1000, #f4f4f5)',
        }}
      >
        Gestão DJG Engenharia
      </h2>
      <p
        style={{
          margin: 0,
          fontSize: '0.85rem',
          lineHeight: 1.5,
          color: 'var(--theme-text-muted, #9ca3af)',
        }}
      >
        Acesso restrito para administração de acervo arquitetônico, obras e páginas.
      </p>
    </div>
  )
}

export default BeforeLogin
