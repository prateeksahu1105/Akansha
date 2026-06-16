import { useEffect, useRef } from 'react';

export default function FloatingParticles({ count = 30 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const size = Math.random() * 6 + 2;
      const colors = ['#ff6b9d', '#a855f7', '#60a5fa', '#22d3ee', '#fbbf24'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const x = Math.random() * 100;
      const delay = Math.random() * 8;
      const duration = Math.random() * 10 + 8;

      el.style.cssText = `
        position: fixed;
        left: ${x}vw;
        bottom: -20px;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 0 ${size * 2}px ${color};
        pointer-events: none;
        opacity: 0;
        animation: particleRise ${duration}s ${delay}s ease-in-out infinite;
        z-index: 1;
      `;
      container.appendChild(el);
      particles.push(el);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes particleRise {
        0% { transform: translateY(0) scale(1); opacity: 0; }
        10% { opacity: 0.8; }
        80% { opacity: 0.5; }
        100% { transform: translateY(-105vh) scale(0.3); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      particles.forEach(p => p.remove());
      style.remove();
    };
  }, [count]);

  return <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1 }} />;
}
