import type { SiteContent } from '@/lib/site-content'

export function ProcessSection({ content }: { content: SiteContent['process'] }) {
  return (
    <section id='process' className='section-spacing'>
      <div className='section-shell'>
        <div className='overflow-hidden rounded-[32px] border border-[#313831] bg-[#1e241e] px-6 py-10 text-white shadow-[0_30px_90px_-48px_rgba(14,15,13,0.9)] sm:px-8 lg:px-12 lg:py-12'>
          <div className='mb-10 max-w-3xl'>
            <span className='eyebrow border-white/10 bg-white/8 text-white/70'>{content.eyebrow}</span>
            <h2 className='mt-6 font-display text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl'>
              {content.title}
            </h2>
            <p className='mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg'>{content.intro}</p>
          </div>

          <div className='grid gap-4 lg:grid-cols-4'>
            {content.steps.map((step, index) => (
              <article key={step.title} className='rounded-[28px] border border-white/10 bg-white/4 p-6'>
                <p className='text-xs font-semibold uppercase tracking-[0.24em] text-white/50'>
                  Step {index + 1}
                </p>
                <h3 className='mt-5 font-display text-3xl leading-tight tracking-tight'>{step.title}</h3>
                <p className='mt-4 text-sm leading-7 text-white/72'>{step.description}</p>
                <p className='mt-6 rounded-2xl bg-white/10 px-4 py-4 text-sm text-white/82'>
                  {step.deliverable}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
