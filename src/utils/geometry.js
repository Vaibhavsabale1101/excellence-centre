/**
 * Clamp a numeric value within [min, max].
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Determine whether a 2D line segment [p1, p2] intersects an axis-aligned rectangle.
 * Uses Liang-Barsky parametric clipping so fast pointer swipes across a target never miss.
 */
export function segmentIntersectsRect(p1, p2, rect) {
  if (!p1 || !p2 || !rect) return false;

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  let t0 = 0;
  let t1 = 1;

  const checks = [
    [-dx, p1.x - rect.left],
    [dx, rect.right - p1.x],
    [-dy, p1.y - rect.top],
    [dy, rect.bottom - p1.y],
  ];

  for (const [p, q] of checks) {
    if (p === 0) {
      if (q < 0) return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }

  return t0 <= t1;
}

/**
 * Generate a C1-continuous sinusoidal SVG path along a diagonal axis.
 */
export function buildWavyDiagonalPath({
  startX = -210,
  startY = 670,
  stepX = 72,
  stepY = -72,
  amplitude = 10,
  segments = 12,
} = {}) {
  const parts = [`M ${startX},${startY}`];
  const handleX = stepX / 3;
  const handleY = stepY / 3;

  for (let k = 0; k < segments; k++) {
    const x0 = startX + k * stepX;
    const y0 = startY + k * stepY;
    const x1 = x0 + stepX;
    const y1 = y0 + stepY;
    const sign = k % 2 === 0 ? -1 : 1;
    const perp = sign * amplitude;

    const c2x = Math.round(x1 - handleX + perp);
    const c2y = Math.round(y1 - handleY + perp);

    if (k === 0) {
      const c1x = Math.round(x0 + handleX + perp);
      const c1y = Math.round(y0 + handleY + perp);
      parts.push(`C ${c1x},${c1y} ${c2x},${c2y} ${x1},${y1}`);
    } else {
      parts.push(`S ${c2x},${c2y} ${x1},${y1}`);
    }
  }

  return parts.join(' ');
}
