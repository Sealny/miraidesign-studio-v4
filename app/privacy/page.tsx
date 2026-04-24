import type { Metadata } from 'next'
import { getSiteContent } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'Privacy information for Mirai Design Studio website visitors and inquiry submissions.',
}

const sections = [
  {
    title: 'What we collect',
    body:
      'When you contact Mirai Design Studio through the website form, we collect the details you submit such as your name, email address, company, timeline, budget range, and project notes.',
  },
  {
    title: 'Why we collect it',
    body:
      'This information is only used to respond to your inquiry, assess project fit, and continue the conversation you requested. It is not sold to third parties.',
  },
  {
    title: 'How long we keep it',
    body:
      'Inquiry details are kept only as long as necessary to manage business conversations, project delivery, or required record-keeping.',
  },
  {
    title: 'Third-party services',
    body:
      'This site may use Vercel-hosted analytics and Resend for email delivery. Those providers process data only as needed to operate the website and inquiry flow.',
  },
  {
    title: 'Your choices',
    body:
      'You can request correction or deletion of your inquiry data by emailing Mirai directly. If you prefer not to use the form, you can also contact the studio by direct email or WhatsApp.',
  },
]

export default function PrivacyPage() {
  const { brand } = getSiteContent()

  return (
    <main className='section-spacing'>
      <div className='section-shell'>
        <div className='panel max-w-4xl p-6 sm:p-8 lg:p-10'>
          <span className='eyebrow'>Privacy</span>
          <h1 className='section-title mt-6'>Privacy policy</h1>
          <p className='mt-5 text-base leading-8 text-muted-foreground sm:text-lg'>
            This page explains how {brand.name} handles contact details submitted through the website.
          </p>

          <div className='mt-10 space-y-8'>
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className='font-display text-3xl tracking-tight'>{section.title}</h2>
                <p className='mt-3 text-sm leading-7 text-muted-foreground'>{section.body}</p>
              </section>
            ))}
          </div>

          <p className='mt-10 text-sm leading-7 text-muted-foreground'>
            For any privacy-related request, email{' '}
            <a className='font-medium text-foreground underline' href={`mailto:${brand.email}`}>
              {brand.email}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
