import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, CalendarDays } from 'lucide-react'
import { blogPosts } from '@/data/blog'

export const metadata: Metadata = {
  title: 'Blog | Opsquill',
  description: 'Ideas, breakdowns, and engineering notes from Opsquill on software development, MVPs, and modern web applications.',
  alternates: {
    canonical: 'https://opsquill.qzz.io/blog',
  },
  openGraph: {
    title: 'Blog | Opsquill',
    description: 'Ideas, breakdowns, and engineering notes from Opsquill.',
    url: 'https://opsquill.qzz.io/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Opsquill',
    description: 'Ideas, breakdowns, and engineering notes from Opsquill.',
  },
}

export default function BlogListPage() {
  return (
    <div className="pt-32 pb-24 md:pt-40 md:pb-32">
      {/* HEADER SECTION */}
      <section className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 mb-20 text-center">
        <p className="section-label justify-center mb-6">Our Blog</p>
        <h1 
          className="heading-serif text-5xl md:text-6xl text-white mb-6" 
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Insights
        </h1>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Ideas, breakdowns, and engineering notes from Opsquill.
        </p>
      </section>

      {/* BLOG GRID */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link 
              key={post.slug} 
              href={`/blog/${post.slug}`}
              className="glass-card-hover p-8 block group focus:outline-none focus:ring-2 focus:ring-[#c8a97e]/40 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] rounded-2xl flex flex-col h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#c8a97e]/10 text-[#c8a97e]">
                  {post.category}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-[#c8a97e] transition-colors leading-tight">
                {post.title}
              </h2>
              
              <p className="text-white/50 text-sm leading-relaxed mb-8 flex-grow line-clamp-3">
                {post.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-white/40 pt-6 border-t border-white/10 mt-auto">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-[#c8a97e]" />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#c8a97e]" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
