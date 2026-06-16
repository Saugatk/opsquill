import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hire Web Developers Request a Software Development Quote',
  description:
    'Contact Opsquill to hire web developers for your website, startup MVP, or custom software project. We reply within 24 hours with a custom quote and clear next steps.',
  keywords: [
    'hire web developers',
    'request software development quote',
    'start software project',
    'MVP development consultation',
    'web development agency contact',
    'custom website quote',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/contact',
  },
  openGraph: {
    title: 'Hire Web Developers | Opsquill',
    description:
      'Request a software development quote for your website, startup MVP, or custom software project. We reply within 24 hours.',
    type: 'website',
    url: 'https://opsquill.qzz.io/contact',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Opsquill Web Development Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Web Developers | Opsquill',
    description:
      'Request a software development quote for your website, startup MVP, or custom software project. Reply within 24 hours.',
    images: ['/images/og-image.png'],
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
