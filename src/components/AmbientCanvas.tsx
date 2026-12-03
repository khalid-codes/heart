import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  intensify?: boolean;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  kind: 'gold' | 'rose';
}

export function AmbientCanvas({ intensify = false }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = intensify ? 44 : 26;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: i % 5 === 0 ? 2.4 : 1.1 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.12 + Math.random() * 0.25),
      alpha: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      kind: i % 4 === 0 ? 'rose' : 'gold',
    }));

    let tick = 0;
    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.12;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(tick * 1.8 + p.phase);
        const a = p.alpha * twinkle * (intensify ? 1.15 : 0.85);

        ctx.beginPath();
        if (p.kind === 'gold') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
          grad.addColorStop(0, `rgba(245, 211, 158, ${a})`);
          grad.addColorStop(1, 'rgba(245, 211, 158, 0)');
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Soft floating rose petal speck
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(tick * 0.4 + p.phase);
          ctx.fillStyle = `rgba(196, 92, 112, ${a * 0.75})`;
          ctx.ellipse(0, 0, p.r * 1.9, p.r * 1.0, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [intensify]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
