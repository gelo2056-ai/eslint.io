import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { LightbulbGlowCanvas } from '../components/LightbulbGlowCanvas';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for fonts to load before starting animations
    document.fonts.ready.then(() => {
      const tl = gsap.timeline();

      // Eyebrow label
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        0.3
      );

      // Main title — character by character
      if (titleRef.current) {
        const text = titleRef.current.textContent || '';
        titleRef.current.innerHTML = '';
        const chars = text.split('').map((char) => {
          const span = document.createElement('span');
          span.textContent = char;
          span.style.display = 'inline-block';
          span.style.opacity = '0';
          titleRef.current!.appendChild(span);
          return span;
        });

        tl.to(
          chars,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: 'power3.out',
          },
          0.6
        );
        // Set initial state
        chars.forEach((c) => gsap.set(c, { y: 30 }));
      }

      // Subtitle
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        1.0
      );

      // Tagline — word by word cinematic reveal
      if (taglineRef.current) {
        const words = taglineRef.current.textContent?.split(' ') || [];
        taglineRef.current.innerHTML = words
          .map(
            (w) =>
              `<span style="opacity:0;display:inline-block;transform:translateY(8px);filter:blur(4px);">${w}</span>`
          )
          .join(' ');

        const spans = taglineRef.current.querySelectorAll('span');
        tl.to(
          spans,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
          },
          1.4
        );
      }

      // CTA button
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        2.0
      );

      // Scroll indicator
      tl.fromTo(
        scrollIndRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' },
        2.5
      );
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg-void)' }}
    >
      {/* Canvas glow */}
      <LightbulbGlowCanvas />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl">
        {/* Eyebrow */}
        <span
          ref={eyebrowRef}
          className="font-inter font-medium text-xs text-txt-muted uppercase tracking-[0.2em] mb-6 opacity-0"
        >
          FUTURE CAT · 2016
        </span>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="font-pixel text-txt-primary tracking-[0.08em]"
          style={{ fontSize: 'clamp(28px, 5vw, 64px)', lineHeight: 1.3 }}
        >
          ONESHOT
        </h1>

        {/* Subtitle */}
        <h2
          ref={subtitleRef}
          className="font-pixel text-amber tracking-[0.06em] mt-4 opacity-0"
          style={{ fontSize: 'clamp(14px, 2.5vw, 24px)', lineHeight: 1.4 }}
        >
          У ТЕБЯ ТОЛЬКО ОДИН ШАНС
        </h2>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-inter text-txt-body mt-10 max-w-[600px] opacity-0"
          style={{
            fontSize: 'clamp(14px, 2vw, 18px)',
            lineHeight: 1.7,
          }}
        >
          Проведи ребёнка по умирающему миру, чтобы вернуть его давно погасшее
          солнце. Мир знает о твоём существовании. Последствия реальны.
        </p>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-10 inline-block font-inter font-semibold text-sm text-amber uppercase tracking-[0.08em] px-10 py-3.5 rounded-full border border-amber bg-transparent hover:bg-amber hover:text-void transition-all duration-400 opacity-0"
          style={{ boxShadow: '0 0 30px rgba(255, 184, 48, 0.2)' }}
        >
          НАЧАТЬ ПУТЕШЕСТВИЕ
        </a>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollIndRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0">
        <div className="relative w-px h-10 bg-txt-muted/50">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber"
            style={{ animation: 'scroll-dot 2s ease-in-out infinite' }}
          />
        </div>
        <span className="font-inter font-medium text-[10px] text-txt-muted uppercase tracking-widest">
          ЛИСТАЙ ВНИЗ
        </span>
      </div>

      {/* Static fallback glow for touch devices */}
      <div
        className="absolute inset-0 pointer-events-none lg:hidden"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 184, 48, 0.15) 0%, rgba(255, 160, 30, 0.05) 30%, transparent 60%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
}
