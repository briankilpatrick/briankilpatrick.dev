'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkStyle = {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    letterSpacing: '0.03em',
  }

  const mobileLinkStyle = {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    letterSpacing: '0.03em',
  }

  return (
    <nav style={{
      borderBottom: '0.5px solid var(--border)',
      background: 'var(--bg-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 32px',
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div className="mono" style={{ color: 'var(--accent)', fontSize: '13px', letterSpacing: '0.05em' }}>
            bk@briankilpatrick.dev:~$
            <span style={{
              display: 'inline-block',
              width: '8px',
              height: '14px',
              background: 'var(--accent)',
              verticalAlign: 'middle',
              marginLeft: '4px',
              animation: 'blink 1.2s step-end infinite',
            }} />
          </div>
        </Link>

        <div className="desktop-nav" style={{ display: 'flex', gap: '24px' }}>
          <Link href="/#about" className="mono" style={linkStyle}>./about</Link>
          <Link href="/#experience" className="mono" style={linkStyle}>./experience</Link>
          <Link href="/#projects" className="mono" style={linkStyle}>./projects</Link>
          <Link href="/#cyber" className="mono" style={linkStyle}>./cyber</Link>
          <Link href="/#blog" className="mono" style={linkStyle}>./blog</Link>
          <Link href="/#contact" className="mono" style={linkStyle}>./contact</Link>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--text-secondary)' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--text-secondary)' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--text-secondary)' }} />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu" style={{
          display: 'none',
          flexDirection: 'column',
          padding: '16px 32px 24px',
          borderTop: '0.5px solid var(--border)',
          gap: '16px',
        }}>
          <Link href="/#about" className="mono" onClick={() => setMenuOpen(false)} style={mobileLinkStyle}>./about</Link>
          <Link href="/#experience" className="mono" onClick={() => setMenuOpen(false)} style={mobileLinkStyle}>./experience</Link>
          <Link href="/#projects" className="mono" onClick={() => setMenuOpen(false)} style={mobileLinkStyle}>./projects</Link>
          <Link href="/#cyber" className="mono" onClick={() => setMenuOpen(false)} style={mobileLinkStyle}>./cyber</Link>
          <Link href="/#blog" className="mono" onClick={() => setMenuOpen(false)} style={mobileLinkStyle}>./blog</Link>
          <Link href="/#contact" className="mono" onClick={() => setMenuOpen(false)} style={mobileLinkStyle}>./contact</Link>
        </div>
      )}
    </nav>
  )
}