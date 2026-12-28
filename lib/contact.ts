import type { ChannelId } from '@/lib/content'

// Client-supplied contact details: confirm each value and link before publication.
export const contactMethods: { id: Extract<ChannelId, 'phone' | 'whatsapp' | 'email'>; value: string; href?: string }[] = [
  { id: 'phone', value: '0989866262', href: 'tel:0989866262' },
  // WhatsApp needs a confirmed international number before it can link out.
  { id: 'whatsapp', value: '0911854887' },
  { id: 'email', value: 'mohammedmebrat@gmail.com', href: 'mailto:mohammedmebrat@gmail.com' },
]

export const inquiryEmail = 'mohammedmebrat@gmail.com'

// Order follows Mohammed's request. Telegram waits for a confirmed direct-contact or channel URL.
export const socialLinks: { id: Extract<ChannelId, 'youtube' | 'tiktok' | 'facebook' | 'telegram'>; href?: string; value?: string }[] = [
  { id: 'youtube', href: 'https://youtube.com/@lawyermohammedmebrat?si=85z2kdpkeNoI7Vmy' },
  { id: 'tiktok', href: 'https://www.tiktok.com/@lawyermohammedmebrat' },
  { id: 'facebook', href: 'https://www.facebook.com/share/1CUKeecXfW/' },
  { id: 'telegram', value: '0911854887' },
]
