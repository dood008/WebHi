import { useEffect, useRef, useCallback } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  angle: number;
  active: boolean;
  life: number;
}

const STAR_COLORS = [
  "255, 255, 255",
  "167, 243, 208",
  "196, 181, 253",
  "147, 197, 253",
];

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const timeRef = useRef(0);
  const animationRef = useRef<number>(0);

  const initStars = useCallback((width: number, height: number) => {
    // Reduced star count for better performance
    const count = Math.min(Math.floor((width * height) / 14000), 150);
    starsRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.6 + 0.2,
      speed: Math.random() * 0.08 + 0.01,
      opacity: Math.random() * 0.6 + 0.1,
      twinkleSpeed: Math.random() * 0.015 + 0.004,
      twinkleOffset: Math.random() * Math.PI * 2,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let resizeTimer: ReturnType<typeof setTimeout>;
    const resize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const dpr = Math.min(window.devicePixelRatio, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.scale(dpr, dpr);
        initStars(window.innerWidth, window.innerHeight);
      }, 100);
    };

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const spawnShootingStar = () => {
      if (Math.random() > 0.003) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      shootingStarsRef.current.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.4,
        length: Math.random() * 70 + 30,
        speed: Math.random() * 7 + 4,
        opacity: 1,
        angle: (Math.random() * 30 + 15) * (Math.PI / 180),
        active: true,
        life: 1,
      });
    };

    const draw = () => {
      timeRef.current += 0.016;
      const t = timeRef.current;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.clearRect(0, 0, w, h);

      // Draw stars with parallax and twinkling
      for (const star of starsRef.current) {
        const parallaxX = (mx - w / 2) * star.size * 0.006;
        const parallaxY = (my - h / 2) * star.size * 0.006;

        const twinkle =
          Math.sin(t * star.twinkleSpeed * 60 + star.twinkleOffset) * 0.35 + 0.65;
        const alpha = star.opacity * twinkle;

        const drawX = star.x + parallaxX;
        const drawY = star.y + parallaxY;

        ctx.beginPath();
        ctx.arc(drawX, drawY, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${alpha})`;
        ctx.fill();

        // Glow only on larger stars
        if (star.size > 1.3) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.color}, ${alpha * 0.05})`;
          ctx.fill();
        }

        // Slow drift
        star.y += star.speed;
        if (star.y > h + 5) {
          star.y = -5;
          star.x = Math.random() * w;
        }
      }

      // Shooting stars
      spawnShootingStar();
      for (const ss of shootingStarsRef.current) {
        if (!ss.active) continue;

        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.life -= 0.014;
        ss.opacity = ss.life * ss.life;

        if (ss.life <= 0 || ss.x > w || ss.y > h) {
          ss.active = false;
          continue;
        }

        const tailX = ss.x - Math.cos(ss.angle) * ss.length;
        const tailY = ss.y - Math.sin(ss.angle) * ss.length;

        const gradient = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
        gradient.addColorStop(0, "rgba(255, 255, 255, 0)");
        gradient.addColorStop(0.6, `rgba(167, 243, 208, ${ss.opacity * 0.25})`);
        gradient.addColorStop(1, `rgba(167, 243, 208, ${ss.opacity * 0.7})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Head glow
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 243, 208, ${ss.opacity * 0.8})`;
        ctx.fill();

        // Outer glow
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 243, 208, ${ss.opacity * 0.12})`;
        ctx.fill();
      }

      shootingStarsRef.current = shootingStarsRef.current.filter((ss) => ss.active);
      animationRef.current = requestAnimationFrame(draw);
    };

    // Initial setup without debounce
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.scale(dpr, dpr);
    initStars(window.innerWidth, window.innerHeight);

    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouse, { passive: true });

    return () => {
      cancelAnimationFrame(animationRef.current);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, [initStars]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
