import { motion, AnimatePresence } from 'framer-motion';

export default function GlassmorphismPopup({ onYes }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 5, 16, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '20px',
        }}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.6, opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '32px',
            padding: '48px 40px',
            maxWidth: '480px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 0 80px rgba(168,85,247,0.25), 0 30px 60px rgba(0,0,0,0.4)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Glow orb top */}
          <div style={{
            position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
            width: '200px', height: '200px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168,85,247,0.3), transparent 70%)',
            pointerEvents: 'none',
          }} />

          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '4rem', marginBottom: '16px' }}
          >
            📸
          </motion.div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 4vw, 2rem)',
            fontWeight: 800,
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #ff6b9d, #a855f7, #60a5fa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Want to see our memories?
          </h2>

          <p style={{
            color: 'rgba(255,255,255,0.65)',
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            marginBottom: '36px',
            lineHeight: 1.6,
          }}>
            Teri kuch photos hain jo mujhe bahut pasand hain 📸 — train se leke momo tak, sab kuch! Dekh le ek baar? 😄
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(255,107,157,0.7)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onYes}
              style={{
                padding: '14px 36px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, #ff6b9d, #a855f7)',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                boxShadow: '0 0 24px rgba(255,107,157,0.5)',
              }}
            >
              Yes ❤️
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(96,165,250,0.7)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onYes}
              style={{
                padding: '14px 36px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, #60a5fa, #22d3ee)',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                boxShadow: '0 0 24px rgba(96,165,250,0.5)',
              }}
            >
              Of Course 😄
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
