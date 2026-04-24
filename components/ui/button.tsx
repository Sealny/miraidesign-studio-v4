import * as React from 'react'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function buttonVariants({
  className,
  variant = 'primary',
  size = 'md',
}: {
  className?: string
  variant?: ButtonVariant
  size?: ButtonSize
}) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60',
    variant === 'primary' &&
      'border-emerald-700 bg-emerald-700 text-white shadow-[0_18px_40px_-24px_rgba(14,87,62,0.75)] hover:border-emerald-800 hover:bg-emerald-800 focus-visible:ring-emerald-700',
    variant === 'secondary' &&
      'border-foreground/15 bg-white/75 text-foreground hover:border-foreground/25 hover:bg-white focus-visible:ring-foreground/40',
    variant === 'ghost' &&
      'border-transparent bg-transparent text-foreground hover:bg-foreground/5 focus-visible:ring-foreground/30',
    size === 'sm' && 'h-11 px-5',
    size === 'md' && 'h-12 px-6',
    size === 'lg' && 'h-14 px-7 text-base',
    className,
  )
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonVariants({ className, variant, size })}
      {...props}
    />
  ),
)

Button.displayName = 'Button'
