export function generateHTML(project) {
  const sectionsHTML = project.sections.map((s) => renderSection(s)).join('\n')
  const animationJS = project.sections.map((s) => renderAnimation(s)).filter(Boolean).join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(project.title)}</title>
  <style>
    ${getBaseStyles()}
    ${project.sections.map((s) => getSectionStyles(s)).join('\n')}
  </style>
</head>
<body>
${sectionsHTML}

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"><\/script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"><\/script>
  <script>
    gsap.registerPlugin(ScrollTrigger);
    window.addEventListener('load', function() {
${animationJS}
    });
  <\/script>
</body>
</html>`
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function getBaseStyles() {
  return `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; overflow-x: hidden; }
    img { max-width: 100%; display: block; }
    section { position: relative; overflow: hidden; }
    .section-inner { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
    h1,h2,h3 { line-height: 1.15; font-weight: 700; }
    p { line-height: 1.7; }
  `
}

function getSectionStyles(section) {
  const { id, style = {}, type } = section
  const s = style
  const base = `#s-${id} { `
  let css = base

  if (type === 'hero') {
    css += `
      #s-${id} {
        min-height: ${s.height || '100vh'};
        background: ${s.backgroundGradient || s.backgroundColor || '#0f172a'};
        display: flex; align-items: center; justify-content: center;
        text-align: ${s.textAlign || 'center'};
        color: ${s.textColor || '#fff'};
      }
      #s-${id} .hero-content { max-width: 800px; padding: 2rem; }
      #s-${id} .hero-badge { display: inline-block; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.4); color: ${s.accentColor || '#818cf8'}; padding: 0.35rem 1rem; border-radius: 999px; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 2rem; }
      #s-${id} h1 { font-size: clamp(2.5rem, 8vw, 5rem); margin-bottom: 1.5rem; }
      #s-${id} .hero-sub { font-size: clamp(1rem, 2.5vw, 1.35rem); opacity: 0.75; max-width: 600px; margin: 0 auto 2.5rem; }
      #s-${id} .hero-cta { display: inline-block; padding: 0.9rem 2.5rem; background: ${s.accentColor || '#6366f1'}; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 1rem; }
    `
  }
  return css
}

function renderSection(section) {
  const { id, type, content = {}, style = {} } = section
  switch (type) {
    case 'hero':
      return `<section id="s-${id}" class="st-section st-hero">
  <div class="hero-content" data-animate="${id}">
    ${content.badge ? `<span class="hero-badge">${escapeHtml(content.badge)}</span>` : ''}
    <h1>${escapeHtml(content.heading)}</h1>
    <p class="hero-sub">${escapeHtml(content.subheading)}</p>
    ${content.ctaText ? `<a href="${escapeHtml(content.ctaLink || '#')}" class="hero-cta">${escapeHtml(content.ctaText)}</a>` : ''}
  </div>
</section>`

    case 'text':
      return `<section id="s-${id}" class="st-section st-text" style="background:${style.backgroundColor || '#fff'};color:${style.textColor || '#1e293b'};padding:${style.padding || '6rem'} 2rem;">
  <div class="section-inner" style="max-width:${style.maxWidth || '720px'}">
    <h2 data-animate="${id}" style="color:${style.headingColor || style.textColor || '#0f172a'};font-size:2.5rem;margin-bottom:1.5rem;">${escapeHtml(content.heading)}</h2>
    <p data-animate="${id}-body" style="font-size:${style.fontSize || '1.125rem'};line-height:1.8;">${escapeHtml(content.body)}</p>
  </div>
</section>`

    case 'parallax':
      return `<section id="s-${id}" class="st-section st-parallax" style="height:${style.height || '80vh'};overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center;background:${style.backgroundColor || '#0f172a'};">
  ${content.src ? `<div class="parallax-bg" data-parallax="${id}" style="position:absolute;inset:-30%;background:url('${escapeHtml(content.src)}') center/cover no-repeat;"></div>` : ''}
  <div style="position:absolute;inset:0;background:rgba(0,0,0,${style.overlayOpacity || 0.55});"></div>
  <div class="section-inner" style="position:relative;z-index:2;text-align:center;color:${style.textColor || '#fff'};">
    <h2 data-animate="${id}" style="font-size:clamp(2rem,5vw,3.5rem);margin-bottom:1.5rem;">${escapeHtml(content.heading)}</h2>
    <p data-animate="${id}-body" style="font-size:1.2rem;opacity:0.8;max-width:600px;margin:0 auto;">${escapeHtml(content.body)}</p>
  </div>
</section>`

    case 'stats':
      return `<section id="s-${id}" class="st-section st-stats" style="background:${style.backgroundColor || '#0f172a'};color:${style.textColor || '#fff'};padding:${style.padding || '8rem'} 2rem;text-align:center;">
  <div class="section-inner">
    <h2 style="font-size:2.5rem;margin-bottom:0.75rem;">${escapeHtml(content.heading)}</h2>
    <p style="opacity:0.6;margin-bottom:4rem;">${escapeHtml(content.subheading)}</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:3rem;">
      ${(content.items || []).map((item, i) => `
      <div data-stagger>
        <div class="stat-val" data-count="${item.value}" data-suffix="${item.suffix || ''}" style="font-size:clamp(2.5rem,5vw,4rem);font-weight:800;color:${style.accentColor || '#6366f1'};line-height:1;">${escapeHtml(item.value)}</div>
        <div style="font-size:0.9rem;opacity:0.6;margin-top:0.5rem;letter-spacing:0.05em;">${escapeHtml(item.label)}</div>
      </div>`).join('')}
    </div>
  </div>
</section>`

    case 'quote':
      return `<section id="s-${id}" class="st-section st-quote" style="background:${style.backgroundColor || '#1e1b4b'};color:${style.textColor || '#fff'};padding:${style.padding || '8rem'} 2rem;text-align:center;">
  <div class="section-inner" style="max-width:900px;">
    <div data-animate="${id}" style="font-size:clamp(1.5rem,3.5vw,${style.fontSize || '2rem'});line-height:1.5;font-style:italic;margin-bottom:3rem;">"${escapeHtml(content.quote)}"</div>
    <div style="opacity:0.7;">
      <strong>${escapeHtml(content.author)}</strong>
      ${content.role ? `<span> — ${escapeHtml(content.role)}</span>` : ''}
    </div>
  </div>
</section>`

    case 'pin':
      return `<section id="s-${id}" class="st-section st-pin" style="background:${style.backgroundColor || '#fafafa'};color:${style.textColor || '#0f172a'};">
  <div class="pin-wrapper" style="min-height:${style.pinHeight || '300vh'};">
    <div class="pin-sticky" style="position:sticky;top:0;height:100vh;display:flex;align-items:center;padding:4rem 2rem;">
      <div class="section-inner" style="width:100%;">
        <h2 style="font-size:clamp(2rem,4vw,3rem);margin-bottom:1rem;">${escapeHtml(content.heading)}</h2>
        <p style="opacity:0.6;margin-bottom:3rem;">${escapeHtml(content.subheading)}</p>
        <div id="pin-steps-${id}" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:2rem;">
          ${(content.steps || []).map((step, i) => `
          <div data-step="${i}" style="padding:2rem;border:1px solid rgba(0,0,0,0.08);border-radius:12px;opacity:0;transform:translateY(30px);">
            <div style="font-size:2.5rem;font-weight:800;color:${style.accentColor || '#6366f1'};margin-bottom:1rem;">${escapeHtml(step.number)}</div>
            <h3 style="margin-bottom:0.75rem;">${escapeHtml(step.title)}</h3>
            <p style="opacity:0.7;line-height:1.6;">${escapeHtml(step.body)}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>`

    case 'timeline':
      return `<section id="s-${id}" class="st-section st-timeline" style="background:${style.backgroundColor || '#fff'};color:${style.textColor || '#1e293b'};padding:8rem 2rem;">
  <div class="section-inner">
    <h2 style="font-size:2.5rem;text-align:center;margin-bottom:5rem;">${escapeHtml(content.heading)}</h2>
    <div style="position:relative;padding-left:3rem;border-left:2px solid ${style.lineColor || '#e2e8f0'};">
      ${(content.events || []).map((ev) => `
      <div data-stagger style="margin-bottom:3rem;position:relative;">
        <div style="position:absolute;left:-3.35rem;top:0.25rem;width:1.25rem;height:1.25rem;border-radius:50%;background:${style.accentColor || '#6366f1'};"></div>
        <div style="font-size:0.875rem;font-weight:700;color:${style.accentColor || '#6366f1'};letter-spacing:0.05em;margin-bottom:0.5rem;">${escapeHtml(ev.year)}</div>
        <h3 style="margin-bottom:0.5rem;">${escapeHtml(ev.title)}</h3>
        <p style="opacity:0.7;">${escapeHtml(ev.body)}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`

    case 'horizontal':
      return `<section id="s-${id}" class="st-section st-horizontal" style="background:${style.backgroundColor || '#0f172a'};">
  <div class="horiz-container" style="overflow:hidden;height:100vh;position:sticky;top:0;">
    <div class="horiz-wrapper" id="horiz-${id}" style="display:flex;height:100%;width:${(content.panels || []).length * 100}vw;">
      ${(content.panels || []).map((panel) => `
      <div data-panel style="width:100vw;height:100%;display:flex;align-items:center;justify-content:center;background:${panel.backgroundColor || '#1e1b4b'};color:${panel.textColor || '#fff'};padding:4rem;">
        <div style="max-width:600px;text-align:center;">
          <h2 style="font-size:clamp(2rem,5vw,4rem);margin-bottom:1.5rem;">${escapeHtml(panel.title)}</h2>
          <p style="font-size:1.25rem;opacity:0.75;">${escapeHtml(panel.body)}</p>
        </div>
      </div>`).join('')}
    </div>
  </div>
  <div style="height:${(content.panels || []).length * 100}vh;"></div>
</section>`

    case 'image':
      return `<section id="s-${id}" class="st-section st-image" style="background:${style.backgroundColor || '#1e293b'};${content.layout !== 'split-left' && content.layout !== 'split-right' ? `height:${style.height || '70vh'};` : ''}">
  ${content.layout === 'full' || content.layout === 'contained' ? `
  <div style="height:100%;position:relative;overflow:hidden;">
    ${content.src ? `<img data-animate="${id}" src="${escapeHtml(content.src)}" alt="${escapeHtml(content.alt)}" style="width:100%;height:100%;object-fit:${style.objectFit || 'cover'};" />` : '<div style="width:100%;height:100%;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.3);font-size:1.5rem;">Image</div>'}
    ${content.caption ? `<p style="position:absolute;bottom:1.5rem;left:2rem;color:${style.captionColor || '#94a3b8'};font-size:0.875rem;">${escapeHtml(content.caption)}</p>` : ''}
  </div>` : `
  <div style="display:grid;grid-template-columns:1fr 1fr;min-height:80vh;">
    ${content.layout === 'split-right' ? `<div style="display:flex;align-items:center;padding:5rem;background:#fff;color:#1e293b;"><div><h2 style="font-size:2.5rem;margin-bottom:1.5rem;">${escapeHtml(content.splitHeading)}</h2><p style="opacity:0.7;line-height:1.7;">${escapeHtml(content.splitBody)}</p></div></div>` : ''}
    <div style="overflow:hidden;">${content.src ? `<img src="${escapeHtml(content.src)}" alt="${escapeHtml(content.alt)}" style="width:100%;height:100%;object-fit:cover;" />` : '<div style="width:100%;height:100%;min-height:400px;background:rgba(255,255,255,0.05);"></div>'}</div>
    ${content.layout === 'split-left' ? `<div style="display:flex;align-items:center;padding:5rem;background:#fff;color:#1e293b;"><div><h2 style="font-size:2.5rem;margin-bottom:1.5rem;">${escapeHtml(content.splitHeading)}</h2><p style="opacity:0.7;line-height:1.7;">${escapeHtml(content.splitBody)}</p></div></div>` : ''}
  </div>`}
</section>`

    case 'gallery':
      return `<section id="s-${id}" class="st-section st-gallery" style="background:${style.backgroundColor || '#f8fafc'};padding:${style.padding || '4rem'} 2rem;">
  <div class="section-inner">
    <h2 style="text-align:center;font-size:2.5rem;margin-bottom:3rem;color:${style.textColor || '#1e293b'};">${escapeHtml(content.heading)}</h2>
    <div style="display:grid;grid-template-columns:repeat(${content.columns || 3},1fr);gap:${style.gap || '1rem'};">
      ${(content.images || []).map((img) => `
      <div data-stagger style="aspect-ratio:4/3;overflow:hidden;border-radius:8px;background:#ddd;">
        ${img.src ? `<img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" style="width:100%;height:100%;object-fit:cover;" />` : '<div style="width:100%;height:100%;background:rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:center;color:rgba(0,0,0,0.2);">Image</div>'}
      </div>`).join('')}
    </div>
  </div>
</section>`

    default:
      return `<section id="s-${id}" class="st-section" style="padding:4rem 2rem;text-align:center;">
  <p>Section type: ${type}</p>
</section>`
  }
}

function renderAnimation(section) {
  const { id, animation, type } = section
  if (!animation?.enabled) return null

  const lines = []
  const aType = animation.type
  const dur = animation.duration || 1
  const ease = animation.ease || 'power2.out'
  const delay = animation.delay || 0
  const start = animation.trigger?.start || 'top 80%'
  const toggleActions = animation.trigger?.toggleActions || 'play none none reverse'
  const scrub = animation.trigger?.scrub || false

  const triggerConf = `trigger: "#s-${id}", start: "${start}", toggleActions: "${toggleActions}"${scrub ? `, scrub: ${scrub}` : ''}`

  if (type === 'horizontal') {
    lines.push(`
      (function() {
        const hw = document.querySelector('#horiz-${id}');
        if (!hw) return;
        const panels = hw.querySelectorAll('[data-panel]');
        const totalWidth = panels.length * window.innerWidth;
        gsap.to(hw, {
          x: -(totalWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: '#s-${id} .horiz-container',
            start: 'top top',
            end: '+=' + totalWidth,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          }
        });
      })();`)
    return lines.join('\n')
  }

  if (type === 'parallax' && section.content?.src) {
    lines.push(`
      gsap.to('#s-${id} .parallax-bg', {
        yPercent: -40,
        ease: 'none',
        scrollTrigger: { trigger: '#s-${id}', start: 'top bottom', end: 'bottom top', scrub: true }
      });`)
  }

  if (type === 'pin') {
    lines.push(`
      (function() {
        const steps = document.querySelectorAll('#pin-steps-${id} [data-step]');
        steps.forEach((step, i) => {
          gsap.to(step, {
            opacity: 1, y: 0, duration: 0.5,
            scrollTrigger: { trigger: '#s-${id}', start: 'top+=' + (i * 30) + '% top', toggleActions: 'play none none reverse' }
          });
        });
      })();`)
    return lines.join('\n')
  }

  if (type === 'stats' && aType === 'stagger') {
    lines.push(`
      gsap.from('#s-${id} [data-stagger]', {
        opacity: 0, y: 50, duration: ${dur}, ease: '${ease}', stagger: ${animation.stagger || 0.15},
        scrollTrigger: { ${triggerConf} }
      });`)
    return lines.join('\n')
  }

  if (aType === 'stagger') {
    lines.push(`
      gsap.from('#s-${id} [data-stagger]', {
        opacity: 0, y: 50, duration: ${dur}, ease: '${ease}', stagger: ${animation.stagger || 0.15},
        scrollTrigger: { ${triggerConf} }
      });`)
    return lines.join('\n')
  }

  const fromMap = {
    fadeUp: `opacity: 0, y: 80`,
    fadeDown: `opacity: 0, y: -80`,
    fadeLeft: `opacity: 0, x: -80`,
    fadeRight: `opacity: 0, x: 80`,
    fadeIn: `opacity: 0`,
    scale: `opacity: 0, scale: 0.8`,
    scaleDown: `opacity: 0, scale: 1.2`,
    rotate: `opacity: 0, rotation: 15, y: 40`,
    clipReveal: `clipPath: 'inset(0 100% 0 0)'`,
  }

  const fromVars = fromMap[aType]
  if (fromVars) {
    lines.push(`
      gsap.from('[data-animate="${id}"]', {
        ${fromVars}, duration: ${dur}, ease: '${ease}', delay: ${delay},
        scrollTrigger: { ${triggerConf} }
      });`)
  }

  return lines.join('\n')
}
