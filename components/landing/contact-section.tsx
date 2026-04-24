'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { SiteContent } from '@/lib/site-content'

const contactSchema = z.object({
  name: z.string().min(2, 'Please share your name.'),
  email: z.string().email('Please enter a valid email address.'),
  company: z.string().min(2, 'Please share the company or brand name.'),
  budget: z.string().min(2, 'Please choose or describe a budget range.'),
  timeline: z.string().min(2, 'Please share your ideal timeline.'),
  project: z.string().min(20, 'A little more detail helps Mirai reply with something useful.'),
  consent: z.boolean().refine((value) => value, {
    message: 'Consent is required before sending the inquiry.',
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

type ContactSectionProps = {
  brand: SiteContent['brand']
  content: SiteContent['contact']
}

export function ContactSection({ brand, content }: ContactSectionProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [fallbackMode, setFallbackMode] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      budget: '$1k-$3k',
      timeline: 'Within 4-6 weeks',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)
    setFallbackMode(false)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { fallback?: boolean } | null
        if (body?.fallback) {
          setFallbackMode(true)
        }
        throw new Error('Unable to submit inquiry')
      }

      setSuccess(true)
      reset()
      setTimeout(() => setSuccess(false), 5000)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id='contact' className='section-spacing pt-12'>
      <div className='section-shell'>
        <div className='grid gap-6 lg:grid-cols-[0.92fr_1.08fr]'>
          <div className='panel p-6 sm:p-8 lg:p-10'>
            <span className='eyebrow'>{content.eyebrow}</span>
            <h2 className='section-title mt-6 max-w-2xl'>{content.title}</h2>
            <p className='mt-5 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg'>{content.intro}</p>
            <p className='mt-6 text-sm font-medium text-foreground'>{content.responseTime}</p>

            <div className='mt-8 space-y-4'>
              {content.channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className='flex items-center justify-between rounded-[24px] border border-line bg-white/70 px-5 py-4 transition hover:border-foreground/18 hover:bg-white'
                >
                  <span className='text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground'>
                    {channel.label}
                  </span>
                  <span className='text-sm text-foreground'>{channel.value}</span>
                </a>
              ))}
            </div>

            <div className='mt-8 rounded-[24px] bg-[#1e241e] px-5 py-5 text-white'>
              <p className='text-xs font-semibold uppercase tracking-[0.22em] text-white/55'>Studio</p>
              <p className='mt-3 font-display text-3xl tracking-tight'>{brand.location}</p>
              <p className='mt-3 text-sm leading-7 text-white/72'>{brand.serviceArea}</p>
            </div>
          </div>

          <div className='panel p-6 sm:p-8 lg:p-10'>
            {success ? (
              <div className='rounded-[28px] bg-emerald-700/8 p-6'>
                <p className='font-display text-3xl tracking-tight'>{content.form.successTitle}</p>
                <p className='mt-3 max-w-xl text-sm leading-7 text-muted-foreground'>
                  {content.form.successBody}
                </p>
              </div>
            ) : (
              <form className='space-y-5' onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className='grid gap-5 sm:grid-cols-2'>
                  <div>
                    <label className='mb-2 block text-sm font-medium'>{content.form.nameLabel}</label>
                    <Input {...register('name')} placeholder='Jane Smith' />
                    {errors.name ? (
                      <p className='mt-2 text-sm text-red-700'>{errors.name.message}</p>
                    ) : null}
                  </div>
                  <div>
                    <label className='mb-2 block text-sm font-medium'>{content.form.emailLabel}</label>
                    <Input {...register('email')} placeholder='jane@company.com' />
                    {errors.email ? (
                      <p className='mt-2 text-sm text-red-700'>{errors.email.message}</p>
                    ) : null}
                  </div>
                </div>

                <div className='grid gap-5 sm:grid-cols-2'>
                  <div>
                    <label className='mb-2 block text-sm font-medium'>{content.form.companyLabel}</label>
                    <Input {...register('company')} placeholder='Company name' />
                    {errors.company ? (
                      <p className='mt-2 text-sm text-red-700'>{errors.company.message}</p>
                    ) : null}
                  </div>
                  <div>
                    <label className='mb-2 block text-sm font-medium'>{content.form.budgetLabel}</label>
                    <Input {...register('budget')} placeholder='$1k-$3k' />
                    {errors.budget ? (
                      <p className='mt-2 text-sm text-red-700'>{errors.budget.message}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium'>{content.form.timelineLabel}</label>
                  <Input {...register('timeline')} placeholder='Within 4-6 weeks' />
                  {errors.timeline ? (
                    <p className='mt-2 text-sm text-red-700'>{errors.timeline.message}</p>
                  ) : null}
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium'>{content.form.projectLabel}</label>
                  <Textarea
                    {...register('project')}
                    placeholder='Share the current site, what is not working, and what a better outcome should look like.'
                    rows={7}
                  />
                  {errors.project ? (
                    <p className='mt-2 text-sm text-red-700'>{errors.project.message}</p>
                  ) : null}
                </div>

                <label className='flex items-start gap-3 rounded-2xl border border-line bg-white/60 px-4 py-4'>
                  <input
                    type='checkbox'
                    {...register('consent')}
                    className='mt-1 h-4 w-4 rounded border-foreground/30 text-emerald-700 focus:ring-emerald-700'
                  />
                  <span className='text-sm leading-6 text-muted-foreground'>{content.form.consentLabel}</span>
                </label>
                {errors.consent ? (
                  <p className='text-sm text-red-700'>{errors.consent.message}</p>
                ) : null}

                {fallbackMode ? (
                  <div className='rounded-[24px] border border-amber-300 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-900'>
                    <p className='font-semibold'>{content.form.fallbackTitle}</p>
                    <p>{content.form.fallbackBody}</p>
                  </div>
                ) : null}

                <Button type='submit' size='lg' className='w-full' disabled={isLoading}>
                  {isLoading ? 'Sending inquiry...' : content.form.submitLabel}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
