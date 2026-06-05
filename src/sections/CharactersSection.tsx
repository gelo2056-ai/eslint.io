import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '../components/SectionLabel';
import { GlitchText } from '../components/GlitchText';

gsap.registerPlugin(ScrollTrigger);

const characters = [
  {
    name: 'NIKO',
    role: 'СОЛНЦЕНОСЕЦ / ГЛАВНЫЙ ГЕРОЙ',
    desc: 'Восьмилетний ребёнок, случайно попавший в чужой мир. Несёт в руках единственный оставшийся источник света — лампочку, которая является солнцем. Добрый, любопытный и немного испуганный. Niko обращается к игроку напрямую, просит совета и делится страхами.',
    image: '/char-niko.png',
    speed: -0.5,
  },
  {
    name: 'THE ENTITY',
    role: 'СУЩЕСТВО В МАШИНЕ',
    desc: 'Таинственное сознание, обитающее в компьютерах мира. Пытается манипулировать Niko и игроком, предлагая разрушить солнце. Его истинные намерения остаются загадкой до самого конца.',
    image: '/char-entity.png',
    speed: 0.3,
  },
  {
    name: 'RUE',
    role: 'ХРАНИТЕЛЬНИЦА',
    desc: 'Загадочная фигура, знающая тайны мира и его циклической природы. Помогает Niko понять истинную суть выбора, который предстоит сделать на вершине Башни.',
    image: '/char-rue.png',
    speed: -0.3,
  },
];

export function CharactersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    rowsRef.current.forEach((row, i) => {
      if (!row) return;

      const isReversed = i % 2 !== 0;
      const img = row.querySelector('.char-img');
      const text = row.querySelector('.char-text');

      gsap.fromTo(
        img,
        { x: isReversed ? 60 : -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        text,
        { x: isReversed ? -40 : 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Parallax
      gsap.to(row, {
        y: () => characters[i].speed * 60,
        ease: 'none',
        scrollTrigger: {
          trigger: row,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    });
  }, []);

  return (
    <section
      id="characters"
      ref={sectionRef}
      className="w-full py-[120px] px-6 md:px-12 lg:px-20"
      style={{ background: 'var(--bg-void)' }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <SectionLabel text="ПЕРСОНАЖИ" className="mx-auto" />
          <h2
            className="font-pixel text-txt-primary mt-3"
            style={{
              fontSize: 'clamp(16px, 3vw, 28px)',
              lineHeight: 1.4,
              letterSpacing: '0.06em',
            }}
          >
            ТЕ, КТО ЖДЁТ СВЕТА
          </h2>
        </div>

        {/* Character rows */}
        <div className="space-y-24 md:space-y-32">
          {characters.map((char, i) => {
            const isReversed = i % 2 !== 0;
            return (
              <div
                key={char.name}
                ref={(el) => { rowsRef.current[i] = el; }}
                data-speed={char.speed}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
                  isReversed ? 'md:[direction:rtl]' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`char-img relative flex items-center justify-center ${
                    isReversed ? 'md:[direction:ltr]' : ''
                  }`}
                >
                  <div className="relative max-w-[280px] md:max-w-[320px]">
                    {/* Glitch text decoration */}
                    <div className="absolute -top-6 -left-4 opacity-20 pointer-events-none">
                      <GlitchText
                        text={char.name}
                        className="text-amber/40 text-[10px] md:text-xs"
                      />
                    </div>
                    <img
                      src={char.image}
                      alt={char.name}
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Text */}
                <div
                  className={`char-text ${isReversed ? 'md:[direction:ltr] md:text-right' : ''}`}
                >
                  <span className="section-label">{char.role}</span>
                  <h3
                    className="font-pixel text-txt-primary mt-2"
                    style={{
                      fontSize: 'clamp(16px, 3vw, 28px)',
                      lineHeight: 1.4,
                      letterSpacing: '0.06em',
                    }}
                  >
                    {char.name}
                  </h3>
                  <p className="font-inter text-txt-body text-base leading-relaxed mt-4 max-w-[480px]">
                    {char.desc}
                  </p>
                  <div
                    className="mt-6 h-px bg-[var(--border-subtle)]"
                    style={{ width: 60 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
