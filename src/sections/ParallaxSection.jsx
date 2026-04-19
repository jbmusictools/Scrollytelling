import React from 'react'

export default function ParallaxSection({ section }) {
  const { content = {}, style = {} } = section

  return (
    <div style={{
      height: style.height || '80vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: style.backgroundColor || '#0f172a',
    }}>
      {/* Background image / gradient */}
      {content.src ? (
        <div style={{
          position: 'absolute',
          inset: '-30%',
          backgroundImage: `url(${content.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      ) : (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, #0f172a 0%, #312e81 50%, #0f172a 100%)',
          opacity: 0.9,
        }} />
      )}

      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `rgba(0,0,0,${style.overlayOpacity ?? 0.55})`,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        color: style.textColor || '#ffffff',
        padding: '4rem 2rem',
        maxWidth: 800,
      }}>
        {/* Decorative line */}
        <div style={{
          width: 48, height: 2,
          background: style.accentColor || '#6366f1',
          margin: '0 auto 2rem',
        }} />

        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          marginBottom: '1.5rem',
          letterSpacing: '-0.02em',
        }}>
          {content.heading || 'A Sense of Depth'}
        </h2>

        <p style={{
          fontSize: '1.2rem',
          opacity: 0.8,
          maxWidth: 600,
          margin: '0 auto',
          lineHeight: 1.7,
        }}>
          {content.body}
        </p>
      </div>
    </div>
  )
}
