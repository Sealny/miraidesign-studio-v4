'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { AnimatedSphere } from './animated-sphere'
import type { SiteContent } from '@/lib/site-content'

export function HeroSection({ content }: { content: SiteContent['hero'] }) {
  const [isVisible, setIsVisible] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % content.slogans.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [content.slogans.length])

  return (
    <section className='relative min-h-screen flex flex-col justify-center overflow-hidden pt-20'>
      <div className='absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[800px] lg:h-[800px] opacity-40 pointer-events-none'>
        <AnimatedSphere />
      </div>

      <div className='relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32'>
        <div className={`mb-8 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
            <span className='w-8 h-px bg-foreground/30' />
            {content.label}
          </span>
        </div>

        <h1 className={`text-[clamp(3rem,12vw,10rem)] font-display leading-[0.9] tracking-tight mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <span className='block'>Your website should</span>
          <span className='block'>
            <span className='relative inline-block'>
              <span key={wordIndex} className='inline-flex'>
                {content.slogans[wordIndex].split('').map((char, i) => (
                  <span key={`${wordIndex}-${i}`} className='inline-block animate-char-in' style={{ animationDelay: `${i * 50}ms` }}>
                    {char}
                  </span>
                ))}
              </span>
              <span className='absolute -bottom-2 left-0 right-0 h-3 bg-foreground/10' />
            </span>
          </span>
        </h1>

        <div className={`grid lg:grid-cols-2 gap-12 items-end transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className='text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-xl'>
            {content.subtext}
          </p>

          <div className='flex flex-col sm:flex-row items-start gap-4'>
            <Button size='lg' className='bg-foreground hover:bg-foreground/90 text-background px-8 h-14 rounded-full'>
              {content.cta}
            </Button>
            <Button size='lg' variant='outline' className='h-14 px-8 rounded-full border-foreground/20'>
              {content.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
