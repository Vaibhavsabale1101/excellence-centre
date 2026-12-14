import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Scissors } from 'lucide-react';

/**
 * Spring-physics ring-and-dot custom cursor with an always-visible precision scissor tool,
 * velocity-based elastic stretch, and dynamic target bounding-box morphing.
 */
export default function CustomCursor({
  circleSize = 40,
  dotSize = 6,
  circleColor = 'rgba(244, 245, 247, 0.58)',
  dotColor = '#f4f5f7',
  circleStiffness = 165,
  circleDamping = 22,
  dotStiffness = 460,
  dotDamping = 34,
  circleBorderWidth = 1.5,
  elastic = true,
  showOnTouch = false,
  zIndex = 9999,
  targets = ['button', 'a', '[data-cursor-target]'],
  shearSelector = '.ribbon-stage:not(.is-cut)',
  targetPadding = 8,
  className = '',
  circleClassName = '',
  dotClassName = '',
}) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [shearActive, setShearActive] = useState(false);
  const [lockedTarget, setLockedTarget] = useState(null);

  const lastPointer = useRef({ x: 0, y: 0, t: 0 });
  const stretchResetRef = useRef(null);

  const rawDotX = useMotionValue(-120);
  const rawDotY = useMotionValue(-120);
  const rawCircleX = useMotionValue(-120);
  const rawCircleY = useMotionValue(-120);
  const rawWidth = useMotionValue(circleSize);
  const rawHeight = useMotionValue(circleSize);
  const rawRadius = useMotionValue(999);
  const rawAngle = useMotionValue(0);
  const rawScaleX = useMotionValue(1);
  const rawScaleY = useMotionValue(1);

  const dotX = useSpring(rawDotX, { stiffness: dotStiffness, damping: dotDamping, mass: 0.15 });
  const dotY = useSpring(rawDotY, { stiffness: dotStiffness, damping: dotDamping, mass: 0.15 });
  const circleX = useSpring(rawCircleX, { stiffness: circleStiffness, damping: circleDamping, mass: 0.25 });
  const circleY = useSpring(rawCircleY, { stiffness: circleStiffness, damping: circleDamping, mass: 0.25 });
  const width = useSpring(rawWidth, { stiffness: 260, damping: 24 });
  const height = useSpring(rawHeight, { stiffness: 260, damping: 24 });
  const borderRadius = useSpring(rawRadius, { stiffness: 260, damping: 24 });
  const scaleX = useSpring(rawScaleX, { stiffness: 320, damping: 22 });
  const scaleY = useSpring(rawScaleY, { stiffness: 320, damping: 22 });

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldEnable = (!coarse || showOnTouch) && !reduced;
    setEnabled(shouldEnable);

    if (shouldEnable) {
      document.documentElement.classList.add('has-custom-cursor');
    } else {
      document.documentElement.classList.remove('has-custom-cursor');
    }

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [showOnTouch]);

  useEffect(() => {
    if (!enabled) return;

    const targetSelector = targets.join(', ');

    const updateMorphForTarget = (el, clientX, clientY) => {
      if (!el) {
        setLockedTarget(null);
        rawCircleX.set(clientX);
        rawCircleY.set(clientY);
        rawWidth.set(circleSize);
        rawHeight.set(circleSize);
        rawRadius.set(999);
        return;
      }

      const rect = el.getBoundingClientRect();
      const computed = window.getComputedStyle(el);
      const parsedRadius = parseFloat(computed.borderRadius) || 8;

      setLockedTarget(el);
      rawCircleX.set(rect.left + rect.width / 2);
      rawCircleY.set(rect.top + rect.height / 2);
      rawWidth.set(rect.width + targetPadding * 2);
      rawHeight.set(rect.height + targetPadding * 2);
      rawRadius.set(parsedRadius + targetPadding * 0.4);
      rawScaleX.set(1);
      rawScaleY.set(1);
    };

    const onMove = (event) => {
      const { clientX, clientY } = event;
      const now = performance.now();

      setVisible(true);
      rawDotX.set(clientX);
      rawDotY.set(clientY);

      const hoveredElement =
        event.target instanceof Element ? event.target : document.elementFromPoint(clientX, clientY);

      const isShear = Boolean(shearSelector && hoveredElement?.closest(shearSelector));
      setShearActive(isShear);

      const matchedTarget =
        !isShear && targetSelector ? hoveredElement?.closest(targetSelector) : null;

      if (matchedTarget && !matchedTarget.matches(':disabled')) {
        updateMorphForTarget(matchedTarget, clientX, clientY);
      } else {
        setLockedTarget(null);
        rawCircleX.set(clientX);
        rawCircleY.set(clientY);

        const activeSize = isShear ? circleSize + 10 : circleSize;
        rawWidth.set(activeSize);
        rawHeight.set(activeSize);
        rawRadius.set(999);

        if (elastic && !isShear) {
          const dt = Math.max(now - lastPointer.current.t, 8);
          const dx = clientX - lastPointer.current.x;
          const dy = clientY - lastPointer.current.y;
          const speed = Math.min(Math.hypot(dx, dy) / dt, 2.4);

          if (speed > 0.18) {
            const stretch = Math.min(speed * 0.22, 0.36);
            rawAngle.set((Math.atan2(dy, dx) * 180) / Math.PI);
            rawScaleX.set(1 + stretch);
            rawScaleY.set(1 - stretch * 0.55);

            window.clearTimeout(stretchResetRef.current);
            stretchResetRef.current = window.setTimeout(() => {
              rawScaleX.set(1);
              rawScaleY.set(1);
            }, 90);
          }
        } else {
          rawScaleX.set(1);
          rawScaleY.set(1);
        }
      }

      lastPointer.current = { x: clientX, y: clientY, t: now };
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setShearActive(false);
      setLockedTarget(null);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.clearTimeout(stretchResetRef.current);
    };
  }, [
    enabled,
    circleSize,
    elastic,
    targets,
    shearSelector,
    targetPadding,
    rawDotX,
    rawDotY,
    rawCircleX,
    rawCircleY,
    rawWidth,
    rawHeight,
    rawRadius,
    rawAngle,
    rawScaleX,
    rawScaleY,
  ]);

  if (!enabled) return null;

  const isMorphing = Boolean(lockedTarget);

  return (
    <div
      className={`custom-cursor-layer ${visible ? 'is-visible' : ''} ${className}`}
      style={{ zIndex }}
      aria-hidden="true"
    >
      {/* Outer ring: morphs onto targets, shifts to crimson shear reticle over ribbon */}
      <motion.div
        className={[
          'custom-cursor-circle',
          isMorphing ? 'is-locked' : '',
          shearActive ? 'is-shear' : '',
          pressed ? 'is-pressed' : '',
          circleClassName,
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          x: circleX,
          y: circleY,
          width,
          height,
          borderRadius,
          borderWidth: circleBorderWidth,
          borderColor: shearActive ? '#ef4444' : isMorphing ? '#60a5fa' : circleColor,
          rotate: isMorphing || shearActive ? 0 : rawAngle,
          scaleX: pressed ? 0.92 : scaleX,
          scaleY: pressed ? 0.92 : scaleY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Inner precision dot */}
      <motion.div
        className={`custom-cursor-dot ${shearActive ? 'is-hidden' : ''} ${dotClassName}`}
        style={{
          x: dotX,
          y: dotY,
          width: dotSize,
          height: dotSize,
          backgroundColor: isMorphing ? '#60a5fa' : dotColor,
          scale: pressed ? 1.45 : 1,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Always-visible precision scissor tool tracking the pointer */}
      <motion.div
        className={[
          'custom-cursor-scissor',
          shearActive ? 'is-shear' : '',
          isMorphing ? 'is-locked' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          x: dotX,
          y: dotY,
          translateX: shearActive ? '-50%' : '10px',
          translateY: shearActive ? '-50%' : '10px',
        }}
        animate={{
          rotate: pressed ? -4 : shearActive ? -14 : -34,
          scale: pressed ? 0.92 : shearActive ? 1.2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 520, damping: 28 }}
      >
        <Scissors size={shearActive ? 20 : 16} strokeWidth={1.9} />
      </motion.div>
    </div>
  );
}
