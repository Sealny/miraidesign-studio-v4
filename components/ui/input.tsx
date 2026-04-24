import * as React from 'react'
import { cn } from '@/lib/utils'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'flex h-12 w-full rounded-2xl border border-foreground/12 bg-white/80 px-4 text-sm text-foreground shadow-sm outline-none transition placeholder:text-foreground/40 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15',
        className,
      )}
      {...props}
    />
  ),
)

Input.displayName = 'Input'
