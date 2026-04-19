import React from 'react'

export default function TextSection({ section }) {
  const { content = {}, style = {} } = section
  const isTwoCol = content.layout === 'two-column'

  return (
    <div style={{
      backgroundColor: style.backgroundColor || '#ffffff',
      color: style.textColor || '#1e293b',
      padding: `${style.padding || '6rem'} 2rem`,
    }}>
      <div style={{
        maxWidth: isTwoCol ? 1200 : (style.maxWidth || '720px'),
        margin: '0 auto',
      }}>
        {isTwoCol ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
                lineHeight: 1.2,
                color: style.headingColor || style.textColor || '#0f172a',
                marginBottom: '1.5rem',
                letterSpacing: '-0.02em',
              }}>
                {content.heading}
              </h2>
            </div>
            <div>
              <p style={{
                fontSize: style.fontSize || '1.125rem',
                lineHeight: 1.8,
                color: style.textColor || '#334155',
              }}>
                {content.body}
              </p>
            </div>
          </div>
        ) : (
          <>
            {content.heading && (
              <h2 style={{
                fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
                lineHeight: 1.2,
                color: style.headingColor || style.textColor || '#0f172a',
                marginBottom: '1.75rem',
                letterSpacing: '-0.02em',
                textAlign: content.layout === 'centered' ? 'center' : 'left',
              }}>
                {content.heading}
              </h2>
            )}
            <p style={{
              fontSize: style.fontSize || '1.125rem',
              lineHeight: 1.85,
              color: style.textColor || '#334155',
              textAlign: content.layout === 'centered' ? 'center' : 'left',
            }}>
              {content.body}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
