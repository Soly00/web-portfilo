import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  color: string;
  alpha: number;
  baseAlpha: number;
  phase: number;
}

export const HolographicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isActive: false });
  const scrollRef = useRef({ lastY: 0, speed: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track real resized container or window
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: entryWidth, height: entryHeight } = entry.contentRect;
        width = canvas.width = entryWidth || window.innerWidth;
        height = canvas.height = entryHeight || window.innerHeight;
        initParticles();
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Initialize premium high-performance particles
    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(120, Math.floor((width * height) / 10000));
      
      const colors = [
        "rgba(6, 182, 212,",  // cyan
        "rgba(168, 85, 247,", // purple
        "rgba(99, 102, 241,", // indigo
      ];

      for (let i = 0; i < particleCount; i++) {
        const baseSize = Math.random() * 2 + 0.8;
        const baseAlpha = Math.random() * 0.45 + 0.15;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.6) * 0.45 - 0.1, // general drift upward
          size: baseSize,
          baseSize,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: baseAlpha,
          baseAlpha,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.isActive = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isActive = false;
    };

    // Track scroll velocity
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - scrollRef.current.lastY;
      scrollRef.current.speed = Math.min(Math.max(diff * 0.1, -12), 12);
      scrollRef.current.lastY = currentScrollY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    initParticles();

    // Smooth animation tick loop
    let lastTime = 0;
    const animate = (time: number) => {
      animationId = requestAnimationFrame(animate);

      const delta = lastTime ? (time - lastTime) / 16.666 : 1;
      lastTime = time;

      // Soft clear of screen to leave trailing glow vectors (hologram lens effect)
      ctx.fillStyle = "rgba(10, 10, 20, 0.22)";
      ctx.fillRect(0, 0, width, height);

      // Interpolate mouse movement with elegant easing (inertia trailing effect)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08 * delta;
      mouse.y += (mouse.targetY - mouse.y) * 0.08 * delta;

      // Decay scroll speed over time smoothly
      const scroll = scrollRef.current;
      scroll.speed *= Math.pow(0.92, delta);

      // Render futuristic cyber-grid background coordinates subtly
      ctx.strokeStyle = "rgba(6, 182, 212, 0.015)";
      ctx.lineWidth = 1;
      const gridSize = 120;
      
      // Horizontal lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      // Vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw particle linkage lines (Neural Hub style connections)
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect particles within link range
          if (dist < 110) {
            const alphaVal = (1 - dist / 110) * 0.065 * p1.alpha * p2.alpha;
            ctx.strokeStyle = `rgba(6, 182, 212, ${alphaVal})`;
            ctx.lineWidth = 0.55;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Update & Draw each high-tech particle
      const scrollDrift = scroll.speed * 1.5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Animate pulse phase for dynamic glowing swell
        p.phase += 0.02 * delta;
        p.alpha = p.baseAlpha + Math.sin(p.phase) * 0.12;
        p.size = p.baseSize + Math.sin(p.phase * 0.8) * 0.25;

        // Apply interactive mouse force
        if (mouse.isActive) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const MathDist = Math.sqrt(dx * dx + dy * dy);
          
          if (MathDist < 250) {
            // Magnetic force pushing particles subtly away or pulling depending on distance
            const force = (250 - MathDist) / 250;
            // Introduce subtle swirl around mouse
            const angle = Math.atan2(dy, dx) + (Math.PI / 2) * 0.04;
            p.x += Math.cos(angle) * force * 1.8 * delta;
            p.y += Math.sin(angle) * force * 1.8 * delta;
          }
        }

        // Float / Drift mechanics (accelerated by scroll velocity)
        p.y += (p.vy - scrollDrift) * delta;
        p.x += p.vx * delta;

        // Soft screen wrapping
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        } else if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }

        if (p.x < -10) {
          p.x = width + 10;
        } else if (p.x > width + 10) {
          p.x = -10;
        }

        // Draw glowing gradient particle circle
        ctx.beginPath();
        const radGrd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        radGrd.addColorStop(0, `${p.color}${p.alpha})`);
        radGrd.addColorStop(1, `${p.color}0)`);
        
        ctx.fillStyle = radGrd;
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: "screen", opacity: 0.95 }}
      id="holographic_ambient_particles"
    />
  );
};
