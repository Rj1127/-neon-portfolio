import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

/* ── PROJECT DATA ─────────────────────────────────────────── */
const projects = [
  {
    id: "truth-lens",
    title: "Truth Lens AI",
    desc: "Deepfake Detection System — Trained ML model on 500+ samples with ~85% accuracy. Deployed via Flask REST API with under 200ms response time and authenticated endpoints.",
    tech: ["Python", "scikit-learn", "Flask", "REST API"],
    btn: { label: "GitHub", icon: Github, href: "https://github.com/Rj1127" },
    images: [
      '/projects/truthlens-ai.png',
      '/projects/1.png',
      '/projects/2.png',
      '/projects/3.png',
      '/projects/4.png',
      '/projects/5.png',
    ],
    accent: '#00c2a8',
    glow: 'rgba(0, 194, 168, 0.45)',
    glowSoft: 'rgba(0, 255, 180, 0.15)',
    scrollDuration: 28,
  },
  {
    id: "ultrashield",
    title: "UltraShield AI",
    desc: "Secure Web Browser — Blocks 95%+ malicious URLs using real-time filtering APIs. Implements 3-layer content security policy for maximum protection.",
    tech: ["JavaScript", "HTML5", "CSS3", "URL Filtering"],
    btn: { label: "Live Demo", icon: ExternalLink, href: "#" },
    images: [
      '/projects/ultrashield-1.png',
    ],
    accent: '#00b4ff',
    glow: 'rgba(0, 180, 255, 0.45)',
    glowSoft: 'rgba(0, 180, 255, 0.12)',
    scrollDuration: 22,
  },
  {
    id: "civic-bharat",
    title: "Civic Bharat Drishti",
    desc: "Civic Issue Reporting Platform — Full-stack platform for 100+ simulated users with role-based authentication and real-time issue tracking across 5 categories.",
    tech: ["Node.js", "MongoDB", "REST API", "Authentication"],
    btn: { label: "GitHub", icon: Github, href: "https://github.com/Rj1127" },
    images: [
      '/projects/civic-1.png',
    ],
    accent: '#00e896',
    glow: 'rgba(0, 232, 150, 0.45)',
    glowSoft: 'rgba(0, 232, 150, 0.12)',
    scrollDuration: 25,
  },
];

/* ── ANIMATED BACKGROUND STRIP ────────────────────────────── */
interface BgStripProps {
  images: string[];
  duration: number;
  isHovered: boolean;
}

const BgStrip: React.FC<BgStripProps> = ({ images, duration, isHovered }) => {
  // Duplicate images for seamless infinite loop
  const doubled = [...images, ...images];

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ borderRadius: 'inherit' }}
    >
      <motion.div
        className="flex flex-col w-full"
        animate={{
          y: ['0%', '-50%'],
          // Subtle horizontal drift for parallax
          x: ['0px', '6px', '-4px', '0px'],
        }}
        transition={{
          y: {
            duration: isHovered ? duration * 0.7 : duration,
            repeat: Infinity,
            ease: 'linear',
          },
          x: {
            duration: duration * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        style={{
          willChange: 'transform',
        }}
      >
        {doubled.map((src, idx) => (
          <div
            key={idx}
            style={{
              width: '100%',
              flexShrink: 0,
              overflow: 'hidden',
            }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              style={{
                width: '100%',
                height: '280px',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
                imageRendering: 'high-quality',
                transform: 'scale(1.04)',
                // Brightness lift + contrast depth + subtle motion-blur on movement
                filter: isHovered
                  ? 'brightness(1.45) contrast(1.18) saturate(1.06) blur(0.3px)'
                  : 'brightness(1.30) contrast(1.12) saturate(1.04) blur(0.6px)',
                transition: 'filter 0.5s ease',
              }}
            />
          </div>
        ))}
      </motion.div>

      {/* ── SOFT AMBIENT HIGHLIGHT — top of card image area only ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          // Covers only the image preview zone (~60% of card height)
          height: '60%',
          pointerEvents: 'none',
          zIndex: 6,
          background: `linear-gradient(
            to bottom,
            rgba(255,255,255,0.04) 0%,
            rgba(255,255,255,0.02) 35%,
            transparent 100%
          )`,
          borderRadius: 'inherit',
        }}
      />
    </div>
  );
};

/* ── FLOATING GLOW ORB ────────────────────────────────────── */
interface GlowOrbProps { color: string }

const GlowOrb: React.FC<GlowOrbProps> = ({ color }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{
      width: 90,
      height: 90,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      filter: 'blur(18px)',
      zIndex: 5,
    }}
    animate={{
      x: [20, 60, 30, 80, 20],
      y: [30, 80, 150, 60, 30],
      opacity: [0.7, 1, 0.6, 0.9, 0.7],
      scale: [1, 1.3, 0.9, 1.2, 1],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

/* ── CARD GLOSS REFLECTION ────────────────────────────────── */
const GlossReflection = () => (
  <div
    className="absolute inset-0 pointer-events-none z-20"
    style={{
      borderRadius: 'inherit',
      background: `linear-gradient(
        135deg,
        rgba(255,255,255,0.07) 0%,
        rgba(255,255,255,0.02) 30%,
        transparent 60%
      )`,
    }}
  />
);

/* ── SINGLE PROJECT CARD ──────────────────────────────────── */
interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.025, transition: { duration: 0.3, ease: 'easeOut' } }}
      style={{
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        height: '420px',
        cursor: 'default',
        // Micro shadow for depth
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px ${project.accent}55, 0 0 40px ${project.glow}`
          : `0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)`,
        transition: 'box-shadow 0.4s ease',
        background: '#080d0d',
      }}
    >
      {/* ── SCROLLING BACKGROUND ── */}
      <BgStrip
        images={project.images}
        duration={project.scrollDuration}
        isHovered={hovered}
      />

      {/* ── FLOATING GLOW ORB ── */}
      <GlowOrb color={project.glow} />

      {/* ── GRADIENT OVERLAYS ── */}
      {/* Top fade (dim the top portion) */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: `linear-gradient(
            to bottom,
            rgba(8,13,13,0.25) 0%,
            rgba(8,13,13,0.10) 30%,
            rgba(8,13,13,0.55) 60%,
            rgba(8,13,13,0.97) 100%
          )`,
          borderRadius: 'inherit',
          transition: 'background 0.4s ease',
        }}
      />

      {/* Ambient dim overlay — brightens on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        style={{ borderRadius: 'inherit' }}
        animate={{ backgroundColor: hovered ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.45)' }}
        transition={{ duration: 0.4 }}
      />

      {/* ── GLOSS REFLECTION ── */}
      <GlossReflection />

      {/* ── FOREGROUND CONTENT ── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-30 p-6"
        style={{
          // Glassmorphism backdrop only behind text
          background: 'rgba(8,13,13,0.55)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderTop: `1px solid rgba(255,255,255,0.05)`,
        }}
      >
        {/* Neon accent line */}
        <div
          style={{
            width: hovered ? '100%' : '40px',
            height: '2px',
            background: `linear-gradient(to right, ${project.accent}, transparent)`,
            borderRadius: '2px',
            marginBottom: '12px',
            transition: 'width 0.5s ease',
          }}
        />

        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#f0fffe',
            marginBottom: '8px',
            letterSpacing: '-0.01em',
            textShadow: `0 0 20px ${project.glowSoft}`,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.78rem',
            lineHeight: 1.55,
            color: 'rgba(200,220,218,0.75)',
            marginBottom: '12px',
          }}
        >
          {project.desc}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontSize: '0.68rem',
                padding: '3px 10px',
                borderRadius: '999px',
                background: `${project.accent}18`,
                color: project.accent,
                border: `1px solid ${project.accent}35`,
                fontWeight: 500,
                letterSpacing: '0.02em',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <motion.a
          href={project.btn.href}
          target="_blank"
          rel="noreferrer"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: project.accent,
            textDecoration: 'none',
            letterSpacing: '0.01em',
          }}
        >
          <project.btn.icon size={14} />
          {project.btn.label}
          <span style={{ opacity: 0.5, marginLeft: 2 }}>↗</span>
        </motion.a>
      </div>

      {/* ── TOP-RIGHT accent glow dot ── */}
      <motion.div
        style={{
          position: 'absolute',
          top: 18,
          right: 18,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: project.accent,
          boxShadow: `0 0 10px ${project.glow}, 0 0 20px ${project.glow}`,
          zIndex: 40,
        }}
        animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
};

/* ── SECTION ──────────────────────────────────────────────── */
const ProjectsSection = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const bgRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current || !bgRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const parallaxOffset = -rect.top * 0.30;
      bgRef.current.style.transform = `translateY(${parallaxOffset}px) scale(1.15)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
  <section id="projects" ref={sectionRef} className="relative py-24 overflow-hidden">

    {/* ── LAYER 1: BACKGROUND IMAGE (parallax + blur + desaturate) ── */}
    <div
      ref={bgRef}
      className="absolute pointer-events-none"
      style={{
        inset: '-15%',
        backgroundImage: "url('/projects-section-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center 40%',
        backgroundRepeat: 'no-repeat',
        filter: 'saturate(0.55) brightness(0.85) blur(1.5px)',
        willChange: 'transform',
        transform: 'scale(1.15)',
        zIndex: 0,
      }}
    />

    {/* ── LAYER 2: DARK GRADIENT OVERLAY (65% dark) ── */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: `linear-gradient(
          to bottom,
          rgba(8,13,13,0.75) 0%,
          rgba(8,13,13,0.62) 40%,
          rgba(8,13,13,0.68) 70%,
          rgba(8,13,13,0.85) 100%
        )`,
        zIndex: 1,
      }}
    />

    {/* ── LAYER 3: TEAL AMBIENT GLOW ── */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse at 50% 55%, rgba(0,194,168,0.07) 0%, transparent 65%)',
        zIndex: 2,
      }}
    />

    <div className="relative z-10 container mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white"
      >
        Selected <span className="text-gradient">Works</span>
      </motion.h2>
      <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-16" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  </section>
  );
};

export default ProjectsSection;
