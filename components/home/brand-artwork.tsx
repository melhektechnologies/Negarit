import Image from 'next/image'
import { Logo } from '@/components/logo'

// The original emblem sits within an original, locally generated engraving.
export function BrandArtwork({ name, sub, language }: { name: string; sub: string; language: 'en' | 'am' }) {
  return (
    <div aria-hidden="true" className="engraving-card reveal" style={{ animationDelay: '180ms' }}>
      <div className="engraving-top">
        <span>{name}</span>
        <span className="engraving-mark">✳</span>
      </div>
      <div className="engraving-field">
        <Image
          src="/images/negarit-engraving.svg"
          alt=""
          width={520}
          height={520}
          priority
          className="engraving-art"
          unoptimized
        />
        <div className="engraving-emblem">
          <Logo size={104} responsive className="h-auto w-full rounded-full" />
        </div>
      </div>
      <div className="engraving-bottom">
        <span>{sub}</span>
        <span lang={language === 'en' ? 'am' : 'en'} className={language === 'en' ? 'font-ethiopic' : 'font-latin'}>{language === 'en' ? 'ነጋሪት' : 'NEGARIT'}</span>
      </div>
    </div>
  )
}

