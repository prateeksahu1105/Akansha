import { useEffect, useState } from 'react';

const BALLOON_COLORS = [
  '#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24', '#22d3ee',
  '#f472b6', '#818cf8', '#34d399',
];

function Balloon({ color, left, delay, duration }) {
  return (
    <div style={{
      position: 'fixed',
      left: `${left}%`,
      bottom: '-120px',
      zIndex: 5,
      animation: `balloonUp ${duration}s ${delay}s ease-in-out forwards`,
      pointerEvents: 'none',
    }}>
      <div style={{ animation: 'balloonSway 2s ease-in-out infinite alternate' }}>
        {/* Balloon body */}
        <div style={{
          width: '50px',
          height: '60px',
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          background: `radial-gradient(circle at 35% 35%, ${color}dd, ${color})`,
          boxShadow: `0 0 20px ${color}66, inset -8px -8px 20px rgba(0,0,0,0.2), inset 8px 8px 20px rgba(255,255,255,0.3)`,
          position: 'relative',
        }}>
          {/* Shine */}
          <div style={{
            position: 'absolute',
            top: '12px', left: '12px',
            width: '12px', height: '8px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)',
            transform: 'rotate(-30deg)',
          }} />
          {/* Knot */}
          <div style={{
            position: 'absolute',
            bottom: '-6px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: color,
          }} />
        </div>
        {/* String */}
        <div style={{
          width: '1px',
          height: '60px',
          background: `${color}88`,
          margin: '0 auto',
        }} />
      </div>
    </div>
  );
}

export default function BalloonFloat({ active = false, count = 12 }) {
  const [balloons, setBalloons] = useState([]);

  useEffect(() => {
    if (!active) return;
    const b = Array.from({ length: count }, (_, i) => ({
      id: i,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      left: 5 + (i * (90 / count)) + (Math.random() * 8 - 4),
      delay: Math.random() * 3,
      duration: 8 + Math.random() * 5,
    }));
    setBalloons(b);
  }, [active, count]);

  return (
    <>
      <style>{`
        @keyframes balloonUp {
          0% { transform: translateY(0); opacity: 0; }
          5% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(-110vh); opacity: 0; }
        }
        @keyframes balloonSway {
          0% { transform: rotate(-8deg); }
          100% { transform: rotate(8deg); }
        }
      `}</style>
      {balloons.map(b => (
        <Balloon key={b.id} {...b} />
      ))}
    </>
  );
}
