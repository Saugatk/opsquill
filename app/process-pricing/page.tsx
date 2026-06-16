import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { FAQAccordion } from '@/components/faq-accordion'

export const metadata: Metadata = {
  title: 'How We Work Web Development Process & Pricing',
  description:
    'Transparent 4-step process and custom pricing for websites, MVP development, restaurant QR menus, 3D walkthroughs, and AR experiences. Reply within 24 hours.',
  keywords: [
    'web development process',
    'website pricing',
    'how web development works',
    '3D walkthrough cost',
    'MVP development pricing',
    'web agency process',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/process-pricing',
  },
  openGraph: {
    title: 'Process & Pricing | Opsquill',
    description:
      'Our transparent 4-step process and pricing for websites, MVPs, 3D walkthroughs, and AR experiences.',
    type: 'website',
    url: 'https://opsquill.qzz.io/process-pricing',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Opsquill Process & Pricing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Process & Pricing | Opsquill',
    description:
      'Our transparent 4-step process and pricing for websites, MVPs, 3D walkthroughs, and AR experiences.',
    images: ['/images/og-image.png'],
  },
}

const processSteps = [
  {
    step: 1,
    title: 'Discovery',
    description: 'We dive deep into your business, the physical space, and your target audience to define the goal.',
    details: [
      'User journey mapping',
      'Space/Product analysis',
      'Definition of key interactive touchpoints',
      'Technical feasibility & goal setting',
    ]
  },
  {
    step: 2,
    title: 'Capture & Modeling',
    description: 'The technical core. We scan your physical space or create optimized 3D assets for the web.',
    details: [
      'High-res spatial scanning / Photogrammetry',
      'Gaussian Splatting processing',
      '3D model optimization (low-poly/high-detail)',
      'AR-ready asset creation',
    ]
  },
  {
    step: 3,
    title: 'Build & Optimize',
    description: 'Integrating the visuals into a high-performance web experience with a focus on speed.',
    details: [
      'Premium UI/UX implementation',
      'Interactive 3D/AR scene assembly',
      'Performance tuning for mobile browsers',
      'Cross-device compatibility testing',
    ]
  },
  {
    step: 4,
    title: 'Launch',
    description: 'Final polish and deployment. We ensure your immersive experience is live and flawless.',
    details: [
      'Final QA and device testing',
      'Deployment to production',
      'Handover of assets',
      'Post-launch performance monitoring',
    ]
  },
]

const pricingTiers = [
  {
    name: 'Premium Website',
    price: 'Custom Quote',
    note: 'Best for luxury brand presence',
    features: [
      'High-conversion, responsive design',
      'Fast-loading, SEO-optimized',
      'Custom UI/UX for your brand',
      'Mobile-first experience',
      'Basic animations & interactions',
    ],
  },
  {
    name: '3D / AR Experience',
    price: 'Custom Quote',
    note: 'The core of immersive growth',
    features: [
      'Gaussian Splatting / 3D Walkthrough',
      'Interactive AR product/food views',
      'Web-based (no app required)',
      'High-fidelity spatial capture',
      'Optimized for all modern devices',
    ],
    highlighted: true
  },
  {
    name: 'Full Immersive Bundle',
    price: 'Custom Quote',
    note: 'Complete digital transformation',
    features: [
      'Premium Brand Website',
      'Full 3D Space Walkthrough',
      'Integrated AR Product Catalog',
      'Unified Art Direction',
      'End-to-end deployment',
    ],
  },
  {
    name: 'Enterprise / Custom',
    price: 'Custom Quote',
    note: 'For large scale developments',
    features: [
      'Multi-location 3D captures',
      'Complex interactive AR systems',
      'Custom technical integrations',
      'Ongoing maintenance & updates',
      'Priority support',
    ],
  },
]

const faqItems = [
  {
    id: 'gaussian',
    question: 'What is Gaussian Splatting?',
    answer: 'It is a cutting-edge 3D rendering technique that allows us to create photorealistic 3D scenes from photos. Unlike traditional 3D models, it captures the exact lighting and detail of a real space, making walkthroughs feel truly immersive.',
  },
  {
    id: 'ar-app',
    question: 'Do customers need to download an app for AR?',
    answer: 'No. We use WebAR technology, meaning your customers can view your products or food in 3D/AR directly through their mobile browser without installing any third-party apps.',
  },
  {
    id: 'timeline',
    question: 'How long does a 3D capture take?',
    answer: 'Depending on the size of the space and the level of detail required, the capture and processing phase typically takes 1 to 2 weeks.',
  },
  {
    id: 'devices',
    question: 'Will these experiences work on all phones?',
    answer: 'Yes. We optimize all our 3D and AR assets to ensure they run smoothly on both iOS and Android devices, as well as desktop browsers.',
  }
]

export default function ProcessPricingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">
              How We Work
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Process & Pricing
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto">
              Combining artistic vision with technical precision to deliver high-impact immersive experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-16 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>Our Creative Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.step} className="glass-card-hover p-6">
                <div className="flex flex-col items-start">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#c8a97e] to-[#d4b896] text-[#0a0a0a] flex items-center justify-center font-bold text-lg mb-4">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-white/50 text-sm mb-4 max-w-prose">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, didx) => (
                        <li key={didx} className="text-sm text-white/40 flex items-start gap-2">
                          <span className="text-[#c8a97e] font-bold">•</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="heading-serif text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>Pricing</h2>
            <p className="text-white/50 text-lg">Value-based pricing tailored to your space and goals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {pricingTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 card-hover ${
                  tier.highlighted
                    ? 'border-[#c8a97e]/40 bg-[#c8a97e]/5 shadow-lg shadow-[#c8a97e]/5 backdrop-blur-xl'
                    : 'glass-card'
                }`}
              >
                <div className="p-6 lg:p-8">
                  {tier.highlighted && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#c8a97e] bg-[#c8a97e]/10 px-2.5 py-1 rounded-full mb-4 inline-block">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                  <div className="mb-4">
                    <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{tier.price}</div>
                    <div className="text-sm text-white/40 italic">{tier.note}</div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3">
                        <Check className="h-4 w-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                        <span className="text-white/60 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-white/40 text-sm mb-2">Payments: Payoneer / Bank Transfer</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-12 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>Frequently Asked Questions</h2>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Ready to elevate your space?</h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Tell us about your project. We&apos;ll provide a custom quote and timeline within 24 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 glass-button px-8 py-3.5 text-[#c8a97e] font-semibold text-sm hover:text-white"
          >
            Start a Project <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}