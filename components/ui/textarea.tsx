import * as React from 'react'
import { cn } from '@/lib/utils'

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-32 w-full rounded-2xl border border-foreground/12 bg-white/80 px-4 py-3 text-sm text-foreground shadow-sm outline-none transition placeholder:text-foreground/40 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15',
      className,
    )}
    {...props}
  />
))

Textarea.displayName = 'Textarea'
