import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function FinalSurprise() {
  const [phase, setPhase] = useState(0); // 0: hidden, 1: "one more thing...", 2: reveal, 3: full
  const [inView, setInView] = useState(false);
  const [firedFireworks, setFiredFireworks] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          setInView(true);
        }
      },
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    setPhase(1);
    const t1 = setTimeout(() => setPhase(2), 2500);
    const t2 = setTimeout(() => setPhase(3), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [inView]);

  useEffect(() => {
    if (phase === 3 && !firedFireworks) {
      setFiredFireworks(true);
      fireFireworks();
    }
  }, [phase]);

  const fireFireworks = () => {
    const duration = 5000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24'],
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Big bursts
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24', '#22d3ee'],
      });
    }, 500);
  };

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        position: 'relative',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(168,85,247,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <AnimatePresence mode="wait">
        {phase === 1 && (
          <motion.div
            key="phase1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              fontWeight: 800,
              color: 'rgba(255,255,255,0.7)',
              letterSpacing: '0.05em',
            }}>
              One More Thing...
            </h2>
          </motion.div>
        )}

        {phase >= 2 && (
          <motion.div
            key="phase2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', stiffness: 100 }}
            style={{ maxWidth: '700px' }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ fontSize: '5rem', marginBottom: '24px' }}
            >
              ❤️
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #ff6b9d, #a855f7, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '24px',
              }}
            >
              Tera Bhai Hamesha Tere Saath Hai 💙❤️
            </motion.h2>

            {phase >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <p style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                  color: 'rgba(255,255,255,0.75)',
                  lineHeight: 1.7,
                  marginBottom: '48px',
                }}>
                  "Train mein mila tha ek stranger,<br />
                  aaj woh meri sab se badi dost hai."
                </p>

                {/* Floating hearts */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      y: -120,
                      x: (Math.random() - 0.5) * 100,
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.25,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                    style={{
                      display: 'inline-block',
                      fontSize: '1.5rem',
                      margin: '0 6px',
                      position: 'absolute',
                      left: `${10 + i * 7}%`,
                      bottom: '20%',
                    }}
                  >
                    {['❤️', '💕', '💖', '🩷', '💗'][i % 5]}
                  </motion.span>
                ))}

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '32px',
                    padding: '40px',
                    boxShadow: '0 0 60px rgba(255,107,157,0.2)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <motion.h1
                    animate={{
                      textShadow: [
                        '0 0 20px rgba(255,107,157,0.8)',
                        '0 0 40px rgba(168,85,247,0.8)',
                        '0 0 20px rgba(96,165,250,0.8)',
                        '0 0 20px rgba(255,107,157,0.8)',
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2rem, 6vw, 4rem)',
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, #ff6b9d, #a855f7, #60a5fa, #fbbf24)',
                      backgroundSize: '200% auto',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'shimmer 4s linear infinite',
                      letterSpacing: '0.02em',
                    }}
                  >
                    Happy Birthday Once Again 🎂✨
                  </motion.h1>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
