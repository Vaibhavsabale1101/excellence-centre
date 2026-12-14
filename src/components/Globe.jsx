import React, { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

const HUB_MARKERS = [
  { location: [37.7749, -122.4194], size: 0.045, id: 'sf' },
  { location: [51.5074, -0.1278], size: 0.045, id: 'lon' },
  { location: [12.9716, 77.5946], size: 0.06, id: 'blr' },
  { location: [1.3521, 103.8198], size: 0.045, id: 'sg' },
  { location: [35.6762, 139.6503], size: 0.045, id: 'tyo' },
  { location: [47.3769, 8.5417], size: 0.04, id: 'zrh' },
];

const HUB_ARCS = [
  { from: [12.9716, 77.5946], to: [51.5074, -0.1278] },
  { from: [12.9716, 77.5946], to: [1.3521, 103.8198] },
  { from: [12.9716, 77.5946], to: [35.6762, 139.6503] },
  { from: [51.5074, -0.1278], to: [37.7749, -122.4194] },
];

/**
 * Interactive 3D dotted WebGL globe (powered by cobe v2) with drag-to-rotate
 * inertia and global network telemetry arcs.
 */
export default function Globe({ inaugurated = false, className = '' }) {
  const hostRef = useRef(null);
  const phiRef = useRef(0.9);
  const thetaRef = useRef(0.28);
  const pointerDownX = useRef(null);
  const velocityRef = useRef(0);
  const inauguratedRef = useRef(inaugurated);

  useEffect(() => {
    inauguratedRef.current = inaugurated;
    if (inaugurated) {
      velocityRef.current = 0.045;
    }
  }, [inaugurated]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    host.appendChild(canvas);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = host.clientWidth || 960;
    let height = host.clientHeight || 960;
    const dpr = width > 900 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    let globe;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width,
        height,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: 1,
        diffuse: 1.4,
        mapSamples: 18000,
        mapBrightness: 6.4,
        mapBaseBrightness: 0.08,
        baseColor: [0.22, 0.27, 0.36],
        markerColor: [0.23, 0.51, 0.96],
        glowColor: [0.16, 0.26, 0.48],
        arcColor: [0.38, 0.65, 0.98],
        arcWidth: 0.45,
        arcHeight: 0.22,
        markerElevation: 0.025,
        opacity: 0.9,
        markers: HUB_MARKERS,
        arcs: HUB_ARCS,
      });
    } catch {
      host.innerHTML = '';
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      width = Math.max(Math.round(entry.contentRect.width), 120);
      height = Math.max(Math.round(entry.contentRect.height), 120);
      globe.update({ width, height });
    });
    observer.observe(host);

    let frameId = 0;
    const animate = () => {
      if (!reducedMotion) {
        if (pointerDownX.current === null) {
          const baseSpin = inauguratedRef.current ? 0.0085 : 0.0032;
          phiRef.current += baseSpin + velocityRef.current;
          velocityRef.current *= 0.94;
        }
        globe.update({
          phi: phiRef.current,
          theta: thetaRef.current,
          markerColor: inauguratedRef.current ? [0.06, 0.72, 0.51] : [0.23, 0.51, 0.96],
        });
      }
      frameId = requestAnimationFrame(animate);
    };

    if (!reducedMotion) {
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      globe.destroy();
      host.innerHTML = '';
    };
  }, []);

  const handlePointerDown = (event) => {
    pointerDownX.current = event.clientX;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (pointerDownX.current === null) return;
    const deltaX = event.clientX - pointerDownX.current;
    pointerDownX.current = event.clientX;
    const step = deltaX * 0.0065;
    phiRef.current += step;
    velocityRef.current = step * 0.35;
  };

  const handlePointerUp = (event) => {
    pointerDownX.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      className={`globe-widget ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Interactive global network globe"
    >
      <div className="globe-sphere-frame">
        <div ref={hostRef} className="globe-canvas-host" />
      </div>
    </div>
  );
}
