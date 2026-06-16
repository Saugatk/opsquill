import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Software Development Services Web, MVPs & Custom Solutions',
  description:
    'Opsquill offers software development services including web development, MVP development for startups, and custom business software solutions.',
  keywords: [
    'software development services',
    'web development services',
    'MVP development services',
    'custom software solutions',
    'business software development',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/services',
  },
  openGraph: {
    title: 'Software Development Services | Opsquill',
    description:
      'Web development services, MVP development, and custom software solutions for startups and growing businesses.',
    type: 'website',
    url: 'https://opsquill.qzz.io/services',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Opsquill Services Web Development & 3D Experiences',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software Development Services | Opsquill',
    description:
      'Web development services, MVP development, and custom software solutions for growing businesses.',
    images: ['/images/og-image.png'],
  },
}

interface ServiceSection {
  label: string
  items: string[]
}

interface Service {
  id: string
  title: string
  description: string
  sections: ServiceSection[]
}

const services: Service[] = [
  {
    id: 'websites',
    title: 'Custom Web Development',
    description: 'Modern, responsive, and visually strong websites designed to convert visitors into customers built with Next.js for speed and SEO.',
    sections: [
      {
        label: 'Deliverables',
        items: [
          'Custom UI/UX design tailored to your brand',
          'Mobile-first, fully responsive development',
          'Conversion-focused layouts & clear CTAs',
          'Performance optimization for fast loading',
          'SEO-ready architecture with structured data',
        ],
      },
      {
        label: 'Best for',
        items: [
          'Hotels, Resorts & Boutique Stays',
          'Restaurants, Cafés & Fine Dining',
          'Startups & SaaS Products',
          'Service Businesses & Agencies',
        ],
      },
    ],
  },
  {
    id: 'mvp-development',
    title: 'MVP Development for Startups',
    description: 'Ship a working product in weeks, not months. We build lean, scalable MVPs so you can validate your idea and attract investors fast.',
    sections: [
      {
        label: 'What We Build',
        items: [
          'Full-stack web applications (Next.js + Node.js)',
          'User authentication & role-based access',
          'Database design & API architecture',
          'Admin dashboards & analytics views',
          'Production deployment on Vercel / cloud',
        ],
      },
      {
        label: 'Best for',
        items: [
          'Early-stage startups & solo founders',
          'SaaS product validation',
          'Internal business tools',
          'Marketplace & platform MVPs',
        ],
      },
    ],
  },
  {
    id: 'restaurant-qr',
    title: 'Restaurant Websites & QR Menus',
    description: 'Digital QR menu systems and restaurant websites that load instantly on any phone no app download required.',
    sections: [
      {
        label: 'Included',
        items: [
          'QR-accessible digital menu system',
          'Mobile-first design for fast browsing',
          'Menu category & item management',
          'AR food visualization (optional add-on)',
          'Instant deploy via Vercel',
        ],
      },
      {
        label: 'Best for',
        items: [
          'Restaurants, Cafés & Bars',
          'Hotel dining & pool venues',
          'Cloud kitchens & food courts',
          'Fine dining & tasting menus',
        ],
      },
    ],
  },
  {
    id: 'immersive-3d',
    title: '3D Walkthroughs & Virtual Tours',
    description: 'High-fidelity interactive spaces that allow your customers to explore your property or venue from anywhere in the world.',
    sections: [
      {
        label: 'Technology',
        items: [
          'Gaussian Splatting & SuperSplat experiences',
          'Optimized Mesh-based 3D environments',
          'Interactive web-based navigation',
          'High-resolution room & space captures',
          'Cross-device compatibility',
        ],
      },
      {
        label: 'Best for',
        items: [
          'Real Estate & Luxury Villas',
          'Hotel Rooms & Suite Showcases',
          'Commercial Spaces & Showrooms',
          'Interior Design Portfolios',
        ],
      },
    ],
  },
]

const notAFit = [
  'You are looking for the cheapest template-based option',
  'You need complex SaaS or internal software development',
  'You want a project with no creative direction or process',
  'You are looking for low-fidelity, mass-produced assets',
]

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] rounded-full bg-[#d4b896]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">
              Services
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Immersive digital experiences
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto">
              We blend high-end design with cutting-edge 3D technology to help experience-based businesses stand out. From luxury hotel sites to interactive AR menus.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => {
              const serviceLinks: Record<string, string> = {
                websites: '/services/web-development',
                'mvp-development': '/services/mvp-development',
                'restaurant-qr': '/services/restaurant-website-development',
                'immersive-3d': '/services/3d-walkthroughs',
              }
              const learnMoreHref = serviceLinks[service.id]
              return (
              <div
                key={service.id}
                id={service.id}
                className="glass-card-hover p-6 lg:p-8 flex flex-col"
              >
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm mb-6 max-w-prose">{service.description}</p>

                {service.sections.map((section, sIdx) => (
                  <div key={sIdx} className={sIdx > 0 ? 'mt-5' : ''}>
                    <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">{section.label}</p>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="h-4 w-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                          <span className="text-white/60 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {learnMoreHref && (
                  <div className="mt-auto pt-6">
                    <Link
                      href={learnMoreHref}
                      className="inline-flex items-center gap-2 text-[#c8a97e] text-xs font-semibold group"
                    >
                      Learn more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                )}
              </div>
              )
            })}

            {/* Not a Fit card */}
            <div className="glass-card p-6 lg:p-8 !border-dashed !border-[#c8a97e]/15">
              <h3 className="text-xl font-bold text-white mb-2">Not a fit</h3>
              <p className="text-white/50 text-sm mb-6 max-w-prose">We&apos;re transparent about when we&apos;re not the right match.</p>

              <ul className="space-y-3">
                {notAFit.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <X className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/60 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
            Ready to elevate your presence?
          </h2>
          <p className="text-white/50 text-lg mb-4 max-w-2xl mx-auto">
            Let&apos;s build a modern website, 3D walkthrough, or AR experience that captures the essence of your business and drives growth.
          </p>
          <p className="text-white/30 text-sm mb-10 max-w-2xl mx-auto">
            We typically reply within 24 hours after you submit your request.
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