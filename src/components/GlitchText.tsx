import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => {
        el.classList.add('glitch-active');
        setTimeout(() => {
          el.classList.remove('glitch-active');
        }, 1500);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <span
      ref={ref}
      className={`glitch-text font-pixel ${className}`}
      data-text={text}
    >
      {text}
    </span>
  );
}
