import jsQR from 'jsqr';
export function decode(source) {
  const canvas = document.createElement('canvas');
  const w = source.videoWidth || source.width, h = source.videoHeight || source.height;
  if (!w || !h) return;
  const scale = Math.min(1, 1200 / Math.max(w,h));
  canvas.width = w * scale; canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(source,0,0,canvas.width,canvas.height);
  return jsQR(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)?.data;
}
