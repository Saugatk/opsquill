import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Web Development Portfolio Software Projects & Case Studies',
  description:
    "Opsquill's web development portfolio: custom websites, startup MVPs, restaurant QR menu systems, 3D walkthroughs, and custom software built for real businesses.",
  keywords: [
    'web development portfolio',
    'software development projects',
    'startup MVP case studies',
    'restaurant website projects',
    '3D walkthrough projects',
    'custom software portfolio',
    'Next.js projects',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/work',
  },
  openGraph: {
    title: 'Web Development Portfolio | Opsquill',
    description:
      'Custom websites, startup MVPs, restaurant QR menus, 3D walkthroughs, and custom software. Real projects built for real businesses.',
    type: 'website',
    url: 'https://opsquill.qzz.io/work',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Opsquill Portfolio Web Development & 3D Projects',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development Portfolio | Opsquill',
    description:
      'Custom websites, startup MVPs, restaurant QR menus, 3D walkthroughs, and custom software. Real projects, real outcomes.',
    images: ['/images/og-image.png'],
  },
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
