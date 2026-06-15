'use client'

import { useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    service: '',
    timeline: '',
    budget: '',
    link: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  return (
    <div>
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#c8a97e]/8 blur-[150px] animate-warm-pulse pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label justify-center mb-6">
              Get Started
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Start a Project
            </h1>
            <p className="text-white/50 text-lg max-w-prose mx-auto">
              Tell us about your space or product. We&apos;ll reply within 24 hours to discuss how we can make it immersive.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-10">
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-[#c8a97e]/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-[#c8a97e]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Email</h3>
                  </div>
                  <a href="mailto:opsquillsupport@gmail.com" className="text-white/60 hover:text-[#c8a97e] transition text-sm">
                    opsquillsupport@gmail.com
                  </a>
                </div>

                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-[#c8a97e]/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-[#c8a97e]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">WhatsApp</h3>
                  </div>
                  <a
                    href="https://wa.me/9779844400856"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-[#c8a97e] transition text-sm"
                  >
                    +977 9844400856
                  </a>
                </div>

                <div className="glass-card p-6">
                  <h4 className="font-bold text-white mb-3">Response Time</h4>
                  <p className="text-white/50 text-sm max-w-prose">
                    We typically respond within 24 hours to schedule a discovery call and provide a custom project quote.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="glass-card p-12 text-center border-[#c8a97e]/20">
                  <div className="text-4xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-[#c8a97e] mb-2">Message Received!</h3>
                  <p className="text-white/60 max-w-prose mx-auto">
                    Thank you for reaching out. We&apos;ll review your details and get back to you within 24 hours to discuss your project.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 glass-card p-6 lg:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white/[0.04] border-white/[0.08] focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/[0.04] border-white/[0.08] focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20"
                        placeholder="you@brand.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-white mb-2">
                      Business / Brand Name
                    </label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-white/[0.04] border-white/[0.08] focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20"
                      placeholder="Your company or venue name"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Describe your vision *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white/[0.04] border-white/[0.08] focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20"
                      placeholder="Tell us about your space, the goals for the experience, and what you need..."
                      rows={5}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-white mb-2">
                        Service of Interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-white/[0.08] rounded-md bg-white/[0.04] text-white text-sm focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20 focus:outline-none"
                      >
                        <option value="">Select...</option>
                        <option value="website">Engaging Website</option>
                        <option value="3d">3D Walkthrough</option>
                        <option value="ar">AR Product View</option>
                        <option value="bundle">Full Immersive Bundle</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-white mb-2">
                        Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-white/[0.08] rounded-md bg-white/[0.04] text-white text-sm focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20 focus:outline-none"
                      >
                        <option value="">Select...</option>
                        <option value="asap">ASAP</option>
                        <option value="1-month">Within 1 month</option>
                        <option value="2-3-months">2–3 months</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-white mb-2">
                        Estimated Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-white/[0.08] rounded-md bg-white/[0.04] text-white text-sm focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20 focus:outline-none"
                      >
                        <option value="">Select...</option>
                        <option value="5k-10k">$5k–$10k</option>
                        <option value="10k-20k">$10k–$20k</option>
                        <option value="20k+">$20k+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="link" className="block text-sm font-medium text-white mb-2">
                      Current Website / Reference Link (optional)
                    </label>
                    <Input
                      id="link"
                      name="link"
                      type="url"
                      value={formData.link}
                      onChange={handleChange}
                      className="w-full bg-white/[0.04] border-white/[0.08] focus:border-[#c8a97e]/50 focus:ring-[#c8a97e]/20"
                      placeholder="https://..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-[#c8a97e] to-[#d4b896] hover:from-[#b8956a] hover:to-[#c8a97e] text-[#0a0a0a] font-semibold">
                    Send Request
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}