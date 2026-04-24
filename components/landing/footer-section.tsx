import Link from 'next/link'
import type { SiteContent } from '@/lib/site-content'

type FooterSectionProps = {
  brand: SiteContent['brand']
  footer: SiteContent['footer']
  nav: SiteContent['nav']
}

export function FooterSection({ brand, footer, nav }: FooterSectionProps) {
  return (
    <footer className='pb-12 pt-6'>
      <div className='section-shell'>
        <div className='panel px-6 py-8 sm:px-8 lg:px-10'>
          <div className='grid gap-8 lg:grid-cols-[1.1fr_0.7fr_0.8fr]'>
            <div>
              <p className='font-display text-3xl tracking-tight'>{brand.name}</p>
              <p className='mt-4 max-w-lg text-sm leading-7 text-muted-foreground'>{footer.tagline}</p>
            </div>

            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground'>Navigate</p>
              <div className='mt-4 flex flex-col gap-3 text-sm'>
                {nav.links.map((link) => (
                  <a key={link.href} href={link.href} className='transition hover:text-foreground'>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground'>Contact</p>
              <div className='mt-4 flex flex-col gap-3 text-sm'>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
                <a href={brand.whatsappUrl}>WhatsApp</a>
                <Link href='/privacy'>Privacy policy</Link>
              </div>
            </div>
          </div>

          <div className='soft-divider my-8' />
          <p className='text-xs uppercase tracking-[0.18em] text-muted-foreground'>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
