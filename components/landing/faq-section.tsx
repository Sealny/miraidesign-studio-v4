import type { SiteContent } from '@/lib/site-content'

export function FaqSection({ content }: { content: SiteContent['faq'] }) {
  return (
    <section id='faq' className='section-spacing'>
      <div className='section-shell'>
        <div className='mb-10'>
          <span className='eyebrow'>{content.eyebrow}</span>
          <h2 className='section-title mt-6 max-w-3xl'>{content.title}</h2>
        </div>

        <div className='grid gap-4 lg:grid-cols-2'>
          {content.items.map((item) => (
            <article key={item.question} className='panel p-6 sm:p-7'>
              <h3 className='font-display text-3xl leading-tight tracking-tight'>{item.question}</h3>
              <p className='mt-4 text-sm leading-7 text-muted-foreground'>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
