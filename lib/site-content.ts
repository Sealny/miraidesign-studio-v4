export type NavLink = {
  label: string
  href: string
}

export type HeroMetric = {
  label: string
  value: string
}

export type ServiceItem = {
  title: string
  description: string
  outcome: string
}

export type FocusItem = {
  title: string
  audience: string
  summary: string
  deliverables: string[]
}

export type ProcessStep = {
  title: string
  description: string
  deliverable: string
}

export type PricingPlan = {
  name: string
  price: string
  cadence: string
  setupFee: string
  idealFor: string
  featured?: boolean
  features: string[]
  note: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type ContactChannel = {
  label: string
  value: string
  href: string
}

export type SiteContent = {
  brand: {
    name: string
    shortName: string
    domain: string
    email: string
    whatsappUrl: string
    location: string
    serviceArea: string
  }
  nav: {
    links: NavLink[]
    cta: NavLink
  }
  hero: {
    eyebrow: string
    title: string
    highlight: string
    description: string
    primaryCta: NavLink
    secondaryCta: NavLink
    metrics: HeroMetric[]
  }
  services: {
    eyebrow: string
    title: string
    intro: string
    items: ServiceItem[]
  }
  focus: {
    eyebrow: string
    title: string
    intro: string
    items: FocusItem[]
  }
  process: {
    eyebrow: string
    title: string
    intro: string
    steps: ProcessStep[]
  }
  about: {
    eyebrow: string
    title: string
    description: string[]
    commitments: HeroMetric[]
  }
  pricing: {
    eyebrow: string
    title: string
    intro: string
    plans: PricingPlan[]
  }
  faq: {
    eyebrow: string
    title: string
    items: FaqItem[]
  }
  contact: {
    eyebrow: string
    title: string
    intro: string
    responseTime: string
    channels: ContactChannel[]
    form: {
      nameLabel: string
      emailLabel: string
      companyLabel: string
      projectLabel: string
      budgetLabel: string
      timelineLabel: string
      consentLabel: string
      submitLabel: string
      successTitle: string
      successBody: string
      fallbackTitle: string
      fallbackBody: string
    }
  }
  footer: {
    tagline: string
    copyright: string
  }
}

export const siteContent: SiteContent = {
  brand: {
    name: 'Mirai Design Studio',
    shortName: 'Mirai',
    domain: 'miraidesign.studio',
    email: 'hello@miraidesign.studio',
    whatsappUrl: 'https://wa.me/message/ICNHBFZRQ2RLG1',
    location: 'Remote-first studio',
    serviceArea: 'Available across Europe, North America, and APAC',
  },
  nav: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Fit', href: '#fit' },
      { label: 'Process', href: '#process' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Start a project', href: '#contact' },
  },
  hero: {
    eyebrow: 'Web design, development, and growth support for ambitious service brands',
    title: 'Websites that help serious businesses',
    highlight: 'look trusted before the first call.',
    description:
      'Mirai Design Studio plans, writes, designs, and builds high-conviction marketing websites for teams that need clarity, speed, and a premium digital presence.',
    primaryCta: { label: 'Book a discovery call', href: '#contact' },
    secondaryCta: { label: 'See how we work', href: '#process' },
    metrics: [
      { value: 'Senior-only', label: 'Strategy, design, and build handled by experienced makers' },
      { value: '2-week sprints', label: 'Fast iteration with clear checkpoints and scope control' },
      { value: '48h support', label: 'Post-launch response window for active retainers' },
    ],
  },
  services: {
    eyebrow: 'What we handle',
    title: 'A complete website delivery stack without agency bloat.',
    intro:
      'We cover the commercial thinking and the execution, so you do not have to coordinate separate strategists, copywriters, designers, developers, and launch support.',
    items: [
      {
        title: 'Positioning and offer clarity',
        description:
          'We sharpen the message, hierarchy, and conversion path so visitors understand what you do fast.',
        outcome: 'A homepage and sales flow built around buying intent, not decoration.',
      },
      {
        title: 'Brand-led UI design',
        description:
          'We create a look and feel that feels premium, modern, and consistent across desktop and mobile.',
        outcome: 'A visual system that makes the business feel established and memorable.',
      },
      {
        title: 'Frontend implementation',
        description:
          'The site is built with performance, accessibility, and maintainability in mind from the start.',
        outcome: 'Launch-ready code that is easy to extend and safe to ship.',
      },
      {
        title: 'Conversion-focused content structure',
        description:
          'We help frame the offer, trust signals, objections, and calls to action throughout the page.',
        outcome: 'Fewer leaks in the funnel and stronger inquiry quality.',
      },
      {
        title: 'SEO and technical hygiene',
        description:
          'Metadata, crawlability, performance basics, and semantic markup are included in the delivery.',
        outcome: 'A website that is easier to index, share, and maintain.',
      },
      {
        title: 'Launch support and ongoing updates',
        description:
          'We can stay on after launch for iteration, page additions, and priority edits as the business grows.',
        outcome: 'A site that keeps pace with new offers and campaigns.',
      },
    ],
  },
  focus: {
    eyebrow: 'Best-fit engagements',
    title: 'Where Mirai tends to be the strongest partner.',
    intro:
      'This studio is especially well suited to teams that need senior execution, a thoughtful visual standard, and a site that can support real business conversations.',
    items: [
      {
        title: 'Service business repositioning',
        audience: 'Consultancies, studios, agencies, and premium local services',
        summary:
          'For teams whose current site undersells the quality of their work or makes the offer harder to understand than it should be.',
        deliverables: ['Messaging refresh', 'Page structure redesign', 'Premium visual system'],
      },
      {
        title: 'Startup launch and fundraising sites',
        audience: 'Early-stage SaaS and product teams',
        summary:
          'For founders who need a cleaner narrative, clearer product explanation, and an investor-friendly online presence.',
        deliverables: ['Launch landing pages', 'Feature storytelling', 'Fast iteration cycles'],
      },
      {
        title: 'White-label creative delivery',
        audience: 'Agencies with overflow demand or specialist gaps',
        summary:
          'For teams that need a trusted execution partner to deliver polished design and development under tight timelines.',
        deliverables: ['Reliable delivery cadence', 'Low-friction collaboration', 'Consistent production quality'],
      },
    ],
  },
  process: {
    eyebrow: 'How we work',
    title: 'A simple process built to reduce risk and keep momentum.',
    intro:
      'Every engagement moves through a clear sequence so priorities stay visible, feedback stays productive, and launch decisions do not pile up at the end.',
    steps: [
      {
        title: 'Discover',
        description:
          'We align on audience, offer, positioning, references, and business goals before design starts.',
        deliverable: 'Outcome: a concise direction memo and scoped roadmap.',
      },
      {
        title: 'Shape',
        description:
          'We define the structure, rewrite weak sections, and clarify the conversion journey page by page.',
        deliverable: 'Outcome: a sharper narrative and wireframe-level content flow.',
      },
      {
        title: 'Design and build',
        description:
          'Visual design and implementation are developed as one delivery stream so polish and feasibility stay aligned.',
        deliverable: 'Outcome: responsive, production-ready pages without handoff drift.',
      },
      {
        title: 'Launch and iterate',
        description:
          'We QA the build, set up core SEO assets, and support the first post-launch improvements.',
        deliverable: 'Outcome: a live site with a cleaner backlog and clearer next steps.',
      },
    ],
  },
  about: {
    eyebrow: 'Why Mirai',
    title: 'Small team, senior attention, and a bias toward calm execution.',
    description: [
      'Mirai Design Studio is built for founders and operators who want a strong website without getting dragged through agency process theatre.',
      'The work combines brand sensitivity, practical UX thinking, and frontend craftsmanship so the final result feels sharper to users and easier for your team to own.',
      'You work with people doing the actual delivery. That keeps communication direct, feedback faster, and quality standards consistent.',
    ],
    commitments: [
      { value: 'Direct communication', label: 'No account-management layer between decision and execution' },
      { value: 'Commercial focus', label: 'Design choices tied back to trust, clarity, and conversion' },
      { value: 'Built to last', label: 'Structured codebase, reusable sections, and maintainable content flow' },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Clear engagement options for teams at different stages.',
    intro:
      'These packages are designed to make buying simpler. Larger scopes, multilingual sites, advanced CMS needs, and ongoing growth work can be quoted separately.',
    plans: [
      {
        name: 'Launch',
        price: '$1,250',
        cadence: '/month',
        setupFee: '$750 setup',
        idealFor: 'For solo founders and lean teams needing a focused credibility upgrade.',
        features: [
          'One polished marketing page',
          'Messaging and hierarchy refinement',
          'Responsive build and launch support',
          'Basic SEO, analytics, and contact setup',
        ],
        note: 'Best when the offer is already fairly clear and speed matters most.',
      },
      {
        name: 'Growth',
        price: '$2,400',
        cadence: '/month',
        setupFee: '$1,500 setup',
        idealFor: 'For established businesses that need a multi-section site with stronger conversion flow.',
        featured: true,
        features: [
          'Up to five bespoke pages',
          'Conversion-focused copy structure',
          'Custom UI system and responsive development',
          'Technical SEO, forms, and launch QA',
        ],
        note: 'The strongest fit for most service businesses preparing for active marketing.',
      },
      {
        name: 'Partner',
        price: '$3,900',
        cadence: '/month',
        setupFee: '$2,500 setup',
        idealFor: 'For teams that need ongoing design and development capacity after launch.',
        features: [
          'Everything in Growth',
          'Priority monthly iteration sprint',
          'Landing page and offer experiments',
          'Priority support and design system extensions',
        ],
        note: 'Useful when the website is part of a broader growth engine, not a one-off project.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'The practical questions most teams ask before they commit.',
    items: [
      {
        question: 'How quickly can a project start?',
        answer:
          'Most projects can begin within one to two weeks, depending on current studio capacity and how ready your content inputs are.',
      },
      {
        question: 'Do you work with existing brands or only full redesigns?',
        answer:
          'Both. Mirai can refine an existing identity, work within current guidelines, or create a stronger visual direction if the current brand is holding the site back.',
      },
      {
        question: 'Can you help with copy if we do not have final content?',
        answer:
          'Yes. We can shape the narrative, rewrite weak sections, and provide content prompts so the site does not stall waiting for perfect copy.',
      },
      {
        question: 'Who owns the site after launch?',
        answer:
          'Your team owns the delivered code and content. Ongoing support is optional, not a lock-in mechanism.',
      },
      {
        question: 'What if we need more than what is listed in the packages?',
        answer:
          'That is common. Larger information architecture, multilingual support, CMS integrations, and custom flows can all be quoted as an expanded scope.',
      },
    ],
  },
  contact: {
    eyebrow: 'Start the conversation',
    title: 'Tell us what the business needs next.',
    intro:
      'Share the context, current blockers, and the kind of site you want to grow into. We will come back with the clearest next step, not a vague sales loop.',
    responseTime: 'Typical response time: within one business day.',
    channels: [
      { label: 'Email', value: 'hello@miraidesign.studio', href: 'mailto:hello@miraidesign.studio' },
      { label: 'WhatsApp', value: 'Open chat', href: 'https://wa.me/message/ICNHBFZRQ2RLG1' },
      { label: 'Service area', value: 'Remote worldwide', href: '#contact' },
    ],
    form: {
      nameLabel: 'Your name',
      emailLabel: 'Work email',
      companyLabel: 'Company or brand',
      projectLabel: 'What needs to improve?',
      budgetLabel: 'Budget range',
      timelineLabel: 'Ideal timeline',
      consentLabel: 'I agree to be contacted by Mirai Design Studio about this inquiry.',
      submitLabel: 'Send inquiry',
      successTitle: 'Inquiry received',
      successBody: 'Thanks for reaching out. Mirai will reply with next steps as soon as possible.',
      fallbackTitle: 'Direct contact is available',
      fallbackBody:
        'The email integration is not configured yet. You can still reach Mirai directly by email or WhatsApp using the contact links next to the form.',
    },
  },
  footer: {
    tagline: 'Premium websites for teams that need clarity, trust, and momentum.',
    copyright: `Copyright ${new Date().getFullYear()} Mirai Design Studio. All rights reserved.`,
  },
}

export function getSiteContent() {
  return siteContent
}
