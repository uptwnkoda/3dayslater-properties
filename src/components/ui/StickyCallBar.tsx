import { Phone } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

export function StickyCallBar() {
  const handleClick = () => {
    trackEvent('call_click', { location: 'sticky_bar' })
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-brand-900 lg:hidden">
      <a
        href={siteConfig.phoneHref}
        onClick={handleClick}
        className="flex items-center justify-center gap-2 py-3.5 text-base font-bold text-white"
      >
        <Phone className="h-5 w-5" />
        Call Now — {siteConfig.phone}
      </a>
    </div>
  )
}
