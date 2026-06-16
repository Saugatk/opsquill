import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, CalendarDays, ArrowRight } from 'lucide-react'
import { blogPosts, type BlogPost } from '@/data/blog'
import React from 'react'
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  
  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: `${post.title} | Opsquill Blog`,
    description: post.description,
    alternates: {
      canonical: `https://opsquill.qzz.io/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Opsquill Blog`,
      description: post.description,
      type: 'article',
      url: `https://opsquill.qzz.io/blog/${post.slug}`,
      publishedTime: post.date,
      authors: ['Opsquill'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | Opsquill Blog`,
      description: post.description,
    },
  }
}


export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="pt-32 pb-24 md:pt-40 md:pb-32">
      {/* HEADER */}
      <header className="max-w-4xl mx-auto px-6 sm:px-10 mb-16">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-[#c8a97e] transition-colors text-sm font-medium mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
        
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#c8a97e]/10 text-[#c8a97e]">
            {post.category}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-white/40">
            <CalendarDays className="w-3.5 h-3.5 text-[#c8a97e]" />
            <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-white/40">
            <Clock className="w-3.5 h-3.5 text-[#c8a97e]" />
            <span>{post.readTime}</span>
          </div>
        </div>

        <h1 
          className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          {post.title}
        </h1>
      </header>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <div 
          className="prose prose-lg prose-invert prose-p:text-white/70 prose-headings:text-white prose-strong:text-white prose-a:text-[#c8a97e] prose-li:text-white/70 max-w-none w-full text-left"
          style={{ maxWidth: '100%' }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </div>

      {/* BOTTOM CTA */}
      <section className="max-w-4xl mx-auto px-6 sm:px-10 mt-32">
        <div className="glass-card p-10 rounded-2xl text-center border border-[#c8a97e]/20 relative overflow-hidden">
          {/* subtle glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#c8a97e]/10 to-transparent pointer-events-none" />
          
          <h2 className="text-2xl font-bold text-white mb-4 relative z-10" style={{ fontFamily: 'var(--font-playfair)' }}>
            Have a project in mind?
          </h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto text-sm relative z-10">
            Opsquill helps businesses build custom software, web platforms, and digital experiences that perform.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link
              href="/contact"
              className="bg-[#c8a97e] text-[#0a0a0a] px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-white transition-colors flex items-center gap-2"
            >
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="border border-white/20 text-white/80 px-6 py-2.5 rounded-full font-medium text-sm hover:bg-white/5 transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
