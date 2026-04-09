import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Selected Work | Opsquill',
  description: 'Explore our portfolio of web products, hospitality sites, and internal systems. Case studies from Opsquill\'s product-focused software studio.',
  openGraph: {
    title: 'Selected Work | Opsquill',
    description: 'A few public examples of what we\'ve built. More case studies are being prepared.',
    type: 'website',
  },
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
