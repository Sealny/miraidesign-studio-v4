'use client'
import type { SiteContent } from '@/lib/site-content'

export function ServicesSection({ content }: { content: SiteContent['services'] }) {
  return (
    <section id='services' className='py-24 lg:py-32 border-t border-foreground/10'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='mb-8'>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
            <span className='w-8 h-px bg-foreground/30' />
            {content.label}
          </span>
        </div>
        <h2 className='text-5xl lg:text-7xl font-display mb-4 leading-tight tracking-tight'>
          {content.headline[0]} <br /> {content.headline[1]}
        </h2>
        <p className='text-xl text-muted-foreground mb-16 max-w-2xl'>{content.sub}</p>
        <div className='space-y-px border border-foreground/10'>
          {content.cards.map((card, i) => (
            <div key={i} className='border-b border-foreground/10 last:border-b-0 p-8'>
              <div className='flex gap-8'>
                <span className='font-mono text-sm text-muted-foreground min-w-12'>{card.number}</span>
                <div className='flex-1'>
                  <h3 className='text-2xl lg:text-3xl font-display mb-3 tracking-tight'>{card.title}</h3>
                  <p className='text-muted-foreground'>{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
