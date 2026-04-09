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
    stage: '',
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
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[150px] animate-pulse-glow pointer-events-none" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
              Get Started
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.1]">
              Start Sprint 0
            </h1>
            <p className="text-white/50 text-lg max-w-prose">
              Tell us what you&apos;re building. We&apos;ll reply within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-10">
                <div className="bg-[#131c2e] rounded-2xl p-6 border border-white/[0.05]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Email</h3>
                  </div>
                  <a href="mailto:opsquillsupport@gmail.com" className="text-white/60 hover:text-blue-400 transition text-sm">
                    opsquillsupport@gmail.com
                  </a>
                </div>

                <div className="bg-[#131c2e] rounded-2xl p-6 border border-white/[0.05]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white">WhatsApp</h3>
                  </div>
                  <a
                    href="https://wa.me/9779844400856"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-blue-400 transition text-sm"
                  >
                    +977 9844400856
                  </a>
                </div>

                <div className="bg-[#131c2e] rounded-2xl p-6 border border-white/[0.05]">
                  <h4 className="font-bold text-white mb-3">Response Time</h4>
                  <p className="text-white/50 text-sm max-w-prose">
                    We typically respond within 24 hours with next steps (usually a short discovery call or Sprint 0 start).
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-blue-950/40 border border-blue-800/50 rounded-2xl p-12 text-center">
                  <div className="text-4xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-blue-400 mb-2">Thanks—received.</h3>
                  <p className="text-blue-300/80 max-w-prose mx-auto">
                    We&apos;ll reply within 24 hours with next steps (usually a short discovery call or Sprint 0 start).
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 bg-[#131c2e] rounded-2xl p-6 lg:p-8 border border-white/[0.05]">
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
                        className="w-full bg-[#0B1220] border-white/10 focus:border-blue-500/50 focus:ring-blue-500/20"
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
                        className="w-full bg-[#0B1220] border-white/10 focus:border-blue-500/50 focus:ring-blue-500/20"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-white mb-2">
                      Company / Startup name
                    </label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-[#0B1220] border-white/10 focus:border-blue-500/50 focus:ring-blue-500/20"
                      placeholder="Your company or startup"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      What are you building? *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-[#0B1220] border-white/10 focus:border-blue-500/50 focus:ring-blue-500/20"
                      placeholder="Describe your project, goals, and what you need help with..."
                      rows={5}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="stage" className="block text-sm font-medium text-white mb-2">
                        Current stage
                      </label>
                      <select
                        id="stage"
                        name="stage"
                        value={formData.stage}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-white/10 rounded-md bg-[#0B1220] text-white text-sm focus:border-blue-500/50 focus:ring-blue-500/20 focus:outline-none"
                      >
                        <option value="">Select...</option>
                        <option value="idea">Idea</option>
                        <option value="mvp">MVP</option>
                        <option value="live">Live product</option>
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
                        className="w-full px-3 py-2 border border-white/10 rounded-md bg-[#0B1220] text-white text-sm focus:border-blue-500/50 focus:ring-blue-500/20 focus:outline-none"
                      >
                        <option value="">Select...</option>
                        <option value="asap">ASAP</option>
                        <option value="2-4-weeks">2–4 weeks</option>
                        <option value="1-2-months">1–2 months</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-white mb-2">
                        Budget range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-white/10 rounded-md bg-[#0B1220] text-white text-sm focus:border-blue-500/50 focus:ring-blue-500/20 focus:outline-none"
                      >
                        <option value="">Select...</option>
                        <option value="5k-10k">$5k–$10k</option>
                        <option value="10k-25k">$10k–$25k</option>
                        <option value="25k+">$25k+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="link" className="block text-sm font-medium text-white mb-2">
                      Link (optional)
                    </label>
                    <Input
                      id="link"
                      name="link"
                      type="url"
                      value={formData.link}
                      onChange={handleChange}
                      className="w-full bg-[#0B1220] border-white/10 focus:border-blue-500/50 focus:ring-blue-500/20"
                      placeholder="https://..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold">
                    Send message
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
