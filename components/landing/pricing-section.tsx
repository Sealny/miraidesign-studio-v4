'use client'

import { useBilling } from '@/components/BillingContext'
import { useCurrency } from '@/components/CurrencyContext'
import { formatPrice, formatAnnualCard, perMonth } from '@/lib/formatPrice'
import { Button } from '@/components/ui/button'
import servicesData from '@/content/services.json'
import type { SiteContent } from '@/lib/site-content'

export function PricingSection({ content }: { content: SiteContent['pricing'] }) {
  const { billing, setBilling } = useBilling()
  const { currency } = useCurrency()

  const plans = servicesData.plans.map((plan) => {
    const monthlyPrice = plan.monthly[currency as keyof typeof plan.monthly]
    const annualPrice = plan.annual[currency as keyof typeof plan.annual]
    const setupFee = plan.setup[currency as keyof typeof plan.setup]

    const displayPrice =
      billing === 'annual' ? formatAnnualCard(monthlyPrice, annualPrice, currency).display : `${formatPrice(monthlyPrice, currency)}${perMonth()}`

    return {
      ...plan,
      displayPrice,
      setupFee: formatPrice(setupFee, currency),
    }
  })

  return (
    <section id='pricing' className='py-24 lg:py-32 border-t border-foreground/10'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='mb-8'>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
            <span className='w-8 h-px bg-foreground/30' />
            {content.label}
          </span>
        </div>

        <h2 className='text-5xl lg:text-7xl font-display mb-6 tracking-tight'>{content.headline}</h2>
        <p className='text-xl text-muted-foreground mb-12 max-w-2xl'>{content.sub}</p>

        {/* Billing toggle */}
        <div className='flex items-center gap-6 mb-16'>
          <button
            onClick={() => setBilling('monthly')}
            className={`text-sm font-mono transition-colors ${billing === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling('annual')}
            className={`relative w-14 h-7 rounded-full transition-colors ${billing === 'annual' ? 'bg-foreground' : 'bg-foreground/10'}`}
          >
            <div
              className={`absolute w-5 h-5 bg-background rounded-full transition-transform ${
                billing === 'annual' ? 'translate-x-8' : 'translate-x-1'
              }`}
            />
          </button>
          <button
            onClick={() => setBilling('annual')}
            className={`text-sm font-mono transition-colors ${billing === 'annual' ? 'text-foreground' : 'text-muted-foreground'}`}
          >
            Annual <span className='text-foreground'>({servicesData.annualDiscount.label})</span>
          </button>
        </div>

        {/* Pricing cards grid */}
        <div className='grid gap-px bg-foreground/10 md:grid-cols-3'>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-background p-8 transition-all ${plan.recommended ? 'md:-my-4 md:py-12 border-2 border-foreground' : ''}`}
            >
              {plan.recommended && (
                <div className='absolute -top-3 left-8 px-3 py-1 bg-foreground text-background text-xs font-mono'>
                  Most Popular
                </div>
              )}

              <h3 className='text-sm font-mono font-bold uppercase mb-2'>{plan.name}</h3>
              <p className='text-muted-foreground text-sm mb-8'>{plan.intent}</p>

              <p className='text-5xl font-display mb-2'>{plan.displayPrice}</p>
              <p className='text-xs text-muted-foreground font-mono mb-8'>
                {content.setupLabel}: {plan.setupFee}
              </p>

              <Button className='w-full bg-foreground text-background rounded-full mb-8' size='lg'>
                {content.cta}
              </Button>

              <div className='space-y-4 pt-8 border-t border-foreground/10'>
                <p className='text-sm font-mono text-muted-foreground'>{plan.includedMinutes} min/month</p>
                <p className='text-sm text-muted-foreground'>{plan.intent}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
