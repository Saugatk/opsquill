import Link from 'next/link'

const footerLinks = {
  Navigation: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'Process & Pricing', href: '/process-pricing' },
    { label: 'Start Sprint 0', href: '/contact' },
  ],
  Services: [
    { label: 'MVP Builds', href: '/services' },
    { label: 'Monthly Iteration', href: '/services' },
    { label: 'Internal Systems', href: '/services' },
  ],
  Company: [
    { label: 'About', href: '/' },
    { label: 'Our Work', href: '/work' },
    { label: 'FAQ', href: '/process-pricing' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#080d18] border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <h3 className="text-xl font-bold text-white mb-3">Opsquill</h3>
            <p className="text-xs text-white/40 leading-relaxed mb-4 max-w-[250px]">
              Build. Ship. Operate.
            </p>
            <div className="space-y-2 mb-6">
              <a
                href="mailto:opsquillsupport@gmail.com"
                className="block text-xs text-white/40 hover:text-blue-400 transition-colors"
              >
                opsquillsupport@gmail.com
              </a>
              <a
                href="https://wa.me/9779844400856"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-white/40 hover:text-blue-400 transition-colors"
              >
                WhatsApp: +977 9844400856
              </a>
              <p className="text-xs text-white/40">
                Payments: Payoneer / Bank Transfer
              </p>
              <p className="text-xs text-white/40">
                Markets: North America, Europe, UAE &amp; Kuwait
              </p>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/40 hover:text-blue-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.06] pt-6">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Opsquill — Build. Ship. Operate.
          </p>
        </div>
      </div>
    </footer>
  )
}
