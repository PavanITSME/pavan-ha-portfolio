import { useEffect, useState } from 'react';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6 transition-all duration-300 ${
            scrolled
              ? 'glass-panel shadow-[0_12px_36px_-16px_rgba(59,130,246,0.4)]'
              : 'bg-[#06070B]/60 backdrop-blur-md border border-white/10'
          }`}
        >
          {/* Brand Signature */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#EF4444] text-xs font-bold tracking-wider text-white shadow-[0_0_20px_rgba(59,130,246,0.45)] transition-transform duration-300 group-hover:scale-105">
              PH
            </span>
            <span className="font-display text-sm font-semibold tracking-wider text-white sm:text-base">
              PAVAN <span className="text-[#3B82F6]">H</span>
              <span className="text-[#EF4444]">A</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#94A3B8] transition-colors duration-200 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden rounded-xl border border-[#3B82F6]/50 bg-[#2563EB]/15 px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:border-[#EF4444] hover:bg-[#EF4444]/20 hover:shadow-[0_0_24px_rgba(239,68,68,0.35)] sm:inline-flex"
            >
              Let&apos;s Connect
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-[#3B82F6]/60 md:hidden"
            >
              {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="glass-panel mt-2 rounded-2xl p-4 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-[#2563EB]/15 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#EF4444]">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
