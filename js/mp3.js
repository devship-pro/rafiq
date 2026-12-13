// MP3 files made from a part of a recording: whole frames only, with a title the phone's player can show.
// Nothing is re-encoded, so the sound is exactly the recording's.

const BR1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const BR2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
const SR = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };

/** a layer III frame header at byte i: {len, sec, key} or null */
export function frameAt(b, i) {
  if (i + 4 > b.length || b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0) return null;
  const ver = (b[i + 1] >> 3) & 3, layer = (b[i + 1] >> 1) & 3, br = b[i + 2] >> 4, sr = (b[i + 2] >> 2) & 3;
  if (ver === 1 || layer !== 1 || !br || br === 15 || sr === 3) return null;
  const rate = SR[ver][sr], kbps = (ver === 3 ? BR1 : BR2)[br], samples = ver === 3 ? 1152 : 576;
  return { len: Math.floor((samples / 8) * kbps * 1000 / rate) + ((b[i + 2] >> 1) & 1), sec: samples / rate, key: ver * 4 + sr, ver, mono: b[i + 3] >> 6 === 3 };
}
/** the first position where several frames follow one another (a lone sync pattern can be ordinary sound data) */
function sync(b, from = 0) {
  for (let i = from; i < b.length - 4; i++) {
    const f = frameAt(b, i); if (!f) continue;
    let p = i, k = 0, g = f;
    while (g && g.key === f.key && k < 4) { p += g.len; k++; g = frameAt(b, p); }
    if (k === 4 || (k > 1 && p + 4 > b.length)) return i;
  }
  return -1;
}
/** the first frame of a whole recording may only describe it (its full length): wrong for a part */
function isInfo(b, i, f) {
  const at = i + 4 + (f.ver === 3 ? (f.mono ? 17 : 32) : f.mono ? 9 : 17);
  const tag = (p) => String.fromCharCode(...b.subarray(p, p + 4));
  return ['Xing', 'Info'].includes(tag(at)) || tag(i + 36) === 'VBRI';
}

/** cut a raw byte range of a recording down to whole frames */
export async function trimFrames(blob) {
  const EDGE = 16384;
  const head = new Uint8Array(await blob.slice(0, EDGE).arrayBuffer());
  let start = sync(head);
  if (start < 0) throw new Error('format');
  const f = frameAt(head, start);
  if (isInfo(head, start, f)) start += f.len;
  const off = Math.max(start, blob.size - EDGE);
  const tail = new Uint8Array(await blob.slice(off).arrayBuffer());
  let p = sync(tail), g;
  if (p < 0) throw new Error('format');
  while ((g = frameAt(tail, p)) && p + g.len <= tail.length) p += g.len;
  return blob.slice(start, off + p, 'audio/mpeg');
}

/** ID3v2.3 tag (UTF-16, so Arabic shows everywhere) */
export function id3(fields) {
  const frames = Object.entries(fields).filter(([, v]) => v).map(([id, v]) => {
    const t = String(v), out = new Uint8Array(10 + 3 + t.length * 2), dv = new DataView(out.buffer);
    for (let i = 0; i < 4; i++) out[i] = id.charCodeAt(i);
    dv.setUint32(4, out.length - 10);
    out.set([1, 0xff, 0xfe], 10);
    for (let i = 0; i < t.length; i++) dv.setUint16(13 + i * 2, t.charCodeAt(i), true);
    return out;
  });
  const n = frames.reduce((x, y) => x + y.length, 0);
  return [new Uint8Array([0x49, 0x44, 0x33, 3, 0, 0, (n >> 21) & 127, (n >> 14) & 127, (n >> 7) & 127, n & 127]), ...frames];
}
