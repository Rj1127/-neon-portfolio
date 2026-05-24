import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import heroVideo from '../assets/Flow_202604171426.mp4';
import MorphingText from './MorphingText';

/* ─────────────────────────────────────────────────────────────────────────────
   PREMIUM HERO SECTION — Cinematic dark overlay + floating ambience
   ─────────────────────────────────────────────────────────────────────────── */

const HeroSection = () => {
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (mediaLoaded) {
      const timer = setTimeout(() => setShowContent(true), 200);
      return () => clearTimeout(timer);
    }
  }, [mediaLoaded]);

  return (
    <section
      id="home"
      aria-label="Hero section"
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#050508',
      }}
    >
      {/* ── BACKGROUND VIDEO ── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlayThrough={() => setMediaLoaded(true)}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
          transform: 'translateZ(0)',
          willChange: 'transform',
        }}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* ── LAYER 1: Base cinematic darkening (preserve video mood) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: 'rgba(2, 4, 10, 0.58)',
        }}
      />

      {/* ── LAYER 2: Radial vignette (edges darker, center shows video) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background:
            'radial-gradient(ellipse 70% 65% at 50% 50%, transparent 0%, rgba(2,4,10,0.45) 60%, rgba(2,4,10,0.85) 100%)',
        }}
      />

      {/* ── LAYER 3: Bottom gradient for smooth section transition ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '220px',
          zIndex: 3,
          background: 'linear-gradient(to bottom, transparent 0%, rgba(5,5,8,0.9) 80%, rgb(5,5,8) 100%)',
        }}
      />

      {/* ── LAYER 4: Ambient cyan orb (top-left, very subtle) ── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-8%',
          width: 'clamp(300px, 45vw, 600px)',
          height: 'clamp(300px, 45vw, 600px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,200,255,0.055) 0%, transparent 70%)',
          zIndex: 2,
          filter: 'blur(40px)',
          willChange: 'transform',
        }}
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── LAYER 5: Ambient warm orb (bottom-right, very subtle) ── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-5%',
          width: 'clamp(250px, 35vw, 480px)',
          height: 'clamp(250px, 35vw, 480px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(100,50,255,0.04) 0%, transparent 70%)',
          zIndex: 2,
          filter: 'blur(50px)',
          willChange: 'transform',
        }}
        animate={{ y: [0, 14, 0], x: [0, -8, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* ── LAYER 6: Center text backdrop (improves readability locally) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,0,0,0.38) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── FOREGROUND CONTENT ── */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <MorphingText />
      </motion.div>

      {/* ── SCROLL INDICATOR ── */}
      <motion.div
        aria-label="Scroll down"
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          cursor: 'pointer',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 0.6 : 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <span style={{
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          color: 'rgba(255,255,255,0.5)',
          fontFamily: "'Inter', sans-serif",
          textTransform: 'uppercase',
        }}>
          scroll
        </span>
        <motion.div
          style={{
            width: '1px',
            height: '36px',
            background: 'linear-gradient(to bottom, rgba(0,230,255,0.6), transparent)',
            borderRadius: '999px',
          }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;