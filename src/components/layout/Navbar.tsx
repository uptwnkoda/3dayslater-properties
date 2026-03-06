import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { mainNavLinks } from '@/config/navigation'
import { trackEvent } from '@/components/seo/GTMPlaceholder'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const handleCallClick = () => {
    trackEvent('call_click', { location: 'navbar' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-900/95 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <svg viewBox="0 0 40 44" className="h-10 w-10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {/* House/roof mark */}
              <path d="M20 2 L36 18 L30 18 L30 18 L28 16 L28 8 L24 8 L24 13 L20 9 L4 25 L10 25 L20 15 L30 25 L36 25 Z" fill="#C9A84C"/>
              {/* Left wall */}
              <path d="M10 25 L10 38 L18 38 L18 30 L22 30 L22 38 L30 38 L30 25 L20 15 Z" fill="#C9A84C"/>
              {/* Window */}
              <rect x="14" y="20" width="5" height="5" rx="0.5" fill="#0B0B0F" opacity="0.7"/>
              <line x1="16.5" y1="20" x2="16.5" y2="25" stroke="#C9A84C" strokeWidth="0.5" opacity="0.5"/>
              <line x1="14" y1="22.5" x2="19" y2="22.5" stroke="#C9A84C" strokeWidth="0.5" opacity="0.5"/>
            </svg>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-text-primary sm:text-base">
                3 Days Later
              </span>
              <span className="text-[11px] font-medium tracking-widest text-gold-500 uppercase">Properties</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.href
                    ? 'bg-surface text-gold-500'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.phoneHref}
              onClick={handleCallClick}
              className="flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-brand-900 transition-colors hover:bg-gold-400"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center rounded-lg p-2 text-text-secondary lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="border-t border-border bg-brand-800 lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  location.pathname === link.href
                    ? 'bg-surface text-gold-500'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={siteConfig.phoneHref}
              onClick={handleCallClick}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-sm font-semibold text-brand-900"
            >
              <Phone className="h-4 w-4" />
              Call Now: {siteConfig.phone}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
