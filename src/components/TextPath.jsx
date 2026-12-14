import React, { useEffect, useId, useMemo, useRef } from 'react';

const DEFAULT_CIRCLE_PATH =
  'M 120, 120 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0';

/**
 * Animated SVG TextPath component that flows text seamlessly along any SVG path.
 */
export default function TextPath({
  text = 'INAUGURATION • ',
  path = DEFAULT_CIRCLE_PATH,
  className = '',
  duration = 21,
  reversed = false,
  fontSize = '15px',
  letterSpacing = '0.24em',
  viewBox = '0 0 240 240',
  pathScale = 1,
  showGuidePath = false,
  children,
}) {
  const pathId = useId().replace(/:/g, '');
  const pathRef = useRef(null);
  const textPathRef = useRef(null);

  const unit = useMemo(() => (text.endsWith(' ') ? text : `${text} `), [text]);
  const repeatedText = useMemo(() => unit.repeat(10), [unit]);

  useEffect(() => {
    const textPathEl = textPathRef.current;
    const pathEl = pathRef.current;
    if (!textPathEl || !pathEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      textPathEl.setAttribute('startOffset', '0');
      return;
    }

    let unitLen = 200;
    const measure = () => {
      try {
        const measured = textPathEl.getSubStringLength(0, unit.length);
        if (measured > 10) unitLen = measured;
      } catch {
        // Fallback keeps smooth motion if SVG text measurement is unavailable
      }
    };

    measure();
    document.fonts?.ready?.then(measure);

    let frameId = 0;
    let startTime = null;
    const cycleMs = Math.max(duration, 1) * 1000;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const progress = ((now - startTime) % cycleMs) / cycleMs;
      const offset = reversed ? -progress * unitLen : -(1 - progress) * unitLen;

      textPathEl.setAttribute('startOffset', offset.toFixed(2));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [unit, duration, reversed, fontSize, letterSpacing]);

  return (
    <div className={`text-path-wrapper ${className}`}>
      <svg viewBox={viewBox} className="text-path-svg" role="img" aria-label={text}>
        <defs>
          <path
            ref={pathRef}
            id={pathId}
            d={path}
            transform={
              pathScale !== 1
                ? `translate(120 120) scale(${pathScale}) translate(-120 -120)`
                : undefined
            }
          />
        </defs>

        {showGuidePath && (
          <use href={`#${pathId}`} className="text-path-guide" fill="none" />
        )}

        <text className="text-path-text" style={{ fontSize, letterSpacing }}>
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0">
            {repeatedText}
          </textPath>
        </text>
      </svg>

      {children && <div className="text-path-center">{children}</div>}
    </div>
  );
}
