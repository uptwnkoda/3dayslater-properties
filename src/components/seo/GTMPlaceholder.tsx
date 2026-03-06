import { siteConfig } from '@/config/site'

/**
 * Google Tag Manager placeholder.
 * Replace GTM-XXXXXXX in src/config/site.ts with your actual GTM container ID.
 *
 * Also add the noscript iframe to index.html <body>:
 * <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
 * height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
 */
export function GTMScript() {
  if (siteConfig.gtmId === 'GTM-XXXXXXX') return null

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${siteConfig.gtmId}');`,
      }}
    />
  )
}

/** Push GA4 events to dataLayer */
export function trackEvent(event: string, params?: Record<string, string>) {
  if (typeof window !== 'undefined' && (window as any).dataLayer) {
    ;(window as any).dataLayer.push({ event, ...params })
  }
}
