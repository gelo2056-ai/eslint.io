import { useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

const navLinks = [
  { label: 'ОБ ИГРЕ', href: '#about' },
  { label: 'МИР', href: '#world' },
  { label: 'ПЕРСОНАЖИ', href: '#characters' },
  { label: 'ОСОБЕННОСТИ', href: '#features' },
  { label: 'НАГРАДЫ', href: '#awards' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Entrance animation
    gsap.fromTo(
      '#nav-bar',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.5 }
    );

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback((href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <nav
        id="nav-bar"
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-12 transition-all duration-400 opacity-0 ${
          scrolled
            ? 'bg-[rgba(6,10,20,0.9)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full bg-amber"
            style={{
              boxShadow: '0 0 10px rgba(255, 184, 48, 0.6), 0 0 20px rgba(255, 184, 48, 0.3)',
            }}
          />
          <span className="font-pixel text-amber text-[14px] tracking-[0.12em]">
            ONESHOT
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="font-inter font-medium text-sm text-txt-body uppercase tracking-[0.06em] hover:text-amber transition-colors duration-300 bg-transparent border-none cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <a
            href="https://store.steampowered.com/app/420530/OneShot/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block font-inter font-semibold text-xs text-void uppercase tracking-wider bg-amber px-5 py-2.5 rounded-full hover:bg-txt-primary transition-colors duration-300"
          >
            КУПИТЬ В STEAM
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer"
            aria-label="Menu"
          >
            <span
              className={`w-5 h-px bg-amber transition-transform duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''
              }`}
            />
            <span
              className={`w-5 h-px bg-amber transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-5 h-px bg-amber transition-transform duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-void flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((link, i) => (
          <button
            key={link.href}
            onClick={() => scrollTo(link.href)}
            className="font-pixel text-txt-primary text-xl sm:text-2xl hover:text-amber transition-colors duration-300 bg-transparent border-none cursor-pointer"
            style={{
              transitionDelay: menuOpen ? `${i * 100}ms` : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}
