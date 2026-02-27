import React, { useEffect, useRef } from 'react';
import '../styles/AnimatedBackground.css';

/**
 * AnimatedBackground
 *
 * Renders a full-screen canvas behind everything with:
 * - A grid of small dots that gently pulse in opacity
 * - ~60 slow-drifting particles connected by faint lines when close
 * - A subtle radial vignette overlay
 * - Zero libraries — pure vanilla canvas API
 *
 * Aesthetic: deep charcoal (#0d0d0f), very low contrast —
 * sophisticated, like a Bloomberg terminal or Linear's dark mode.
 */
function AnimatedBackground() {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');

    // ── Resize ──────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Dot grid ────────────────────────────────────────
    // A static grid of tiny dots that pulse slowly
    const GRID_SPACING = 48;
    const dots = [];
    const buildGrid = () => {
      dots.length = 0;
      const cols = Math.ceil(window.innerWidth  / GRID_SPACING) + 1;
      const rows = Math.ceil(window.innerHeight / GRID_SPACING) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            x:     c * GRID_SPACING,
            y:     r * GRID_SPACING,
            phase: Math.random() * Math.PI * 2, // random start phase
            speed: 0.003 + Math.random() * 0.004,
          });
        }
      }
    };
    buildGrid();
    window.addEventListener('resize', buildGrid);

    // ── Floating particles ───────────────────────────────
    const PARTICLE_COUNT = 55;
    const CONNECT_DIST   = 140;

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:   Math.random() * window.innerWidth,
      y:   Math.random() * window.innerHeight,
      vx:  (Math.random() - 0.5) * 0.35,
      vy:  (Math.random() - 0.5) * 0.35,
      r:   1 + Math.random() * 1.2,
      alpha: 0.3 + Math.random() * 0.4,
    }));

    // ── Animation loop ───────────────────────────────────
    let t = 0;
    const draw = () => {
      t += 1;
      const W = canvas.width;
      const H = canvas.height;

      // Clear
      ctx.clearRect(0, 0, W, H);

      // ── 1. Dot grid ──────────────────────────────────
      dots.forEach(d => {
        const pulse = 0.04 + 0.04 * Math.sin(d.phase + t * d.speed);
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${pulse})`;
        ctx.fill();
      });

      // ── 2. Particle movement ─────────────────────────
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        // Wrap around edges
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
      });

      // ── 3. Connection lines ───────────────────────────
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(120,140,255,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // ── 4. Particle dots ─────────────────────────────
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140,160,255,${p.alpha})`;
        ctx.fill();
      });

      // ── 5. Radial vignette (top + bottom) ────────────
      const topGrad = ctx.createLinearGradient(0, 0, 0, H * 0.25);
      topGrad.addColorStop(0,   'rgba(13,13,15,0.7)');
      topGrad.addColorStop(1,   'rgba(13,13,15,0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, W, H * 0.25);

      const btmGrad = ctx.createLinearGradient(0, H * 0.75, 0, H);
      btmGrad.addColorStop(0,   'rgba(13,13,15,0)');
      btmGrad.addColorStop(1,   'rgba(13,13,15,0.7)');
      ctx.fillStyle = btmGrad;
      ctx.fillRect(0, H * 0.75, W, H * 0.25);

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('resize', buildGrid);
    };
  }, []);

  return <canvas ref={canvasRef} className="animated-bg" aria-hidden="true" />;
}

export default AnimatedBackground;
