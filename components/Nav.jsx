'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/work', label: 'Work', match: '/work' },
  { href: '/#highlights', label: 'Highlights', match: null },
  { href: '/#about', label: 'About', match: null },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <header className="ed-header">
        <div className="ed-header-inner">
          <Link href="/" aria-label="Ryan Palmieri — Home" className="ed-brand">
            <span className="ed-brand-name">Ryan Palmieri</span>
          </Link>

          <Link href="/#lets-talk" className="ed-status" aria-label="Open to CMO and fractional roles — let’s talk">
            <span className="ed-status-dot" aria-hidden="true" />
            <span className="ed-status-long">Open to CMO &amp; fractional roles</span>
            <span className="ed-status-short" aria-hidden="true">Open to roles</span>
          </Link>

          <nav aria-label="Primary" className="ed-nav-desktop">
            {LINKS.map((l) => {
              const active = l.match && (pathname === l.match || pathname?.startsWith(l.match + '/'))
              return (
                <Link key={l.label} href={l.href} className={`ed-nav-link${active ? ' is-active' : ''}`}>
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <div className="ed-nav-desktop ed-nav-right">
            <a href="mailto:ryanpalmieri@gmail.com" className="ed-nav-link">
              Contact <ExternalArrow />
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="ed-nav-mobile-btn"
            aria-label="Open menu"
          >Menu</button>
        </div>
      </header>

      {open && (
        <div className="ed-mobile-menu" role="dialog" aria-label="Menu">
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="ed-mobile-close">Close</button>
          <Link href="/work" onClick={() => setOpen(false)} className="ed-mobile-link">Work</Link>
          <Link href="/#highlights" onClick={() => setOpen(false)} className="ed-mobile-link">Highlights</Link>
          <Link href="/#about" onClick={() => setOpen(false)} className="ed-mobile-link">About</Link>
          <a href="mailto:ryanpalmieri@gmail.com" onClick={() => setOpen(false)} className="ed-mobile-link">Contact</a>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .ed-header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          height: var(--header-h);
          background: var(--paper);
          border-bottom: 1px solid var(--rule);
        }
        .ed-header-inner {
          height: 100%;
          max-width: var(--ed-max);
          margin: 0 auto;
          padding: 0 var(--ed-pad);
          display: flex; align-items: center; gap: 40px;
        }
        .ed-brand {
          display: inline-flex; align-items: center; gap: 14px;
          text-decoration: none; color: var(--ink-strong);
          margin-right: 8px;
        }
        .ed-mark { display: block; width: 56px; height: 29px; }
        .ed-brand-name {
          font-size: 17px; font-weight: 700; letter-spacing: -0.3px;
          white-space: nowrap;
        }
        .ed-nav-desktop { display: flex; align-items: center; gap: 28px; }
        .ed-status {
          display: inline-flex; align-items: center; gap: 9px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap;
          color: var(--ink-strong); text-decoration: none;
          padding: 6px 11px 6px 10px; border: 1px solid var(--rule); border-radius: 999px;
          transition: border-color 250ms ease, background 250ms ease;
        }
        .ed-status:hover, .ed-status:focus-visible { border-color: var(--ink-strong); }
        .ed-status-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #1f9d55; flex: 0 0 auto;
          box-shadow: 0 0 0 0 rgba(31,157,85,0.5); animation: ed-status-pulse 2.4s ease-out infinite;
        }
        @keyframes ed-status-pulse {
          0% { box-shadow: 0 0 0 0 rgba(31,157,85,0.45); }
          70% { box-shadow: 0 0 0 7px rgba(31,157,85,0); }
          100% { box-shadow: 0 0 0 0 rgba(31,157,85,0); }
        }
        .ed-status-short { display: none; }
        @media (max-width: 1100px) {
          .ed-status-long { display: none; }
          .ed-status-short { display: inline; }
        }
        @media (max-width: 420px) {
          .ed-status { padding: 5px 9px; font-size: 10px; letter-spacing: 0.06em; }
        }
        @media (prefers-reduced-motion: reduce) { .ed-status-dot { animation: none; } }
        .ed-nav-right { margin-left: auto; }
        .ed-nav-link {
          position: relative;
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 15px; font-weight: 500; letter-spacing: -0.2px;
          color: var(--ink); text-decoration: none;
          padding: 4px 0;
        }
        .ed-nav-link:hover { color: var(--ink-muted); }
        .ed-nav-link.is-active { font-weight: 600; }
        .ed-nav-link.is-active::after {
          content: '';
          position: absolute; left: 0; right: auto; bottom: -4px;
          width: 26px; height: 2px; background: var(--accent);
        }
        .ed-nav-mobile-btn {
          display: none;
          margin-left: auto;
          background: none; border: none; cursor: pointer;
          font-size: 16px; font-weight: 500; color: var(--ink);
          font-family: inherit;
        }
        .ed-mobile-menu {
          position: fixed; inset: 0; z-index: 200;
          background: var(--paper);
          display: flex; flex-direction: column; justify-content: center;
          padding: 0 var(--ed-pad); gap: 22px;
        }
        .ed-mobile-close {
          position: absolute; top: 20px; right: var(--ed-pad);
          background: none; border: none; cursor: pointer;
          font-size: 16px; font-weight: 500; color: var(--ink);
          font-family: inherit;
        }
        .ed-mobile-link {
          font-size: 34px; font-weight: 600; letter-spacing: -1px;
          color: var(--ink-strong); text-decoration: none;
        }
        @media (max-width: 768px) {
          .ed-nav-desktop { display: none; }
          .ed-nav-mobile-btn { display: block; }
          .ed-brand-name { font-size: 16px; }
          .ed-header-inner { gap: 14px; }
          .ed-brand { margin-right: 0; }
        }
      ` }} />
    </>
  )
}

export function ExternalArrow({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
