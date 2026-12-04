/** Fills {name} placeholders: format('Generation {n}', { n: 5 }) -> 'Generation 5'. */
export const format = (s, vars = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))
