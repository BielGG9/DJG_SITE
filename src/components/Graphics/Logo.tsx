import React from 'react'

export const Logo: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <img
        src="/images/djg/djg_logo.png"
        alt="DJG Engenharia"
        style={{
          maxHeight: '40px',
          maxWidth: '180px',
          objectFit: 'contain',
        }}
      />
      <span
        style={{
          fontSize: '1.05rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: 'var(--theme-elevation-1000, #f4f4f5)',
          textTransform: 'uppercase',
        }}
      >
        DJG <span style={{ color: 'var(--theme-text-muted, #9ca3af)', fontWeight: 400 }}>Painel</span>
      </span>
    </div>
  )
}

export default Logo
