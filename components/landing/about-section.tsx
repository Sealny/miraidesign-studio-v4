'use client'
import type { SiteContent } from '@/lib/site-content'

export function AboutSection({ content }: { content: SiteContent['about'] }) {
  return (
    <section id='about' className='py-24 lg:py-32 border-t border-foreground/10'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='mb-8'>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
            <span className='w-8 h-px bg-foreground/30' />
            {content.label}
          </span>
        </div>
        <div className='grid lg:grid-cols-2 gap-16 lg:gap-24'>
          <div>
            <h2 className='text-5xl lg:text-6xl font-display mb-12 leading-tight tracking-tight'>
              {content.headline[0]} <br /> {content.headline[1]}
            </h2>
            <div className='grid grid-cols-3 gap-8 mb-12 border-t border-foreground/10 pt-8'>
              {content.facts.map((fact, i) => (
                <div key={i}>
                  <p className='text-4xl lg:text-5xl font-display mb-2'>{fact.value}</p>
                  <p className='text-sm text-muted-foreground'>{fact.label}</p>
                </div>
              ))}
            </div>
            <div className='space-y-6'>
              {content.bio.map((paragraph, i) => (
                <p key={i} className='text-lg text-muted-foreground leading-relaxed'>{paragraph}</p>
              ))}
            </div>
          </div>
          <div>
            <p className='text-muted-foreground mb-12'>{content.availability}</p>
            <div className='flex flex-wrap gap-4'>
              {content.cities.map((city, i) => (
                <div key={i} className='px-4 py-2 border border-foreground/20 rounded-full font-mono text-sm'>
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
