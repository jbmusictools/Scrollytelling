import React from 'react'

export default function StatsSection({ section }) {
  const { content = {}, style = {} } = section
  const items = content.items || []
  const accent = style.accentColor || '#6366f1'

  return (
    <div style={{
      backgroundColor: style.backgroundColor || '#0f172a',
      color: style.textColor || '#ffffff',
      padding: `${style.padding || '8rem'} 2rem`,
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {content.heading && (
          <h2 style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '0.75rem',
          }}>
            {content.heading}
          </h2>
        )}
        {content.subheading && (
          <p style={{ opacity: 0.5, marginBottom: '5rem', fontSize: '1.05rem' }}>
            {content.subheading}
          </p>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(items.length, 4)}, 1fr)`,
          gap: '3rem',
        }}>
          {items.map((item, i) => (
            <div key={i} style={{ position: 'relative' }}>
              {/* Divider line (not last) */}
              {i < items.length - 1 && (
                <div style={{
                  position: 'absolute', right: '-1.5rem', top: '20%', bottom: '20%',
                  width: 1, background: 'rgba(255,255,255,0.08)',
                }} />
              )}
              <div style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 900,
                color: accent,
                lineHeight: 1,
                marginBottom: '0.5rem',
                letterSpacing: '-0.03em',
              }}>
                {item.value}{item.suffix}
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.5, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
