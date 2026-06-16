import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from '../components/StarField';
import FloatingParticles from '../components/FloatingParticles';
import FloatingHearts from '../components/FloatingHearts';
import BalloonFloat from '../components/BalloonFloat';
import ConfettiBlast from '../components/ConfettiBlast';
import MemoryGallery from '../components/MemoryGallery';
import Timeline from '../components/Timeline';
import SpecialMessage from '../components/SpecialMessage';
import FinalSurprise from '../components/FinalSurprise';
import MusicToggle from '../components/MusicToggle';

// ── Customize ─────────────────────────────────────────────────
const FRIEND_NAME = 'Akansha'; // ← Change to your friend's name
// ─────────────────────────────────────────────────────────────

const HB_LETTERS = `HAPPY BIRTHDAY ${FRIEND_NAME}`.split('').map((l, i) => ({ char: l, key: i }));

const QUOTES = [
  { text: '"Train mein mili thi ek stranger — aaj woh meri sabse badi dost, meri best sister hai. Zindagi ka sabse acha surprise tha yeh."', author: '— Tera Bhai 🚂💕' },
  { text: '"Jhagda karo, tease karo, ek doosre ko pakao — par end of the day ek doosre ke liye hamesha ready rehna. Yahi toh asli dosti hai."', author: '— Momo Wale Din Ki Yaad 🥟😂' },
  { text: '"Tu mujhe annoying bolti hai, main tujhe pagal bolta hoon — aur phir bhi dono roz baat karte hain. Matlab iska kya? Pyaar hai yaar, pyaar! 😤❤️"', author: '— Tere Sab Se Ache Bhai Ki Taraf Se 💙' },
];

function AnimatedBirthdayText({ onEasterEgg }) {
  const [clickCount, setClickCount] = useState(0);
  const [showEaster, setShowEaster] = useState(false);

  const handleClick = () => {
    const count = clickCount + 1;
    setClickCount(count);
    if (count >= 5) {
      setShowEaster(true);
      setClickCount(0);
    }
  };

  return (
    <div onClick={handleClick} style={{ cursor: 'pointer', userSelect: 'none' }}>
      <motion.h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 7vw, 5.5rem)',
          fontWeight: 900,
          letterSpacing: '0.02em',
          lineHeight: 1.1,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '4px',
          cursor: 'pointer',
        }}
        title="Click me 5 times... 😉"
      >
        {HB_LETTERS.map(({ char, key }) => (
          <motion.span
            key={key}
            initial={{ opacity: 0, y: 40, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: key * 0.06,
              type: 'spring',
              stiffness: 200,
              damping: 15,
            }}
            whileHover={{
              scale: 1.4,
              textShadow: '0 0 30px rgba(255,107,157,1)',
              transition: { duration: 0.15 },
            }}
            style={{
              display: 'inline-block',
              background: `linear-gradient(135deg, hsl(${(key * 20) % 360},100%,70%), hsl(${(key * 20 + 60) % 360},100%,65%))`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: `drop-shadow(0 0 8px hsl(${(key * 20) % 360},100%,60%))`,
              padding: char === ' ' ? '0 8px' : '0',
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Click counter hint */}
      {clickCount > 0 && clickCount < 5 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.4)',
            textAlign: 'center',
            marginTop: '8px',
          }}
        >
          {5 - clickCount} more clicks... 👀
        </motion.p>
      )}

      {/* Easter egg popup */}
      <AnimatePresence>
        {showEaster && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onAnimationComplete={() => setTimeout(() => setShowEaster(false), 5000)}
            style={{
              position: 'fixed',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 999,
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,107,157,0.4)',
              borderRadius: '28px',
              padding: '40px 48px',
              textAlign: 'center',
              boxShadow: '0 0 80px rgba(255,107,157,0.4)',
              maxWidth: '400px',
              width: '90%',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎉</div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #ff6b9d, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '12px',
            }}>
              You found the hidden message ❤️
            </h3>
            <p style={{
              fontFamily: 'var(--font-script)',
              fontSize: '1.15rem',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.6,
            }}>
              Ek chhupi hui baat: tu meri zindagi ki sabse unexpected aur sabse badi gift hai. Train ne mila diya, dil ne sab sambhal liya. 🚂💕 Happy Birthday Akansha!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QuoteCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(c => (c + 1) % QUOTES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative', minHeight: '120px' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '28px 32px',
            textAlign: 'center',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.65,
            marginBottom: '12px',
          }}>
            {QUOTES[current].text}
          </p>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            color: 'var(--purple)',
          }}>
            {QUOTES[current].author}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
        {QUOTES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: i === current ? 'var(--pink)' : 'rgba(255,255,255,0.3)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Next Step Button ─────────────────────────────────────────
function NextStepButton({ label, sublabel, color1, color2, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      style={{ textAlign: 'center', padding: '48px 20px 64px' }}
    >
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.9rem',
        color: 'rgba(255,255,255,0.4)',
        marginBottom: '20px',
        letterSpacing: '0.05em',
      }}>
        {sublabel}
      </p>
      <motion.button
        onClick={onClick}
        whileHover={{
          scale: 1.07,
          boxShadow: `0 0 60px ${color1}cc, 0 0 120px ${color2}55`,
        }}
        whileTap={{ scale: 0.94 }}
        animate={{
          boxShadow: [
            `0 0 28px ${color1}88`,
            `0 0 48px ${color2}99`,
            `0 0 28px ${color1}88`,
          ],
        }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{
          padding: '18px 48px',
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          fontWeight: 800,
          color: '#fff',
          background: `linear-gradient(135deg, ${color1}, ${color2})`,
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          letterSpacing: '0.04em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Shimmer effect */}
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '40%', height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
            pointerEvents: 'none',
          }}
        />
        {label}
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          style={{ fontSize: '1.2rem' }}
        >
          →
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
// ────────────────────────────────────────────────────────────

export default function SurprisePage() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  // step: 0=nothing after gallery, 1=timeline, 2=message, 3=final
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroVisible(true), 300);
    const t2 = setTimeout(() => setShowConfetti(true), 600);
    const t3 = setTimeout(() => setShowBalloons(true), 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const handleShowMemories = () => {
    setShowGallery(true);
    setTimeout(() => {
      document.getElementById('memories-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  const handleNextStep = (nextStep, sectionId) => {
    setStep(nextStep);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}
    >
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0,
        background: 'radial-gradient(ellipse at 30% 20%, #1a0630 0%, #05050f 60%, #000510 100%)',
        zIndex: -1,
      }} />

      <StarField />
      <FloatingParticles count={20} />
      <FloatingHearts ambient={true} />
      <BalloonFloat active={showBalloons} count={14} />
      <ConfettiBlast trigger={showConfetti} />
      <MusicToggle />

      {/* ═══════════════════════════════════════════
          SECTION 1 — BIRTHDAY HERO
          ═══════════════════════════════════════════ */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        position: 'relative',
        textAlign: 'center',
      }}>
        {/* Hero glow backdrop */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(168,85,247,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <AnimatePresence>
          {heroVisible && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
              style={{ position: 'relative', zIndex: 5, maxWidth: '900px' }}
            >
              {/* Emoji row */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                style={{ fontSize: '3.5rem', marginBottom: '32px', letterSpacing: '8px' }}
              >
                🎉🎂🎊✨🎈
              </motion.div>

              {/* Main animated birthday text */}
              <AnimatedBirthdayText />

              {/* Emoji row 2 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                style={{ fontSize: '2.5rem', marginTop: '24px', letterSpacing: '6px' }}
              >
                🎁💕🌟
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 0.8 }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
                  color: 'rgba(255,255,255,0.7)',
                  marginTop: '32px',
                  lineHeight: 1.7,
                }}
              >
                Train mein mili thi ek stranger 🚂 — aaj woh meri sabse khaas dost, meri behen hai ❤️
              </motion.p>

              {/* Quote section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.2, duration: 0.8 }}
                style={{ marginTop: '48px' }}
              >
                <QuoteCarousel />
              </motion.div>

              {/* Memories Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4.5, duration: 0.8 }}
                style={{ marginTop: '48px', textAlign: 'center' }}
              >
                {!showGallery ? (
                  <motion.button
                    onClick={handleShowMemories}
                    whileHover={{
                      scale: 1.06,
                      boxShadow: '0 0 50px rgba(255,107,157,0.8), 0 0 100px rgba(168,85,247,0.4)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      boxShadow: [
                        '0 0 24px rgba(255,107,157,0.5)',
                        '0 0 40px rgba(168,85,247,0.6)',
                        '0 0 24px rgba(255,107,157,0.5)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                      padding: '16px 40px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: '#fff',
                      background: 'linear-gradient(135deg, #ff6b9d, #a855f7)',
                      border: 'none',
                      borderRadius: '50px',
                      cursor: 'pointer',
                      letterSpacing: '0.04em',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <span style={{ fontSize: '1.3rem' }}>📸</span>
                    Hamari Memories Dekho
                    <span style={{ fontSize: '1.3rem' }}>💕</span>
                  </motion.button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
                  >
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      style={{ fontSize: '1.5rem' }}
                    >
                      ↓
                    </motion.div>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}>
                      Neeche dekho 👀
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2 — MEMORY GALLERY (conditional)
          ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            id="memories-section"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <MemoryGallery />

            {/* ── Next Button after Gallery ── */}
            {step === 0 && (
              <NextStepButton
                label="Aage Aur Bhi Hai... 🎁"
                sublabel="Hamari kahani abhi khatam nahi hui!"
                color1="#a855f7"
                color2="#60a5fa"
                onClick={() => handleNextStep(1, 'timeline-section')}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════
          SECTION 3 — TIMELINE (step >= 1)
          ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            id="timeline-section"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, type: 'spring', stiffness: 70 }}
          >
            <Timeline />

            {step === 1 && (
              <NextStepButton
                label="Ek Special Message Bhi Hai 💌"
                sublabel="Dil se likha hai, padh lena zaroor!"
                color1="#ff6b9d"
                color2="#a855f7"
                onClick={() => handleNextStep(2, 'message-section')}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════
          SECTION 4 — SPECIAL MESSAGE (step >= 2)
          ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            id="message-section"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, type: 'spring', stiffness: 70 }}
          >
            <SpecialMessage />

            {step === 2 && (
              <NextStepButton
                label="Aakhri Surprise! 🎊"
                sublabel="Yeh waala tere liye sabse khaas hai..."
                color1="#fbbf24"
                color2="#ff6b9d"
                onClick={() => handleNextStep(3, 'final-section')}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════
          SECTION 5 — FINAL SURPRISE (step >= 3)
          ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {step >= 3 && (
          <motion.div
            id="final-section"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', stiffness: 60 }}
          >
            <FinalSurprise />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      {step >= 3 && (
        <footer style={{
          textAlign: 'center',
          padding: '40px 20px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.05em',
          }}>
            Made with 💙❤️ by your annoying but loving bhai
          </p>
        </footer>
      )}

    </motion.div>
  );
}
