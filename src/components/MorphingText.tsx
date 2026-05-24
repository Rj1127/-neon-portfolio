import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────────────────────
   PREMIUM MORPHING TEXT — Cinematic, readable, production-ready
   Inspired by: Vercel · Linear · OpenAI · Apple keynote reveals
   ─────────────────────────────────────────────────────────────────────────── */

/* ── Easing curves ── */
const EASE_IN_OUT_EXPO = [0.87, 0, 0.13, 1] as const;
const EASE_OUT_EXPO    = [0.16, 1, 0.3, 1]  as const;

/* ── Cycling role lines that morph below the headline ── */
const ROLES = [
  'a Full Stack Developer and AI Engineer',
  'a React · Node.js · Python specialist',
  'building intelligent, scalable digital experiences.',
];

/* ── Per-character animation: stagger fade-up ── */
const charVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.028,
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  }),
  exit: { opacity: 0, y: -12, filter: 'blur(3px)', transition: { duration: 0.3 } },
};

/* ── Headline word animation ── */
const wordVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(5px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: 0.15 + i * 0.07,
      duration: 0.7,
      ease: EASE_IN_OUT_EXPO,
    },
  }),
};

/* ── Sub-line animation ── */
const lineVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.9 + i * 0.12,
      duration: 0.65,
      ease: EASE_OUT_EXPO,
    },
  }),
};

/* ── Morphing role variants ── */
const roleContainerVariants = {
  enter: {
    opacity: 0,
    y: 12,
    filter: 'blur(4px)',
  },
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE_IN_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: 'blur(3px)',
    transition: { duration: 0.45, ease: EASE_IN_OUT_EXPO },
  },
};

/* ─── Animated cursor blinking ─── */
const CursorBlink = () => (
  <motion.span
    aria-hidden="true"
    style={{
      display: 'inline-block',
      width: '2px',
      height: '1em',
      background: 'rgba(0,230,255,0.85)',
      marginLeft: '3px',
      verticalAlign: 'middle',
      borderRadius: '1px',
      boxShadow: '0 0 6px rgba(0,230,255,0.5)',
    }}
    animate={{ opacity: [1, 0, 1] }}
    transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
  />
);

/* ─── Animated accent line under headline ─── */
const AccentLine = ({ delay = 1.2 }: { delay?: number }) => (
  <motion.div
    aria-hidden="true"
    style={{
      height: '1.5px',
      borderRadius: '999px',
      background: 'linear-gradient(90deg, transparent 0%, rgba(0,230,255,0.7) 40%, rgba(0,230,255,0.9) 60%, transparent 100%)',
      marginTop: '10px',
      transformOrigin: 'left center',
      boxShadow: '0 0 8px rgba(0,230,255,0.25)',
    }}
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{ delay, duration: 0.9, ease: EASE_OUT_EXPO }}
  />
);

/* ─── Main Component ─── */
const MorphingText: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [headlineReady, setHeadlineReady] = useState(false);
  const prefersReduced = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* Start role cycling after headline settles */
  useEffect(() => {
    const initialDelay = setTimeout(() => {
      setHeadlineReady(true);
      timerRef.current = setInterval(() => {
        setRoleIndex(prev => (prev + 1) % ROLES.length);
      }, 3500);
    }, 1600);

    return () => {
      clearTimeout(initialDelay);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  /* Split headline into words for staggered reveal */
  const headlineWords = "Hi, I'm Sumit Kumar".split(' ');

  /* Reduced motion fallback — still show text, skip animation */
  if (prefersReduced) {
    return (
      <div style={containerStyle}>
        <h1 style={headlineStyle}>Hi, I'm Sumit Kumar</h1>
        <AccentLine delay={0} />
        <p style={roleStaticStyle}>{ROLES[roleIndex]}</p>
        <p style={taglineStyle}>building intelligent, scalable digital experiences.</p>
      </div>
    );
  }

  return (
    <div style={containerStyle} role="banner" aria-label="Hero introduction">
      {/* ── HEADLINE: word-by-word staggered reveal ── */}
      <h1 style={headlineStyle} aria-label="Hi, I'm Sumit Kumar">
        {headlineWords.map((word, wi) => (
          <motion.span
            key={wi}
            custom={wi}
            variants={wordVariants}
            initial="hidden"
            animate="visible"
            style={{ display: 'inline-block', marginRight: '0.28em', whiteSpace: 'nowrap' }}
          >
            {wi === headlineWords.length - 1 ? (
              /* Last word gets the accent color */
              <span style={{ color: 'rgba(0,230,255,1)', textShadow: '0 0 18px rgba(0,230,255,0.35)' }}>
                {word}
              </span>
            ) : word}
          </motion.span>
        ))}
        <CursorBlink />
      </h1>

      {/* ── ACCENT LINE ── */}
      <AccentLine delay={1.0} />

      {/* ── MORPHING ROLE LINE ── */}
      <div
        style={{ position: 'relative', height: 'clamp(28px, 4vw, 40px)', marginTop: '20px', overflow: 'visible' }}
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={roleIndex}
            variants={roleContainerVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={roleStyle}
          >
            {ROLES[roleIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ── TAGLINE: fade-up after role appears ── */}
      <motion.p
        custom={0}
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        style={taglineStyle}
      >
        building intelligent, scalable digital experiences.
      </motion.p>

      {/* ── BADGES / PILLS ── */}
      <motion.div
        style={pillRowStyle}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        {['React', 'Node.js', 'Python', 'AI/ML', 'MongoDB'].map((tag) => (
          <span key={tag} style={pillStyle}>{tag}</span>
        ))}
      </motion.div>

      {/* ── CTA BUTTONS ── */}
      <motion.div
        style={ctaRowStyle}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <a href="#projects" style={btnPrimaryStyle} aria-label="View my projects">
          View Projects
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ marginLeft: 6 }}>
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
        <a href="#contact" style={btnSecondaryStyle} aria-label="Contact me">
          Contact Me
        </a>
      </motion.div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────────
   STYLES — inline for zero-dependency portability
   ─────────────────────────────────────────────────────────────────────────── */

const containerStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'center',
  padding: '0 clamp(16px, 5vw, 48px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0px',
  willChange: 'transform',
};

const headlineStyle: React.CSSProperties = {
  fontSize: 'clamp(2rem, 5.5vw, 4rem)',
  fontWeight: 800,
  lineHeight: 1.1,
  letterSpacing: '-0.02em',
  color: '#ffffff',
  margin: '0 0 4px 0',
  fontFamily: "'Inter', 'Space Grotesk', system-ui, sans-serif",
  /* Controlled white glow — NOT overexposed */
  textShadow: '0 2px 20px rgba(255,255,255,0.12)',
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
};

const roleStyle: React.CSSProperties = {
  fontSize: 'clamp(1rem, 2.2vw, 1.35rem)',
  fontWeight: 500,
  color: 'rgba(200,230,240,0.92)',
  letterSpacing: '0.01em',
  lineHeight: 1.4,
  margin: 0,
  fontFamily: "'Inter', 'Space Grotesk', system-ui, sans-serif",
  WebkitFontSmoothing: 'antialiased',
  position: 'absolute',
  width: '100%',
  textAlign: 'center',
  whiteSpace: 'nowrap',
};

const roleStaticStyle: React.CSSProperties = {
  ...roleStyle,
  position: 'relative',
};

const taglineStyle: React.CSSProperties = {
  fontSize: 'clamp(0.85rem, 1.7vw, 1.05rem)',
  fontWeight: 400,
  color: 'rgba(160, 200, 215, 0.75)',
  letterSpacing: '0.02em',
  lineHeight: 1.6,
  margin: '18px 0 0 0',
  fontFamily: "'Inter', system-ui, sans-serif",
  WebkitFontSmoothing: 'antialiased',
};

const pillRowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '8px',
  marginTop: '28px',
};

const pillStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 14px',
  borderRadius: '999px',
  border: '1px solid rgba(0,230,255,0.22)',
  background: 'rgba(0,230,255,0.05)',
  color: 'rgba(0,230,255,0.85)',
  fontSize: 'clamp(0.7rem, 1.3vw, 0.8rem)',
  fontWeight: 500,
  letterSpacing: '0.04em',
  fontFamily: "'Inter', system-ui, sans-serif",
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
  /* Subtle glow — not overexposed */
  boxShadow: '0 0 12px rgba(0,230,255,0.06), inset 0 0 8px rgba(0,230,255,0.03)',
};

const ctaRowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '14px',
  marginTop: '32px',
};

const btnPrimaryStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '12px 28px',
  borderRadius: '10px',
  background: 'rgba(0,230,255,0.12)',
  border: '1px solid rgba(0,230,255,0.35)',
  color: 'rgba(0,230,255,0.95)',
  fontSize: 'clamp(0.82rem, 1.4vw, 0.92rem)',
  fontWeight: 600,
  letterSpacing: '0.03em',
  textDecoration: 'none',
  fontFamily: "'Inter', system-ui, sans-serif",
  cursor: 'pointer',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  transition: 'all 0.25s ease',
  boxShadow: '0 0 20px rgba(0,230,255,0.08)',
  WebkitFontSmoothing: 'antialiased',
};

const btnSecondaryStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '12px 28px',
  borderRadius: '10px',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.14)',
  color: 'rgba(255,255,255,0.8)',
  fontSize: 'clamp(0.82rem, 1.4vw, 0.92rem)',
  fontWeight: 500,
  letterSpacing: '0.03em',
  textDecoration: 'none',
  fontFamily: "'Inter', system-ui, sans-serif",
  cursor: 'pointer',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  transition: 'all 0.25s ease',
  WebkitFontSmoothing: 'antialiased',
};

export default MorphingText;
