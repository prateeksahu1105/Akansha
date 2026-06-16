import { useState, useEffect } from 'react';

export default function TypewriterText({ 
  lines = [], 
  speed = 60, 
  lineDelay = 800,
  onComplete,
  style = {},
  lineStyles = []
}) {
  const [displayed, setDisplayed] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      if (onComplete) onComplete();
      return;
    }

    if (currentChar < lines[currentLine].length) {
      const timeout = setTimeout(() => {
        setDisplayed(prev => {
          const next = [...prev];
          next[currentLine] = (next[currentLine] || '') + lines[currentLine][currentChar];
          return next;
        });
        setCurrentChar(c => c + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, lineDelay);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, lines, speed, lineDelay]);

  return (
    <div style={{ ...style }}>
      {displayed.map((text, i) => (
        <p
          key={i}
          style={{
            fontFamily: 'var(--font-display)',
            lineHeight: 1.4,
            marginBottom: '0.8rem',
            ...(lineStyles[i] || {}),
          }}
        >
          {text}
          {i === currentLine && !done && (
            <span style={{
              display: 'inline-block',
              width: '3px',
              height: '1.1em',
              background: 'var(--pink)',
              marginLeft: '2px',
              verticalAlign: 'middle',
              animation: 'cursorBlink 0.8s step-end infinite',
            }} />
          )}
        </p>
      ))}
      <style>{`
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
