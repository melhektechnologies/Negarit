import Image from 'next/image'

import { cn } from '@/lib/utils'

type LogoProps = {
  alt?: string
  size?: number
  className?: string
  preload?: boolean
  responsive?: boolean
}

export function Logo({ alt = '', size = 48, className, preload = false, responsive = false }: LogoProps) {
  return (
    <Image
      src="/images/negarit-logo.png"
      alt={alt}
      width={size}
      height={size}
      preload={preload}
      className={cn('shrink-0 select-none', className)}
      style={responsive ? undefined : { width: size, height: size }}
    />
  )
}
