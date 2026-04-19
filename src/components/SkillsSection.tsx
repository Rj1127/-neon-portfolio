import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Database, Brain, Wrench } from "lucide-react";

/* =========================================================
   PARTICLE MORPH TITLE (Technical Skills - Continuous Loop)
========================================================= */
const DOT_PALETTE = ['#00c2a8', '#00e896', '#b2f5ea', '#00b4ff', '#5eead4'];

const SkillsParticleTitle: React.FC = () => {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const wrapRef    = useRef<HTMLDivElement>(null);
  const hasRun     = useRef(false);

  useEffect(() => {
    const wrap   = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || hasRun.current) return;
    hasRun.current = true;

    const W = Math.min(wrap.clientWidth || 800, 900);
    const H = 140;
    canvas.width  = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;

    const off  = document.createElement('canvas');
    off.width  = W; off.height = H;
    const oc   = off.getContext('2d')!;
    const fs   = Math.min(Math.round(W * 0.11), 86);
    oc.font          = `800 ${fs}px "Space Grotesk","Inter",sans-serif`;
    oc.fillStyle     = '#fff';
    oc.textAlign     = 'center';
    oc.textBaseline  = 'middle';
    oc.fillText('Technical Skills', W / 2, H / 2);

    const { data } = oc.getImageData(0, 0, W, H);
    const STEP = 5;
    const targets: { tx: number; ty: number }[] = [];
    for (let y = 0; y < H; y += STEP)
      for (let x = 0; x < W; x += STEP)
        if (data[(y * W + x) * 4 + 3] > 110) targets.push({ tx: x, ty: y });

    if (!targets.length) return;

    interface Dot {
      x: number; y: number;
      tx: number; ty: number;
      vx: number; vy: number;
      r: number; color: string; baseAlpha: number; pAlpha: number;
      settled: boolean; sf: number;
    }

    const dots: Dot[] = targets.map((t, i) => {
      const angle  = Math.random() * Math.PI * 2;
      const spread = Math.random() * W * 0.50 + W * 0.06;
      return {
        x:  W / 2 + Math.cos(angle) * spread,
        y:  H / 2 + Math.sin(angle) * spread * 0.5,
        tx: t.tx, ty: t.ty,
        vx: 0, vy: 0,
        r:  Math.random() * 1.5 + 0.9,
        color: DOT_PALETTE[i % DOT_PALETTE.length],
        baseAlpha: Math.random() * 0.5 + 0.45,
        pAlpha: 1,
        settled: false, sf: 0,
      };
    });

    const EASE = 0.08;
    const DAMP = 0.76;
    const BURST_DUR = 0.2; 
    const HOLD_DUR  = 4.5; 
    const CYCLE_DUR = 6.0; 
    let raf: number;
    let startTs: number = 0;

    function tick(ts: number) {
      if (!startTs) startTs = ts;
      let elapsed = (ts - startTs) / 1000;

      if (elapsed >= CYCLE_DUR) {
        startTs = ts;
        elapsed = 0;
        dots.forEach(d => {
          const angle  = Math.random() * Math.PI * 2;
          const spread = Math.random() * W * 0.50 + W * 0.06;
          d.x = W / 2 + Math.cos(angle) * spread;
          d.y = H / 2 + Math.sin(angle) * spread * 0.5;
          d.vx = 0; d.vy = 0;
          d.settled = false;
          d.sf = 0;
          d.pAlpha = 1;
        });
      }

      ctx.clearRect(0, 0, W, H);
      let nSettled = 0;

      for (const d of dots) {
        if (elapsed < HOLD_DUR) {
          if (elapsed < BURST_DUR) {
            const t = 1 - (elapsed / BURST_DUR);
            d.x += (d.x - W / 2) * 0.05 * t;
            d.y += (d.y - H / 2) * 0.05 * t;
          }

          d.vx += (d.tx - d.x) * EASE;
          d.vy += (d.ty - d.y) * EASE;
          d.vx *= DAMP; d.vy *= DAMP;
          d.x  += d.vx; d.y  += d.vy;

          const dist = Math.hypot(d.tx - d.x, d.ty - d.y);
          if (!d.settled && dist < 1.3 && Math.abs(d.vx) < 0.3) {
            d.x = d.tx; d.y = d.ty; d.settled = true;
          }
        } else {
          d.settled = false;
          const disperseElapsed = elapsed - HOLD_DUR;
          if (disperseElapsed < 0.05) {
             d.vx = (Math.random() - 0.5) * 15;
             d.vy = (Math.random() - 0.7) * 15; 
          } else {
             d.vy += 0.3; 
             d.vx *= 0.95; d.vy *= 0.95;
          }
          d.x += d.vx; d.y += d.vy;
          d.pAlpha = Math.max(0, 1 - (disperseElapsed / 1.0));
        }

        if (d.settled) { nSettled++; d.sf++; }

        const a = d.settled
          ? d.baseAlpha * d.pAlpha * (0.68 + 0.32 * Math.sin(d.sf * 0.16))
          : d.baseAlpha * d.pAlpha;

        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle   = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        if (d.settled && d.sf < 70) {
          ctx.globalAlpha = Math.max(0, a * 0.26);
          ctx.strokeStyle = d.color;
          ctx.lineWidth   = 0.7;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r + 2.6, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }

    const startTimer = setTimeout(() => { raf = requestAnimationFrame(tick); }, 180);
    return () => { 
      clearTimeout(startTimer); 
      cancelAnimationFrame(raf); 
      hasRun.current = false;
    };
  }, []);

  return (
    <div ref={wrapRef} style={{ textAlign: 'center', marginBottom: '60px', position: 'relative' }}>
      <div style={{ position: 'relative', height: '140px' }}>
        <canvas ref={canvasRef} style={{ display: 'block', margin: '0 auto', maxWidth: '100%' }} />
      </div>
      <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
    </div>
  );
};

const skillGroups = [
  { icon: Code2, title: "Languages", skills: ["JavaScript", "Python", "HTML5", "CSS3"] },
  { icon: Layers, title: "Frameworks", skills: ["Node.js", "Express.js", "Flask", "React"] },
  { icon: Database, title: "Databases", skills: ["MongoDB", "MySQL"] },
  { icon: Brain, title: "AI / ML", skills: ["Machine Learning", "scikit-learn", "Model Deployment"] },
  { icon: Wrench, title: "Tools", skills: ["Git", "REST API", "JWT Auth", "Data Processing"] },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 relative overflow-hidden">
    {/* ── BACKGROUND LAYER ── */}
    <div className="absolute inset-0 z-0 bg-transparent pointer-events-none" />

    {/* ── FOREGROUND CONTENT ── */}
    <div className="container mx-auto px-6 relative z-10">
      <SkillsParticleTitle />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="glass-card p-6 hover:border-primary/50 transition-all duration-300 cursor-default"
          >
            <group.icon className="text-primary mb-4" size={28} />
            <h3 className="font-semibold text-foreground mb-3">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">{s}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
