export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
export const PHI = (1 + Math.sqrt(5)) / 2
