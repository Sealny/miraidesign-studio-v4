'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { SiteContent } from '@/lib/site-content'

type NavigationProps = {
  brand: SiteContent['brand']
  nav: SiteContent['nav']
}

export function Navigation({ brand, nav }: NavigationProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className='sticky top-0 z-50 px-4 py-4 sm:px-6'>
      <div className='section-shell'>
        <div className='panel flex items-center justify-between px-5 py-4 sm:px-6'>
          <Link href='/' className='flex items-center gap-3' aria-label={`${brand.name} home`}>
            <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold uppercase tracking-[0.2em] text-white'>
              M
            </span>
            <div>
              <p className='font-display text-xl leading-none'>{brand.shortName}</p>
              <p className='text-xs uppercase tracking-[0.2em] text-muted-foreground'>Design Studio</p>
            </div>
          </Link>

          <nav className='hidden items-center gap-8 lg:flex' aria-label='Primary'>
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className='text-sm font-medium text-muted-foreground transition hover:text-foreground'
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className='hidden lg:block'>
            <a href={nav.cta.href} className={buttonVariants({ size: 'sm' })}>
              {nav.cta.label}
            </a>
          </div>

          <button
            type='button'
            className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/80 lg:hidden'
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls='mobile-nav'
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
          </button>
        </div>

        <div
          id='mobile-nav'
          className={cn(
            'overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden',
            open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
          )}
        >
          <div className='panel mt-3 space-y-3 px-5 py-5'>
            <nav className='flex flex-col gap-2' aria-label='Mobile'>
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className='rounded-2xl px-4 py-3 text-base font-medium transition hover:bg-foreground/5'
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a href={nav.cta.href} className={buttonVariants({ className: 'w-full', size: 'md' })}>
              {nav.cta.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
