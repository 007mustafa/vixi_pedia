import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, ChevronRight, Zap } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '80px',
      overflow: 'hidden'
    }}>
      <ParticleBackground />

      <div className="container" style={{
        position: 'relative',
        zIndex: 10,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        alignItems: 'center',
        width: '100%'
      }}>

        {/* Left Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'left' }}>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative' }}
          >
            <h1 style={{
              fontSize: 'clamp(3rem, 5vw, 5rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'white',
              margin: 0
            }}>
              WE ARE <br />
              <span className="animate-pulse" style={{
                background: 'linear-gradient(to right, var(--color-neon-blue), #ffffff, var(--color-brand-purple))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent'
              }}>
                VIXIPEDIA
              </span>
            </h1>
            {/* Background Texture/Glitch element */}
            <div style={{
              position: 'absolute',
              zIndex: -10,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '120%',
              height: '120%',
              background: 'linear-gradient(to right, rgba(0, 243, 255, 0.2), rgba(123, 97, 255, 0.2))',
              filter: 'blur(80px)',
              opacity: 0.4
            }}></div>
          </motion.div>

          {/* Subtext description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: '1.125rem',
              color: '#9ca3af',
              lineHeight: 1.6,
              maxWidth: '42rem',
              fontWeight: 300
            }}
          >
            Elevating brands through <span style={{ color: 'white', fontWeight: 500 }}>futuristic strategies</span> and <span style={{ color: 'white', fontWeight: 500 }}>intelligent automation</span>. We don't just follow trends; we engineer the digital future.
          </motion.p>

          {/* Services Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
          >
            {['AI Automation', 'Social Growth', 'Web Development', 'Strategy'].map((item, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.375rem 0.75rem',
                borderRadius: '0.375rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                fontSize: '0.875rem',
                color: '#d1d5db',
                cursor: 'default',
                transition: 'border-color 0.3s'
              }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(0, 243, 255, 0.5)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
              >
                <Zap size={12} color="var(--color-neon-blue)" />
                {item}
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ display: 'flex', flexDirection: 'row', gap: '1rem', paddingTop: '1rem' }}
          >
            <button style={{
              padding: '1rem 2rem',
              background: 'linear-gradient(to right, var(--color-neon-blue), var(--color-brand-purple))',
              borderRadius: '0.5rem',
              color: 'white',
              fontWeight: 'bold',
              letterSpacing: '0.05em',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s',
              boxShadow: '0 0 20px rgba(0, 243, 255, 0.3)'
            }}>
              <Sparkles size={20} />
              GET STARTED
              <ChevronRight size={20} />
            </button>

            <button style={{
              padding: '1rem 2rem',
              borderRadius: '0.5rem',
              color: 'white',
              fontWeight: 500,
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backgroundColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              transition: 'all 0.3s',
              backdropFilter: 'blur(4px)'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'var(--color-brand-purple)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <div style={{
                width: '2rem',
                height: '2rem',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Play size={16} fill="currentColor" />
              </div>
              View Showreel
            </button>
          </motion.div>
        </div>

        {/* Right Content Area: Empty to maintain grid layout */}
        <div></div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        <span style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#6b7280' }}>Scroll</span>
        <div style={{ width: '1px', height: '3rem', background: 'linear-gradient(to bottom, var(--color-neon-blue), transparent)' }}></div>
      </motion.div>
    </section>
  );
};

export default Hero;
