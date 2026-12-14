import React, { useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Realistic draped satin silk ceremonial ribbon with brushed-metal stanchions,
 * pleated end clamps, woven twill texture, dynamic sheen, and central satin bow.
 */
export default function RibbonStage({ ribbonRef, cut, armed, onCut }) {
  const uid = useId().replace(/:/g, '');
  const silkGradId = `silk-${uid}`;
  const sheenGradId = `sheen-${uid}`;
  const weavePatternId = `weave-${uid}`;
  const foldLeftId = `fold-l-${uid}`;
  const foldRightId = `fold-r-${uid}`;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onCut();
    }
  };

  // Subtle catenary sag when idle, tautening smoothly when cursor arms the ribbon
  const topCurveY = armed ? 43 : 49;
  const bottomCurveY = armed ? 91 : 97;

  return (
    <div
      ref={ribbonRef}
      className={`ribbon-stage ${cut ? 'is-cut' : ''} ${armed ? 'is-armed' : ''}`}
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') onCut();
      }}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={cut ? -1 : 0}
      aria-label="Ceremonial satin ribbon. Sweep scissor cursor across to cut and inaugurate."
      aria-disabled={cut}
    >
      {/* Left brushed-metal stanchion & fabric clamp */}
      <div className="stanchion stanchion-left" aria-hidden="true">
        <span className="stanchion-finial" />
        <span className="stanchion-collar" />
        <span className="stanchion-clamp" />
      </div>

      {/* Left silk ribbon segment */}
      <motion.div
        className="ribbon-half ribbon-left"
        animate={
          cut
            ? { x: -120, y: 74, rotate: -19, opacity: 0 }
            : { x: 0, y: 0, rotate: 0, opacity: 1 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          className="ribbon-svg"
          viewBox="0 0 380 130"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={silkGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="12%" stopColor="#dc2626" />
              <stop offset="48%" stopColor="#b91c1c" />
              <stop offset="82%" stopColor="#7f1d1d" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>

            <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.03)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="68%" stopColor="rgba(255,245,245,0.08)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
            </linearGradient>

            <linearGradient id={foldLeftId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.45)" />
              <stop offset="12%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="22%" stopColor="rgba(0,0,0,0.2)" />
              <stop offset="42%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>

            <pattern
              id={weavePatternId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="3" y1="0" x2="3" y2="6" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
            </pattern>
          </defs>

          {/* Silk ribbon body */}
          <path
            d={`M 0,40 Q 190,${topCurveY} 380,44 L 380,92 Q 190,${bottomCurveY} 0,88 Z`}
            fill={`url(#${silkGradId})`}
          />
          {/* Twill weave micro-texture */}
          <path
            d={`M 0,40 Q 190,${topCurveY} 380,44 L 380,92 Q 190,${bottomCurveY} 0,88 Z`}
            fill={`url(#${weavePatternId})`}
          />
          {/* Satin light reflection & stanchion pinch folds */}
          <path
            d={`M 0,40 Q 190,${topCurveY} 380,44 L 380,92 Q 190,${bottomCurveY} 0,88 Z`}
            fill={`url(#${sheenGradId})`}
          />
          <path
            d={`M 0,40 Q 190,${topCurveY} 380,44 L 380,92 Q 190,${bottomCurveY} 0,88 Z`}
            fill={`url(#${foldLeftId})`}
          />
          {/* Stitched selvedge borders */}
          <path
            d={`M 0,42 Q 190,${topCurveY + 2} 380,46`}
            fill="none"
            stroke="rgba(254, 226, 226, 0.45)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <path
            d={`M 0,86 Q 190,${bottomCurveY - 2} 380,90`}
            fill="none"
            stroke="rgba(254, 202, 202, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
        </svg>
      </motion.div>

      {/* Right silk ribbon segment */}
      <motion.div
        className="ribbon-half ribbon-right"
        animate={
          cut
            ? { x: 120, y: 74, rotate: 19, opacity: 0 }
            : { x: 0, y: 0, rotate: 0, opacity: 1 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          className="ribbon-svg"
          viewBox="0 0 380 130"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={foldRightId} x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.45)" />
              <stop offset="12%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="22%" stopColor="rgba(0,0,0,0.2)" />
              <stop offset="42%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>
          </defs>

          <path
            d={`M 0,44 Q 190,${topCurveY} 380,40 L 380,88 Q 190,${bottomCurveY} 0,92 Z`}
            fill={`url(#${silkGradId})`}
          />
          <path
            d={`M 0,44 Q 190,${topCurveY} 380,40 L 380,88 Q 190,${bottomCurveY} 0,92 Z`}
            fill={`url(#${weavePatternId})`}
          />
          <path
            d={`M 0,44 Q 190,${topCurveY} 380,40 L 380,88 Q 190,${bottomCurveY} 0,92 Z`}
            fill={`url(#${sheenGradId})`}
          />
          <path
            d={`M 0,44 Q 190,${topCurveY} 380,40 L 380,88 Q 190,${bottomCurveY} 0,92 Z`}
            fill={`url(#${foldRightId})`}
          />
          <path
            d={`M 0,46 Q 190,${topCurveY + 2} 380,42`}
            fill="none"
            stroke="rgba(254, 226, 226, 0.45)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <path
            d={`M 0,90 Q 190,${bottomCurveY - 2} 380,86`}
            fill="none"
            stroke="rgba(254, 202, 202, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
        </svg>
      </motion.div>

      {/* Sculpted central ceremonial satin bow & tails */}
      <AnimatePresence>
        {!cut && (
          <motion.div
            className="ribbon-bow"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.72, y: 20 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 140 116" className="bow-svg">
              <defs>
                <linearGradient id={`bow-loop-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f87171" />
                  <stop offset="45%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </linearGradient>
                <linearGradient id={`bow-knot-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#b91c1c" />
                  <stop offset="100%" stopColor="#450a0a" />
                </linearGradient>
              </defs>

              {/* Hanging silk tails */}
              <path
                d="M 62,56 L 34,110 L 48,101 L 56,112 L 70,60 Z"
                fill={`url(#bow-knot-${uid})`}
                stroke="rgba(254, 202, 202, 0.25)"
                strokeWidth="0.8"
              />
              <path
                d="M 78,56 L 106,110 L 92,101 L 84,112 L 70,60 Z"
                fill={`url(#bow-knot-${uid})`}
                stroke="rgba(254, 202, 202, 0.25)"
                strokeWidth="0.8"
              />

              {/* Left & right pleated bow loops */}
              <path
                d="M 66,46 C 36,16 10,24 12,48 C 14,70 42,72 66,54 Z"
                fill={`url(#bow-loop-${uid})`}
                stroke="rgba(254, 226, 226, 0.35)"
                strokeWidth="0.9"
              />
              <path
                d="M 65,48 C 44,32 24,36 25,49 C 26,60 44,62 65,52 Z"
                fill="rgba(69, 10, 10, 0.55)"
              />
              <path
                d="M 74,46 C 104,16 130,24 128,48 C 126,70 98,72 74,54 Z"
                fill={`url(#bow-loop-${uid})`}
                stroke="rgba(254, 226, 226, 0.35)"
                strokeWidth="0.9"
              />
              <path
                d="M 75,48 C 96,32 116,36 115,49 C 114,60 96,62 75,52 Z"
                fill="rgba(69, 10, 10, 0.55)"
              />

              {/* Center silk knot */}
              <rect
                x="59"
                y="37"
                width="22"
                height="26"
                rx="6"
                fill={`url(#bow-knot-${uid})`}
                stroke="rgba(254, 226, 226, 0.45)"
                strokeWidth="1"
              />
            </svg>
            <span className="cut-axis-hint">CUT HERE</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Optical shear flash on cut */}
      <AnimatePresence>
        {cut && (
          <motion.div
            className="cut-flash"
            initial={{ opacity: 0, scaleY: 0.2, scaleX: 0.8 }}
            animate={{ opacity: [0, 1, 0], scaleY: [0.2, 1.5, 2.2], scaleX: [0.8, 1.4, 2] }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Right brushed-metal stanchion & fabric clamp */}
      <div className="stanchion stanchion-right" aria-hidden="true">
        <span className="stanchion-finial" />
        <span className="stanchion-collar" />
        <span className="stanchion-clamp" />
      </div>
    </div>
  );
}
