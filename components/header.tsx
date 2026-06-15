'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navigationLinks = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/process-pricing', label: 'Process & Pricing' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 py-5">
        <nav className="flex items-center justify-between">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center gap-2.5 z-10 group">
            {/* Small circle logo mark */}
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-white/15 transition-all duration-300">
              <span className="text-sm font-bold text-white">O</span>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">Opsquill</span>
          </Link>

          {/* Desktop Navigation - Centered Glass Pill */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
            <div className="glass-nav-pill px-2 py-1.5">
              <ul className="flex items-center gap-1">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm font-medium px-4 py-2 rounded-full hover:bg-white/[0.06]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Desktop CTA - Right */}
          <div className="hidden md:block z-10">
            <Link
              href="/contact"
              className="border border-white/20 text-white px-7 py-2.5 rounded-full text-sm font-semibold hover:bg-white/5 hover:border-[#c8a97e]/40 transition-all duration-300"
            >
              Start Sprint 0
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-1 z-10"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation - Full Screen Glass Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-0 z-40">
          <div className="absolute inset-0 bg-[#0a0a0a]/90 backdrop-blur-xl" />
          <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
            <ul className="flex flex-col items-center gap-8">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-2xl font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link
                  href="/contact"
                  className="border border-[#c8a97e]/40 text-[#c8a97e] px-8 py-3 rounded-full text-lg font-semibold hover:bg-[#c8a97e]/10 transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Start Sprint 0
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}
