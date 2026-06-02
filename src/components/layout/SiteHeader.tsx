'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, ShieldAlert } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Summary', href: '#summary' },
  { label: 'Problem', href: '#problem' },
  { label: 'Reproduction', href: '#reproduction' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Root Cause', href: '#root-cause' },
  { label: 'Comparison', href: '#comparison' },
  { label: 'Results', href: '#results' },
  { label: 'Challenges', href: '#challenges' },
  { label: 'Demo', href: '#demo' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Technical', href: '#technical' },
  { label: 'Team', href: '#team' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('summary');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map(item => item.href.slice(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? 'rgba(250,250,249,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          transition: 'all 0.2s ease',
        }}
      >
        <div className="container-main" style={{ display: 'flex', alignItems: 'center', height: '56px', gap: '24px' }}>
          {/* Logo */}
          <a
            href="#summary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '28px',
                height: '28px',
                background: 'var(--text-primary)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldAlert size={15} color="#fff" strokeWidth={2.5} />
            </div>
            <span
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              MalCL
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2px',
              flex: 1,
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            {NAV_ITEMS.map(item => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                style={{ whiteSpace: 'nowrap' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Paper badge */}
          <a
            href="https://aaai.org/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              padding: '5px 10px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'border-color 0.15s ease, color 0.15s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = '#C0C4CB';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
            }}
          >
            AAAI 2025 <ChevronRight size={12} />
          </a>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle mobile menu"
            onClick={() => setMobileOpen(v => !v)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              padding: '4px',
            }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: '56px',
            left: 0,
            right: 0,
            zIndex: 99,
            background: 'var(--bg)',
            borderBottom: '1px solid var(--border)',
            padding: '12px 16px',
          }}
        >
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="nav-link"
              style={{ display: 'block', marginBottom: '4px' }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .mobile-menu-btn { display: flex !important; }
          nav { display: none !important; }
        }
      `}</style>
    </>
  );
}
