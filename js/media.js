// The phone's lock-screen and headset controls, shared by the recitation player and the downloads player.
// Only one of them sounds at a time: starting one pauses the other.
const ms = navigator.mediaSession;
let owner = null;

/** who starts to play now. handlers: play, pause, next, prev, seek(seconds) */
export function takeSound(who, meta, handlers) {
  if (owner && owner !== who) owner.pause();
  owner = who;
  if (window.RafiqPhone) { window.phoneControls = handlers; window.phoneMeta = meta; }
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* optional */ } // iPhone: keep sounding when locked or muted
  if (!ms) return;
  if (window.MediaMetadata) ms.metadata = new MediaMetadata({ ...meta, artwork: [192, 512].map((n) => ({ src: new URL(`icons/icon-${n}.png`, document.baseURI).href, sizes: `${n}x${n}`, type: 'image/png' })) });
  const on = { play: handlers.play, pause: handlers.pause, stop: handlers.pause, nexttrack: handlers.next, previoustrack: handlers.prev, seekto: handlers.seek && ((d) => handlers.seek(d.seekTime)) };
  for (const [k, f] of Object.entries(on)) try { ms.setActionHandler(k, f || null); } catch { /* not supported here */ }
  try { ms.setPositionState(); } catch { /* optional */ }
}
export function soundState(who, st) {
  if (owner !== who) return;
  if (window.RafiqPhone) window.RafiqPhone.media(window.phoneMeta.title, window.phoneMeta.artist, st, !!window.phoneControls.next);
  if (ms) ms.playbackState = st;
}
export function soundPosition(who, duration, position, playbackRate) {
  if (owner !== who || !ms?.setPositionState || !(duration > 0) || !isFinite(duration)) return;
  try { ms.setPositionState({ duration, playbackRate, position: Math.min(duration, Math.max(0, position)) }); } catch { /* optional */ }
}
export function dropSound(who) {
  if (owner !== who) return;
  owner = null;
  window.RafiqPhone?.media('', '', 'none', false);
  if (ms) { ms.metadata = null; ms.playbackState = 'none'; }
}
