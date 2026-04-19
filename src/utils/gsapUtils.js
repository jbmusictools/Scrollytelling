import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function buildAnimation(element, section, container) {
  const { animation, type } = section
  if (!animation?.enabled || animation.type === 'none') return null

  const trigger = {
    trigger: element,
    scroller: container || window,
    start: animation.trigger?.start || 'top 80%',
    end: animation.trigger?.end || 'bottom 20%',
    scrub: animation.trigger?.scrub || false,
    toggleActions: animation.trigger?.toggleActions || 'play none none reverse',
  }

  const duration = animation.duration || 1
  const ease = animation.ease || 'power2.out'
  const delay = animation.delay || 0

  switch (animation.type) {
    case 'fadeUp':
      return gsap.from(element, {
        opacity: 0, y: 80, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'fadeDown':
      return gsap.from(element, {
        opacity: 0, y: -80, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'fadeLeft':
      return gsap.from(element, {
        opacity: 0, x: -80, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'fadeRight':
      return gsap.from(element, {
        opacity: 0, x: 80, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'fadeIn':
      return gsap.from(element, {
        opacity: 0, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'scale':
      return gsap.from(element, {
        opacity: 0, scale: 0.8, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'scaleDown':
      return gsap.from(element, {
        opacity: 0, scale: 1.2, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'slideLeft':
      return gsap.from(element, {
        x: '100%', duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'slideRight':
      return gsap.from(element, {
        x: '-100%', duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'rotate':
      return gsap.from(element, {
        opacity: 0, rotation: 15, y: 40, duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'clipReveal':
      return gsap.from(element, {
        clipPath: 'inset(0 100% 0 0)',
        duration, ease, delay,
        scrollTrigger: trigger,
      })
    case 'stagger': {
      const children = element.querySelectorAll('[data-stagger]')
      const targets = children.length ? children : element.children
      return gsap.from(Array.from(targets), {
        opacity: 0, y: 50, duration, ease, delay,
        stagger: animation.stagger || 0.15,
        scrollTrigger: trigger,
      })
    }
    case 'parallax':
      return gsap.to(element, {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: { ...trigger, scrub: true },
      })
    default:
      return null
  }
}

export function buildPinSection(pinEl, scrollHeight) {
  return ScrollTrigger.create({
    trigger: pinEl,
    start: 'top top',
    end: `+=${scrollHeight || window.innerHeight * 2}`,
    pin: true,
    pinSpacing: true,
  })
}

export function buildParallaxBg(bgEl, speed = 0.4) {
  return gsap.to(bgEl, {
    yPercent: -100 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: bgEl.parentElement,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}

export function buildHorizontalScroll(container, wrapper) {
  const panels = wrapper.querySelectorAll('[data-panel]')
  const totalWidth = panels.length * window.innerWidth

  return gsap.to(wrapper, {
    x: -(totalWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: `+=${totalWidth}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  })
}

export function buildCounterAnimation(el, endValue, suffix = '') {
  const obj = { val: 0 }
  return gsap.to(obj, {
    val: parseFloat(endValue) || 0,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      toggleActions: 'play none none reset',
    },
    onUpdate() {
      const formatted = Number.isInteger(parseFloat(endValue))
        ? Math.round(obj.val).toLocaleString()
        : obj.val.toFixed(1)
      el.textContent = formatted + suffix
    },
  })
}

export function buildTimelineReveal(items) {
  return gsap.from(items, {
    opacity: 0,
    x: -60,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: items[0]?.parentElement,
      start: 'top 70%',
      toggleActions: 'play none none reverse',
    },
  })
}

export function killAllTriggers() {
  ScrollTrigger.getAll().forEach((t) => t.kill())
}

export { gsap, ScrollTrigger }
