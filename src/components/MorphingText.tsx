import React, { useEffect, useRef, useState } from 'react';

/* ─────────────────────────────────────────────────────────────
   MorphingText – CONTINUOUS LOOP (5 seconds)
   raining water dots → morph to complete text → read pause → loop
   ────────────────────────────────────────────────────────────── */

interface Particle {
  x: number;
  y: number;
  tx: number; // Target text position X
  ty: number; // Target text position Y
  ox: number; // Origin position (locked when morph starts)
  oy: number; 
  rx: number; // Rain x coordinate
  ry: number; // Rain y coordinate (base)
  vy: number; // Rain velocity
  length: number; // Rain drop stretch length
  size: number;
  alpha: number;
  colorT: number; // 0 = cyan, 1 = white
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const CYAN  = { r: 0,   g: 255, b: 255 };   // pure bright cyan
const WHITE = { r: 255, g: 255, b: 255 };   // pure white

function toCSS(r: number, g: number, b: number, a = 1) {
  return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a.toFixed(3)})`;
}

function buildTextPoints(W: number, H: number, count: number) {
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const ctx = off.getContext('2d')!;

  const fs1 = Math.round(W * 0.055);
  const fs2 = Math.round(W * 0.038);
  
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';

  ctx.font = `700 ${fs1}px 'Inter', sans-serif`;
  ctx.fillText('Hi, I’m Sumit Kumar —', W/2, H/2 - fs1 * 1.5);
  
  ctx.font = `500 ${fs2}px 'Inter', sans-serif`;
  ctx.fillText('a Full Stack Developer and AI Engineer', W/2, H/2);
  ctx.fillText('building intelligent, scalable digital experiences.', W/2, H/2 + fs2 * 1.5);

  const img = ctx.getImageData(0, 0, W, H);
  const raw: { x: number; y: number }[] = [];
  const step = 3;
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      if (img.data[(y * W + x) * 4 + 3] > 128) {
        raw.push({ x, y });
      }
    }
  }

  // Shuffle
  for (let i = raw.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [raw[i], raw[j]] = [raw[j], raw[i]];
  }

  // Ensure enough points
  while (raw.length < count) {
    const p = raw[Math.floor(Math.random() * raw.length)];
    raw.push({ x: p.x + (Math.random() - .5) * step, y: p.y + (Math.random() - .5) * step });
  }

  return raw.slice(0, count);
}

const PARTICLE_COUNT = 5500; // Increased for denser, more visible text
const CYCLE_DURATION = 6.0; // 6 seconds total

// Timings mapping relative to 6 seconds
const T = {
  morphEnd: 2.0,       // Morph safely finishes at 2.0s
  dissolveStart: 4.5,  // Hold readable text until 4.5s
  cycle: CYCLE_DURATION
};

export const MorphingText = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const cycleCountRef = useRef(0);
  const particles = useRef<Particle[]>([]);
  const textPts = useRef<{ x: number; y: number }[]>([]);
  const phaseRef = useRef<'morph' | 'pause' | 'dissolve'>('morph');
  
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const W = canvas.width;
    const H = canvas.height;

    // High resolution canvas to get detailed points
    textPts.current = buildTextPoints(W, H, PARTICLE_COUNT);

    function initCycle() {
      setTextVisible(false);
      const newParticles: Particle[] = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Random scattered positions instead of rain
        const spreadX = (Math.random() - 0.5) * W * 1.5;
        const spreadY = (Math.random() - 0.5) * H * 1.5;
        const rx = W / 2 + spreadX;
        const ry = H / 2 + spreadY; 
        
        newParticles.push({
          x: rx, y: ry,
          ox: rx, oy: ry,
          rx: rx, ry: ry,
          tx: textPts.current[i].x,
          ty: textPts.current[i].y,
          vy: Math.random() * H * 0.15 + H * 0.05, // random disperse velocity for later
          length: 0,
          size: Math.random() * 1.8 + 0.8,  // larger dots → more visible
          alpha: 0,
          colorT: Math.random() // Cyan mixed with white
        });
      }
      particles.current = newParticles;
      phaseRef.current = 'morph';
      startRef.current = 0; // Trigger reset
    }

    initCycle();

    function draw(ts: number) {
      if (!startRef.current) startRef.current = ts;
      let elapsed = (ts - startRef.current) / 1000;

      // Ensure stable loop boundary
      if (elapsed >= T.cycle) {
        cycleCountRef.current++;
        initCycle();
        startRef.current = ts;
        elapsed = 0;
      }

      ctx.clearRect(0, 0, W, H);
      const ps = particles.current;

      /* === 1. MORPH TO TEXT (SCATTERED TO TEXT) === */
      if (elapsed < T.morphEnd) {
        if (phaseRef.current !== 'morph') phaseRef.current = 'morph';

        const rawTime = elapsed / T.morphEnd;
        const t = easeInOutCubic(Math.min(rawTime, 1));
        
        // Quick fade in during first 0.3s of the morph – full opacity quickly
        const fadeAlpha = Math.min(elapsed / 0.3, 1) * 1.0; 

        ps.forEach(p => {
          p.x = lerp(p.ox, p.tx, t);
          p.y = lerp(p.oy, p.ty, t);
          p.alpha = Math.min(lerp(fadeAlpha, 1.0, t), 1.0);
          p.colorT = lerp(0, 1, t); // Morph to white gradually
        });
      }

      /* === 2. PAUSE / HOLD TEXT === */
      else if (elapsed < T.dissolveStart) {
        if (phaseRef.current === 'morph') {
          phaseRef.current = 'pause';
        }
        
        ps.forEach(p => {
          p.x = p.tx;
          p.y = p.ty;
          p.alpha = 1;
          p.colorT = 1;
        });
      }

      /* === 3. DISSOLVE / DISPERSE === */
      else {
        if (phaseRef.current === 'pause') {
          phaseRef.current = 'dissolve';
          // Save current text position as the origin for dispersing
          ps.forEach(p => { p.ox = p.x; p.oy = p.y; });
        }
        
        const rawTime = (elapsed - T.dissolveStart) / (T.cycle - T.dissolveStart);
        const fade = 1 - Math.min(rawTime, 1);
        
        ps.forEach(p => {
          p.alpha = fade;
          // Apply a gentle downward fall and subtle scatter simulating dispersion
          p.y += p.vy * 0.05 * (1 - fade); 
          p.x += (p.ox > W / 2 ? 1 : -1) * p.vy * 0.02 * (1 - fade); 
        });
      }

      // Render Particles
      ps.forEach(p => {
        if (p.alpha <= 0) return;
        
        ctx.fillStyle = toCSS(
          lerp(CYAN.r, WHITE.r, p.colorT),
          lerp(CYAN.g, WHITE.g, p.colorT),
          lerp(CYAN.b, WHITE.b, p.colorT),
          p.alpha
        );
        
        ctx.beginPath();
        // Since we removed 'rain', everything is drawn as a perfect dot
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        /* Dark backdrop so particles pop against the video */
        background: 'radial-gradient(ellipse 90% 80% at 50% 50%, rgba(0,0,0,0.55) 0%, transparent 100%)',
        borderRadius: '16px',
        padding: '8px 0',
      }}
    >
      <canvas
        ref={canvasRef}
        width={1200}
        height={400}
        style={{
          width: '100%',
          maxWidth: '1200px',
          height: 'auto',
          display: 'block',
          pointerEvents: 'none',
          filter:
            'drop-shadow(0 0 6px rgba(255,255,255,0.95))' +
            ' drop-shadow(0 0 14px rgba(0,255,255,0.85))' +
            ' drop-shadow(0 0 28px rgba(0,255,255,0.55))' +
            ' drop-shadow(0 0 50px rgba(0,200,255,0.30))',
        }}
      />

      {/* HTML overlay matched to exactly replace the canvas dots during the pause phase */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: textVisible ? 1 : 0,
          transition: 'opacity 0.2s ease',
          pointerEvents: 'none',
          color: '#ffffff',
          textAlign: 'center',
        }}
      >
        {/* Text has been removed as requested, leaving only the morphing animation */}
      </div>
    </div>
  );
};

export default MorphingText;
