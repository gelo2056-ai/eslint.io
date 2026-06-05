import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function LightbulbGlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Check for touch device — disable canvas on mobile
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (isTouchDevice) {
      canvas.style.display = 'none';
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let glowX = window.innerWidth / 2;
    let glowY = window.innerHeight / 2;
    let targetX = glowX;
    let targetY = glowY;

    // Generate noise texture
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = 128;
    noiseCanvas.height = 128;
    const nCtx = noiseCanvas.getContext('2d');
    if (nCtx) {
      const imageData = nCtx.createImageData(128, 128);
      for (let i = 0; i < imageData.data.length; i += 4) {
        const v = Math.random() * 255;
        imageData.data[i] = v;
        imageData.data[i + 1] = v;
        imageData.data[i + 2] = v;
        imageData.data[i + 3] = 255;
      }
      nCtx.putImageData(imageData, 0, 0);
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouse);

    const draw = () => {
      // Lerp glow position
      glowX += (targetX - glowX) * 0.08;
      glowY += (targetY - glowY) * 0.08;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Outer halo
      const g1 = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 400);
      g1.addColorStop(0, 'rgba(255, 160, 30, 0.08)');
      g1.addColorStop(1, 'rgba(255, 160, 30, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mid glow
      const g2 = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 200);
      g2.addColorStop(0, 'rgba(255, 184, 48, 0.25)');
      g2.addColorStop(1, 'rgba(255, 184, 48, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Inner core
      const g3 = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 80);
      g3.addColorStop(0, 'rgba(255, 220, 140, 0.6)');
      g3.addColorStop(1, 'rgba(255, 220, 140, 0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Noise overlay
      const pattern = ctx.createPattern(noiseCanvas, 'repeat');
      if (pattern) {
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.globalAlpha = 0.03;
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }

      // Center filament dot
      ctx.beginPath();
      ctx.arc(glowX, glowY, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 240, 200, 0.9)';
      ctx.fill();

      animId = requestAnimationFrame(draw);
    };

    draw();

    // Scroll fade — fade out canvas over first 200px of scroll
    const scrollFade = gsap.to(container, {
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: '+=200',
        scrub: true,
      },
    });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      scrollFade.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
      />
    </div>
  );
}
