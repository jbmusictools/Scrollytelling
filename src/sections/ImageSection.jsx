import React from 'react'
import { Image as ImageIcon } from 'lucide-react'

function Placeholder({ label = 'Image' }) {
  return (
    <div style={{
      width: '100%', height: '100%', minHeight: 200,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(99,102,241,0.06)',
      color: 'rgba(99,102,241,0.4)',
      gap: 8, fontSize: '0.75rem', fontWeight: 500,
    }}>
      <ImageIcon size={28} />
      <span>{label}</span>
    </div>
  )
}

export default function ImageSection({ section }) {
  const { content = {}, style = {} } = section
  const layout = content.layout || 'full'

  if (layout === 'split-left' || layout === 'split-right') {
    const imgSide = (
      <div style={{ overflow: 'hidden', minHeight: 400 }}>
        {content.src ? (
          <img
            src={content.src}
            alt={content.alt || ''}
            style={{ width: '100%', height: '100%', objectFit: style.objectFit || 'cover' }}
          />
        ) : <Placeholder />}
      </div>
    )
    const textSide = (
      <div style={{
        display: 'flex', alignItems: 'center', padding: '4rem',
        background: '#fff', color: '#1e293b',
      }}>
        <div>
          <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.25rem' }}>
            {content.splitHeading || 'Visual Impact'}
          </h2>
          <p style={{ lineHeight: 1.7, opacity: 0.75, fontSize: '1.05rem' }}>
            {content.splitBody || ''}
          </p>
        </div>
      </div>
    )
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        {layout === 'split-right' ? <>{textSide}{imgSide}</> : <>{imgSide}{textSide}</>}
      </div>
    )
  }

  return (
    <div style={{
      height: style.height || '70vh',
      backgroundColor: style.backgroundColor || '#1e293b',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {content.src ? (
        <img
          src={content.src}
          alt={content.alt || ''}
          style={{ width: '100%', height: '100%', objectFit: style.objectFit || 'cover' }}
        />
      ) : (
        <Placeholder label="Add an image URL in the Content panel" />
      )}
      {style.overlayOpacity > 0 && (
        <div style={{
          position: 'absolute', inset: 0,
          background: `rgba(0,0,0,${style.overlayOpacity})`,
        }} />
      )}
      {content.caption && (
        <p style={{
          position: 'absolute', bottom: '1.5rem', left: '2rem',
          color: style.captionColor || '#94a3b8',
          fontSize: '0.875rem',
        }}>
          {content.caption}
        </p>
      )}
    </div>
  )
}
