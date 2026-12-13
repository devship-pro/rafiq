// Loading data files on a weak connection: try again when a reply is slow, cut short or empty, and never accept a broken one.
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** the text of a JSON file, checked to be complete. Throws 'net' after several tries. */
export async function fetchJSONText(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 12000);
    try {
      // a new address on each retry, so a broken copy kept by a cache on the way is not returned again
      const r = await fetch(i ? `${url}?r=${Date.now()}` : url, { signal: stop.signal });
      if (r.ok) { const text = await r.text(); JSON.parse(text); return text; }
      if (r.status === 404) break;
    } catch { /* try again */ } finally { clearTimeout(t); }
    if (!navigator.onLine) break;
    if (i < tries - 1) await pause(250 * 2 ** i);
  }
  throw new Error('net');
}
export const fetchJSON = async (url) => JSON.parse(await fetchJSONText(url));
