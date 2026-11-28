import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vsourced.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'VSD - Vercel Source Downloader | Download Vercel Deployment Source Code',
    template: '%s | VSD - Vercel Source Downloader',
  },
  description: 'VSD (Vercel Source Downloader) is a free, open-source tool to download and backup source code from your Vercel deployments as ZIP files. Fast, secure, and easy to use.',
  keywords: [
    'vercel',
    'vercel source code',
    'download vercel source',
    'vercel backup',
    'vercel deployment download',
    'source code downloader',
    'vercel zip download',
    'vercel project backup',
    'deployment source code',
    'vercel api',
    'nextjs',
    'web development tools',
  ],
  authors: [
    {
      name: 'Md Shahjalal',
      url: 'https://mdshahjalal.netlify.app/'
    }
  ],
  creator: 'Md Shahjalal',
  publisher: 'Md Shahjalal',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'VSD - Vercel Source Downloader',
    title: 'VSD - Download Vercel Deployment Source Code',
    description: 'Free, open-source tool to download and backup source code from your Vercel deployments as ZIP files. Fast, secure, and easy to use.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'VSD - Vercel Source Downloader',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VSD - Vercel Source Downloader',
    description: 'Download and backup source code from your Vercel deployments as ZIP files. Free & open-source.',
    images: ['/og-image.png'],
    creator: '@shahjalal_bu',
  },
  alternates: {
    canonical: siteUrl,
  },
  category: 'Developer Tools',
  classification: 'Web Development Tool',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#22c55e' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'VSD - Vercel Source Downloader',
    description: 'Free, open-source tool to download and backup source code from your Vercel deployments as ZIP files.',
    url: siteUrl,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Person',
      name: 'Md Shahjalal',
      url: 'https://mdshahjalal.netlify.app/',
      sameAs: [
        'https://github.com/shahjalal-bu',
        'https://www.linkedin.com/in/shahjalal-bu/',
      ],
    },
    creator: {
      '@type': 'Person',
      name: 'Md Shahjalal',
    },
    keywords: 'vercel, source code, download, backup, deployment, zip, developer tools',
    featureList: [
      'Download Vercel deployment source code',
      'Export as ZIP file',
      'Parallel file downloads for speed',
      'Secure - no data stored',
      'Free and open source',
    ],
  }

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
