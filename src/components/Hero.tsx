import { motion } from 'framer-motion';
import { Calendar, Utensils } from 'lucide-react';

export function Hero() {
  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
      style={{ background: '#000' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/rm-rooftop-aerial.jpg"
          alt="Royal Moon Rooftop"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle gradient for readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.15) 50%, transparent 75%)',
          }}
        />
      </div>

      {/* Layout: heading at top, buttons at bottom */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between px-6 md:px-12">

        {/* TOP — Heading + description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ paddingTop: '96px', maxWidth: '520px' }}
        >
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.8rem, 6vw, 4rem)',
              fontWeight: 700,
              lineHeight: 1.08,
              color: '#ffffff',
              marginBottom: '1rem',
              letterSpacing: '-0.01em',
              textShadow: '0 2px 18px rgba(0,0,0,0.28)',
            }}
          >
            Dine Above
            <br />
            <span style={{ color: '#C8102E' }}>The City</span>
          </h1>

          <p
            style={{
              fontSize: '0.9rem',
              lineHeight: 1.8,
              color: 'rgba(255,255,255,0.80)',
              maxWidth: '380px',
              textShadow: '0 1px 6px rgba(0,0,0,0.20)',
            }}
          >
            Experience delicious food, refreshing nature, open sky and a magical
            rooftop ambience that stays in your heart.
          </p>
        </motion.div>

        {/* BOTTOM — Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            paddingBottom: '72px',
            display: 'flex',
            gap: '0.875rem',
            flexWrap: 'wrap',
          }}
        >
          {/* Reserve Table — red solid */}
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 8px 24px rgba(200,16,46,0.45)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => scrollToSection('#reservations')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.7rem',
              borderRadius: '9999px',
              background: '#C8102E',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(200,16,46,0.32)',
            }}
          >
            <Calendar size={17} />
            Reserve Table
          </motion.button>

          {/* Explore Menu — glass */}
          <motion.button
            whileHover={{
              scale: 1.04,
              background: 'rgba(255,255,255,0.22)',
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={() => scrollToSection('#menu')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.7rem',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.13)',
              backdropFilter: 'blur(12px) saturate(180%)',
              WebkitBackdropFilter: 'blur(12px) saturate(180%)',
              border: '1px solid rgba(255,255,255,0.40)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.28)',
            }}
          >
            <Utensils size={17} />
            Explore Menu
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        onClick={() => scrollToSection('#features')}
      >
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.13)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.30)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="14" height="9" viewBox="0 0 14 9" fill="none">
            <path d="M1 1l6 6 6-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
