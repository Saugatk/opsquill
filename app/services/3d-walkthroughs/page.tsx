import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Box, Camera, Globe, Monitor } from 'lucide-react'

export const metadata: Metadata = {
  title: '3D Virtual Walkthrough & Visualization Services',
  description:
    'Immersive 3D virtual walkthrough services for properties and hospitality. Explore our 3D restaurant walkthroughs and virtual property tours.',
  keywords: [
    '3D virtual walkthrough',
    '3D restaurant walkthrough',
    'virtual property tour',
    'immersive hospitality experience',
    '3D visualization services',
  ],
  alternates: {
    canonical: 'https://opsquill.qzz.io/services/3d-walkthroughs',
  },
  openGraph: {
    title: '3D Virtual Walkthroughs | Opsquill',
    description:
      'Immersive 3D virtual walkthroughs and property tours. High-fidelity 3D visualization services.',
    type: 'website',
    url: 'https://opsquill.qzz.io/services/3d-walkthroughs',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Opsquill 3D Walkthroughs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '3D Virtual Walkthroughs | Opsquill',
    description: 'Immersive 3D virtual walkthroughs and property tours.',
    images: ['/images/og-image.png'],
  },
}

const features = [
  {
    icon: Camera,
    title: 'Gaussian Splatting',
    text: 'Photorealistic 3D scenes generated from photos capturing exact lighting, materials, and depth of your real space.',
  },
  {
    icon: Globe,
    title: 'Web-Based, No App',
    text: 'Runs directly in the browser. Any visitor on any device can explore your space without downloading anything.',
  },
  {
    icon: Monitor,
    title: 'Cross-Device Optimized',
    text: 'Tested and optimized for iOS, Android, and desktop. Smooth at 60fps on modern devices.',
  },
  {
    icon: Box,
    title: 'Mesh & Splat Hybrid',
    text: 'We combine Gaussian Splatting with mesh-based environments for the best balance of realism and performance.',
  },
]

const deliverables = [
  'High-resolution spatial scan of your physical space',
  'Gaussian Splatting processing with SuperSplat',
  'Interactive web-based 3D viewer with camera controls',
  'Drag to rotate, pinch to zoom, smooth navigation',
  'Embedded into your existing website or as standalone',
  'Mobile and desktop optimized output',
  'Hotspot labels and call-to-action overlays (optional)',
  'Hosted and deployed ready to share via link or QR',
]

const process = [
  { step: '01', title: 'Site Assessment', desc: 'We assess your space for scan complexity, lighting conditions, and coverage plan.' },
  { step: '02', title: 'Spatial Capture', desc: 'High-resolution photogrammetry or video capture of your space. Typically half a day on-site.' },
  { step: '03', title: '3D Processing', desc: 'Raw captures processed through Gaussian Splatting. Optimized for web delivery without quality loss.' },
  { step: '04', title: 'Embed & Launch', desc: 'Interactive viewer built and embedded into your site. Live and shareable within days of capture.' },
]

const caseStudies = [
  {
    title: 'Newa Lahana',
    category: '3D Interior Walkthrough',
    result: 'Full interior walkthrough using Gaussian Splatting. Visitors explore every room in real-time 3D from any device.',
    liveUrl: undefined,
    modelPath: '/models/model1.glb',
  },
  {
    title: 'The Doors Family',
    category: '3D Interior Walkthrough',
    result: 'High-fidelity 3D experience with interactive navigation. Embedded directly in the property website.',
    liveUrl: undefined,
    modelPath: '/models/model2.glb',
  },
]

export default function ThreeDWalkthroughsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">3D Walkthroughs & Virtual Tours</p>
            <h1
              className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Let your guests explore your space before they arrive
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto mb-10">
              We create photorealistic 3D walkthroughs using Gaussian Splatting interactive, web-based, and accessible on any device. No app download. No headset. Just a link.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="hero-email-button px-8 py-3.5 text-sm no-underline inline-flex items-center gap-2"
                style={{ margin: 0 }}
              >
                Get a 3D Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="border border-white/20 text-white/80 px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/5 hover:text-white transition-all duration-300 flex items-center gap-3"
              >
                See Live Demos <ArrowRight className="w-4 h-4" />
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
                Static photos don&apos;t sell experiences. 3D does.
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-prose">
                Hotels and venues invest in beautiful spaces, then try to sell them with flat photos and video loops. Guests can&apos;t feel the scale, the light, or the atmosphere. Doubt lingers. Bookings are lost.
              </p>
              <p className="text-white/50 text-sm leading-relaxed max-w-prose">
                A Gaussian Splatting 3D walkthrough gives potential guests the experience of actually being there exploring every angle, every room, every detail from their phone. Properties using 3D tours consistently see higher booking confidence and fewer no-shows.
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
              Every 3D walkthrough includes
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
            From your space to the web in days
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

      {/* Live Examples */}
      <section className="py-16 md:py-20 border-t border-white/[0.06] section-warm-bg">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <p className="section-label mb-4">Live Examples</p>
          <h2 className="heading-serif text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
            Explore our 3D walkthroughs
          </h2>
          <p className="text-white/40 text-[15px] mb-10 max-w-2xl">
            Drag to rotate, pinch to zoom experience every detail of the space in real time.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {caseStudies.map((cs) => (
              <div key={cs.title} className="glass-card-hover p-6">
                <span className="text-[#c8a97e] text-[10px] font-bold uppercase tracking-widest">{cs.category}</span>
                <h3 className="text-white font-bold text-base mt-2 mb-2">{cs.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{cs.result}</p>
              </div>
            ))}
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-[#c8a97e] text-sm font-semibold group">
            View interactive 3D demos on our work page <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden cta-cinematic-bg">
        <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] rounded-full bg-[#c8a97e]/5 blur-[180px] pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-serif text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Ready to make your space interactive?
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-prose mx-auto">
              Tell us about your property or venue. We&apos;ll assess the space, give you a timeline and quote, and deliver a live 3D walkthrough within days of capture.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 glass-button px-10 py-4 text-[#c8a97e] font-semibold text-sm hover:text-white"
              >
                Start a 3D Project <ArrowRight className="w-4 h-4" />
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
