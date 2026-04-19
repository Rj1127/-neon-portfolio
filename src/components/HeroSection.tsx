import React, { useState, useEffect } from 'react';
import heroVideo from '../assets/Flow_202604171426.mp4';
import MorphingText from './MorphingText';

const HeroSection = () => {
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (mediaLoaded) {
      // Small delay to ensure smooth entry after video fully loads
      const timer = setTimeout(() => setShowContent(true), 100);
      return () => clearTimeout(timer);
    }
  }, [mediaLoaded]);

  return (
    <section
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#050505',
      }}
    >
      {/* ── BACKGROUND VIDEO ── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlayThrough={() => setMediaLoaded(true)}
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
          display: 'block',
          imageRendering: 'high-quality',
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden',
          transform: 'translateZ(0)',
          WebkitTransform: 'translateZ(0)',
          willChange: 'transform',
          WebkitFilter: 'blur(0px)',
          filter: 'blur(0px)',
        }}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* ── SOFT DARK OVERLAY ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: 'rgba(0, 0, 0, 0.4)',
        }}
      />

      {/* ── FOREGROUND CONTENT ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 clamp(16px, 4vw, 40px)',
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: showContent ? 1 : 0,
          transition: 'opacity 1s ease',
        }}
      >
        {showContent && <MorphingText />}
      </div>
    </section>
  );
};

export default HeroSection;