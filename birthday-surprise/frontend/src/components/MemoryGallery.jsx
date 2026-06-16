import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import memoriesData from '../data/memories';
import Lightbox from './Lightbox';

// Fallback demo photos if no real photos loaded
const DEMO_PHOTOS = Array.from({ length: 9 }, (_, i) => ({
  image: `https://picsum.photos/seed/${i + 42}/600/${400 + i * 30}`,
  caption: memoriesData[i]?.caption || `Memory ${i + 1} 💕`,
}));

export default function MemoryGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  // Merge memories data with demo fallbacks
  const photos = memoriesData.map((m, i) => ({
    image: imgErrors[i] ? DEMO_PHOTOS[i % DEMO_PHOTOS.length].image : m.image,
    caption: m.caption,
  }));

  const handleError = (i) => {
    setImgErrors(prev => ({ ...prev, [i]: true }));
  };

  return (
    <section style={{ padding: '60px 20px 80px', position: 'relative' }}>
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '48px' }}
      >
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.8rem, 5vw, 3rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #ff6b9d, #a855f7, #60a5fa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '12px',
        }}>
          Our Beautiful Memories Together ✨
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-body)', fontSize: '1rem' }}>
          Every picture tells a story of us 💕
        </p>
      </motion.div>

      {/* Masonry Grid */}
      <div className="masonry-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            className="masonry-item"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            viewport={{ once: true, amount: 0.1 }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            onClick={() => setLightboxIndex(i)}
            style={{ cursor: 'pointer', position: 'relative' }}
          >
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
              transition: 'all 0.3s ease',
            }}>
              <img
                src={photo.image}
                alt={photo.caption}
                loading="lazy"
                onError={() => handleError(i)}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transition: 'transform 0.4s ease',
                }}
              />
              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(0deg, rgba(5,5,16,0.85) 0%, rgba(168,85,247,0.15) 100%)',
                  display: 'flex', alignItems: 'flex-end',
                  padding: '16px',
                }}
              >
                <p style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '1rem',
                  color: '#fff',
                  textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                }}>
                  {photo.caption}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={photos}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
