import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowUpRight, CheckCircle2, Scissors, ShieldCheck } from 'lucide-react';
import ClickSpark from './components/ClickSpark.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import DecryptedText from './components/DecryptedText.jsx';
import FacilityGrid from './components/FacilityGrid.jsx';
import Globe from './components/Globe.jsx';
import InstituteHeader from './components/InstituteHeader.jsx';
import Magnet from './components/Magnet.jsx';
import RibbonStage from './components/RibbonStage.jsx';
import ShowcaseSlideshow from './components/ShowcaseSlideshow.jsx';
import TextPath from './components/TextPath.jsx';
import { buildWavyDiagonalPath, segmentIntersectsRect } from './utils/geometry.js';

const TARGET_URL = 'http://187.126.120.211:8082/';
const REDIRECT_SECONDS = 3;
const CURSOR_TARGETS = [
  '.launch-button',
  '.direct-link',
  '.next-skip-button',
  '[data-cursor-target]',
];
const WAVY_CORNER_PATH = buildWavyDiagonalPath({
  startX: -210,
  startY: 670,
  stepX: 72,
  stepY: -72,
  amplitude: 10,
  segments: 12,
});

export default function App() {
  const ribbonRef = useRef(null);
  const previousPoint = useRef(null);
  const modalTimeoutRef = useRef(null);

  const [phase, setPhase] = useState('slideshow');
  const [armed, setArmed] = useState(false);
  const [cut, setCut] = useState(false);
  const [popup, setPopup] = useState(false);
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);

  const enterInauguration = useCallback(() => {
    setPhase('inauguration');
  }, []);

  const fireLaunchConfetti = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = ribbonRef.current?.getBoundingClientRect();
    const origin = rect
      ? {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        }
      : { x: 0.5, y: 0.55 };

    confetti({
      particleCount: 54,
      spread: 76,
      startVelocity: 32,
      gravity: 0.9,
      scalar: 0.85,
      ticks: 180,
      origin,
      colors: ['#f8fafc', '#94a3b8', '#3b82f6', '#dc2626'],
      disableForReducedMotion: true,
    });
  }, []);

  const completeInauguration = useCallback(() => {
    if (cut) return;
    setCut(true);
    setArmed(false);
    fireLaunchConfetti();

    modalTimeoutRef.current = window.setTimeout(() => {
      setSeconds(REDIRECT_SECONDS);
      setPopup(true);
    }, 620);
  }, [cut, fireLaunchConfetti]);

  useEffect(() => {
    return () => {
      if (modalTimeoutRef.current !== null) {
        window.clearTimeout(modalTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (phase !== 'inauguration') return undefined;

    const onMove = (event) => {
      const x = event.clientX;
      const y = event.clientY;

      const rect = ribbonRef.current?.getBoundingClientRect();
      if (!rect || cut) {
        previousPoint.current = { x, y };
        return;
      }

      const proximityBox = {
        left: rect.left - 32,
        right: rect.right + 32,
        top: rect.top - 24,
        bottom: rect.bottom + 24,
      };
      const isNear =
        x >= proximityBox.left &&
        x <= proximityBox.right &&
        y >= proximityBox.top &&
        y <= proximityBox.bottom;
      setArmed(isNear);

      const cutHitbox = {
        left: rect.left + 8,
        right: rect.right - 8,
        top: rect.top + 22,
        bottom: rect.bottom - 22,
      };
      const now = { x, y };
      const prev = previousPoint.current || now;

      if (segmentIntersectsRect(prev, now, cutHitbox)) {
        completeInauguration();
      }
      previousPoint.current = now;
    };

    const onLeave = () => {
      setArmed(false);
      previousPoint.current = null;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [phase, cut, completeInauguration]);

  useEffect(() => {
    if (!popup) return;
    if (seconds <= 0) {
      window.location.assign(TARGET_URL);
      return;
    }
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [popup, seconds]);

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark sparkColor="#93c5fd" sparkSize={9} sparkRadius={22} sparkCount={8} duration={380}>
        <div className="app-shell">
          <div className="architectural-grid" aria-hidden="true" />
          {phase === 'inauguration' && <FacilityGrid />}
          <Globe inaugurated={cut} />

          {phase === 'inauguration' && (
            <div className="corner-textpath-overlay" aria-hidden="true">
              <TextPath
                text="INAUGURATION • CENTRE OF EXCELLENCE • "
                path={WAVY_CORNER_PATH}
                viewBox="0 0 420 420"
                duration={6.5}
                reversed
                fontSize="14px"
                letterSpacing="0.22em"
                showGuidePath
              />
            </div>
          )}

          <CustomCursor
            circleSize={38}
            dotSize={6}
            circleColor="rgba(244, 245, 247, 0.58)"
            dotColor="#f4f5f7"
            circleStiffness={165}
            circleDamping={22}
            dotStiffness={460}
            dotDamping={34}
            circleBorderWidth={1.5}
            elastic
            targets={CURSOR_TARGETS}
            targetPadding={8}
            zIndex={9999}
          />

          <header className="telemetry-bar">
            <div className="telemetry-id">
              <span className="status-dot" data-state={cut ? 'active' : 'standby'} />
              <span>CENTRE OF EXCELLENCE // GOVERNMENT POLYTECHNIC KOLHAPUR</span>
            </div>
            <div className="telemetry-state" data-cursor-target>
              <span>STATE:</span>
              <strong>
                <DecryptedText
                  text={
                    phase === 'slideshow'
                      ? 'OVERVIEW'
                      : cut
                        ? 'INITIALIZED'
                        : 'STANDBY'
                  }
                  speed={34}
                  maxIterations={9}
                  triggerKey={`${phase}-${cut}`}
                />
              </strong>
            </div>
          </header>

          <AnimatePresence mode="wait">
            {phase === 'slideshow' ? (
              <ShowcaseSlideshow key="slideshow" onComplete={enterInauguration} />
            ) : (
              <main key="inauguration" className="stage">
                <motion.section
                  className="ceremony-panel"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="corner-tick tick-tl" aria-hidden="true" />
                  <span className="corner-tick tick-tr" aria-hidden="true" />
                  <span className="corner-tick tick-bl" aria-hidden="true" />
                  <span className="corner-tick tick-br" aria-hidden="true" />

                  <InstituteHeader />

                  <h1>
                    CENTRE OF <span>EXCELLENCE</span>
                  </h1>

                  <p className="tagline">Digitalization Through Simulation</p>

                  <p className="subtitle">
                    Sever the ceremonial ribbon to launch the official Centre of Excellence portal.
                  </p>

                  <RibbonStage
                    ribbonRef={ribbonRef}
                    cut={cut}
                    armed={armed}
                    onCut={completeInauguration}
                  />

                  <div className="action-row">
                    <AnimatePresence mode="wait">
                      {!cut ? (
                        <motion.p
                          key="ready"
                          className="instruction"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Scissors size={14} />
                          <span>SWEEP POINTER ACROSS RIBBON OR TRIGGER MANUAL LAUNCH</span>
                        </motion.p>
                      ) : (
                        <motion.p
                          key="cut"
                          className="instruction is-complete"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <CheckCircle2 size={14} />
                          <span>CEREMONIAL SEAL RELEASED — PREPARING REDIRECT</span>
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <Magnet padding={44} magnetStrength={4.5} disabled={cut}>
                      <motion.button
                        type="button"
                        className="launch-button"
                        whileHover={cut ? undefined : { y: -1 }}
                        whileTap={cut ? undefined : { scale: 0.985 }}
                        onClick={completeInauguration}
                        disabled={cut}
                      >
                        <span>{cut ? 'INAUGURATION EXECUTED' : 'CUT RIBBON & LAUNCH'}</span>
                        <ArrowUpRight size={16} />
                      </motion.button>
                    </Magnet>
                  </div>
                </motion.section>
              </main>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {popup && (
              <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="launch-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-title"
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="modal-badge">
                    <ShieldCheck size={18} />
                    <span>PORTAL UNLOCKED</span>
                  </div>

                  <h2 id="modal-title">Centre of Excellence is Live</h2>
                  <p>
                    The digital inauguration is complete. You are being routed to the official
                    Centre of Excellence portal.
                  </p>

                  <div className="countdown-row">
                    <span>AUTOMATIC REDIRECT</span>
                    <strong>{seconds}s</strong>
                  </div>

                  <div className="progress-track" aria-hidden="true">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: REDIRECT_SECONDS, ease: 'linear' }}
                    />
                  </div>

                  <a className="direct-link" href={TARGET_URL}>
                    <span>OPEN PORTAL IMMEDIATELY</span>
                    <ArrowUpRight size={15} />
                  </a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
