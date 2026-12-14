// Keep positive and negative increments separately so retries are idempotent.
// A session from an older client contributes one shared starting value.
const value = c => Math.max(0, c.base + Object.values(c.by).reduce((n, [plus, minus]) => n + plus - minus, 0));
function counter(tri, key, current) {
  const c = tri?.counts?.[key];
  return c && value(c) === current ? structuredClone(c) : { base: current, by: {} };
}
function read(t, key) { return (key.startsWith('pr:') ? t?.pr?.[key.slice(3)]?.n : t?.[key]) || 0; }
function write(t, key, c) {
  (t.counts ||= {})[key] = c;
  if (key.startsWith('pr:')) {
    const prayer = key.slice(3);
    t.pr[prayer] = { ...t.pr[prayer], n: value(c) };
  } else t[key] = value(c);
}
export function repeat(t, key, device, delta) {
  const current = read(t, key);
  if (!delta || (current === 0 && delta < 0)) return;
  const c = counter(t, key, current);
  const slot = c.by[device] ||= [0, 0];
  slot[delta > 0 ? 0 : 1] += Math.abs(delta);
  write(t, key, c);
  if (key.startsWith('pr:')) t.pr[key.slice(3)].u = Date.now();
}
export function combineCounts(out, a, b) {
  for (const key of new Set([...Object.keys(a?.counts || {}), ...Object.keys(b?.counts || {})])) {
    if (!['read','listen','look','recall'].includes(key) && !/^pr:[a-z]+$/i.test(key)) continue;
    const x = counter(a, key, read(a, key)), y = counter(b, key, read(b, key));
    if (x.base !== y.base) continue; // old clients can still change plain counts
    for (const [id, pair] of Object.entries(y.by)) {
      const local = x.by[id] ||= [0, 0];
      for (let i = 0; i < 2; i++) local[i] = Math.max(local[i], pair[i]);
    }
    write(out, key, x);
  }
}
