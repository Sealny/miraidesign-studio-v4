'use client'
import { useState, useEffect } from 'react'
import type { SiteContent } from '@/lib/site-content'

export function ProcessSection({ content }: { content: SiteContent['process'] }) {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % content.steps.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [content.steps.length])

  return (
    <section id='process' className='py-24 lg:py-32 border-t border-foreground/10 bg-foreground text-background'>
      <div className='max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='mb-8'>
          <span className='inline-flex items-center gap-3 text-sm font-mono text-background/60'>
            <span className='w-8 h-px bg-background/30' />
            {content.label}
          </span>
        </div>
        <h2 className='text-5xl lg:text-7xl font-display mb-4 tracking-tight'>{content.headline[0]}</h2>
        <p className='text-xl text-background/70 mb-16 max-w-2xl'>{content.sub}</p>

        <div className='flex gap-4 mb-12 flex-wrap'>
          {content.steps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`px-6 py-3 font-mono text-sm transition-all ${activeStep === i ? 'bg-background text-foreground' : 'bg-background/10 text-background/60'}`}
            >
              {step.title}
            </button>
          ))}
        </div>

        <div className='max-w-2xl'>
          <p className='text-2xl font-display mb-8'>{content.steps[activeStep].title}</p>
          <p className='text-background/80 text-lg leading-relaxed'>{content.steps[activeStep].description}</p>
        </div>
      </div>
    </section>
  )
}
