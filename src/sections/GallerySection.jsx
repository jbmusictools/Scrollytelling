import React from 'react'
import { Image as ImageIcon } from 'lucide-react'

export default function GallerySection({ section }) {
  const { content = {}, style = {} } = section
  const images = content.images || []
  const cols = content.columns || 3

  return (
    <div style={{
      backgroundColor: style.backgroundColor || '#f8fafc',
      padding: `${style.padding || '4rem'} 2rem`,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {content.heading && (
          <h2 style={{
            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            fontWeight: 800,
            textAlign: 'center',
            marginBottom: '3rem',
            color: style.textColor || '#1e293b',
            letterSpacing: '-0.02em',
          }}>
            {content.heading}
          </h2>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: style.gap || '1rem',
        }}>
          {images.map((img, i) => (
            <div
              key={i}
              style={{
                aspectRatio: '4/3',
                overflow: 'hidden',
                borderRadius: 10,
                background: '#e2e8f0',
                position: 'relative',
              }}
            >
              {img.src ? (
                <img
                  src={img.src}
                  alt={img.alt || ''}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div style={{
                  width: '100%', height: '100%',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  color: '#94a3b8', gap: 6, fontSize: '0.75rem',
                  background: 'rgba(99,102,241,0.04)',
                }}>
                  <ImageIcon size={22} />
                  <span>{img.caption || `Image ${i + 1}`}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
