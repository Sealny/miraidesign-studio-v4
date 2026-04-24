import { ArrowRight, MessageSquareText } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import type { SiteContent } from '@/lib/site-content'

export function HeroSection({ content }: { content: SiteContent['hero'] }) {
  return (
    <section className='relative overflow-hidden pb-8 pt-8 sm:pt-10'>
      <div className='accent-orb left-[-10rem] top-16 h-72 w-72 bg-white' />
      <div className='accent-orb right-[-6rem] top-32 h-64 w-64 bg-emerald-700/25' />

      <div className='section-shell'>
        <div className='panel relative overflow-hidden px-6 py-14 sm:px-8 lg:px-12 lg:py-18'>
          <div className='hero-grid absolute inset-0 opacity-40' />

          <div className='relative grid items-end gap-12 lg:grid-cols-[1.35fr_0.8fr]'>
            <div className='max-w-4xl'>
              <span className='eyebrow'>{content.eyebrow}</span>
              <h1 className='mt-8 max-w-4xl font-display text-[clamp(3.4rem,9vw,7.25rem)] leading-[0.92] tracking-[-0.04em] text-balance'>
                {content.title}{' '}
                <span className='text-emerald-700'>{content.highlight}</span>
              </h1>
              <p className='mt-8 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl'>
                {content.description}
              </p>

              <div className='mt-10 flex flex-col gap-4 sm:flex-row'>
                <a href={content.primaryCta.href} className={buttonVariants({ size: 'lg' })}>
                  {content.primaryCta.label}
                  <ArrowRight className='h-4 w-4' />
                </a>
                <a
                  href={content.secondaryCta.href}
                  className={buttonVariants({ variant: 'secondary', size: 'lg' })}
                >
                  <MessageSquareText className='h-4 w-4' />
                  {content.secondaryCta.label}
                </a>
              </div>
            </div>

            <div className='grid gap-4'>
              {content.metrics.map((metric) => (
                <div key={metric.value} className='rounded-[28px] border border-line bg-white/80 p-5 shadow-sm'>
                  <p className='font-display text-3xl tracking-tight text-foreground'>{metric.value}</p>
                  <p className='mt-2 text-sm leading-6 text-muted-foreground'>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
