import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '../components/SectionLabel';

gsap.registerPlugin(ScrollTrigger);

const locations = [
  {
    name: 'ПУСТОШЬ',
    desc: 'Промышленная пустошь, где ржавые роботы ждут возвращения света. Здесь начинается путешествие.',
    image: '/loc-barrens.jpg',
  },
  {
    name: 'ДОЛИНА',
    desc: 'Живой лес, где последние растения тянутся к умирающему небу. Здесь живут те, кто ещё помнит солнце.',
    image: '/loc-glen.jpg',
  },
  {
    name: 'ПРИБЕЖИЩЕ',
    desc: 'Последний город, построенный вокруг Башни. Конечная точка — и место самого трудного выбора.',
    image: '/loc-refuge.jpg',
  },
];

export function WorldSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll('.loc-card');
    if (!cards) return;

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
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
      id="world"
      ref={sectionRef}
      className="w-full py-[120px] px-6 md:px-12 lg:px-20"
      style={{ background: 'var(--bg-deep)' }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel text="МИР" className="mx-auto" />
          <h2
            className="font-pixel text-txt-primary mt-3"
            style={{
              fontSize: 'clamp(16px, 3vw, 28px)',
              lineHeight: 1.4,
              letterSpacing: '0.06em',
            }}
          >
            ТРИ ОБЛАСТИ. ОДНА НАДЕЖДА.
          </h2>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {locations.map((loc) => (
            <div
              key={loc.name}
              className="loc-card group relative overflow-hidden rounded border border-[var(--border-subtle)] hover:border-amber-dim transition-colors duration-500 cursor-default"
              style={{ aspectRatio: '16/10' }}
            >
              {/* Image */}
              <img
                src={loc.image}
                alt={loc.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(6,10,20,0.95) 0%, rgba(6,10,20,0.3) 50%, rgba(6,10,20,0.1) 100%)',
                }}
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 p-6">
                <h3
                  className="font-pixel text-txt-primary"
                  style={{
                    fontSize: 'clamp(12px, 1.5vw, 16px)',
                    letterSpacing: '0.04em',
                    lineHeight: 1.5,
                  }}
                >
                  {loc.name}
                </h3>
                <p className="font-inter text-txt-body text-sm leading-relaxed mt-2 max-w-[280px]">
                  {loc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
