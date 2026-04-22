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
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  project: z.string().min(10, 'Please tell us more about your project'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to continue' }),
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactSection({ content }: { content: SiteContent['contact'] }) {
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        setSuccess(true)
        reset()
        setTimeout(() => setSuccess(false), 5000)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id='contact' className='py-24 lg:py-32 border-t border-foreground/10'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='grid lg:grid-cols-2 gap-16 lg:gap-24'>
          {/* Left column */}
          <div>
            <div className='mb-8'>
              <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
                <span className='w-8 h-px bg-foreground/30' />
                {content.label}
              </span>
            </div>

            <h2 className='text-5xl lg:text-6xl font-display mb-8 leading-tight tracking-tight'>
              {content.headline[0]} <br /> {content.headline[1]} <br /> {content.headline[2]}
            </h2>

            <p className='text-lg text-muted-foreground mb-12'>{content.intro}</p>

            {/* Contact methods */}
            <div className='space-y-4'>
              <a
                href={`mailto:hello@miraidesign.studio`}
                className='flex items-center gap-3 text-foreground/70 hover:text-foreground transition-colors'
              >
                <span className='text-sm font-mono'>Email</span>
                <span>hello@miraidesign.studio</span>
              </a>
              <a
                href='https://wa.me/message/ICNHBFZRQ2RLG1'
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-3 text-foreground/70 hover:text-foreground transition-colors'
              >
                <span className='text-sm font-mono'>WhatsApp</span>
                <span>Send message</span>
              </a>
            </div>
          </div>

          {/* Form column */}
          <div>
            {success ? (
              <div className='bg-background/50 border border-foreground/10 p-8 rounded'>
                <h3 className='text-2xl font-display mb-4'>{content.successTitle}</h3>
                <p className='text-muted-foreground'>{content.successBody}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                <div>
                  <label className='block text-sm mb-2'>{content.name}</label>
                  <Input {...register('name')} placeholder='Your name' className='rounded-none' />
                  {errors.name && <p className='text-xs text-red-500 mt-1'>{errors.name.message}</p>}
                </div>

                <div>
                  <label className='block text-sm mb-2'>{content.email}</label>
                  <Input {...register('email')} placeholder={content.emailPlaceholder} className='rounded-none' />
                  {errors.email && <p className='text-xs text-red-500 mt-1'>{errors.email.message}</p>}
                </div>

                <div>
                  <label className='block text-sm mb-2'>{content.message}</label>
                  <Textarea {...register('project')} placeholder={content.message} rows={6} className='rounded-none' />
                  {errors.project && <p className='text-xs text-red-500 mt-1'>{errors.project.message}</p>}
                </div>

                <label className='flex items-start gap-3 cursor-pointer'>
                  <input type='checkbox' {...register('consent')} className='mt-1' />
                  <span className='text-sm text-muted-foreground'>
                    {content.consent}
                  </span>
                </label>
                {errors.consent && <p className='text-xs text-red-500'>{errors.consent.message}</p>}

                <Button type='submit' disabled={isLoading} className='w-full bg-foreground text-background rounded-full h-14'>
                  {isLoading ? 'Sending...' : content.submit}
                </Button>

                <p className='text-xs text-muted-foreground pt-4 border-t border-foreground/10'>
                  {content.privacyNote}{' '}
                  <a href='/privacy' className='underline hover:no-underline'>
                    {content.privacyLinkLabel}
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
