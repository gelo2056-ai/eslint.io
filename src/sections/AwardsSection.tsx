import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const awards = [
  { icon: '★', label: '98% ПОЗИТИВНЫХ ОТЗЫВОВ STEAM' },
  { icon: '10', label: '10/10 СРЕДНЯЯ ОЦЕНКА' },
  { icon: 'GJ', label: 'NOMINEE GOLDEN JOYSTICK 2017' },
];

export function AwardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      quoteRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );

    const badges = badgesRef.current?.querySelectorAll('.award-badge');
    if (badges) {
      gsap.fromTo(
        badges,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: badgesRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="awards"
      ref={sectionRef}
      className="w-full pt-[120px] pb-16 px-6 md:px-12 lg:px-20"
      style={{ background: 'var(--bg-void)' }}
    >
      {/* Divider */}
      <div className="max-w-[1200px] mx-auto">
        <div className="h-px bg-[var(--border-subtle)] mb-20" />
      </div>

      <div className="max-w-[800px] mx-auto text-center">
        {/* Quote */}
        <div ref={quoteRef} className="relative opacity-0">
          {/* Decorative quote mark */}
          <span
            className="font-pixel text-amber absolute -top-4 -left-2 md:left-0 select-none pointer-events-none"
            style={{
              fontSize: 'clamp(60px, 10vw, 120px)',
              opacity: 0.1,
              lineHeight: 1,
            }}
          >
            "
          </span>

          <blockquote
            className="font-inter text-txt-primary italic leading-relaxed relative z-10"
            style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', lineHeight: 1.6 }}
          >
            OneShot — это не просто игра. Это опыт, который заставляет тебя
            задуматься о твоей роли как игрока, о связи между виртуальным и
            реальным, и о том, что значит нести ответственность за чужую жизнь.
          </blockquote>

          <cite className="font-inter font-medium text-sm text-txt-muted not-italic mt-6 block">
            — Рецензия Steam, 23,000+ отзывов
          </cite>
        </div>

        {/* Awards */}
        <div
          ref={badgesRef}
          className="flex flex-wrap justify-center gap-8 md:gap-12 mt-16"
        >
          {awards.map((award) => (
            <div
              key={award.label}
              className="award-badge flex flex-col items-center gap-3 opacity-0"
            >
              <div
                className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center bg-deep border-2 border-amber-dim"
              >
                <span className="font-pixel text-amber text-lg md:text-2xl">
                  {award.icon}
                </span>
              </div>
              <span className="font-inter font-medium text-[11px] text-txt-muted uppercase text-center max-w-[120px] leading-tight">
                {award.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
