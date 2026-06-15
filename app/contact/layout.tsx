import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Start Sprint 0 – Opsquill',
  description: 'Start your project with Opsquill. Tell us what you\'re building, and we\'ll reply within 24 hours with next steps, usually a short discovery call or Sprint 0 start.',
  openGraph: {
    title: 'Start Sprint 0 – Opsquill',
    description: 'Get in touch to start your project with Opsquill.',
    type: 'website',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
