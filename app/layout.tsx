import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '@/components/header'
import Footer from '@/components/footer'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-playfair',
})

const BASE_URL = 'https://opsquill.qzz.io'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Opsquill Web Development Agency & Custom Software Studio',
    template: '%s | Opsquill',
  },
  description:
    'Opsquill is a web development agency building custom websites, startup MVPs, restaurant QR menu systems, and 3D virtual walkthroughs. A software studio that ships products that perform.',
  keywords: [
    'web development agency',
    'custom software development',
    'startup MVP development',
    'web application development',
    'software studio',
    'website development company',
    'Next.js development',
    'restaurant website development',
    'QR menu system',
    '3D walkthrough',
    'Opsquill',
  ],
  authors: [{ name: 'Opsquill', url: BASE_URL }],
  creator: 'Opsquill',
  publisher: 'Opsquill',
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
    url: BASE_URL,
    siteName: 'Opsquill',
    title: 'Opsquill Web Development Agency & Custom Software Studio',
    description:
      'Custom websites, startup MVPs, restaurant QR menus, and 3D walkthroughs. A web development agency built for startups and growing businesses.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Opsquill Web Development & 3D Experience Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Opsquill Web Development Agency & Custom Software Studio',
    description:
      'Custom websites, startup MVPs, restaurant QR menus, and 3D walkthroughs. Built for startups and growing businesses.',
    images: ['/images/og-image.png'],
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
    shortcut: '/images/logo.png',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Opsquill',
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.png`,
  description:
    'Opsquill is a software studio specializing in custom web development, MVP builds for startups, restaurant QR menu systems, 3D walkthroughs, and AR experiences.',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: 'opsquillsupport@gmail.com',
    availableLanguage: 'English',
  },
  sameAs: [],
  areaServed: ['US', 'GB', 'AE', 'KW', 'NP'],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Opsquill',
  url: BASE_URL,
  description: 'Web development studio building websites, MVPs, 3D walkthroughs, and AR experiences.',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/work?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Opsquill Services',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Service',
        name: 'Web Development',
        description: 'Custom website design and development for businesses, hospitality brands, and startups.',
        url: `${BASE_URL}/services/web-development`,
        provider: { '@type': 'Organization', name: 'Opsquill' },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Service',
        name: 'MVP Development for Startups',
        description: 'Rapid MVP web application development for early-stage startups and founders.',
        url: `${BASE_URL}/services/mvp-development`,
        provider: { '@type': 'Organization', name: 'Opsquill' },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Service',
        name: 'Restaurant Website & QR Menu Development',
        description: 'Digital menu systems, QR code menus, and websites for restaurants and cafés.',
        url: `${BASE_URL}/services/restaurant-website-development`,
        provider: { '@type': 'Organization', name: 'Opsquill' },
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Service',
        name: '3D Walkthroughs & Virtual Tours',
        description: 'Interactive 3D walkthroughs using Gaussian Splatting for hotels, real estate, and venues.',
        url: `${BASE_URL}/services/3d-walkthroughs`,
        provider: { '@type': 'Organization', name: 'Opsquill' },
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
        />
      </head>
      <body className={`${dmSans.className} ${playfairDisplay.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
