import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '../components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'ЧЕТВЁРТАЯ СТЕНА',
    desc: 'Персонажи знают о твоём существовании. Niko зовёт тебя по имени. Игра посылает сообщения через системные уведомления. Ты — часть истории, а не просто наблюдатель.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="8" y="8" width="32" height="32" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M8 16L16 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M40 16L32 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="8" x2="24" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
    ),
  },
  {
    title: 'ГОЛОВОЛОМКИ ВНЕ ИГРЫ',
    desc: 'Ищи пароли в файлах на компьютере. Меняй обои рабочего стола. Двигай окно игры, чтобы найти скрытые подсказки. Границы между игрой и реальностью стёрты.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M6 12C6 10.8954 6.89543 10 8 10H40C41.1046 10 42 10.8954 42 12V36C42 37.1046 41.1046 38 40 38H8C6.89543 38 6 37.1046 6 36V12Z" stroke="currentColor" strokeWidth="2" />
        <path d="M6 18H42" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="28" r="5" stroke="currentColor" strokeWidth="2" />
        <line x1="22" y1="24" x2="28" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'ОДИН ШАНС',
    desc: 'Нет системы сохранений. Нет второй попытки. Каждое решение необратимо, как и в реальной жизни. Это создаёт эмоциональную связь, которую не даст ни одна другая игра.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 8C15.163 8 8 15.163 8 24s7.163 16 16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 40c8.837 0 16-7.163 16-16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
        <path d="M24 16v8l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="36" y1="12" x2="44" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="44" y1="12" x2="36" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'ВЫБОР С ЗНАЧЕНИЕМ',
    desc: 'Верни солнце — и спаси мир, но оставь Niko навсегда. Разрушь солнце — отправь Niko домой, но обреки мир на тьму. У тебя только один выстрел.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 6L24 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 18L24 30L40 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="30" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll('.feature-card');
    if (!cards) return;

    gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="w-full py-[120px] px-6 md:px-12 lg:px-20"
      style={{ background: 'var(--bg-deep)' }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel text="ОСОБЕННОСТИ" className="mx-auto" />
          <h2
            className="font-pixel text-txt-primary mt-3"
            style={{
              fontSize: 'clamp(16px, 3vw, 28px)',
              lineHeight: 1.4,
              letterSpacing: '0.06em',
            }}
          >
            ИГРА, КОТОРАЯ ВЫХОДИТ ЗА ЭКРАН
          </h2>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="feature-card group p-8 rounded bg-void border border-[var(--border-subtle)] hover:border-amber-dim hover:-translate-y-1 transition-all duration-400"
              style={{
                boxShadow: 'none',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  '0 8px 32px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <div className="text-amber">{feature.icon}</div>
              <h3
                className="font-pixel text-txt-primary mt-6"
                style={{
                  fontSize: 'clamp(11px, 1.4vw, 16px)',
                  lineHeight: 1.5,
                  letterSpacing: '0.04em',
                }}
              >
                {feature.title}
              </h3>
              <p className="font-inter text-txt-body text-base leading-relaxed mt-3">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
