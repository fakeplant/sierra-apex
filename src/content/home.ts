import type { HomeSection } from '../types/marketing'

export const homeHighlights = [
  'Wealth guidance',
  'Legacy planning',
  'Tax-aware strategy',
]

export const homeSections: HomeSection[] = [
  {
    eyebrow: 'Built for calm',
    title: 'A slide-deck style experience that keeps the message focused.',
    body:
      'This opening structure is intentionally minimal: strong typography, measured pacing, and modular placeholder sections that we can quickly replace with final copy as content arrives.',
    metrics: [
      { label: 'Experience mode', value: 'Editorial' },
      { label: 'Layout system', value: 'Left-rail + deck' },
      { label: 'Motion language', value: 'Soft and deliberate' },
    ],
  },
  {
    eyebrow: 'Advisory clarity',
    title: 'The page rhythm is tuned for trust, not noise.',
    body:
      'Each block leaves space for key talking points, proof, and next steps while keeping the atmosphere grounded in neutral taupe tones and subtle financial-brand structure.',
    metrics: [
      { label: 'Primary tone', value: 'Stone / taupe' },
      { label: 'Primary CTA area', value: 'Sidebar contact block' },
      { label: 'Responsive behavior', value: 'Drawer on mobile' },
    ],
  },
  {
    eyebrow: 'Future-ready',
    title: 'Placeholder sections are already arranged for real services, bios, FAQs, and resource content.',
    body:
      'The site is scaffolded so we can layer in branded messaging, advisor narratives, downloadable resources, and compliance-friendly content without rebuilding the experience.',
    metrics: [
      { label: 'Routes in place', value: '6 pages' },
      { label: 'Brand system', value: 'Inline SVG placeholder' },
      { label: 'Background treatment', value: 'CSS / SVG atmosphere' },
    ],
  },
]
