import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { SiteContent } from '@/lib/site-content'

export function PricingSection({ content }: { content: SiteContent['pricing'] }) {
  return (
    <section id='pricing' className='section-spacing'>
      <div className='section-shell'>
        <div className='mb-10'>
          <span className='eyebrow'>{content.eyebrow}</span>
          <h2 className='section-title mt-6 max-w-3xl'>{content.title}</h2>
          <p className='section-copy mt-5'>{content.intro}</p>
        </div>

        <div className='grid gap-5 xl:grid-cols-3'>
          {content.plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                'panel relative flex h-full flex-col p-6 sm:p-7',
                plan.featured && 'border-emerald-700/40 shadow-[0_36px_90px_-50px_rgba(14,87,62,0.65)]',
              )}
            >
              {plan.featured ? (
                <span className='mb-5 inline-flex w-fit rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white'>
                  Most requested
                </span>
              ) : null}
              <p className='text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground'>{plan.name}</p>
              <p className='mt-4 font-display text-5xl tracking-tight'>
                {plan.price}
                <span className='ml-1 text-base font-sans text-muted-foreground'>{plan.cadence}</span>
              </p>
              <p className='mt-3 text-sm font-medium text-foreground'>{plan.setupFee}</p>
              <p className='mt-5 text-sm leading-7 text-muted-foreground'>{plan.idealFor}</p>

              <ul className='mt-6 space-y-3'>
                {plan.features.map((feature) => (
                  <li key={feature} className='rounded-2xl border border-line bg-white/72 px-4 py-3 text-sm'>
                    {feature}
                  </li>
                ))}
              </ul>

              <p className='mt-6 flex-1 text-sm leading-7 text-muted-foreground'>{plan.note}</p>

              <a
                href='#contact'
                className={buttonVariants({
                  className: 'mt-8 w-full',
                  variant: plan.featured ? 'primary' : 'secondary',
                  size: 'lg',
                })}
              >
                Start with {plan.name}
                <ArrowRight className='h-4 w-4' />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
