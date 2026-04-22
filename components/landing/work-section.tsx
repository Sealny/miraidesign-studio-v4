'use client'
import type { SiteContent } from '@/lib/site-content'

export function WorkSection({ content }: { content: SiteContent['portfolio'] }) {
  return (
    <section id='work' className='py-24 lg:py-32 border-t border-foreground/10'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='mb-8'>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
            <span className='w-8 h-px bg-foreground/30' />
            {content.label}
          </span>
        </div>
        <h2 className='text-5xl lg:text-7xl font-display mb-16 tracking-tight'>{content.headline}</h2>
        <div className='grid gap-px bg-foreground/10 md:grid-cols-2'>
          {content.items.map((item) => (
            <div key={item.id} className='bg-background p-8'>
              <span className='inline-block px-3 py-1 border border-foreground/20 rounded text-xs font-mono text-muted-foreground mb-6'>
                {item.tag}
              </span>
              <h3 className='text-2xl font-display mb-3 tracking-tight'>{item.title}</h3>
              <p className='text-muted-foreground'>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
