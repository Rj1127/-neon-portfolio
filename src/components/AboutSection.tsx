import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

/* =========================================================
   CARD DATA
========================================================= */
const CARDS = [
  {
    id: 'intro',
    label: 'Introduction',
    icon: '✦',
    accent: '#00c2a8',
    glow: 'rgba(0,194,168,0.35)',
    border: 'rgba(0,194,168,0.25)',
    lines: [
      'I am a passionate engineer and creator,\nbuilding ideas into impactful digital experiences.',
      'I focus on innovation, problem-solving,\nand clean execution.',
    ],
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: '⬡',
    accent: '#00e896',
    glow: 'rgba(0,232,150,0.35)',
    border: 'rgba(0,232,150,0.25)',
    lines: [
      'My expertise includes development,\ndesign thinking, and system architecture.',
      'I turn complex ideas into\nsimple, scalable solutions.',
    ],
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: '◈',
    accent: '#00b4ff',
    glow: 'rgba(0,180,255,0.35)',
    border: 'rgba(0,180,255,0.25)',
    lines: [
      'I have worked on projects, hackathons,\nand real-world problem solving.',
      'Continuously learning and adapting\nto new technologies.',
    ],
  },
  {
    id: 'vision',
    label: 'Vision',
    icon: '◎',
    accent: '#c084fc',
    glow: 'rgba(192,132,252,0.35)',
    border: 'rgba(192,132,252,0.25)',
    lines: [
      'My goal is to build meaningful technology\nthat creates real impact.',
      'Driven by curiosity,\npowered by creativity.',
    ],
  },
];

/* =========================================================
   FLOATING BACKGROUND PARTICLES
========================================================= */
const BG_COLORS = ['#00c2a8', '#00e896', '#00b4ff', '#c084fc', '#ffffff'];

const FloatingParticles: React.FC = () => {
  const [dots] = useState(() =>
    Array.from({ length: 38 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      dur: Math.random() * 18 + 12,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.45 + 0.1,
      color: BG_COLORS[Math.floor(Math.random() * BG_COLORS.length)],
    }))
  );

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {dots.map(d => (
        <motion.div
          key={d.id}
          style={{
            position: 'absolute',
            left: `${d.x}%`, top: `${d.y}%`,
            width: d.size, height: d.size,
            borderRadius: '50%',
            background: d.color,
            opacity: d.opacity,
            filter: `blur(${d.size > 2 ? 1 : 0}px)`,
          }}
          animate={{
            y: [0, -70, 15, -45, 0],
            x: [0, 25, -18, 12, 0],
            opacity: [d.opacity, d.opacity * 1.8, d.opacity * 0.4, d.opacity * 1.4, d.opacity],
            scale: [1, 1.4, 0.7, 1.2, 1],
          }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

/* =========================================================
   MORPHING TEXT (card text crossfade)
========================================================= */
const MorphText: React.FC<{ text: string; color: string }> = ({ text, color }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={text}
      initial={{ opacity: 0, filter: 'blur(10px)', y: 8 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      exit={{ opacity: 0, filter: 'blur(10px)', y: -8 }}
      transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
      style={{
        fontSize: 'clamp(0.92rem, 2vw, 1.12rem)',
        fontWeight: 500, lineHeight: 1.7,
        color: 'rgba(220,240,235,0.88)',
        letterSpacing: '-0.01em',
        whiteSpace: 'pre-line',
        textShadow: `0 0 18px ${color}40`,
      }}
    >
      {text}
    </motion.div>
  </AnimatePresence>
);

/* =========================================================
   ABOUT CARD
========================================================= */
interface CardProps {
  card: typeof CARDS[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}

const AboutCard: React.FC<CardProps> = ({ card, index, isActive, onClick }) => {
  const [lineIdx, setLineIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isActive) return;
    timer.current = setInterval(() => setLineIdx(i => (i + 1) % card.lines.length), 3500);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [isActive, card.lines.length]);

  useEffect(() => { if (!isActive) setLineIdx(0); }, [isActive]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 55, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.13, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.033, y: -5, transition: { duration: 0.28 } }}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: 'relative', borderRadius: '22px',
        padding: '30px 26px 26px', cursor: 'pointer',
        background: isActive
          ? 'linear-gradient(135deg, rgba(8,20,18,0.93) 0%, rgba(8,16,15,0.97) 100%)'
          : 'rgba(8,16,14,0.72)',
        border: `1px solid ${(hovered || isActive) ? card.border : 'rgba(255,255,255,0.06)'}`,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        boxShadow: (hovered || isActive)
          ? `0 20px 55px rgba(0,0,0,0.7), 0 0 0 1px ${card.border}, 0 0 38px ${card.glow}`
          : '0 8px 30px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        transition: 'box-shadow 0.4s ease, border-color 0.4s ease, background 0.4s ease',
        minHeight: '215px', display: 'flex', flexDirection: 'column', gap: '14px', overflow: 'hidden',
      }}
    >
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
            background: `radial-gradient(ellipse at 30% 40%, ${card.glow} 0%, transparent 65%)`,
            borderRadius: 'inherit',
          }}
        />
      )}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1, borderRadius: 'inherit',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.01) 40%, transparent 65%)',
      }} />
      <motion.div
        style={{
          position: 'absolute', zIndex: 0, pointerEvents: 'none',
          width: 48, height: 48, borderRadius: '50%',
          background: `radial-gradient(circle, ${card.glow} 0%, transparent 70%)`,
          filter: 'blur(11px)',
        }}
        animate={{ x: [8,28,12,38,8], y: [8,38,65,22,8], opacity: [0.5,0.9,0.4,0.8,0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 2 }}>
        <motion.div
          animate={{ rotate: isActive ? [0,5,-5,0] : 0, scale: isActive ? [1,1.14,1] : 1 }}
          transition={{ duration: 2, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
          style={{
            width: 38, height: 38, borderRadius: '11px',
            background: `${card.accent}18`, border: `1px solid ${card.accent}35`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.05rem', color: card.accent,
            boxShadow: isActive ? `0 0 13px ${card.glow}` : 'none',
            transition: 'box-shadow 0.4s ease', flexShrink: 0,
          }}
        >
          {card.icon}
        </motion.div>
        <div>
          <div style={{
            fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: card.accent, opacity: 0.75, marginBottom: '2px',
          }}>
            {String(index + 1).padStart(2, '0')} — Category
          </div>
          <div style={{ fontSize: '0.97rem', fontWeight: 700, color: '#edfaf8', letterSpacing: '-0.02em' }}>
            {card.label}
          </div>
        </div>
        {isActive && (
          <motion.div
            style={{
              marginLeft: 'auto', width: 7, height: 7, borderRadius: '50%',
              background: card.accent,
              boxShadow: `0 0 8px ${card.glow}, 0 0 18px ${card.glow}`,
            }}
            animate={{ opacity: [1,0.25,1], scale: [1,1.6,1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>

      {/* Accent bar */}
      <motion.div
        style={{
          height: '1.5px', borderRadius: '2px',
          background: `linear-gradient(to right, ${card.accent}, transparent)`,
          position: 'relative', zIndex: 2,
        }}
        animate={{ width: (hovered || isActive) ? '100%' : '30%' }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Text */}
      <div style={{ position: 'relative', zIndex: 2, flexGrow: 1, display: 'flex', alignItems: 'center' }}>
        {isActive
          ? <MorphText text={card.lines[lineIdx]} color={card.accent} />
          : (
            <div style={{
              fontSize: 'clamp(0.85rem, 1.7vw, 0.97rem)',
              color: 'rgba(180,210,205,0.5)', lineHeight: 1.6, letterSpacing: '-0.005em',
            }}>
              {card.lines[0]}
            </div>
          )
        }
      </div>

      {!isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 0.6 : 0 }}
          style={{
            fontSize: '0.63rem', fontWeight: 600, color: card.accent,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            position: 'relative', zIndex: 2,
          }}
        >
          Click to expand
        </motion.div>
      )}

      <motion.div
        style={{
          position: 'absolute', top: 15, right: 15, zIndex: 3,
          width: 6, height: 6, borderRadius: '50%',
          background: card.accent, boxShadow: `0 0 8px ${card.glow}`,
        }}
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
      />
    </motion.div>
  );
};

/* =========================================================
   PREMIUM SECTION TITLE — Framer Motion character stagger
   Matches hero section quality: no canvas, no blur abuse
========================================================= */
const EASE_EXPO = [0.87, 0, 0.13, 1] as const;
const EASE_OUT  = [0.16, 1, 0.3,  1] as const;

const PremiumSectionTitle: React.FC = () => {
  const title = 'About Me';

  return (
    <div
      style={{ textAlign: 'center', marginBottom: '60px', position: 'relative' }}
      aria-label="About Me section"
    >
      {/* ── PORTFOLIO badge ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.18em',
          textTransform: 'uppercase', color: '#00c2a8', marginBottom: '20px',
        }}
      >
        {/* animated rule left */}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
          style={{
            display: 'block', height: '1px', width: '32px',
            background: 'linear-gradient(to right, transparent, #00c2a8)',
            transformOrigin: 'right center',
          }}
        />
        Portfolio
        {/* animated rule right */}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
          style={{
            display: 'block', height: '1px', width: '32px',
            background: 'linear-gradient(to left, transparent, #00c2a8)',
            transformOrigin: 'left center',
          }}
        />
      </motion.div>

      {/* ── MAIN HEADING — word stagger fade-up ── */}
      <h2
        aria-label={title}
        style={{
          fontSize: 'clamp(2.8rem, 7.5vw, 5.5rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-0.035em',
          margin: '0 0 8px 0',
          fontFamily: "'Inter', 'Space Grotesk', system-ui, sans-serif",
          color: '#ffffff',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textShadow: '0 2px 24px rgba(255,255,255,0.10)',
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0 0.24em',
        }}
      >
        {title.split(' ').map((word, wi) => (
          <motion.span
            key={wi}
            style={{ display: 'inline-block' }}
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              delay: 0.05 + wi * 0.14,
              duration: 0.8,
              ease: EASE_EXPO,
            }}
          >
            {wi === title.split(' ').length - 1 ? (
              <span style={{
                color: '#00c2a8',
                textShadow: '0 0 22px rgba(0,194,168,0.28)',
              }}>
                {word}
              </span>
            ) : word}
          </motion.span>
        ))}
      </h2>

      {/* ── ACCENT LINE ── */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.9, ease: EASE_OUT }}
        style={{
          height: '1.5px',
          maxWidth: '160px',
          margin: '14px auto 20px',
          borderRadius: '999px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(0,194,168,0.8) 40%, rgba(0,194,168,1) 60%, transparent 100%)',
          transformOrigin: 'center',
          boxShadow: '0 0 8px rgba(0,194,168,0.25)',
        }}
      />

      {/* ── SUBTITLE ── */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55, duration: 0.65, ease: EASE_OUT }}
        style={{
          fontSize: 'clamp(0.88rem, 1.8vw, 1.02rem)',
          color: 'rgba(180,210,205,0.65)',
          maxWidth: '520px', margin: '0 auto',
          lineHeight: 1.7, letterSpacing: '-0.005em',
          fontFamily: "'Inter', system-ui, sans-serif",
          WebkitFontSmoothing: 'antialiased',
        }}
      >
        B.Tech CSE &middot; AI &amp; Full&#8209;Stack Developer &middot; National Hackathon Finalist
      </motion.p>
    </div>
  );
};

/* =========================================================
   ABOUT SECTION — main export
========================================================= */
const AboutSection: React.FC = () => {
  const [activeCard, setActiveCard] = useState<string>('intro');
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY    = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const fadeOp = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0, 1, 1, 0]);

  const toggleCard = useCallback((id: string) => {
    setActiveCard(prev => (prev === id ? 'intro' : id));
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        position: 'relative',
        padding: '120px 0 140px',
        overflow: 'hidden',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('../assets/about-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed', // Maintains parallax for a premium feel
        minHeight: 'auto',
        display: 'block',
      }}
    >
      {/* base glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(0,194,168,0.08) 0%, rgba(0,0,0,0.2) 80%)',
      }} />

      {/* subtle teal grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(0,194,168,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,194,168,0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      <FloatingParticles />

      {/* parallax ambient orbs */}
      <motion.div style={{ y: bgY, position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '18%', left: '9%',
          width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,194,168,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '12%', right: '7%',
          width: 250, height: 250, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(192,132,252,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
      </motion.div>

      {/* content */}
      <motion.div
        style={{ opacity: fadeOp, position: 'relative', zIndex: 10 }}
        className="container mx-auto px-6"
      >
        {/* ✦ PREMIUM SECTION TITLE */}
        <PremiumSectionTitle />

        {/* cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))',
          gap: '20px', maxWidth: '1100px', margin: '0 auto',
        }}>
          {CARDS.map((card, i) => (
            <AboutCard
              key={card.id} card={card} index={i}
              isActive={activeCard === card.id}
              onClick={() => toggleCard(card.id)}
            />
          ))}
        </div>

        {/* stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55, duration: 0.7 }}
          style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
            gap: '10px 28px', marginTop: '58px',
          }}
        >
          {[
            { value: '2+',   label: 'Internships' },
            { value: '3+',   label: 'Production Apps' },
            { value: '2026', label: 'Hackathon Finalist' },
            { value: 'B.Tech', label: 'CSE 2023–27' },
          ].map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.06 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px', borderRadius: '999px',
                background: 'rgba(0,194,168,0.06)',
                border: '1px solid rgba(0,194,168,0.15)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span style={{
                fontSize: '1.05rem', fontWeight: 800, color: '#00c2a8',
                textShadow: '0 0 10px rgba(0,194,168,0.5)',
              }}>
                {s.value}
              </span>
              <span style={{ fontSize: '0.77rem', color: 'rgba(180,210,205,0.6)', fontWeight: 500 }}>
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
