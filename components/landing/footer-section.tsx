'use client'

import { AnimatedWave } from './animated-wave'
import type { SiteContent } from '@/lib/site-content'

export function FooterSection({ content }: { content: SiteContent['footer'] }) {
  return (
    <footer className='relative border-t border-foreground/10 bg-background'>
      {/* Wave animation background */}
      <div className='absolute inset-0 h-96 opacity-20 pointer-events-none'>
        <AnimatedWave />
      </div>

      <div className='relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-foreground/10'>
          {/* Brand column */}
          <div className='lg:col-span-1'>
            <p className='font-display text-2xl mb-4'>Mirai Design</p>
            <p className='text-muted-foreground text-sm'>{content.tagline}</p>
          </div>

          {/* Links */}
          <div>
            <p className='font-mono text-xs uppercase mb-6 text-foreground/60'>Studio</p>
            <ul className='space-y-3'>
              <li>
                <a href='#about' className='text-sm text-foreground/70 hover:text-foreground transition-colors'>
                  About
                </a>
              </li>
              <li>
                <a href='#work' className='text-sm text-foreground/70 hover:text-foreground transition-colors'>
                  Work
                </a>
              </li>
              <li>
                <a href='#pricing' className='text-sm text-foreground/70 hover:text-foreground transition-colors'>
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className='font-mono text-xs uppercase mb-6 text-foreground/60'>Offering</p>
            <ul className='space-y-3'>
              <li>
                <a href='#services' className='text-sm text-foreground/70 hover:text-foreground transition-colors'>
                  Services
                </a>
              </li>
              <li>
                <a href='#process' className='text-sm text-foreground/70 hover:text-foreground transition-colors'>
                  Process
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className='font-mono text-xs uppercase mb-6 text-foreground/60'>Legal</p>
            <ul className='space-y-3'>
              <li>
                <a href='/privacy' className='text-sm text-foreground/70 hover:text-foreground transition-colors'>
                  {content.privacy}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <p className='text-xs text-muted-foreground'>{content.copyright}</p>
      </div>
    </footer>
  )
}
