import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import StarField from '../components/StarField';
import FloatingParticles from '../components/FloatingParticles';
import TypewriterText from '../components/TypewriterText';

// ── Customize these ──────────────────────────────────────────
const FRIEND_NAME = 'Akansha'; // ← Change to your friend's name
// ─────────────────────────────────────────────────────────────

const TYPEWRITER_LINES = [
  `Hey ${FRIEND_NAME} ❤️`,
  'I made something special for you...',
  'Click below to begin your birthday surprise 🎂',
];

const LINE_STYLES = [
  {
    fontSize: 'clamp(2rem, 6vw, 4rem)',
    fontWeight: 800,
    background: 'linear-gradient(135deg, #ff6b9d, #f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  {
    fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
    fontWeight: 400,
    color: 'rgba(255,255,255,0.75)',
  },
  {
    fontSize: 'clamp(0.95rem, 2.5vw, 1.3rem)',
    fontWeight: 400,
    color: 'rgba(255,255,255,0.55)',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [typingDone, setTypingDone] = useState(false);
  const [clicked, setClicked] = useState(false);

  const handleStart = () => {
    setClicked(true);
    setTimeout(() => navigate('/surprise'), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.6 }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 50% 50%, #0d0620 0%, #050510 100%)',
      }}
    >
      {/* Stars */}
      <StarField />

      {/* Particles */}
      <FloatingParticles count={25} />

      {/* Ambient glow orbs */}
      <div style={{
        position: 'absolute',
        width: '600px', height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        animation: 'pulseOrb 6s ease-in-out infinite',
      }} />

      <style>{`
        @keyframes pulseOrb {
          0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.6; }
          50% { transform: translate(-50%,-50%) scale(1.2); opacity: 1; }
        }
        @keyframes buttonGlow {
          0%, 100% { box-shadow: 0 0 30px rgba(168,85,247,0.5), 0 0 60px rgba(255,107,157,0.3); }
          50% { box-shadow: 0 0 50px rgba(168,85,247,0.9), 0 0 100px rgba(255,107,157,0.5); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>

      {/* Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          padding: 'clamp(16px, 5vw, 20px) clamp(16px, 5vw, 32px)',
          maxWidth: '700px',
          width: '100%',
        }}
      >
        {/* Cake emoji */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: '4rem', marginBottom: '32px' }}
        >
          🎂
        </motion.div>

        {/* Typewriter */}
        <TypewriterText
          lines={TYPEWRITER_LINES}
          speed={55}
          lineDelay={700}
          lineStyles={LINE_STYLES}
          onComplete={() => setTypingDone(true)}
          style={{ marginBottom: '48px', textAlign: 'center' }}
        />

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={typingDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, type: 'spring' }}
        >
          <motion.button
            onClick={handleStart}
            disabled={clicked}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 3vw, 1.25rem)',
              fontWeight: 700,
              letterSpacing: '0.05em',
              color: '#fff',
              background: 'linear-gradient(135deg, #ff6b9d 0%, #a855f7 50%, #60a5fa 100%)',
              backgroundSize: '200% auto',
              border: 'none',
              borderRadius: '50px',
              padding: '18px 56px',
              cursor: 'pointer',
              animation: 'buttonGlow 2s ease-in-out infinite, shimmer 3s linear infinite',
              transition: 'all 0.3s ease',
              opacity: clicked ? 0.7 : 1,
            }}
          >
            {clicked ? '✨ Loading...' : '🎁 Start Surprise'}
          </motion.button>

          {/* Pulse rings */}
          {typingDone && !clicked && (
            <>
              {[0, 0.5, 1].map((delay) => (
                <div
                  key={delay}
                  style={{
                    position: 'absolute',
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '200px', height: '60px',
                    borderRadius: '50px',
                    border: '2px solid rgba(168,85,247,0.4)',
                    animation: `pulseRing 2s ${delay}s ease-out infinite`,
                    pointerEvents: 'none',
                  }}
                />
              ))}
            </>
          )}
        </motion.div>

        {/* Subtle hint */}
        {typingDone && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            transition={{ delay: 1 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              color: 'rgba(255,255,255,0.45)',
              marginTop: '24px',
              letterSpacing: '0.05em',
            }}
          >
            Made with ❤️ by your bhai 💙
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
}
