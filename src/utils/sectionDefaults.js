import { nanoid } from 'nanoid'

const defaultAnimation = (type = 'fadeUp') => ({
  enabled: true,
  type,
  trigger: {
    start: 'top 80%',
    end: 'bottom 20%',
    scrub: false,
    pin: false,
    toggleActions: 'play none none reverse',
  },
  from: { opacity: 0, y: 60, x: 0, scale: 1, rotation: 0 },
  duration: 1,
  ease: 'power2.out',
  delay: 0,
  stagger: 0.15,
})

export const SECTION_TYPES = {
  hero: {
    label: 'Hero',
    icon: 'Layers',
    description: 'Full-screen opening section',
    color: '#6366f1',
  },
  text: {
    label: 'Text Block',
    icon: 'Type',
    description: 'Rich text content area',
    color: '#8b5cf6',
  },
  image: {
    label: 'Image',
    icon: 'Image',
    description: 'Full or split image layout',
    color: '#06b6d4',
  },
  parallax: {
    label: 'Parallax',
    icon: 'Layers',
    description: 'Background parallax effect',
    color: '#10b981',
  },
  pin: {
    label: 'Pin / Steps',
    icon: 'Pin',
    description: 'Sticky section with step reveals',
    color: '#f59e0b',
  },
  stats: {
    label: 'Stats',
    icon: 'BarChart2',
    description: 'Animated statistics display',
    color: '#ef4444',
  },
  quote: {
    label: 'Quote',
    icon: 'MessageSquare',
    description: 'Pull quote or testimonial',
    color: '#ec4899',
  },
  timeline: {
    label: 'Timeline',
    icon: 'GitBranch',
    description: 'Scroll-driven timeline',
    color: '#14b8a6',
  },
  gallery: {
    label: 'Gallery',
    icon: 'Grid',
    description: 'Image grid with reveal',
    color: '#f97316',
  },
  horizontal: {
    label: 'Horizontal Scroll',
    icon: 'ArrowRight',
    description: 'Horizontal scroll strip',
    color: '#a855f7',
  },
}

export function createSection(type) {
  const id = nanoid()
  const defaults = {
    hero: {
      id,
      type: 'hero',
      content: {
        heading: 'Tell Your Story',
        subheading: 'Create immersive scroll-driven experiences that captivate your audience.',
        ctaText: 'Explore',
        ctaLink: '#',
        badge: 'Scrollytelling Studio',
      },
      style: {
        height: '100vh',
        backgroundColor: '#0f172a',
        backgroundGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
        textColor: '#ffffff',
        textAlign: 'center',
        overlayOpacity: 0,
        accentColor: '#6366f1',
      },
      animation: defaultAnimation('fadeUp'),
    },
    text: {
      id,
      type: 'text',
      content: {
        heading: 'Your Story Unfolds',
        body: 'This is where your narrative takes shape. Use this space to craft compelling content that guides your audience through your story, one scroll at a time.',
        layout: 'centered',
      },
      style: {
        backgroundColor: '#ffffff',
        textColor: '#1e293b',
        headingColor: '#0f172a',
        padding: '8rem',
        maxWidth: '720px',
        fontSize: '1.125rem',
      },
      animation: defaultAnimation('fadeUp'),
    },
    image: {
      id,
      type: 'image',
      content: {
        src: '',
        alt: 'Descriptive image alt text',
        caption: '',
        layout: 'full',
        splitHeading: 'Visual Impact',
        splitBody: 'Pair stunning imagery with concise copy to create powerful moments.',
      },
      style: {
        height: '70vh',
        objectFit: 'cover',
        backgroundColor: '#1e293b',
        captionColor: '#94a3b8',
        overlayOpacity: 0,
      },
      animation: defaultAnimation('scale'),
    },
    parallax: {
      id,
      type: 'parallax',
      content: {
        src: '',
        heading: 'A Sense of Depth',
        body: 'Parallax scrolling creates an immersive, layered experience that draws viewers deeper into your story.',
        parallaxSpeed: 0.4,
      },
      style: {
        height: '80vh',
        textColor: '#ffffff',
        overlayOpacity: 0.55,
        backgroundColor: '#0f172a',
        accentColor: '#6366f1',
      },
      animation: { ...defaultAnimation('none'), enabled: false },
    },
    pin: {
      id,
      type: 'pin',
      content: {
        heading: 'Step by Step',
        subheading: 'Scroll to progress through each stage of the journey.',
        steps: [
          { number: '01', title: 'Discover', body: 'Uncover the challenge and understand what needs to be solved.' },
          { number: '02', title: 'Design', body: 'Craft a strategy and create a vision for the solution.' },
          { number: '03', title: 'Deliver', body: 'Execute with precision and bring the vision to life.' },
        ],
      },
      style: {
        backgroundColor: '#fafafa',
        accentColor: '#6366f1',
        textColor: '#0f172a',
        pinHeight: '300vh',
      },
      animation: { ...defaultAnimation('slideLeft'), enabled: true },
    },
    stats: {
      id,
      type: 'stats',
      content: {
        heading: 'By the Numbers',
        subheading: 'Real results that speak for themselves.',
        items: [
          { value: '10M+', label: 'Users Reached', suffix: '' },
          { value: '98', label: 'Satisfaction Score', suffix: '%' },
          { value: '150', label: 'Countries', suffix: '+' },
          { value: '4.9', label: 'App Rating', suffix: '★' },
        ],
      },
      style: {
        backgroundColor: '#0f172a',
        textColor: '#ffffff',
        accentColor: '#6366f1',
        padding: '8rem',
      },
      animation: defaultAnimation('stagger'),
    },
    quote: {
      id,
      type: 'quote',
      content: {
        quote: 'The best stories don\'t just inform — they transform. Scrollytelling lets your narrative breathe.',
        author: 'Creative Director',
        role: 'Award-winning Studio',
        attribution: '',
      },
      style: {
        backgroundColor: '#1e1b4b',
        textColor: '#ffffff',
        accentColor: '#818cf8',
        fontSize: '2rem',
        padding: '8rem',
      },
      animation: defaultAnimation('fadeUp'),
    },
    timeline: {
      id,
      type: 'timeline',
      content: {
        heading: 'Our Journey',
        events: [
          { year: '2020', title: 'The Beginning', body: 'Started with a simple idea and a blank canvas.' },
          { year: '2021', title: 'First Launch', body: 'Shipped our first product to the world.' },
          { year: '2022', title: 'Rapid Growth', body: 'Scaled to thousands of users across 50 countries.' },
          { year: '2023', title: 'New Horizons', body: 'Expanded into new markets and product lines.' },
          { year: '2024', title: 'Today', body: 'Building the future, one scroll at a time.' },
        ],
      },
      style: {
        backgroundColor: '#ffffff',
        textColor: '#1e293b',
        accentColor: '#6366f1',
        lineColor: '#e2e8f0',
      },
      animation: defaultAnimation('stagger'),
    },
    gallery: {
      id,
      type: 'gallery',
      content: {
        heading: 'Gallery',
        images: [
          { src: '', alt: 'Image 1', caption: 'Caption one' },
          { src: '', alt: 'Image 2', caption: 'Caption two' },
          { src: '', alt: 'Image 3', caption: 'Caption three' },
          { src: '', alt: 'Image 4', caption: 'Caption four' },
          { src: '', alt: 'Image 5', caption: 'Caption five' },
          { src: '', alt: 'Image 6', caption: 'Caption six' },
        ],
        layout: 'grid',
        columns: 3,
      },
      style: {
        backgroundColor: '#f8fafc',
        textColor: '#1e293b',
        gap: '1rem',
        padding: '4rem',
      },
      animation: defaultAnimation('stagger'),
    },
    horizontal: {
      id,
      type: 'horizontal',
      content: {
        heading: 'Explore the Collection',
        panels: [
          { title: 'Chapter One', body: 'The story begins here with an introduction to the world we are building.', backgroundColor: '#1e1b4b', textColor: '#ffffff' },
          { title: 'Chapter Two', body: 'The narrative deepens as we explore new territories and possibilities.', backgroundColor: '#0f172a', textColor: '#ffffff' },
          { title: 'Chapter Three', body: 'Conflict and resolution shape the arc of our journey forward.', backgroundColor: '#1e293b', textColor: '#ffffff' },
          { title: 'Chapter Four', body: 'The climax arrives, bringing clarity to everything that came before.', backgroundColor: '#14532d', textColor: '#ffffff' },
        ],
      },
      style: {
        backgroundColor: '#0f172a',
        panelWidth: '100vw',
        panelHeight: '100vh',
      },
      animation: { ...defaultAnimation('none'), enabled: true },
    },
  }
  return defaults[type] || defaults.text
}

export const EASE_OPTIONS = [
  'none', 'power1.in', 'power1.out', 'power1.inOut',
  'power2.in', 'power2.out', 'power2.inOut',
  'power3.in', 'power3.out', 'power3.inOut',
  'power4.in', 'power4.out', 'power4.inOut',
  'back.in', 'back.out', 'back.inOut',
  'elastic.out', 'bounce.out', 'circ.out', 'expo.out',
]

export const ANIMATION_TYPES = [
  { value: 'none', label: 'None' },
  { value: 'fadeUp', label: 'Fade Up' },
  { value: 'fadeDown', label: 'Fade Down' },
  { value: 'fadeLeft', label: 'Fade Left' },
  { value: 'fadeRight', label: 'Fade Right' },
  { value: 'fadeIn', label: 'Fade In' },
  { value: 'scale', label: 'Scale In' },
  { value: 'scaleDown', label: 'Scale Down' },
  { value: 'slideLeft', label: 'Slide from Left' },
  { value: 'slideRight', label: 'Slide from Right' },
  { value: 'stagger', label: 'Stagger Children' },
  { value: 'parallax', label: 'Parallax' },
  { value: 'rotate', label: 'Rotate In' },
  { value: 'clipReveal', label: 'Clip Reveal' },
]
