import type { SiteContent } from '@/lib/site-content'

export function AboutSection({ content }: { content: SiteContent['about'] }) {
  return (
    <section id='about' className='section-spacing'>
      <div className='section-shell'>
        <div className='grid gap-6 lg:grid-cols-[1.05fr_0.95fr]'>
          <div className='panel p-6 sm:p-8 lg:p-10'>
            <span className='eyebrow'>{content.eyebrow}</span>
            <h2 className='section-title mt-6 max-w-3xl'>{content.title}</h2>
            <div className='mt-6 space-y-5'>
              {content.description.map((paragraph) => (
                <p key={paragraph} className='text-base leading-8 text-muted-foreground sm:text-lg'>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className='grid gap-4'>
            {content.commitments.map((item) => (
              <div key={item.value} className='panel p-6 sm:p-7'>
                <p className='font-display text-3xl tracking-tight text-foreground'>{item.value}</p>
                <p className='mt-3 text-sm leading-7 text-muted-foreground'>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
