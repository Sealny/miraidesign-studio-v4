import { headers } from 'next/headers'
import servicesData from '@/content/services.json'
import { formatPrice, type CurrencyCode } from '@/lib/formatPrice'

export interface Experience {
  locale: string
  currency: CurrencyCode
  content: SiteContent
}

export type SiteContent = {
  nav: {
    work: string
    services: string
    about: string
    contact: string
    cta: string
  }
  hero: {
    label: string
    slogans: string[]
    cta: string
    secondaryCta: string
    subtext: string
  }
  services: {
    label: string
    headline: string
    sub: string
    cards: Array<{ number: string; title: string; description: string }>
  }
  portfolio: {
    label: string
    headline: string
    items: Array<{ id: string; title: string; tag: string; description: string }>
  }
  process: {
    label: string
    headline: string[]
    sub: string
    steps: Array<{ title: string; description: string }>
  }
  about: {
    label: string
    headline: string
    facts: Array<{ label: string; value: string }>
    bio: string[]
    availability: string
    cities: string[]
  }
  testimonials: {
    label: string
    headline: string
    testimonials: Array<{ quote: string; author: string; role: string }>
  }
  pricing: {
    label: string
    headline: string
    sub: string
    setupLabel: string
    cta: string
  }
  contact: {
    label: string
    headline: string[]
    intro: string
    name: string
    email: string
    emailPlaceholder: string
    message: string
    consent: string
    submit: string
    successTitle: string
    successBody: string
    privacyNote: string
    privacyLinkLabel: string
  }
  footer: {
    tagline: string
    copyright: string
    privacy: string
  }
}

function getCurrencyFromHeaders(): CurrencyCode {
  const headersList = headers()
  const acceptLanguage = headersList.get('accept-language') || ''
  
  const currencyMap: Record<string, CurrencyCode> = {
    'en-GB': 'GBP',
    'en-AU': 'AUD',
    'en-CA': 'CAD',
    'en-US': 'USD',
    'de': 'EUR',
    'fr': 'EUR',
    'it': 'EUR',
    'nl': 'EUR',
    'pl': 'PLN',
    'ja': 'JPY',
    'zh': 'CNY',
    'sv': 'SEK',
    'no': 'NOK',
    'da': 'DKK',
  }

  const parts = acceptLanguage.split(',')[0].toLowerCase()
  const lang = parts.split('-')[0]
  const region = parts.split('-')[1]
  
  const fullKey = `${lang}-${region}`
  if (currencyMap[fullKey]) return currencyMap[fullKey]
  if (currencyMap[lang]) return currencyMap[lang]
  
  return 'USD'
}

const englishContent: SiteContent = {
  nav: {
    work: 'Work',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    cta: 'Start a project'
  },
  hero: {
    label: 'Your website should',
    slogans: ['earn its keep', 'make you look serious', 'be ready to convert', 'scale with you', 'not cost a fortune', 'be made by Mirai Design'],
    cta: 'Start a project',
    secondaryCta: 'See our work',
    subtext: 'Starting at $39/month · Cancel anytime'
  },
  services: {
    label: '9 core services',
    headline: 'Every pixel, every interaction, every conversion—carefully crafted.',
    sub: 'We design websites that work as hard as you do. From strategy to deployment, we handle it all.',
    cards: [
      { number: '01', title: 'Strategy & Research', description: 'Understanding your business, audience, and market before we design.' },
      { number: '02', title: 'UX/UI Design', description: 'Beautiful, intuitive interfaces that users love to interact with.' },
      { number: '03', title: 'Frontend Development', description: 'Responsive, fast, accessible code that works everywhere.' },
      { number: '04', title: 'Backend Integration', description: 'Reliable systems that power your website\'s functionality.' },
      { number: '05', title: 'Content Strategy', description: 'Compelling copy that speaks to your audience and drives action.' },
      { number: '06', title: 'SEO Optimization', description: 'Technical and content strategies to help you rank and be found.' },
      { number: '07', title: 'Analytics Setup', description: 'Tracking and insights to measure what matters to your business.' },
      { number: '08', title: 'Performance Tuning', description: 'Lightning-fast load times and smooth interactions on all devices.' },
      { number: '09', title: 'Support & Maintenance', description: 'Ongoing updates, security, and peace of mind after launch.' }
    ]
  },
  portfolio: {
    label: 'Recent work',
    headline: 'Websites that deliver results',
    items: [
      { id: '1', title: 'Design Studio', tag: 'Web Design', description: 'Complete brand redesign and website rebuild' },
      { id: '2', title: 'Tech Startup', tag: 'Full Stack', description: 'Platform development with real-time collaboration' },
      { id: '3', title: 'E-Commerce', tag: 'Web Design', description: 'High-conversion product pages and checkout flow' },
      { id: '4', title: 'SaaS Platform', tag: 'Frontend', description: 'Complex dashboard and user experience optimization' }
    ]
  },
  process: {
    label: '4-step process',
    headline: ['We have a proven ', 'way of working.'],
    sub: 'From initial concept to launch and beyond, our process is clear, collaborative, and results-focused.',
    steps: [
      { title: 'Discovery', description: 'We learn about your business, goals, and audience to create a solid foundation.' },
      { title: 'Design', description: 'We create detailed designs, prototypes, and get your feedback before any code is written.' },
      { title: 'Build', description: 'We develop your website with performance and scalability in mind from day one.' },
      { title: 'Launch & Optimize', description: 'We deploy your site, set up analytics, and continuously improve performance.' }
    ]
  },
  about: {
    label: 'About',
    headline: 'Mirai Design Studio',
    facts: [
      { label: 'Projects', value: '150+' },
      { label: 'Clients', value: '45+' },
      { label: 'Years Experience', value: '8+' }
    ],
    bio: [
      'We\'re a team of designers, developers, and strategists who believe that great websites are both beautiful and effective.',
      'Since 2016, we\'ve helped service businesses, startups, and agencies build websites that convert visitors into customers.',
      'We\'re not here to build your website and disappear. We\'re your partners in growth.'
    ],
    availability: 'Currently taking on new projects',
    cities: ['Tokyo', 'Amsterdam', 'San Francisco']
  },
  testimonials: {
    label: 'Testimonials',
    headline: 'What our clients say',
    testimonials: [
      {
        quote: 'Mirai Design delivered exactly what we needed—a beautiful website that actually converts. The process was seamless.',
        author: 'Sarah Chen',
        role: 'CEO, Design Studio'
      },
      {
        quote: 'Working with them felt like having an internal design and development team. Highly recommended.',
        author: 'Marcus Johnson',
        role: 'Founder, Tech Startup'
      },
      {
        quote: 'The attention to detail and commitment to our success was exceptional. Our conversion rates have doubled.',
        author: 'Elena Rodriguez',
        role: 'Marketing Director, E-Commerce'
      }
    ]
  },
  pricing: {
    label: 'Pricing',
    headline: 'Simple pricing for serious growth',
    sub: 'Choose the plan that fits your needs. Upgrade or downgrade anytime.',
    setupLabel: 'Setup fee',
    cta: 'Get started'
  },
  contact: {
    label: 'Let\'s work together',
    headline: ['Ready to', 'build something', 'amazing?'],
    intro: 'Tell us about your project and let\'s create something incredible together.',
    name: 'Name',
    email: 'Email',
    emailPlaceholder: 'hello@yourcompany.com',
    message: 'Tell us about your project',
    consent: 'I agree to share my details with Mirai Design to discuss my project.',
    submit: 'Send inquiry',
    successTitle: 'Thank you!',
    successBody: 'We\'ve received your inquiry and will be in touch within 24 hours.',
    privacyNote: 'We care about your privacy. Read our',
    privacyLinkLabel: 'privacy policy'
  },
  footer: {
    tagline: 'Building fast, beautiful websites that convert.',
    copyright: '© 2024 Mirai Design Studio. All rights reserved.',
    privacy: 'Privacy Policy'
  }
}

export async function getSiteExperience(): Promise<Experience> {
  const currency = getCurrencyFromHeaders()
  
  return {
    locale: 'en',
    currency,
    content: englishContent
  }
}

export type { SiteContent }
