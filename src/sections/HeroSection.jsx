import React from 'react'

export default function HeroSection({ section }) {
  const { content = {}, style = {} } = section
  const bg = style.backgroundGradient || style.backgroundColor || '#0f172a'

  return (
    <div
      style={{
        minHeight: style.height || '100vh',
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: style.textAlign || 'center',
        color: style.textColor || '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.07,
        backgroundImage: 'radial-gradient(circle at 20% 80%, #818cf8 0%, transparent 50%), radial-gradient(circle at 80% 20%, #c084fc 0%, transparent 50%)',
      }} />

      <div style={{ maxWidth: 800, padding: '4rem 2rem', position: 'relative', zIndex: 1 }}>
        {content.badge && (
          <div style={{
            display: 'inline-block',
            background: `${style.accentColor || '#6366f1'}22`,
            border: `1px solid ${style.accentColor || '#6366f1'}44`,
            color: style.accentColor || '#818cf8',
            padding: '0.35rem 1.1rem',
            borderRadius: 999,
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: 600,
            marginBottom: '2rem',
          }}>
            {content.badge}
          </div>
        )}

        <h1 style={{
          fontSize: 'clamp(2.5rem, 7vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '1.5rem',
          letterSpacing: '-0.02em',
        }}>
          {content.heading || 'Tell Your Story'}
        </h1>

        {content.subheading && (
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
            opacity: 0.75,
            maxWidth: 560,
            margin: '0 auto 2.5rem',
            lineHeight: 1.6,
          }}>
            {content.subheading}
          </p>
        )}

        {content.ctaText && (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: style.textAlign === 'center' ? 'center' : 'flex-start', flexWrap: 'wrap' }}>
            <a
              href={content.ctaLink || '#'}
              style={{
                display: 'inline-block',
                padding: '0.85rem 2.5rem',
                background: style.accentColor || '#6366f1',
                color: '#fff',
                textDecoration: 'none',
                borderRadius: 8,
                fontWeight: 600,
                fontSize: '1rem',
              }}
            >
              {content.ctaText}
            </a>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        opacity: 0.4, fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
        color: style.textColor || '#fff',
      }}>
        <span>Scroll</span>
        <div style={{ width: 1, height: 32, background: 'currentColor' }} />
      </div>
    </div>
  )
}
