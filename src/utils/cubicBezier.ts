const TOLERANCE = 1e-6

/**
 * Builds the easing of a CSS `cubic-bezier(x1, y1, x2, y2)`: a function from the
 * time progress (0 to 1) to the value progress, the way the browser computes it
 * for transitions. For animations driven by script, where there is no CSS easing.
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const point = (a: number, b: number, t: number) =>
    3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3
  const slope = (a: number, b: number, t: number) =>
    3 * a * (1 - t) ** 2 + 6 * (b - a) * (1 - t) * t + 3 * (1 - b) * t ** 2

  return (x: number) => {
    if (x <= 0) return 0
    if (x >= 1) return 1

    let t = x
    for (let i = 0; i < 8; i++) {
      const error = point(x1, x2, t) - x
      if (Math.abs(error) < TOLERANCE) return point(y1, y2, t)
      const derivative = slope(x1, x2, t)
      if (Math.abs(derivative) < TOLERANCE) break
      t -= error / derivative
    }

    let low = 0
    let high = 1
    t = x
    while (high - low > TOLERANCE) {
      if (point(x1, x2, t) < x) low = t
      else high = t
      t = (low + high) / 2
    }
    return point(y1, y2, t)
  }
}
