export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// data file is ours, but never emit javascript: links
export const safeUrl = u => /^(https?:\/\/|img\/|\.\/)/i.test(u || '') ? u : '';
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
