import React from 'react'

export default function PinSection({ section }) {
  const { content = {}, style = {} } = section
  const steps = content.steps || []
  const accent = style.accentColor || '#6366f1'

  return (
    <div style={{
      backgroundColor: style.backgroundColor || '#fafafa',
      color: style.textColor || '#0f172a',
      padding: '6rem 2rem',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}>
            {content.heading || 'Step by Step'}
          </h2>
          {content.subheading && (
            <p style={{ fontSize: '1.1rem', opacity: 0.6, maxWidth: 500, margin: '0 auto' }}>
              {content.subheading}
            </p>
          )}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(steps.length, 3)}, 1fr)`,
          gap: '2rem',
        }}>
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                padding: '2.5rem',
                borderRadius: 16,
                border: `1px solid rgba(0,0,0,0.06)`,
                background: '#ffffff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: accent,
                opacity: 0.7,
              }} />

              <div style={{
                fontSize: '3rem',
                fontWeight: 900,
                color: accent,
                lineHeight: 1,
                marginBottom: '1.25rem',
                opacity: 0.3,
              }}>
                {step.number || String(i + 1).padStart(2, '0')}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.65 }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* Preview note */}
        <div style={{
          marginTop: '2.5rem', textAlign: 'center',
          padding: '1rem', borderRadius: 8,
          background: `${accent}11`, border: `1px solid ${accent}22`,
          fontSize: '0.8rem', color: accent, fontWeight: 500,
        }}>
          In Preview mode, this section pins and reveals steps as you scroll
        </div>
      </div>
    </div>
  )
}
