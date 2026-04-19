import React from 'react'

export default function TimelineSection({ section }) {
  const { content = {}, style = {} } = section
  const events = content.events || []
  const accent = style.accentColor || '#6366f1'

  return (
    <div style={{
      backgroundColor: style.backgroundColor || '#ffffff',
      color: style.textColor || '#1e293b',
      padding: '7rem 2rem',
    }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {content.heading && (
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            textAlign: 'center',
            marginBottom: '5rem',
            color: style.textColor || '#0f172a',
          }}>
            {content.heading}
          </h2>
        )}

        <div style={{ position: 'relative', paddingLeft: '3rem' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: 2, background: style.lineColor || '#e2e8f0',
          }} />

          {events.map((ev, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: '3.5rem' }}>
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: '-3.5rem',
                top: '0.25rem',
                width: 14, height: 14,
                borderRadius: '50%',
                background: accent,
                boxShadow: `0 0 0 3px ${accent}22`,
              }} />

              <div style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: accent,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}>
                {ev.year}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                {ev.title}
              </h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.65 }}>
                {ev.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
