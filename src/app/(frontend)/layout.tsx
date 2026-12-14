import React from 'react'
import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import { BodyCustomCode, renderHeadCustomCode } from '@/lib/make-custom-code'
import { makeSiteSettings, sanitizeHtmlAttribute } from '@/lib/make-site-settings'
import {
  getBusinessSolutions,
  getCategoryTree,
  getNavigationLinks,
  getSiteSettings,
  getStorefrontServices,
} from '@/lib/storefront'
import './styles.css'
import SiteChrome from '@/components/SiteChrome'

export const dynamic = 'force-dynamic'

const defaultTitle = 'Nexora — Tecnología sin límites'
const title = makeSiteSettings.title ?? defaultTitle
const description =
  makeSiteSettings.description ??
  'Productos tecnológicos premium, seguridad y servicio técnico especializado en Colombia.'
const socialImage = makeSiteSettings.openGraph?.image
const googleAnalyticsId = sanitizeHtmlAttribute(makeSiteSettings.analytics?.googleAnalyticsId)

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const favicon = settings.brand?.favicon
  const faviconUrl =
    favicon && typeof favicon === 'object' ? (favicon.url ?? '/favicon.svg') : '/favicon.svg'
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title,
    description,
    robots: makeSiteSettings.robots?.index === false ? { follow: false, index: false } : undefined,
    icons: faviconUrl ? { icon: faviconUrl } : undefined,
    openGraph: {
      title,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
    twitter: socialImage
      ? {
          card: 'summary_large_image',
          images: [socialImage],
        }
      : undefined,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [siteSettings, categories, services, solutions] = await Promise.all([
    getSiteSettings(),
    getCategoryTree(),
    getStorefrontServices(),
    getBusinessSolutions(),
  ])
  const logo = siteSettings.brand?.logo
  const logoUrl = logo && typeof logo === 'object' ? (logo.url ?? undefined) : undefined
  const brandColors = {
    '--nexora-blue': siteSettings.brand?.primaryColor || '#175BB8',
    '--nexora-ink': siteSettings.brand?.secondaryColor || '#071022',
  } as CSSProperties
  const language = sanitizeHtmlAttribute(makeSiteSettings.language) || 'es'
  const addBypassLinks = makeSiteSettings.accessibility?.addBypassLinks === true
  const customScripts = makeSiteSettings.customScripts

  return (
    <html lang={language}>
      <head>
        {renderHeadCustomCode(customScripts?.headStart, 'head-start')}
        {renderHeadCustomCode(customScripts?.headEnd, 'head-end')}
      </head>
      <body style={brandColors} className="min-h-screen bg-white text-slate-950 antialiased">
        <BodyCustomCode html={customScripts?.bodyStart} />
        {addBypassLinks && (
          <a className="figma-bypass-link" href="#root">
            Saltar al contenido
          </a>
        )}
        <div id="root" tabIndex={-1}>
          <SiteChrome
            categories={categories}
            services={services}
            solutions={solutions}
            navigation={getNavigationLinks(siteSettings)}
            logoUrl={logoUrl}
            contactEmail={siteSettings.contact?.email ?? undefined}
            socialLinks={siteSettings.socialLinks ?? []}
            business={siteSettings.business}
          >
            {children}
          </SiteChrome>
        </div>
        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="figma-google-analytics" strategy="afterInteractive">
              {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(googleAnalyticsId)});
`}
            </Script>
          </>
        )}
        <BodyCustomCode html={customScripts?.bodyEnd} />
      </body>
    </html>
  )
}
