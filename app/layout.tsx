import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { site, units, amenities, faqs } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [
    'alquiler temporario Santo Tomé',
    'departamentos Santo Tomé Santa Fe',
    'alojamiento Santo Tomé',
    'departamentos amoblados Santa Fe',
    'hospedaje Santo Tomé',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.ogImage, alt: 'Frente del edificio Departamentos Plaza en Santo Tomé' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
}

const address = {
  '@type': 'PostalAddress',
  ...(site.address.streetAddress && { streetAddress: site.address.streetAddress }),
  ...(site.address.postalCode && { postalCode: site.address.postalCode }),
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LodgingBusiness',
      '@id': `${site.url}/#lodging`,
      name: site.name,
      description: site.description,
      url: site.url,
      telephone: site.phone,
      image: `${site.url}${site.ogImage}`,
      address,
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.mapsUrl,
      sameAs: [site.mapsUrl, site.bookingUrl, site.airbnbUrl],
      amenityFeature: amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      containsPlace: units.map((u) => ({
        '@type': 'Apartment',
        name: u.name,
        description: u.beds,
        occupancy: { '@type': 'QuantitativeValue', maxValue: u.maxGuests },
      })),
      checkinTime: site.checkinTime,
      checkoutTime: site.checkoutTime,
      paymentAccepted: 'Efectivo, Transferencia bancaria',
      availableLanguage: ['es'],
      areaServed: 'Santo Tomé, Santa Fe, Argentina',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-AR">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
