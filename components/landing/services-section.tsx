import type { SiteContent } from '@/lib/site-content'

export function ServicesSection({ content }: { content: SiteContent['services'] }) {
  return (
    <section id='services' className='section-spacing'>
      <div className='section-shell'>
        <div className='mb-10'>
          <span className='eyebrow'>{content.eyebrow}</span>
          <h2 className='section-title mt-6 max-w-3xl'>{content.title}</h2>
          <p className='section-copy mt-5'>{content.intro}</p>
        </div>

        <div className='grid gap-4 lg:grid-cols-2 xl:grid-cols-3'>
          {content.items.map((item) => (
            <article key={item.title} className='panel h-full p-6 sm:p-7'>
              <p className='text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700'>Service</p>
              <h3 className='mt-5 font-display text-3xl leading-tight tracking-tight'>{item.title}</h3>
              <p className='mt-4 text-sm leading-7 text-muted-foreground'>{item.description}</p>
              <p className='mt-6 rounded-2xl bg-emerald-700/6 px-4 py-4 text-sm leading-6 text-foreground'>
                {item.outcome}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
