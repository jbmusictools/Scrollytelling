import React from 'react'

export default function QuoteSection({ section }) {
  const { content = {}, style = {} } = section
  const accent = style.accentColor || '#818cf8'

  return (
    <div style={{
      backgroundColor: style.backgroundColor || '#1e1b4b',
      color: style.textColor || '#ffffff',
      padding: `${style.padding || '8rem'} 2rem`,
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
        {/* Quotation mark */}
        <div style={{
          fontSize: '8rem',
          lineHeight: 0.8,
          color: accent,
          opacity: 0.15,
          fontFamily: 'Georgia, serif',
          position: 'absolute',
          top: '-1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}>
          "
        </div>

        <blockquote style={{
          fontSize: `clamp(1.35rem, 3.5vw, ${style.fontSize || '2rem'})`,
          lineHeight: 1.5,
          fontWeight: 500,
          fontStyle: 'italic',
          marginBottom: '3rem',
          position: 'relative',
          zIndex: 1,
        }}>
          "{content.quote}"
        </blockquote>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
          <div style={{ width: 48, height: 1, background: accent, opacity: 0.4 }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{content.author}</div>
            {content.role && (
              <div style={{ fontSize: '0.85rem', opacity: 0.5, marginTop: 2 }}>{content.role}</div>
            )}
          </div>
          <div style={{ width: 48, height: 1, background: accent, opacity: 0.4 }} />
        </div>
      </div>
    </div>
  )
}
