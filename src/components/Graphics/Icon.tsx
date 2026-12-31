import React from 'react'

export const Icon: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- asset estático renderizado no painel admin do Payload */}
      <img
        src="/images/djg/logo_symbol_transparent.png"
        alt="DJG"
        style={{
          width: '28px',
          height: '28px',
          objectFit: 'contain',
        }}
      />
    </div>
  )
}

export default Icon
