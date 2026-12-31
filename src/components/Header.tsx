import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ARTIST } from '../data/artistData';

const NAV_LINKS = [
  { label: 'Music', href: '#music' },
  { label: 'Tour', href: '#tour' },
  { label: 'Press Kit', href: '#epk' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-white/10 bg-[#08080a]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#08080a]/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#f4f3ef] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080a]"
        >
          {ARTIST.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#b4b4bc]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#f4f3ef] hover:underline hover:underline-offset-8 hover:decoration-[#e5a044]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#e5a044] px-4 py-2 text-xs font-semibold text-[#08080a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#f1b868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f3ef] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080a]"
          >
            Book / EPK
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#f4f3ef] md:hidden hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#0b0b0f] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#e4e4e7] transition-colors hover:bg-white/5 hover:text-[#f4f3ef]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e5a044] px-4 py-2.5 text-sm font-semibold text-[#08080a] transition-colors hover:bg-[#f1b868]"
            >
              Book / EPK
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
