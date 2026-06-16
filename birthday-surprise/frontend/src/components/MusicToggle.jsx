import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [audio] = useState(() => {
    // Use a free royalty-free birthday-style melody
    // Replace this URL with your own audio file path
    const a = new Audio();
    a.loop = true;
    a.volume = 0.4;
    return a;
  });

  // Placeholder — user can replace the src
  const AUDIO_SRC = '/birthday-music.mp3'; // Place your mp3 in frontend/public/

  useEffect(() => {
    audio.src = AUDIO_SRC;
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggle = () => {
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        console.log('Music autoplay blocked by browser');
      });
    }
    setPlaying(p => !p);
  };

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.2)',
        color: '#fff',
        fontSize: '1.4rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 999,
        boxShadow: playing
          ? '0 0 20px rgba(255,107,157,0.6)'
          : '0 4px 16px rgba(0,0,0,0.3)',
        transition: 'box-shadow 0.3s ease',
      }}
      title={playing ? 'Pause Music' : 'Play Music'}
    >
      {playing ? (
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >🎵</motion.span>
      ) : '🔇'}
    </motion.button>
  );
}
