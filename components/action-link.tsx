import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type ActionLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'onDark' | 'ink'
  withIcon?: boolean
  className?: string
}

const actionBase =
  'group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-center text-[0.95rem] leading-snug font-semibold transition-colors duration-200 focus-visible:outline-offset-[3px]'

const actionVariants: Record<NonNullable<ActionLinkProps['variant']>, string> = {
  primary: 'bg-orange text-ink hover:bg-orange-bright',
  onDark: 'border border-paper/25 text-paper hover:border-paper/60 hover:bg-paper/[0.06]',
  ink: 'bg-ink text-paper hover:bg-ink-raised focus-visible:outline-ink',
}

export function ActionLink({
  href,
  children,
  variant = 'primary',
  withIcon = true,
  className,
}: ActionLinkProps) {
  return (
    <Link href={href} className={cn(actionBase, actionVariants[variant], className)}>
      {children}
      {withIcon ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </Link>
  )
}

type ArrowLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2 text-[0.95rem] font-semibold text-ink underline decoration-orange decoration-2 underline-offset-[6px] transition-colors hover:decoration-[3px] focus-visible:outline-offset-4',
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 text-orange transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Link>
  )
}
