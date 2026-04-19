import React from 'react'
import { ArrowRight } from 'lucide-react'

export default function HorizontalSection({ section }) {
  const { content = {}, style = {} } = section
  const panels = content.panels || []

  return (
    <div style={{ backgroundColor: style.backgroundColor || '#0f172a', position: 'relative' }}>
      {content.heading && (
        <div style={{
          padding: '3rem 2rem 2rem',
          textAlign: 'center',
          color: '#ffffff',
        }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700 }}>
            {content.heading}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: '0.75rem', opacity: 0.4, fontSize: '0.8rem' }}>
            <ArrowRight size={14} />
            <span>Scrolls horizontally in preview</span>
          </div>
        </div>
      )}

      {/* Horizontal strip preview */}
      <div style={{
        display: 'flex',
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        gap: 2,
        paddingBottom: '1rem',
      }}>
        {panels.map((panel, i) => (
          <div
            key={i}
            style={{
              minWidth: '60vw',
              height: '40vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '3rem',
              background: panel.backgroundColor || '#1e1b4b',
              color: panel.textColor || '#ffffff',
              scrollSnapAlign: 'start',
              flexShrink: 0,
              borderRadius: 12,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em',
                textTransform: 'uppercase', opacity: 0.4, marginBottom: '1rem',
              }}>
                {String(i + 1).padStart(2, '0')} / {panels.length}
              </div>
              <h3 style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)', fontWeight: 700, marginBottom: '1rem' }}>
                {panel.title}
              </h3>
              <p style={{ fontSize: '1rem', opacity: 0.7, maxWidth: 360 }}>
                {panel.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        padding: '1rem 2rem 2rem', textAlign: 'center',
        color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
      }}>
        In Preview mode, this section creates a pinned horizontal scroll experience
      </div>
    </div>
  )
}
