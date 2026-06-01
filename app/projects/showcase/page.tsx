'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowLeft,
  Gamepad2,
  BookOpen,
  Trophy,
  Timer,
  Cloud,
  Shield,
  MonitorSmartphone,
  Globe,
  Headphones,
  Library,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Languages,
} from 'lucide-react'

/* ────────────────────────────────────────────── DATA ── */

const nexusScreenshots = [
  { src: '/assets/nexus/image.png', caption: 'Library — Browse your game collection with achievement progress, search & filter.' },
  { src: '/assets/nexus/image1.png', caption: 'Game Details — System control panel with playtime tracking, achievement trophy room & cloud sync.' },
  { src: '/assets/nexus/image2.png', caption: 'Big Picture Mode — Full-screen controller-friendly interface with game art backgrounds.' },
  { src: '/assets/nexus/image3.png', caption: 'Achievements View — Big Picture achievement browser with 100% completion & unlock details.' },
]

const readverseScreenshots = [
  { src: '/assets/readverse/home.jpeg', caption: 'Home — Continue reading, top books, and personalized recommendations.' },
  { src: '/assets/readverse/book-detail.jpeg', caption: 'Book Detail — Summary parts, preface, genre, author info & reading time.' },
  { src: '/assets/readverse/manga-browse.jpeg', caption: 'Manga & Webtoons — Browse action manga, romance stories and more.' },
  { src: '/assets/readverse/search-books.jpeg', caption: 'Search Books — Find book summaries across the library.' },
  { src: '/assets/readverse/search-manga.jpeg', caption: 'Search Manga — Discover manga with status tags and chapter counts.' },
  { src: '/assets/readverse/search-manhwa.jpeg', caption: 'Search Manhwa — Browse manhwa titles with chapter progress.' },
  { src: '/assets/readverse/library-all.jpeg', caption: 'Library — All books with continue reading progress tracking.' },
  { src: '/assets/readverse/library-saved.jpeg', caption: 'Saved Books — Bookmarked titles for later reading.' },
  { src: '/assets/readverse/library-complete.jpeg', caption: 'Completed — Finished books and summaries.' },
  { src: '/assets/readverse/manhwa-detail.jpeg', caption: 'Manhwa Detail — Synopsis, genres, chapter list with navigation.' },
  { src: '/assets/readverse/manhwa-reader.jpeg', caption: 'Manhwa Reader — Immersive full-screen chapter reading experience.' },
  { src: '/assets/readverse/reading-view.jpeg', caption: 'Reading View — Clean, distraction-free book summary reading.' },
  { src: '/assets/readverse/reading-settings.jpeg', caption: 'Reader Settings — Font size, line spacing & comfort controls.' },
  { src: '/assets/readverse/reading-summary.jpeg', caption: 'Summary Notes — Key takeaways with progress bar and continue.' },
  { src: '/assets/readverse/profile.jpeg', caption: 'Profile — Account settings, theme, language & privacy controls.' },
]

const nexusFeatures = [
  { icon: Trophy, label: 'Achievement Tracking', desc: 'Live tracking with pop-up notifications when you unlock achievements in-game.' },
  { icon: Timer, label: 'Playtime Tracking', desc: 'Accurate game time recording across all your titles, per session and total.' },
  { icon: Cloud, label: 'Cloud Sync', desc: 'Store your library, achievements & progress on Supabase cloud — sync everywhere.' },
  { icon: Shield, label: 'Supabase Auth', desc: 'Secure authentication to protect your data and enable cross-device sync.' },
  { icon: Gamepad2, label: 'Controller Support', desc: 'Native gamepad navigation with Big Picture mode — no mouse needed.' },
  { icon: MonitorSmartphone, label: 'Desktop Native', desc: 'Built with Tauri for a lightweight, fast native desktop experience.' },
]

const readverseFeatures = [
  { icon: BookOpen, label: 'Book Summaries', desc: 'Condensed book summaries split into parts with key takeaways and notes.' },
  { icon: Languages, label: 'Multilingual', desc: 'Read summaries in multiple languages with seamless language switching.' },
  { icon: Headphones, label: 'Audio Summaries', desc: 'Listen to book summaries with built-in audio playback support.' },
  { icon: Library, label: 'Library Management', desc: 'Bookmarked, saved, and completed sections to organize your reading.' },
  { icon: Bookmark, label: 'Progress Tracking', desc: 'Continue reading from where you left off with per-chapter progress.' },
  { icon: Globe, label: 'Manga & Manhwa', desc: 'Browse and read manga and manhwa with chapter navigation and genres.' },
]

/* ────────────────────────────────────────── CAROUSEL ── */

function ScreenshotCarousel({
  screenshots,
  variant,
}: {
  screenshots: { src: string; caption: string }[]
  variant: 'desktop' | 'mobile'
}) {
  const [idx, setIdx] = useState(0)
  const prev = () => setIdx((i) => (i === 0 ? screenshots.length - 1 : i - 1))
  const next = () => setIdx((i) => (i === screenshots.length - 1 ? 0 : i + 1))

  return (
    <div className="carousel-wrap">
      <div className="carousel-stage">
        <button type="button" className="carousel-btn carousel-btn-left" onClick={prev} aria-label="Previous screenshot">
          <ChevronLeft size={20} />
        </button>

        <div className={`carousel-frame ${variant}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={screenshots[idx].src}
            alt={screenshots[idx].caption}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        <button type="button" className="carousel-btn carousel-btn-right" onClick={next} aria-label="Next screenshot">
          <ChevronRight size={20} />
        </button>
      </div>

      <p className="carousel-caption">{screenshots[idx].caption}</p>

      <div className="carousel-dots">
        {screenshots.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`carousel-dot ${i === idx ? 'active' : ''}`}
            onClick={() => setIdx(i)}
            aria-label={`Go to screenshot ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────────────────────────── PAGE ── */

export default function ShowcasePage() {
  const [activeProject, setActiveProject] = useState<'nexus' | 'readverse'>('nexus')

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        :root {
          --ink: #0e0e0f;
          --paper: #f5f3ef;
          --muted: #9a958d;
          --accent: #d4622a;
          --accent2: #2a6dd4;
          --accent3: #2aa87e;
          --rule: #dedad3;
          --card-bg: #ffffff;
          --nexus-glow: #d4a22a;
          --readverse-glow: #3b82f6;
        }

        * { box-sizing: border-box; }

        .sc {
          min-height: 100vh;
          background: var(--paper);
          color: var(--ink);
          font-family: 'DM Sans', sans-serif;
          position: relative;
        }

        .sc::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image:
            radial-gradient(circle at 10% 15%, rgba(212,98,42,0.07) 0%, transparent 45%),
            radial-gradient(circle at 90% 80%, rgba(42,109,212,0.05) 0%, transparent 45%),
            radial-gradient(circle at 60% 40%, rgba(42,168,126,0.03) 0%, transparent 35%);
          pointer-events: none;
          z-index: 0;
        }

        .sc-inner {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem 4rem;
        }

        /* ── BACK NAV ── */
        .sc-topbar {
          padding: 2rem 0;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .back-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          color: var(--muted);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: color 0.2s;
          border: 1px solid var(--rule);
          border-radius: 999px;
          padding: 0.45rem 1rem;
        }
        .back-link:hover { color: var(--ink); border-color: var(--ink); }

        /* ── PAGE HERO ── */
        .sc-hero {
          padding: 1rem 0 3rem;
          border-bottom: 1px solid var(--rule);
        }

        .sc-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 1rem;
        }

        .sc-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: var(--ink);
          margin: 0 0 1rem;
        }

        .sc-subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          line-height: 1.75;
          color: #4a4540;
          max-width: 640px;
        }

        /* ── PROJECT TABS ── */
        .sc-tabs {
          display: flex;
          gap: 0.75rem;
          padding: 2.5rem 0 0;
        }

        .sc-tab {
          font-family: 'Syne', sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 0.7rem 1.5rem;
          border-radius: 999px;
          border: 1.5px solid var(--rule);
          background: transparent;
          color: var(--muted);
          cursor: pointer;
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .sc-tab:hover { border-color: var(--ink); color: var(--ink); }

        .sc-tab.active-nexus {
          background: linear-gradient(135deg, #1a1a1f, #2a2520);
          color: var(--nexus-glow);
          border-color: var(--nexus-glow);
          box-shadow: 0 4px 20px rgba(212,162,42,0.15);
        }

        .sc-tab.active-readverse {
          background: linear-gradient(135deg, #0f172a, #1e1b4b);
          color: var(--readverse-glow);
          border-color: var(--readverse-glow);
          box-shadow: 0 4px 20px rgba(59,130,246,0.15);
        }

        /* ── PROJECT SECTION ── */
        .project-section {
          padding: 3rem 0;
          animation: fadeSlideIn 0.5s ease;
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ── PROJECT HEADER CARD ── */
        .proj-header-card {
          border-radius: 1.25rem;
          padding: 2.5rem;
          margin-bottom: 3rem;
          position: relative;
          overflow: hidden;
        }

        .proj-header-card.nexus {
          background: linear-gradient(135deg, #0e0e0f 0%, #1c1917 50%, #1a1610 100%);
          border: 1px solid rgba(212,162,42,0.25);
        }

        .proj-header-card.readverse {
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0c1330 100%);
          border: 1px solid rgba(59,130,246,0.25);
        }

        .proj-header-card::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -30%;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          pointer-events: none;
        }

        .proj-header-card.nexus::before {
          background: radial-gradient(circle, rgba(212,162,42,0.08) 0%, transparent 70%);
        }

        .proj-header-card.readverse::before {
          background: radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%);
        }

        .proj-header-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border-radius: 999px;
          padding: 0.35rem 0.85rem;
          margin-bottom: 1.25rem;
        }

        .proj-header-badge.nexus {
          background: rgba(212,162,42,0.15);
          color: var(--nexus-glow);
          border: 1px solid rgba(212,162,42,0.3);
        }

        .proj-header-badge.readverse {
          background: rgba(59,130,246,0.15);
          color: var(--readverse-glow);
          border: 1px solid rgba(59,130,246,0.3);
        }

        .proj-header-name {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #f5f3ef;
          margin: 0 0 0.75rem;
        }

        .proj-header-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          line-height: 1.8;
          color: rgba(245,243,239,0.6);
          max-width: 620px;
          margin: 0 0 1.75rem;
        }

        .proj-header-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .stack-chip {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          border-radius: 999px;
          padding: 0.3rem 0.75rem;
        }

        .stack-chip.nexus {
          background: rgba(212,162,42,0.12);
          color: var(--nexus-glow);
          border: 1px solid rgba(212,162,42,0.25);
        }

        .stack-chip.readverse {
          background: rgba(59,130,246,0.12);
          color: var(--readverse-glow);
          border: 1px solid rgba(59,130,246,0.25);
        }

        /* ── SECTION HEADINGS ── */
        .section-head {
          display: flex;
          align-items: baseline;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .section-num {
          font-family: 'Syne', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--muted);
          flex-shrink: 0;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.3rem, 2.5vw, 1.8rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin: 0;
          flex: 1;
        }

        .section-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          color: var(--muted);
          font-style: italic;
          flex-shrink: 0;
        }

        /* ── FEATURE GRID ── */
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 3rem;
        }
        @media (max-width: 800px) { .feat-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 500px) { .feat-grid { grid-template-columns: 1fr; } }

        .feat-card {
          background: var(--card-bg);
          border: 1px solid var(--rule);
          border-radius: 1rem;
          padding: 1.25rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .feat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.07);
        }

        .feat-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--feat-accent);
        }

        .feat-icon {
          width: 2.2rem;
          height: 2.2rem;
          border-radius: 0.55rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.75rem;
          background: color-mix(in srgb, var(--feat-accent) 12%, transparent);
          color: var(--feat-accent);
        }

        .feat-label {
          font-family: 'Syne', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--ink);
          margin: 0 0 0.35rem;
        }

        .feat-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          line-height: 1.65;
          color: var(--muted);
          margin: 0;
        }

        /* ── CAROUSEL ── */
        .carousel-wrap {
          margin-bottom: 2rem;
        }

        .carousel-stage {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .carousel-btn {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          border: 1px solid var(--rule);
          background: var(--card-bg);
          color: var(--ink);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .carousel-btn:hover {
          border-color: var(--ink);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .carousel-frame {
          position: relative;
          background: #0e0e0f;
          border-radius: 1rem;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 12px 48px rgba(0,0,0,0.2);
        }

        .carousel-frame.desktop {
          width: min(800px, calc(100vw - 8rem));
          aspect-ratio: 16 / 9;
        }

        .carousel-frame.mobile {
          width: min(320px, calc(100vw - 10rem));
          aspect-ratio: 9 / 19.5;
          border-radius: 1.5rem;
          border: 3px solid #2a2a2f;
        }

        .carousel-caption {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          line-height: 1.6;
          color: var(--muted);
          text-align: center;
          margin: 0;
          font-style: italic;
        }

        .carousel-dots {
          display: flex;
          justify-content: center;
          gap: 0.35rem;
          margin-top: 1rem;
          flex-wrap: wrap;
        }

        .carousel-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: none;
          background: var(--rule);
          cursor: pointer;
          transition: all 0.2s;
          padding: 0;
        }
        .carousel-dot.active {
          background: var(--accent);
          transform: scale(1.25);
        }

        /* ── DIVIDER ── */
        .sc-divider {
          border: none;
          border-top: 1px solid var(--rule);
          margin: 0 0 3rem;
        }

        /* ── FOOTER ── */
        .sc-footer {
          padding: 2.5rem 0 0;
          border-top: 1px solid var(--rule);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-name {
          font-family: 'Syne', sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--muted);
        }

        .footer-built {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .footer-chip {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem;
          color: var(--muted);
          border: 1px solid var(--rule);
          border-radius: 999px;
          padding: 0.2rem 0.6rem;
        }
      `}</style>

      <div className="sc">
        <div className="sc-inner">

          {/* ── TOP BAR ── */}
          <nav className="sc-topbar">
            <Link href="/" className="back-link">
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>
          </nav>

          {/* ── PAGE HERO ── */}
          <header className="sc-hero">
            <p className="sc-eyebrow">Featured Projects</p>
            <h1 className="sc-title">App Showcase</h1>
            <p className="sc-subtitle">
              Two full-stack applications I built end-to-end — a native desktop game launcher and a cross-platform mobile reading app. Both feature cloud sync, authentication, and polished UI.
            </p>
          </header>

          {/* ── PROJECT TABS ── */}
          <div className="sc-tabs">
            <button
              type="button"
              className={`sc-tab ${activeProject === 'nexus' ? 'active-nexus' : ''}`}
              onClick={() => setActiveProject('nexus')}
            >
              <Gamepad2 size={16} /> Nexus
            </button>
            <button
              type="button"
              className={`sc-tab ${activeProject === 'readverse' ? 'active-readverse' : ''}`}
              onClick={() => setActiveProject('readverse')}
            >
              <BookOpen size={16} /> ReadVerse
            </button>
          </div>

          {/* ────────── NEXUS ────────── */}
          {activeProject === 'nexus' && (
            <div className="project-section" key="nexus">
              <div className="proj-header-card nexus">
                <div className="proj-header-badge nexus">
                  <Gamepad2 size={12} /> Desktop Application
                </div>
                <h2 className="proj-header-name">Nexus</h2>
                <p className="proj-header-desc">
                  A native desktop game launcher that tracks your game achievements in real-time with pop-up notifications, monitors your playtime, and lets you sync everything to the cloud. Features a Big Picture mode with native controller support for a console-like experience at your desk.
                </p>
                <div className="proj-header-stack">
                  {['React', 'Tauri', 'TypeScript', 'Supabase', 'Rust'].map((t) => (
                    <span key={t} className="stack-chip nexus">{t}</span>
                  ))}
                </div>
              </div>

              {/* FEATURES */}
              <div className="section-head">
                <span className="section-num">01 —</span>
                <h3 className="section-title">Key Features</h3>
                <span className="section-sub">What makes Nexus special</span>
              </div>
              <div className="feat-grid">
                {nexusFeatures.map((feat) => (
                  <div
                    key={feat.label}
                    className="feat-card"
                    style={{ '--feat-accent': '#d4a22a' } as React.CSSProperties}
                  >
                    <div className="feat-icon">
                      <feat.icon size={16} />
                    </div>
                    <h4 className="feat-label">{feat.label}</h4>
                    <p className="feat-desc">{feat.desc}</p>
                  </div>
                ))}
              </div>

              {/* SCREENSHOTS */}
              <hr className="sc-divider" />
              <div className="section-head">
                <span className="section-num">02 —</span>
                <h3 className="section-title">Screenshots</h3>
                <span className="section-sub">Navigate through the interface</span>
              </div>
              <ScreenshotCarousel screenshots={nexusScreenshots} variant="desktop" />
            </div>
          )}

          {/* ────────── READVERSE ────────── */}
          {activeProject === 'readverse' && (
            <div className="project-section" key="readverse">
              <div className="proj-header-card readverse">
                <div className="proj-header-badge readverse">
                  <BookOpen size={12} /> Mobile Application
                </div>
                <h2 className="proj-header-name">ReadVerse</h2>
                <p className="proj-header-desc">
                  A multilingual book summary reading app with progress tracking, continue reading, and a rich library section. Read manga, manhwa, and book summaries with audio support. Features Google OAuth, cloud sync, and a beautiful dark interface designed for focused reading.
                </p>
                <div className="proj-header-stack">
                  {['React Native', 'Supabase', 'Fastify', 'Prisma', 'TypeScript'].map((t) => (
                    <span key={t} className="stack-chip readverse">{t}</span>
                  ))}
                </div>
              </div>

              {/* FEATURES */}
              <div className="section-head">
                <span className="section-num">01 —</span>
                <h3 className="section-title">Key Features</h3>
                <span className="section-sub">What makes ReadVerse special</span>
              </div>
              <div className="feat-grid">
                {readverseFeatures.map((feat) => (
                  <div
                    key={feat.label}
                    className="feat-card"
                    style={{ '--feat-accent': '#3b82f6' } as React.CSSProperties}
                  >
                    <div className="feat-icon">
                      <feat.icon size={16} />
                    </div>
                    <h4 className="feat-label">{feat.label}</h4>
                    <p className="feat-desc">{feat.desc}</p>
                  </div>
                ))}
              </div>

              {/* SCREENSHOTS */}
              <hr className="sc-divider" />
              <div className="section-head">
                <span className="section-num">02 —</span>
                <h3 className="section-title">Screenshots</h3>
                <span className="section-sub">Navigate through the interface</span>
              </div>
              <ScreenshotCarousel screenshots={readverseScreenshots} variant="mobile" />
            </div>
          )}

          {/* ── FOOTER ── */}
          <footer className="sc-footer">
            <span className="footer-name">Mohin Shaikh · Available 2026</span>
            <div className="footer-built">
              {['React', 'Tauri', 'React Native', 'Supabase', 'TypeScript'].map((t) => (
                <span key={t} className="footer-chip">{t}</span>
              ))}
            </div>
          </footer>

        </div>
      </div>
    </>
  )
}
