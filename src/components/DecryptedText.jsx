import React, { useEffect, useState } from 'react';

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//_-';

/**
 * Technical glyph-decoding text animation triggered on mount or triggerKey changes.
 */
export default function DecryptedText({
  text,
  speed = 32,
  maxIterations = 8,
  characters = DEFAULT_CHARS,
  className = '',
  encryptedClassName = '',
  triggerKey,
}) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text);
      setIsScrambling(false);
      return;
    }

    let iteration = 0;
    setIsScrambling(true);

    const interval = window.setInterval(() => {
      const progress = iteration / maxIterations;
      const revealedCount = Math.floor(progress * text.length);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < revealedCount) return char;
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setDisplayText(next);
      iteration += 1;

      if (iteration > maxIterations) {
        window.clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed, maxIterations, characters, triggerKey]);

  return (
    <span className={isScrambling && encryptedClassName ? encryptedClassName : className}>
      {displayText}
    </span>
  );
}
