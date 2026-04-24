import type { SiteContent } from '@/lib/site-content'

export function WorkSection({ content }: { content: SiteContent['focus'] }) {
  return (
    <section id='fit' className='section-spacing'>
      <div className='section-shell'>
        <div className='mb-10'>
          <span className='eyebrow'>{content.eyebrow}</span>
          <h2 className='section-title mt-6 max-w-3xl'>{content.title}</h2>
          <p className='section-copy mt-5'>{content.intro}</p>
        </div>

        <div className='grid gap-5 lg:grid-cols-3'>
          {content.items.map((item) => (
            <article key={item.title} className='panel h-full p-6 sm:p-7'>
              <p className='text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground'>
                {item.audience}
              </p>
              <h3 className='mt-4 font-display text-3xl leading-tight tracking-tight'>{item.title}</h3>
              <p className='mt-4 text-sm leading-7 text-muted-foreground'>{item.summary}</p>
              <ul className='mt-6 space-y-3'>
                {item.deliverables.map((deliverable) => (
                  <li key={deliverable} className='rounded-2xl border border-line bg-white/80 px-4 py-3 text-sm'>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
