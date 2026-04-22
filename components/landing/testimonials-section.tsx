'use client'

import { useState, useEffect } from 'react'
import type { SiteContent } from '@/lib/site-content'

export function TestimonialsSection({ content }: { content: SiteContent['testimonials'] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [content.testimonials.length])

  return (
    <section className='py-24 lg:py-32 border-t border-foreground/10'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='mb-8'>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-muted-foreground'>
            <span className='w-8 h-px bg-foreground/30' />
            {content.label}
          </span>
        </div>

        <h2 className='text-5xl lg:text-7xl font-display mb-16 tracking-tight'>{content.headline}</h2>

        {/* Carousel */}
        <div className='relative'>
          <div className='mb-8 min-h-48'>
            {content.testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === activeIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <blockquote className='text-2xl lg:text-3xl font-display mb-8 leading-tight'>
                  "{testimonial.quote}"
                </blockquote>
                <div className='flex items-center gap-4'>
                  <div>
                    <p className='font-display text-sm'>{testimonial.author}</p>
                    <p className='text-xs text-muted-foreground'>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className='flex gap-3 justify-center'>
            {content.testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === activeIndex ? 'bg-foreground' : 'bg-foreground/20'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
