import { label } from './locale.js';
import { cleanCode, CODE_RE } from './sync.js';
export const scanButton = () => `<button type="button" class="btn ghost sm mt-s" data-camera>${label('امسح رمز QR','Scan QR code','Scanner le QR code')}</button>
  <label class="btn ghost sm mt-s">${label('اختر صورة','Choose image','Choisir une image')}<input class="sr" type="file" accept="image/*" data-image></label>
  <video muted playsinline hidden style="display:block;width:100%;max-height:36vh;border-radius:16px" data-video></video>`;
export function scanner(el) {
  const video = el.querySelector('[data-video]'), err = el.querySelector('[data-err]');
  let stream, timer, closed = false;
  function stop() {
    clearTimeout(timer); stream?.getTracks().forEach(t => t.stop());
    stream = video.srcObject = null; video.hidden = true;
  }
  function failed() {
    stop();
    err.hidden = false;
    err.textContent = label('تعذّر المسح. اختر صورة واضحة أو أدخل الرمز.','Could not scan. Choose a clear image or enter the code.','Lecture impossible. Choisissez une image nette ou saisissez le code.');
  }
  function accept(text) {
    const code = cleanCode(text?.split('#/sync/').pop());
    if (!CODE_RE.test(code) && !/^\d{6}$/.test(code)) return false;
    el.querySelector('[data-code]').value = code;
    err.hidden = true; stop(); return true;
  }
  el.querySelector('[data-image]').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    let img;
    try {
      const {decode} = await import('./vendor/scanner.js');
      img = await createImageBitmap(file);
      if (!accept(decode(img))) failed();
    } catch { failed(); } finally { img?.close(); e.target.value = ''; }
  };
  el.querySelector('[data-camera]').onclick = async () => {
    if (stream) return stop();
    try {
      const {decode} = await import('./vendor/scanner.js');
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      if (closed) return stop();
      video.srcObject = stream; video.hidden = false; await video.play();
      const read = () => {
        if (closed || !stream || !el.isConnected || document.hidden) return stop();
        if (!accept(decode(video))) timer = setTimeout(read, 260);
      };
      read();
    } catch { failed(); }
  };
  return () => { closed = true; stop(); };
}
