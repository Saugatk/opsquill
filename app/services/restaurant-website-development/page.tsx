import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, QrCode, Smartphone, Utensils, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Restaurant Website Development & QR Menu Systems',
  description:
    'Restaurant website development and digital QR menu systems. Custom restaurant web design for modern ordering and browsing.',
  keywords: [
    'restaurant website development',
    'QR menu system',
    'restaurant ordering system',
    'digital restaurant menu',
    'restaurant web design',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/services/restaurant-website-development',
  },
  openGraph: {
    title: 'Restaurant Website Development | Opsquill',
    description:
      'Custom restaurant website development and QR menu systems. Mobile-first digital restaurant menus.',
    type: 'website',
    url: 'https://opsquill.qzz.io/services/restaurant-website-development',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Restaurant QR Menu Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Restaurant Website Development | Opsquill',
    description: 'Custom restaurant website development and QR menu systems.',
    images: ['/images/og-image.png'],
  },
}

const features = [
  {
    icon: QrCode,
    title: 'Scan & Browse Instantly',
    text: 'Customers scan a QR code and get the full menu in under 2 seconds no app download, no friction, no waiting.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    text: 'Built for the 90% of diners who browse on their phone. Large text, easy-to-tap categories, and fast image loading.',
  },
  {
    icon: Utensils,
    title: 'Category & Item Management',
    text: 'Organized sections for starters, mains, drinks, and specials. Add prices, descriptions, allergen info, and photos.',
  },
  {
    icon: Zap,
    title: 'AR Food Visualization',
    text: 'Optional add-on: let customers place a 3D model of your dish on their table before ordering using their phone camera.',
  },
]

const deliverables = [
  'QR-accessible digital menu works on iOS and Android',
  'Mobile-first responsive design optimized for dining',
  'Menu categories: starters, mains, drinks, specials',
  'Item pages with photos, prices, and descriptions',
  'Allergen and dietary labels (vegan, gluten-free, etc.)',
  'Multi-language support (optional)',
  'AR food visualization add-on (optional)',
  'Fast hosting via Vercel instant updates',
]

const process = [
  { step: '01', title: 'Menu Inventory', desc: 'You share your current menu. We organize it into categories and plan the digital structure.' },
  { step: '02', title: 'Design & Brand', desc: 'We design a digital menu that matches your restaurant\'s visual identity colors, fonts, photography.' },
  { step: '03', title: 'Build & Review', desc: 'Development, feedback round, and final polish. You see it before it goes live.' },
  { step: '04', title: 'QR & Launch', desc: 'We generate your QR codes, deploy the menu, and you\'re live. Ready to print and place on tables.' },
]

const caseStudies = [
  {
    title: 'Khukuri Restaurant & Bar',
    category: 'QR Digital Menu System',
    result: 'QR-accessible digital menu with pool venue integration. Mobile-first UI for fast food browsing. Deployed instantly via Vercel.',
    href: 'https://swimmingpoolrestro.vercel.app/',
  },
  {
    title: 'Interactive AR Food Menu',
    category: 'AR Food Visualization',
    result: 'Diners place photorealistic 3D food models on their real table via phone camera. No app download needed.',
    href: undefined,
  },
]

export default function RestaurantWebsiteDevelopmentPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">Restaurant Websites & QR Menus</p>
            <h1
              className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Your menu, scannable your restaurant, unforgettable
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto mb-10">
              We build custom restaurant websites and QR digital menu systems that load instantly on any phone. Modern, branded, and built to make ordering frictionless for every guest.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="hero-email-button px-8 py-3.5 text-sm no-underline inline-flex items-center gap-2"
                style={{ margin: 0 }}
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 hover:text-white transition-all duration-300 flex items-center gap-3"
              >
                See Menu Examples <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">The Problem</p>
              <h2 className="heading-serif text-3xl md:text-4xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Paper menus are slow. PDF menus are unreadable. Delivery apps take 30%.
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-prose">
                Restaurants lose revenue daily from outdated paper menus, impossible-to-read PDFs on phones, and third-party delivery platforms that take a massive cut. Guests want to browse instantly.
              </p>
              <p className="text-white/50 text-sm leading-relaxed max-w-prose">
                A custom QR menu system gives your guests an instant, branded browsing experience the moment they sit down no app, no friction. And you own it completely.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.title} className="glass-card-hover p-5">
                    <div className="w-10 h-10 rounded-xl bg-[#c8a97e]/10 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-[#c8a97e]" />
                    </div>
                    <h3 className="font-bold text-white text-sm mb-1.5">{f.title}</h3>
                    <p className="text-white/40 text-[13px] leading-relaxed">{f.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 md:py-20 border-t border-white/[0.06] section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto">
            <p className="section-label mb-4">What You Get</p>
            <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
              Every restaurant project includes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="h-4 w-4 text-[#c8a97e] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-20 border-t border-white/[0.06]">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <p className="section-label mb-4">How It Works</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
            QR menu live in under 2 weeks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p) => (
              <div key={p.step} className="glass-card-hover p-6">
                <span className="text-[#c8a97e] text-xs font-bold tracking-widest uppercase">{p.step}</span>
                <h3 className="text-white font-bold text-base mt-2 mb-2">{p.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-20 border-t border-white/[0.06] section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <p className="section-label mb-4">Real Projects</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Restaurant projects we&apos;ve delivered
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="glass-card-hover p-6">
                <span className="text-[#c8a97e] text-[10px] font-bold uppercase tracking-widest">{cs.category}</span>
                <h3 className="text-white font-bold text-base mt-2 mb-2">{cs.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{cs.result}</p>
                {cs.href && (
                  <a
                    href={cs.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#c8a97e] text-xs font-semibold group"
                  >
                    View live menu <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            ))}
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-[#c8a97e] text-sm font-semibold group">
            See all portfolio projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden cta-cinematic-bg">
        <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/5 blur-[180px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-serif text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Get your restaurant online the right way
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-prose mx-auto">
              Tell us about your restaurant and menu. We&apos;ll reply within 24 hours with a plan, timeline, and quote.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 glass-button px-10 py-4 text-[#c8a97e] font-semibold text-sm hover:text-white"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="border border-white/20 text-white/80 px-8 py-4 rounded-full font-medium text-sm hover:bg-white/5 transition-all duration-300"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
