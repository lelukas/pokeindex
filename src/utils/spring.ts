export interface SpringOptions {
  /** Pull towards the target. Higher is snappier. */
  stiffness?: number
  /** Friction. Below `2 * sqrt(stiffness * mass)` the spring overshoots. */
  damping?: number
  mass?: number
}

export interface Spring {
  /** CSS `linear()` easing that follows the spring from 0 to 1. */
  easing: string
  /** Time in ms the spring takes to settle, to use as the animation duration. */
  duration: number
}

const STEP = 1 / 1000 // Simulation step, in seconds.
const SAMPLE_EVERY = 10 // One `linear()` point every 10ms.
const TOLERANCE = 0.001
const MAX_DURATION = 3000

/**
 * Simulates a damped spring going from 0 to 1 and samples it into a `linear()`
 * easing, so a plain Web Animation can move like a spring (CSS has no spring
 * timing function). The easing overshoots 1 when the spring is underdamped.
 */
export function spring({ stiffness = 170, damping = 20, mass = 1 }: SpringOptions = {}): Spring {
  const points: number[] = [0]
  let position = 0
  let velocity = 0
  let elapsed = 0

  while (elapsed < MAX_DURATION) {
    const acceleration = (-stiffness * (position - 1) - damping * velocity) / mass
    velocity += acceleration * STEP
    position += velocity * STEP
    elapsed++

    if (elapsed % SAMPLE_EVERY === 0) {
      points.push(position)
      if (Math.abs(position - 1) < TOLERANCE && Math.abs(velocity) < TOLERANCE) break
    }
  }

  points[points.length - 1] = 1
  const easing = `linear(${points.map((p) => +p.toFixed(4)).join(', ')})`
  return { easing, duration: elapsed }
}
