import Link from 'next/link'
import Image from 'next/image'

const footerLinks = {
  Services: [
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'MVP Development', href: '/services/mvp-development' },
    { label: 'Restaurant & QR Menus', href: '/services/restaurant-website-development' },
    { label: '3D Walkthroughs', href: '/services/3d-walkthroughs' },
    { label: 'All Services', href: '/services' },
  ],
  Portfolio: [
    { label: 'Our Work', href: '/work' },
    { label: 'Process & Pricing', href: '/process-pricing' },
    { label: 'FAQ', href: '/process-pricing' },
  ],
  Company: [
    { label: 'About Us', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Start a Project', href: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <Image
                src="/images/logo.png"
                alt="Opsquill logo"
                width={32}
                height={32}
                className="rounded-full object-contain"
              />
              <h3 className="text-xl font-bold text-white">Opsquill</h3>
            </div>
            <p className="text-xs text-white/40 leading-relaxed mb-4 max-w-[250px]">
              Custom websites, MVPs, restaurant QR menus, 3D walkthroughs & AR experiences built to rank and convert.
            </p>
            <div className="space-y-2 mb-6">
              <a
                href="mailto:opsquillsupport@gmail.com"
                className="block text-xs text-white/40 hover:text-[#c8a97e] transition-colors"
              >
                opsquillsupport@gmail.com
              </a>
              <a
                href="https://wa.me/9779844400856"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-white/40 hover:text-[#c8a97e] transition-colors"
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

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {['LinkedIn', 'Twitter', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#c8a97e]/20 hover:border-[#c8a97e]/30 border border-transparent flex items-center justify-center transition-all duration-300"
                  aria-label={social}
                >
                  <span className="text-[10px] text-white/50 font-bold">{social[0]}</span>
                </a>
              ))}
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
                      className="text-xs text-white/40 hover:text-[#c8a97e] transition-colors"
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
            © {new Date().getFullYear()} Opsquill. Build. Ship. Operate.
          </p>
        </div>
      </div>
    </footer>
  )
}
