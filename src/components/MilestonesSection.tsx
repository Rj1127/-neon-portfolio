import React from 'react';
import { motion } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────
   MILESTONE DATA
───────────────────────────────────────────────────────────── */
const milestones = [
  {
    year: '2026',
    title: 'Hackathon Finalist — BIT Mesra Hack & Forge',
    desc: 'Competed among top teams across 500+ participants at one of India\'s premier technical hackathons. Built an AI-powered solution under 24 hours.',
    tag: 'Hackathon',
    tagColor: '#00c2a8',
    images: [
      '/milestones/hack-bit-1.jpg',
      '/milestones/hack-bit-2.jpg',
      '/milestones/hack-bit-3.jpg',
      '/milestones/hack-bit-4.jpg',
      '/milestones/hack-bit-5.jpg',
      '/milestones/hack-bit-6.jpg',
      '/milestones/hack-bit-7.jpg',
      '/milestones/hack-bit-8.jpg',
      '/milestones/hack-bit-9.jpg',
      '/milestones/hack-bit-10.jpg',
    ],
    accentColor: '#00c2a8',
    glowColor: 'rgba(0,194,168,0.5)',
  },
  {
    year: '2026',
    title: 'Hackathon Finalist — India Innovates 2026',
    desc: 'National-level innovation challenge. Presented an AI project to industry judges, reaching the finalist round among hundreds of competing teams.',
    tag: 'National Level',
    tagColor: '#00e896',
    images: [
      '/milestones/india-innovates-1.jpg',
      '/milestones/india-innovates-2.jpg',
      '/milestones/india-innovates-3.jpg',
      '/milestones/india-innovates-4.jpg',
      '/milestones/india-innovates-5.jpg',
      '/milestones/india-innovates-6.jpg',
      '/milestones/india-innovates-7.jpg',
      '/milestones/india-innovates-8.jpg',
      '/milestones/india-innovates-9.jpg',
    ],
    accentColor: '#00e896',
    glowColor: 'rgba(0,232,150,0.5)',
  },
  {
    year: '2025',
    title: 'Full Stack Intern Certificate',
    desc: 'Completed an AICTE-recognised Full Stack Development internship. Worked with React, Node.js, MongoDB and REST APIs in a professional environment.',
    tag: 'AICTE Recognised',
    tagColor: '#00b4ff',
    images: ['/milestones/internship.png'],
    accentColor: '#00b4ff',
    glowColor: 'rgba(0,180,255,0.5)',
  },
  {
    year: '2024',
    title: 'IBM SkillsBuild Front-End Certificate',
    desc: 'Earned IBM SkillsBuild Front-End Development certification (ID: IBM3200), covering HTML5, CSS3, JavaScript, and responsive design fundamentals.',
    tag: 'IBM Certified',
    tagColor: '#6ea6ff',
    images: ['/milestones/ibm-cert.png'],
    accentColor: '#6ea6ff',
    glowColor: 'rgba(110,166,255,0.5)',
  },
  {
    year: '2023',
    title: 'Started B.Tech in Computer Science',
    desc: 'Enrolled in B.Tech CSE at Ramgarh Engineering College. Began exploring programming, data structures, and web development from the ground up.',
    tag: 'Academic',
    tagColor: '#c084fc',
    images: ['/milestones/college.png'],
    accentColor: '#c084fc',
    glowColor: 'rgba(192,132,252,0.5)',
  },
];

/* ─────────────────────────────────────────────────────────────
   MEDIA STRIP — crossfade slideshow inside card
   Each image shows for IMAGE_DISPLAY_MS, fades over FADE_MS,
   then pauses PAUSE_MS before the next one appears.
───────────────────────────────────────────────────────────── */
interface MediaStripProps {
  images: string[];
  isHovered: boolean;
  accent: string;
}

const IMAGE_DISPLAY_MS = 3000; // how long each image is fully visible
const PAUSE_MS        = 1000; // pause between transitions
const FADE_MS         = 600;  // crossfade duration

const MediaStrip: React.FC<MediaStripProps> = ({ images, isHovered, accent }) => {
  const [current, setCurrent] = React.useState(0);
  const [prev,    setPrev]    = React.useState<number | null>(null);
  const [fading,  setFading]  = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleNext = React.useCallback(() => {
    timerRef.current = setTimeout(() => {
      // Start the crossfade: reveal next image under current
      setCurrent(c => {
        const next = (c + 1) % images.length;
        setPrev(c);
        setFading(true);
        // After fade completes, clear prev layer
        setTimeout(() => {
          setPrev(null);
          setFading(false);
        }, FADE_MS);
        return next;
      });
    }, IMAGE_DISPLAY_MS + PAUSE_MS);
  }, [images.length]);

  React.useEffect(() => {
    if (isHovered) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }
    scheduleNext();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isHovered, current, scheduleNext]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        borderRadius: 'inherit',
      }}
    >
      {/* Previous image — fades out */}
      {prev !== null && (
        <img
          key={`prev-${prev}`}
          src={images[prev]}
          alt=""
          draggable={false}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center',
            opacity: fading ? 0 : 1,
            transition: `opacity ${FADE_MS}ms ease`,
            filter: 'brightness(1.05) contrast(1.05)',
          }}
        />
      )}

      {/* Current image — fades in */}
      <img
        key={`curr-${current}`}
        src={images[current]}
        alt=""
        draggable={false}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
          opacity: fading ? 1 : 1,
          transition: `opacity ${FADE_MS}ms ease`,
          filter: isHovered
            ? 'brightness(1.35) contrast(1.1) saturate(1.05)'
            : 'brightness(1.1) contrast(1.05)',
          transform: isHovered ? 'scale(1.06)' : 'scale(1.0)',
          transitionProperty: 'opacity, filter, transform',
          transitionDuration: `${FADE_MS}ms, 0.4s, 0.4s`,
          transitionTimingFunction: 'ease, ease, ease',
        }}
      />

      {/* Dot indicators */}
      <div style={{
        position: 'absolute', bottom: '58%', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', gap: '5px', zIndex: 5,
        pointerEvents: 'none',
      }}>
        {images.map((_, i) => (
          <div key={i} style={{
            width: i === current ? '16px' : '5px',
            height: '5px',
            borderRadius: '999px',
            background: i === current ? accent : 'rgba(255,255,255,0.3)',
            transition: 'width 0.4s ease, background 0.4s ease',
            boxShadow: i === current ? `0 0 6px ${accent}` : 'none',
          }} />
        ))}
      </div>

      {/* Soft ambient highlight stripe at top */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '40%',
          background: `linear-gradient(to bottom, ${accent}12 0%, transparent 100%)`,
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* Dark gradient fade into text area */}
      <div
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: '55%',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(8,13,13,0.82) 55%, rgba(8,13,13,0.97) 100%)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      />
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   MILESTONE CARD
───────────────────────────────────────────────────────────── */
interface MilestoneCardProps {
  m: typeof milestones[0];
  index: number;
  isLeft: boolean;
}

const MilestoneCard: React.FC<MilestoneCardProps> = ({ m, index, isLeft }) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
      style={{
        position: 'relative',
        borderRadius: '18px',
        overflow: 'hidden',
        height: '360px',
        cursor: 'default',
        background: 'rgba(8,18,16,0.7)',
        border: `1px solid ${hovered ? m.accentColor + '55' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: hovered
          ? `0 20px 55px rgba(0,0,0,0.7), 0 0 0 1px ${m.accentColor}40, 0 0 35px ${m.glowColor}`
          : `0 10px 35px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)`,
        backdropFilter: 'blur(10px)',
        transition: 'box-shadow 0.4s ease, border-color 0.4s ease',
      }}
    >
      {/* ── SCROLLING MEDIA BACKGROUND ── */}
      <MediaStrip images={m.images} isHovered={hovered} accent={m.accentColor} />

      {/* ── GLASS REFLECTION ── */}
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 15,
          borderRadius: 'inherit', pointerEvents: 'none',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 40%, transparent 65%)',
        }}
      />

      {/* ── FLOATING GLOW ORB ── */}
      <motion.div
        style={{
          position: 'absolute', zIndex: 10, pointerEvents: 'none',
          width: 70, height: 70, borderRadius: '50%',
          background: `radial-gradient(circle, ${m.glowColor} 0%, transparent 70%)`,
          filter: 'blur(14px)',
        }}
        animate={{ x: [10, 40, 15, 50, 10], y: [20, 60, 100, 40, 20], opacity: [0.6, 1, 0.5, 0.9, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── FOREGROUND TEXT CONTENT ── */}
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          zIndex: 20, padding: '0 22px 22px',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          background: 'rgba(8,13,13,0.45)',
          borderTop: `1px solid rgba(255,255,255,0.04)`,
        }}
      >
        {/* Neon accent bar */}
        <div style={{
          width: hovered ? '100%' : '36px', height: '2px',
          background: `linear-gradient(to right, ${m.accentColor}, transparent)`,
          borderRadius: '2px', marginBottom: '10px',
          transition: 'width 0.5s ease',
        }} />

        {/* Year + Tag row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <span style={{
            fontSize: '1rem', fontWeight: 800, color: m.accentColor,
            letterSpacing: '-0.01em',
            textShadow: `0 0 12px ${m.glowColor}`,
          }}>{m.year}</span>
          <span style={{
            fontSize: '0.65rem', fontWeight: 600, padding: '2px 9px',
            borderRadius: '999px', color: m.tagColor,
            background: `${m.tagColor}1a`, border: `1px solid ${m.tagColor}35`,
            letterSpacing: '0.05em', textTransform: 'uppercase',
          }}>{m.tag}</span>
        </div>

        <h3 style={{
          fontSize: '0.95rem', fontWeight: 700, color: '#edfaf8',
          marginBottom: '6px', lineHeight: 1.35,
          letterSpacing: '-0.01em',
        }}>{m.title}</h3>

        <p style={{
          fontSize: '0.73rem', color: 'rgba(180,210,205,0.72)',
          lineHeight: 1.55, margin: 0,
        }}>{m.desc}</p>
      </div>

      {/* ── PULSING ACCENT DOT (top right) ── */}
      <motion.div
        style={{
          position: 'absolute', top: 16, right: 16, zIndex: 30,
          width: 7, height: 7, borderRadius: '50%',
          background: m.accentColor,
          boxShadow: `0 0 8px ${m.glowColor}, 0 0 18px ${m.glowColor}`,
        }}
        animate={{ opacity: [1, 0.25, 1], scale: [1, 1.5, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
};

/* ─────────────────────────────────────────────────────────────
   SECTION
───────────────────────────────────────────────────────────── */
const MilestonesSection = () => (
  <section id="milestones" className="relative py-24 overflow-hidden">

    {/* Ambient section glow */}
    <div className="absolute inset-0 pointer-events-none" style={{
      background: 'radial-gradient(ellipse at 50% 50%, rgba(0,194,168,0.05) 0%, transparent 70%)',
      zIndex: 0,
    }} />

    <div className="relative z-10 container mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-bold text-center mb-4"
      >
        <span className="text-gradient">Milestones</span>
      </motion.h2>
      <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-16" />

      {/* Timeline wrapper */}
      <div className="relative max-w-5xl mx-auto">

        {/* Vertical teal timeline line */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            transform: 'translateX(-50%)',
            background: 'linear-gradient(to bottom, transparent, rgba(0,194,168,0.35) 15%, rgba(0,194,168,0.35) 85%, transparent)',
            zIndex: 0,
          }}
        />

        {/* Cards — alternating left/right */}
        <div className="flex flex-col gap-10">
          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 48px 1fr',
                  alignItems: 'center',
                  gap: '0',
                }}
              >
                {/* LEFT SLOT */}
                <div style={{ gridColumn: '1', padding: '0 24px 0 0' }}>
                  {isLeft ? (
                    <MilestoneCard m={m} index={i} isLeft={true} />
                  ) : (
                    <div /> // empty spacer
                  )}
                </div>

                {/* CENTER DOT */}
                <div style={{
                  gridColumn: '2',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 10,
                }}>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.3, type: 'spring', stiffness: 200 }}
                    style={{
                      width: 16, height: 16, borderRadius: '50%',
                      background: m.accentColor,
                      boxShadow: `0 0 12px ${m.glowColor}, 0 0 24px ${m.glowColor}`,
                      border: '2px solid rgba(8,13,13,0.8)',
                      flexShrink: 0,
                    }}
                  />
                </div>

                {/* RIGHT SLOT */}
                <div style={{ gridColumn: '3', padding: '0 0 0 24px' }}>
                  {!isLeft ? (
                    <MilestoneCard m={m} index={i} isLeft={false} />
                  ) : (
                    <div /> // empty spacer
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default MilestonesSection;
