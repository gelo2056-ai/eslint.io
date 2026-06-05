import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '../components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 98, suffix: '%', label: 'ПОЗИТИВНЫХ ОТЗЫВОВ НА STEAM' },
  { value: 10, suffix: '/10', label: 'СРЕДНЯЯ ОЦЕНКА' },
  { value: 2017, suffix: '', label: 'NOMINEE GOLDEN JOYSTICK' },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Left column entrance
    gsap.fromTo(
      leftRef.current,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Right column entrance
    gsap.fromTo(
      rightRef.current,
      { x: 40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Stats counter animation
    const statEls = statsRef.current?.querySelectorAll('.stat-value');
    statEls?.forEach((el, i) => {
      const stat = stats[i];
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.value,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          (el as HTMLElement).textContent =
            Math.round(obj.val) + stat.suffix;
        },
      });
    });

    // Parallax on image
    const img = rightRef.current?.querySelector('img');
    if (img) {
      gsap.to(img, {
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full py-[120px] md:py-[120px] px-6 md:px-12 lg:px-20"
      style={{ background: 'var(--bg-void)' }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-start">
        {/* Left column — text */}
        <div ref={leftRef} className="opacity-0">
          <SectionLabel text="ОБ ИГРЕ" />

          <h2
            className="font-pixel text-txt-primary mt-2"
            style={{
              fontSize: 'clamp(16px, 3vw, 28px)',
              lineHeight: 1.4,
              letterSpacing: '0.06em',
            }}
          >
            МИР, КОТОРЫЙ ЗНАЕТ О ТВОЁМ СУЩЕСТВОВАНИИ
          </h2>

          <div className="mt-8 space-y-6">
            <p className="font-inter text-txt-body text-base leading-relaxed">
              OneShot — это сюрреалистический пазл-адвенчур, в котором ты — не
              персонаж. Ты — Бог. А Niko, котоподобный ребёнок из другого мира,
              — твой проводник через мир, умирающий без солнца.
            </p>
            <p className="font-inter text-txt-body text-base leading-relaxed">
              Игра разрушает четвёртую стену: головоломки требуют выходить за
              пределы игрового окна — искать пароли в файлах, менять обои
              рабочего стола, двигать окно игры. Мир напрямую обращается к
              тебе.
            </p>
            <p className="font-inter text-txt-body text-base leading-relaxed">
              Ты не можешь сохраниться. У тебя есть только один выстрел. Каждое
              решение имеет вес, потому что последствия реальны — и
              необратимы.
            </p>
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="mt-10 flex flex-wrap items-center gap-4 md:gap-6"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-6">
                <div className="flex flex-col">
                  <span className="stat-value font-pixel text-amber text-lg">
                    0{stat.suffix}
                  </span>
                  <span className="font-inter text-txt-muted text-xs mt-1 max-w-[140px]">
                    {stat.label}
                  </span>
                </div>
                {i < stats.length - 1 && (
                  <span className="text-txt-muted/30 text-xl">|</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right column — image */}
        <div
          ref={rightRef}
          className="relative overflow-hidden rounded opacity-0"
          style={{
            boxShadow:
              '0 0 40px rgba(255, 184, 48, 0.15), inset 0 0 0 1px var(--border-subtle)',
          }}
        >
          <img
            src="/about-niko.jpg"
            alt="Niko держит светящуюся лампочку — солнце мира OneShot"
            className="w-full h-auto scale-110"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
