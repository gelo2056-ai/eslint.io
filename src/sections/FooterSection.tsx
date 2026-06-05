import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      ctaRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative w-full pt-20 pb-10 px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{ background: 'var(--bg-void)' }}
    >
      {/* Ambient glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background:
            'radial-gradient(circle, rgba(255, 184, 48, 0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* CTA area */}
        <div ref={ctaRef} className="text-center opacity-0">
          {/* Lightbulb icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-6 h-6 rounded-full bg-amber"
              style={{
                boxShadow:
                  '0 0 15px rgba(255, 184, 48, 0.5), 0 0 30px rgba(255, 184, 48, 0.3)',
              }}
            />
          </div>

          <h2
            className="font-pixel text-txt-primary"
            style={{
              fontSize: 'clamp(14px, 3vw, 24px)',
              lineHeight: 1.4,
              letterSpacing: '0.06em',
            }}
          >
            СПАСИ МИР. ИЛИ СПАСИ NIKO.
          </h2>

          <p className="font-inter text-txt-body text-base mt-3">
            Ты не можешь сделать и то, и другое. У тебя только один выстрел.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="https://store.steampowered.com/app/420530/OneShot/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-inter font-semibold text-sm text-void uppercase tracking-wider bg-amber px-10 py-3.5 rounded-full hover:bg-txt-primary transition-colors duration-300"
            >
              КУПИТЬ В STEAM
            </a>
            <a
              href="https://www.nintendo.com/store/products/oneshot-world-machine-edition-switch/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-inter font-semibold text-sm text-amber uppercase tracking-wider border border-amber bg-transparent px-10 py-3.5 rounded-full hover:bg-[rgba(255,184,48,0.1)] transition-colors duration-300"
            >
              ВЕРСИЯ ДЛЯ КОНСОЛЕЙ
            </a>
          </div>

          <p className="font-inter text-txt-muted text-xs mt-6">
            Доступно на Windows, macOS, Nintendo Switch, PlayStation 4, Xbox One
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-[var(--border-subtle)] my-16" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <span className="font-inter text-txt-muted text-[11px]">
            © 2016 FUTURE CAT LLC. ONESHOT AND ALL RELATED CHARACTERS ARE
            TRADEMARKS OF FUTURE CAT.
          </span>

          <div className="flex items-center gap-6">
            <a
              href="https://store.steampowered.com/app/420530/OneShot/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter font-medium text-xs text-txt-muted uppercase tracking-[0.06em] hover:text-amber transition-colors duration-300"
            >
              STEAM
            </a>
            <a
              href="https://futurecatgames.itch.io/oneshot"
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter font-medium text-xs text-txt-muted uppercase tracking-[0.06em] hover:text-amber transition-colors duration-300"
            >
              ITCH.IO
            </a>
            <a
              href="https://www.fangamer.com/collections/oneshot"
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter font-medium text-xs text-txt-muted uppercase tracking-[0.06em] hover:text-amber transition-colors duration-300"
            >
              FANGAMER
            </a>
          </div>

          <span className="font-inter text-txt-muted text-[11px]">
            СДЕЛАНО С ♥ ИГРОКАМИ
          </span>
        </div>
      </div>
    </footer>
  );
}
