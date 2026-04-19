import React, { useEffect, useRef, useCallback } from 'react'
import { X, Edit3 } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import {
  gsap, ScrollTrigger,
  buildAnimation, buildPinSection, buildParallaxBg,
  buildHorizontalScroll, buildCounterAnimation, buildTimelineReveal,
  killAllTriggers,
} from '../../utils/gsapUtils'

// Full render of each section for preview
function PreviewHero({ section }) {
  const { content = {}, style = {} } = section
  const bg = style.backgroundGradient || style.backgroundColor || '#0f172a'
  return (
    <section id={`s-${section.id}`} style={{ minHeight: style.height || '100vh', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: style.textAlign || 'center', color: style.textColor || '#fff', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'radial-gradient(circle at 20% 80%, #818cf8 0%, transparent 50%), radial-gradient(circle at 80% 20%, #c084fc 0%, transparent 50%)' }} />
      <div style={{ maxWidth: 800, padding: '4rem 2rem', position: 'relative', zIndex: 1 }} data-anim={section.id}>
        {content.badge && <div style={{ display: 'inline-block', background: `${style.accentColor || '#6366f1'}22`, border: `1px solid ${style.accentColor || '#6366f1'}44`, color: style.accentColor || '#818cf8', padding: '0.35rem 1.1rem', borderRadius: 999, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '2rem' }}>{content.badge}</div>}
        <h1 style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>{content.heading}</h1>
        {content.subheading && <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.35rem)', opacity: 0.75, maxWidth: 560, margin: '0 auto 2.5rem', lineHeight: 1.6 }}>{content.subheading}</p>}
        {content.ctaText && <a href={content.ctaLink || '#'} style={{ display: 'inline-block', padding: '0.85rem 2.5rem', background: style.accentColor || '#6366f1', color: '#fff', textDecoration: 'none', borderRadius: 8, fontWeight: 600 }}>{content.ctaText}</a>}
      </div>
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.4, fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: style.textColor || '#fff' }}>
        <span>Scroll</span>
        <div style={{ width: 1, height: 32, background: 'currentColor' }} />
      </div>
    </section>
  )
}

function PreviewText({ section }) {
  const { content = {}, style = {} } = section
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#fff', color: style.textColor || '#1e293b', padding: `${style.padding || '6rem'} 2rem` }}>
      <div data-anim={section.id} style={{ maxWidth: style.maxWidth || '720px', margin: '0 auto' }}>
        {content.heading && <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', fontWeight: 700, lineHeight: 1.2, color: style.headingColor || style.textColor || '#0f172a', marginBottom: '1.75rem', letterSpacing: '-0.02em', textAlign: content.layout === 'centered' ? 'center' : 'left' }}>{content.heading}</h2>}
        <p style={{ fontSize: style.fontSize || '1.125rem', lineHeight: 1.85, textAlign: content.layout === 'centered' ? 'center' : 'left' }}>{content.body}</p>
      </div>
    </section>
  )
}

function PreviewParallax({ section }) {
  const { content = {}, style = {} } = section
  return (
    <section id={`s-${section.id}`} style={{ height: style.height || '80vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: style.backgroundColor || '#0f172a' }}>
      {content.src ? (
        <div className="parallax-bg" style={{ position: 'absolute', inset: '-30%', backgroundImage: `url(${content.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      ) : (
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0f172a 0%, #312e81 50%, #0f172a 100%)' }} />
      )}
      <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${style.overlayOpacity ?? 0.55})` }} />
      <div data-anim={section.id} style={{ position: 'relative', zIndex: 2, textAlign: 'center', color: style.textColor || '#fff', padding: '4rem 2rem', maxWidth: 800 }}>
        <div style={{ width: 48, height: 2, background: style.accentColor || '#6366f1', margin: '0 auto 2rem' }} />
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>{content.heading}</h2>
        <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>{content.body}</p>
      </div>
    </section>
  )
}

function PreviewPin({ section }) {
  const { content = {}, style = {} } = section
  const steps = content.steps || []
  const accent = style.accentColor || '#6366f1'
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#fafafa', color: style.textColor || '#0f172a' }}>
      <div style={{ minHeight: style.pinHeight || '300vh' }}>
        <div className="pin-sticky" style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', padding: '4rem 2rem', overflow: 'hidden' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1rem', letterSpacing: '-0.02em' }}>{content.heading}</h2>
              {content.subheading && <p style={{ opacity: 0.6, maxWidth: 500, margin: '0 auto' }}>{content.subheading}</p>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(steps.length, 3)}, 1fr)`, gap: '2rem' }}>
              {steps.map((step, i) => (
                <div key={i} data-pin-step style={{ padding: '2.5rem', borderRadius: 16, border: '1px solid rgba(0,0,0,0.06)', background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', position: 'relative', overflow: 'hidden', opacity: 0, transform: 'translateY(30px)' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: accent, opacity: 0.7 }} />
                  <div style={{ fontSize: '3rem', fontWeight: 900, color: accent, lineHeight: 1, marginBottom: '1.25rem', opacity: 0.3 }}>{step.number}</div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.65 }}>{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PreviewStats({ section }) {
  const { content = {}, style = {} } = section
  const items = content.items || []
  const accent = style.accentColor || '#6366f1'
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#0f172a', color: style.textColor || '#fff', padding: `${style.padding || '8rem'} 2rem`, textAlign: 'center' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {content.heading && <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>{content.heading}</h2>}
        {content.subheading && <p style={{ opacity: 0.5, marginBottom: '5rem', fontSize: '1.05rem' }}>{content.subheading}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(items.length, 4)}, 1fr)`, gap: '3rem' }}>
          {items.map((item, i) => (
            <div key={i} data-stat-item style={{ position: 'relative' }}>
              {i < items.length - 1 && <div style={{ position: 'absolute', right: '-1.5rem', top: '20%', bottom: '20%', width: 1, background: 'rgba(255,255,255,0.08)' }} />}
              <div
                className="stat-number"
                data-end={item.value}
                data-suffix={item.suffix || ''}
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: accent, lineHeight: 1, marginBottom: '0.5rem', letterSpacing: '-0.03em' }}
              >
                {item.value}{item.suffix}
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.5, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PreviewQuote({ section }) {
  const { content = {}, style = {} } = section
  const accent = style.accentColor || '#818cf8'
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#1e1b4b', color: style.textColor || '#fff', padding: `${style.padding || '8rem'} 2rem`, textAlign: 'center' }}>
      <div data-anim={section.id} style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
        <div style={{ fontSize: '8rem', lineHeight: 0.8, color: accent, opacity: 0.15, fontFamily: 'Georgia, serif', position: 'absolute', top: '-1rem', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none', userSelect: 'none' }}>"</div>
        <blockquote style={{ fontSize: `clamp(1.35rem, 3.5vw, ${style.fontSize || '2rem'})`, lineHeight: 1.5, fontWeight: 500, fontStyle: 'italic', marginBottom: '3rem', position: 'relative', zIndex: 1 }}>"{content.quote}"</blockquote>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
          <div style={{ width: 48, height: 1, background: accent, opacity: 0.4 }} />
          <div><div style={{ fontWeight: 700, fontSize: '1rem' }}>{content.author}</div>{content.role && <div style={{ fontSize: '0.85rem', opacity: 0.5, marginTop: 2 }}>{content.role}</div>}</div>
          <div style={{ width: 48, height: 1, background: accent, opacity: 0.4 }} />
        </div>
      </div>
    </section>
  )
}

function PreviewTimeline({ section }) {
  const { content = {}, style = {} } = section
  const events = content.events || []
  const accent = style.accentColor || '#6366f1'
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#fff', color: style.textColor || '#1e293b', padding: '7rem 2rem' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {content.heading && <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.02em', textAlign: 'center', marginBottom: '5rem' }}>{content.heading}</h2>}
        <div style={{ position: 'relative', paddingLeft: '3rem' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: style.lineColor || '#e2e8f0' }} />
          {events.map((ev, i) => (
            <div key={i} data-timeline-item style={{ position: 'relative', marginBottom: '3.5rem' }}>
              <div style={{ position: 'absolute', left: '-3.5rem', top: '0.25rem', width: 14, height: 14, borderRadius: '50%', background: accent, boxShadow: `0 0 0 3px ${accent}22` }} />
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: accent, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{ev.year}</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{ev.title}</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.65 }}>{ev.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PreviewGallery({ section }) {
  const { content = {}, style = {} } = section
  const images = content.images || []
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#f8fafc', padding: `${style.padding || '4rem'} 2rem` }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {content.heading && <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 800, textAlign: 'center', marginBottom: '3rem', color: style.textColor || '#1e293b', letterSpacing: '-0.02em' }}>{content.heading}</h2>}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${content.columns || 3}, 1fr)`, gap: style.gap || '1rem' }}>
          {images.map((img, i) => (
            <div key={i} data-gallery-item style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: 10, background: '#e2e8f0' }}>
              {img.src ? <img src={img.src} alt={img.alt || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.8rem', background: 'rgba(99,102,241,0.04)' }}>Image {i + 1}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PreviewHorizontal({ section }) {
  const { content = {}, style = {} } = section
  const panels = content.panels || []
  return (
    <section id={`s-${section.id}`} style={{ backgroundColor: style.backgroundColor || '#0f172a', position: 'relative' }}>
      <div className="horiz-container" style={{ overflow: 'hidden', height: '100vh', position: 'sticky', top: 0 }}>
        <div className="horiz-wrapper" style={{ display: 'flex', height: '100%', width: `${panels.length * 100}vw` }}>
          {panels.map((panel, i) => (
            <div key={i} data-panel style={{ width: '100vw', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: panel.backgroundColor || '#1e1b4b', color: panel.textColor || '#fff', padding: '4rem' }}>
              <div style={{ textAlign: 'center', maxWidth: 600 }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.4, marginBottom: '1rem' }}>{String(i + 1).padStart(2, '0')} / {panels.length}</div>
                <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 700, marginBottom: '1.5rem' }}>{panel.title}</h2>
                <p style={{ fontSize: '1.25rem', opacity: 0.75 }}>{panel.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ height: `${panels.length * 100}vh` }} />
    </section>
  )
}

const PREVIEW_COMPONENTS = {
  hero: PreviewHero,
  text: PreviewText,
  parallax: PreviewParallax,
  pin: PreviewPin,
  stats: PreviewStats,
  quote: PreviewQuote,
  timeline: PreviewTimeline,
  gallery: PreviewGallery,
  horizontal: PreviewHorizontal,
}

export default function PreviewMode() {
  const { project, setMode } = useEditorStore()
  const containerRef = useRef(null)
  const animationsRef = useRef([])

  const setupAnimations = useCallback(() => {
    killAllTriggers()
    animationsRef.current = []
    const container = containerRef.current
    if (!container) return

    project.sections.forEach((section) => {
      const { id, type, animation, content = {}, style = {} } = section
      const sectionEl = container.querySelector(`#s-${id}`)
      if (!sectionEl) return

      // Horizontal scroll
      if (type === 'horizontal') {
        const horiz = sectionEl.querySelector('.horiz-wrapper')
        const horizContainer = sectionEl.querySelector('.horiz-container')
        if (horiz && horizContainer) {
          const panels = horiz.querySelectorAll('[data-panel]')
          const totalW = panels.length * window.innerWidth
          animationsRef.current.push(
            gsap.to(horiz, {
              x: -(totalW - window.innerWidth),
              ease: 'none',
              scrollTrigger: {
                trigger: horizContainer,
                scroller: container,
                start: 'top top',
                end: `+=${totalW}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
              },
            })
          )
        }
        return
      }

      // Parallax background
      if (type === 'parallax') {
        const bgEl = sectionEl.querySelector('.parallax-bg')
        if (bgEl) {
          animationsRef.current.push(
            gsap.to(bgEl, {
              yPercent: -40,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionEl,
                scroller: container,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            })
          )
        }
      }

      // Pin section steps
      if (type === 'pin') {
        const steps = sectionEl.querySelectorAll('[data-pin-step]')
        const stickyEl = sectionEl.querySelector('.pin-sticky')

        ScrollTrigger.create({
          trigger: sectionEl,
          scroller: container,
          start: 'top top',
          end: `+=${(content.steps?.length || 3) * window.innerHeight}`,
          pin: stickyEl,
          pinSpacing: false,
        })

        steps.forEach((step, i) => {
          animationsRef.current.push(
            gsap.to(step, {
              opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionEl,
                scroller: container,
                start: `top+=${i * 30}% top`,
                toggleActions: 'play none none reverse',
              },
            })
          )
        })
        return
      }

      // Stats counter animation
      if (type === 'stats') {
        const statEls = sectionEl.querySelectorAll('.stat-number')
        statEls.forEach((el) => {
          const endVal = el.dataset.end || '0'
          const suffix = el.dataset.suffix || ''
          const obj = { val: 0 }
          animationsRef.current.push(
            gsap.to(obj, {
              val: parseFloat(endVal) || 0,
              duration: 2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                scroller: container,
                start: 'top 80%',
                toggleActions: 'play none none reset',
              },
              onUpdate() {
                const num = parseFloat(endVal)
                const formatted = Number.isInteger(num)
                  ? Math.round(obj.val).toLocaleString()
                  : obj.val.toFixed(1)
                el.textContent = formatted + suffix
              },
            })
          )
        })
        // Also stagger the stat items
        const statItems = sectionEl.querySelectorAll('[data-stat-item]')
        if (statItems.length) {
          animationsRef.current.push(
            gsap.from(statItems, {
              opacity: 0, y: 40, duration: 0.8, stagger: 0.15,
              scrollTrigger: {
                trigger: sectionEl,
                scroller: container,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            })
          )
        }
        return
      }

      // Timeline items
      if (type === 'timeline') {
        const items = sectionEl.querySelectorAll('[data-timeline-item]')
        if (items.length) {
          animationsRef.current.push(
            gsap.from(items, {
              opacity: 0, x: -50, duration: 0.7, stagger: 0.18, ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionEl,
                scroller: container,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            })
          )
        }
        return
      }

      // Gallery items
      if (type === 'gallery') {
        const items = sectionEl.querySelectorAll('[data-gallery-item]')
        if (items.length) {
          animationsRef.current.push(
            gsap.from(items, {
              opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.08, ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionEl,
                scroller: container,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            })
          )
        }
        return
      }

      // Generic animation from animation config
      if (!animation?.enabled || animation.type === 'none') return

      const animEl = sectionEl.querySelector('[data-anim]') || sectionEl
      const trig = {
        trigger: sectionEl,
        scroller: container,
        start: animation.trigger?.start || 'top 80%',
        end: animation.trigger?.end || 'bottom 20%',
        scrub: animation.trigger?.scrub || false,
        toggleActions: animation.trigger?.toggleActions || 'play none none reverse',
      }
      const dur = animation.duration || 1
      const ease = animation.ease || 'power2.out'
      const delay = animation.delay || 0

      const FROM_MAP = {
        fadeUp: { opacity: 0, y: 80 },
        fadeDown: { opacity: 0, y: -80 },
        fadeLeft: { opacity: 0, x: -80 },
        fadeRight: { opacity: 0, x: 80 },
        fadeIn: { opacity: 0 },
        scale: { opacity: 0, scale: 0.85 },
        scaleDown: { opacity: 0, scale: 1.15 },
        rotate: { opacity: 0, rotation: 10, y: 40 },
        clipReveal: { clipPath: 'inset(0 100% 0 0)' },
        slideLeft: { x: '100%' },
        slideRight: { x: '-100%' },
        stagger: null,
      }

      if (animation.type === 'stagger') {
        const children = animEl.children
        if (children.length) {
          animationsRef.current.push(
            gsap.from(Array.from(children), {
              opacity: 0, y: 50, duration: dur, ease, delay, stagger: animation.stagger || 0.15,
              scrollTrigger: trig,
            })
          )
        }
        return
      }

      const fromVars = FROM_MAP[animation.type]
      if (fromVars) {
        animationsRef.current.push(
          gsap.from(animEl, { ...fromVars, duration: dur, ease, delay, scrollTrigger: trig })
        )
      }
    })

    ScrollTrigger.refresh()
  }, [project])

  useEffect(() => {
    // Give DOM time to render before setting up animations
    const timer = setTimeout(setupAnimations, 100)
    return () => {
      clearTimeout(timer)
      killAllTriggers()
    }
  }, [setupAnimations])

  return (
    <div className="fixed inset-0 z-40 bg-black">
      {/* Close button */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
        <button
          onClick={() => setMode('edit')}
          className="flex items-center gap-2 px-3 py-1.5 bg-black/80 backdrop-blur border border-white/20 text-white text-xs font-medium rounded-full hover:bg-white/10 transition-colors"
        >
          <Edit3 size={12} />
          Back to Editor
        </button>
      </div>

      {/* Scrollable preview container */}
      <div
        ref={containerRef}
        className="w-full h-full overflow-y-auto overflow-x-hidden"
        style={{ scrollBehavior: 'auto' }}
      >
        {project.sections.map((section) => {
          const Component = PREVIEW_COMPONENTS[section.type]
          if (!Component) return null
          return <Component key={section.id} section={section} />
        })}
      </div>
    </div>
  )
}
