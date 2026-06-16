import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HEARTS = ['❤️', '💕', '💖', '💗', '💝', '💓', '🩷'];

function FloatingHeart({ style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0, scale: 0.5 }}
      animate={{ opacity: [0, 1, 1, 0], y: -200, scale: [0.5, 1.2, 1, 0.8], rotate: [0, 15, -10, 5] }}
      transition={{ duration: 3, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        fontSize: style.size,
        left: style.x,
        top: style.y,
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      {HEARTS[Math.floor(Math.random() * HEARTS.length)]}
    </motion.div>
  );
}

export default function FloatingHearts({ ambient = false }) {
  const [hearts, setHearts] = useState([]);

  // Ambient hearts that appear randomly
  useState(() => {
    if (!ambient) return;
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-15),
        {
          id: Date.now(),
          x: `${Math.random() * 90}vw`,
          y: `${60 + Math.random() * 30}vh`,
          size: `${Math.random() * 20 + 14}px`,
        }
      ]);
    }, 1200);
    return () => clearInterval(interval);
  });

  const spawnHeart = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHearts(prev => [
      ...prev.slice(-20),
      {
        id: Date.now(),
        x: `${e.clientX - 20}px`,
        y: `${e.clientY - 20}px`,
        size: `${Math.random() * 16 + 16}px`,
      }
    ]);
  };

  return (
    <div
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 4 }}
      onMouseMove={spawnHeart}
    >
      <AnimatePresence>
        {hearts.map(h => (
          <FloatingHeart key={h.id} style={{ x: h.x, y: h.y, size: h.size }} />
        ))}
      </AnimatePresence>
    </div>
  );
}
