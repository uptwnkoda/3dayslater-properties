import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { mainNavLinks } from '@/config/navigation'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-brand-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500">
                <span className="text-lg font-bold text-brand-900">3</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-text-primary">3 Days Later</span>
                <span className="text-xs text-gold-500">Properties, LLC</span>
              </div>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Local Lehigh Valley real estate investors. We buy houses in any condition — fast,
              fair, and hassle-free.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {mainNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-text-secondary transition-colors hover:text-gold-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-gold-500"
                >
                  <Phone className="h-4 w-4 text-gold-500" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-gold-500"
                >
                  <Mail className="h-4 w-4 text-gold-500" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-text-secondary">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>
                    {siteConfig.address.city}, {siteConfig.address.state}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Service Areas
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {siteConfig.serviceAreas.slice(0, 10).join(', ')}, and surrounding areas.
            </p>
          </div>
        </div>

        {/* Disclaimer + Copyright */}
        <div className="mt-12 border-t border-border pt-8">
          <p className="mb-4 text-xs text-text-muted leading-relaxed">{siteConfig.disclaimer}</p>
          <p className="text-xs text-text-muted">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
