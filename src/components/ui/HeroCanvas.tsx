"use client";

import { useEffect, useRef, useCallback } from "react";

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const scrollRef = useRef(0);
  const animationRef = useRef<number>(0);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles in a mandala-like formation
    const PARTICLE_COUNT = 700;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    interface Particle {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      size: number;
      angle: number;
      radius: number;
      speed: number;
      opacity: number;
    }

    const particles: Particle[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (Math.PI * 2 * i) / PARTICLE_COUNT + Math.random() * 0.5;
      const radius = 50 + Math.random() * Math.min(centerX, centerY) * 0.8;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      particles.push({
        baseX: x,
        baseY: y,
        x,
        y,
        size: 1 + Math.random() * 1.5,
        angle,
        radius,
        speed: 0.0002 + Math.random() * 0.0004,
        opacity: 0.3 + Math.random() * 0.7,
      });
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Fade with scroll
      const scrollAlpha = Math.max(
        0,
        1 - scrollRef.current / (canvas.height * 0.8),
      );
      ctx.globalAlpha = scrollAlpha;

      const currentCenterX = canvas.width / 2;
      const currentCenterY = canvas.height / 2;

      time += 0.01;

      for (const p of particles) {
        // Slow rotation
        p.angle += p.speed;
        p.baseX = currentCenterX + Math.cos(p.angle) * p.radius;
        p.baseY = currentCenterY + Math.sin(p.angle) * p.radius;

        // Mouse repulsion
        const dx = p.baseX - mouseRef.current.x;
        const dy = p.baseY - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repelRadius = 80;

        if (dist < repelRadius && dist > 0) {
          const force = (repelRadius - dist) / repelRadius;
          p.x = p.baseX + (dx / dist) * force * 30;
          p.y = p.baseY + (dy / dist) * force * 30;
        } else {
          p.x += (p.baseX - p.x) * 0.05;
          p.y += (p.baseY - p.y) * 0.05;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 160, 23, ${p.opacity * 0.6})`;
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  useEffect(() => {
    // Only show canvas on desktop
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    let cleanup: (() => void) | undefined;

    if (mediaQuery.matches) {
      cleanup = initCanvas();
    }

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        cleanup = initCanvas();
      } else if (cleanup) {
        cleanup();
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      if (cleanup) cleanup();
    };
  }, [initCanvas]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 hidden lg:block pointer-events-none"
      />
      {/* Mobile fallback: animated lotus SVG */}
      <div className="absolute inset-0 lg:hidden overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 200 200"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.08] animate-[mandala-spin_60s_linear_infinite]"
          fill="none"
          stroke="#D4A017"
          strokeWidth="0.5"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="100"
              rx="30"
              ry="80"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}

          <circle cx="100" cy="100" r="25" fill="#D4A017" fillOpacity="0.1" />
        </svg>
      </div>
    </>
  );
}
