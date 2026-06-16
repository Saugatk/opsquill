'use client'

import { useEffect, useRef, useState } from 'react'

interface ModelViewerCardProps {
  title: string
  modelSrc: string
  subtitle?: string
  badge?: string
}

export function ModelViewerCard({
  title,
  modelSrc,
  subtitle = 'Interactive 3D Walkthrough',
  badge = '3D',
}: ModelViewerCardProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const viewerRef = useRef<HTMLElement | null>(null)

  // ── FIX 1: Register the custom element client-side ──────────────────
  useEffect(() => {
    import('@google/model-viewer')
  }, [])

  // ── FIX 2: Use ref + addEventListener instead of React onLoad ────────
  // React's synthetic event system does NOT fire on Web Component custom events.
  useEffect(() => {
    const viewer = viewerRef.current
    if (!viewer) return

    const handleLoad = () => setIsLoaded(true)
    const handleError = () => setIsLoaded(true) // still dismiss skeleton on error

    viewer.addEventListener('load', handleLoad)
    viewer.addEventListener('error', handleError)

    return () => {
      viewer.removeEventListener('load', handleLoad)
      viewer.removeEventListener('error', handleError)
    }
  }, [])

  return (
    <>
      {/* ─── Scoped keyframe + utility styles ───────────────────────── */}
      <style>{`
        @keyframes mv-badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
        @keyframes mv-spin {
          to { transform: rotate(360deg); }
        }
        .mv-card {
          position: relative;
          border-radius: 1.25rem;
          overflow: hidden;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mv-card:hover { transform: translateY(-6px); }

        .mv-shell {
          position: relative;
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(200,169,126,0.12);
          border-radius: 1.25rem;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05);
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .mv-card:hover .mv-shell {
          border-color: rgba(200,169,126,0.3);
          box-shadow:
            0 24px 60px rgba(0,0,0,0.5),
            0 0 0 1px rgba(200,169,126,0.15),
            inset 0 1px 0 rgba(255,255,255,0.07);
        }
        .mv-glow {
          position: absolute; inset: 0;
          border-radius: inherit;
          background: radial-gradient(ellipse at 50% 120%, rgba(200,169,126,0.08) 0%, transparent 70%);
          pointer-events: none; z-index: 1;
          transition: opacity 0.5s ease;
        }
        .mv-corner-tl, .mv-corner-br {
          position: absolute; width: 20px; height: 20px;
          z-index: 10; pointer-events: none;
        }
        .mv-corner-tl {
          top: 14px; left: 14px;
          border-top: 1.5px solid rgba(200,169,126,0.5);
          border-left: 1.5px solid rgba(200,169,126,0.5);
          border-top-left-radius: 4px;
        }
        .mv-corner-br {
          bottom: 14px; right: 14px;
          border-bottom: 1.5px solid rgba(200,169,126,0.5);
          border-right: 1.5px solid rgba(200,169,126,0.5);
          border-bottom-right-radius: 4px;
        }
        .mv-badge {
          position: absolute; top: 18px; right: 18px; z-index: 10;
          display: flex; align-items: center; gap: 6px;
          background: rgba(200,169,126,0.12);
          border: 1px solid rgba(200,169,126,0.28);
          backdrop-filter: blur(12px);
          color: #c8a97e;
          font-size: 0.625rem; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          padding: 4px 10px; border-radius: 9999px;
        }
        .mv-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #c8a97e;
          animation: mv-badge-pulse 2s ease-in-out infinite;
        }
        .mv-stage {
          position: relative; width: 100%; height: 500px;
          background: radial-gradient(ellipse at 50% 40%, rgba(200,169,126,0.04) 0%, transparent 70%);
        }
        /* ── FIX 3: model-viewer must fill the stage completely ── */
        .mv-stage model-viewer {
          display: block;
          width: 100%;
          height: 100%;
          background: transparent;
        }
        .mv-skeleton {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 16px;
          z-index: 5; pointer-events: none;
          transition: opacity 0.5s ease;
        }
        .mv-spinner {
          width: 52px; height: 52px; border-radius: 50%;
          border: 2px solid rgba(200,169,126,0.15);
          border-top-color: rgba(200,169,126,0.8);
          animation: mv-spin 1.2s linear infinite;
        }
        .mv-skeleton-label {
          color: rgba(200,169,126,0.55);
          font-size: 0.75rem; letter-spacing: 0.1em; font-weight: 500;
        }
        .mv-info {
          position: absolute; bottom: 0; left: 0; right: 0; z-index: 10;
          display: flex; align-items: flex-end; justify-content: space-between;
          padding: 28px 24px 22px;
          background: linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.5) 50%, transparent 100%);
          pointer-events: none;
        }
        .mv-title {
          color: rgba(255,255,255,0.92); margin: 0 0 4px;
          font-size: 1.0625rem; font-weight: 600;
          font-family: 'Playfair Display', Georgia, serif;
          letter-spacing: -0.01em; line-height: 1.2;
        }
        .mv-subtitle {
          color: rgba(200,169,126,0.7); margin: 0;
          font-size: 0.6875rem; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
        }
        .mv-hint {
          display: flex; align-items: center; gap: 5px;
          color: rgba(255,255,255,0.32);
          font-size: 0.6875rem; font-weight: 500;
          opacity: 0; pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .mv-card:hover .mv-hint { opacity: 1; }
      `}</style>

      <div
        className="mv-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={`3D model viewer: ${title}`}
      >
        <div className="mv-shell">

          {/* Ambient glow */}
          <div className="mv-glow" style={{ opacity: isHovered ? 1 : 0 }} />

          {/* Corner accents */}
          <span className="mv-corner-tl" />
          <span className="mv-corner-br" />

          {/* Badge */}
          <div className="mv-badge">
            <span className="mv-badge-dot" />
            {badge}
          </div>

          {/* model-viewer stage */}
          <div className="mv-stage">

            {/* Skeleton fades out once loaded */}
            <div
              className="mv-skeleton"
              style={{ opacity: isLoaded ? 0 : 1, pointerEvents: 'none' }}
            >
              <div className="mv-spinner" />
              <span className="mv-skeleton-label">Loading 3D model…</span>
            </div>

            {/*
              FIX 2: No onLoad here load event is captured via ref above.
              FIX 3: Boolean attributes passed as "" (empty string) for
                     correct Web Component attribute reflection in React.
            */}
            {/* @ts-expect-error – model-viewer is a custom HTML element */}
            <model-viewer
              ref={viewerRef}
              src={modelSrc}
              alt={title}
              camera-controls=""
              auto-rotate=""
              auto-rotate-delay="2000"
              rotation-per-second="8deg"
              shadow-intensity="1"
              shadow-softness="0.9"
              exposure="0.9"
              interaction-prompt="auto"
              loading="lazy"
              reveal="auto"
              /* ── Camera: start close/inside the model ── */
              camera-orbit="0deg 85deg 15%"
              field-of-view="75deg"
              min-field-of-view="30deg"
              max-field-of-view="90deg"
              min-camera-orbit="auto auto 1%"
              max-camera-orbit="auto auto 200%"
              interpolation-decay="150"
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'transparent',
                '--poster-color': 'transparent',
              } as React.CSSProperties}
            />
          </div>

          {/* Bottom info bar */}
          <div className="mv-info">
            <div>
              <p className="mv-title">{title}</p>
              <p className="mv-subtitle">{subtitle}</p>
            </div>
            <div className="mv-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M21.5 2v6h-6" />
                <path d="M21.34 15.57a10 10 0 1 1-.57-8.38" />
              </svg>
              <span>Drag to explore</span>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
