import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiBlast({ trigger = false, continuous = false }) {
  const firedRef = useRef(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!trigger) return;

    const fire = (particleRatio, opts) => {
      confetti({
        ...opts,
        origin: { y: 0.6 },
        particleCount: Math.floor(300 * particleRatio),
        colors: ['#ff6b9d', '#a855f7', '#60a5fa', '#fbbf24', '#22d3ee', '#ffffff', '#f472b6'],
      });
    };

    const burst = () => {
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    };

    if (!firedRef.current) {
      burst();
      firedRef.current = true;
    }

    if (continuous) {
      intervalRef.current = setInterval(() => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff6b9d', '#a855f7', '#60a5fa'],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff6b9d', '#a855f7', '#60a5fa'],
        });
      }, 400);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [trigger, continuous]);

  return null;
}
