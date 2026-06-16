import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Lightbox({ photos, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrent(c => (c + 1) % photos.length);
      if (e.key === 'ArrowLeft') setCurrent(c => (c - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [photos, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(5,5,16,0.95)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
      }}
    >
      <motion.div
        key={current}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: '90vw',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <img
          src={photos[current].image}
          alt={photos[current].caption}
          style={{
            maxWidth: '100%',
            maxHeight: '72vh',
            objectFit: 'contain',
            borderRadius: '20px',
            boxShadow: '0 0 60px rgba(168,85,247,0.4), 0 20px 60px rgba(0,0,0,0.6)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/${current + 10}/800/600`;
          }}
        />

        {photos[current].caption && (
          <p style={{
            fontFamily: 'var(--font-script)',
            fontSize: '1.3rem',
            color: 'rgba(255,255,255,0.85)',
            textAlign: 'center',
          }}>
            {photos[current].caption}
          </p>
        )}

        {/* Navigation */}
        {photos.length > 1 && (
          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrent(c => (c - 1 + photos.length) % photos.length); }}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '50px',
                color: '#fff',
                padding: '10px 24px',
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 600,
                backdropFilter: 'blur(10px)',
              }}
            >← Prev</button>
            <span style={{ color: 'rgba(255,255,255,0.5)', alignSelf: 'center', fontFamily: 'var(--font-body)' }}>
              {current + 1} / {photos.length}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrent(c => (c + 1) % photos.length); }}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '50px',
                color: '#fff',
                padding: '10px 24px',
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 600,
                backdropFilter: 'blur(10px)',
              }}
            >Next →</button>
          </div>
        )}
      </motion.div>

      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'fixed', top: '20px', right: '24px',
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '50%',
          width: '44px', height: '44px',
          color: '#fff', fontSize: '1.2rem',
          cursor: 'pointer',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >✕</button>
    </motion.div>
  );
}
