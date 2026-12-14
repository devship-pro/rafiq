// Loaded only in the packaged Android build, before the shared app boots.
(() => {
  const phone = window.RafiqPhone, files = window.RafiqFiles;
  if (!phone) return;
  window.rafiqMobile = true;
  const root = document.documentElement;
  const theme = () => phone.theme(root.dataset.theme === 'day', getComputedStyle(root).getPropertyValue('--bg0').trim());
  new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  theme();

  window.phoneBack = () => {
    const sheet = [...document.querySelectorAll('.sheet-back')].pop();
    if (sheet) { sheet.querySelector('.sheet-x').click(); return true; }
    const prev = document.querySelector('[data-page="onboarding"] [data-back]');
    if (prev) { prev.click(); return true; }
    if (location.hash === '#/home') {
      phone.minimize();
      return true;
    }
    return false;
  };
  window.Notification = class {
    static get permission() { return phone.permitted() ? 'granted' : 'default'; }
    static requestPermission() {
      return new Promise(resolve => { window.phonePermission = resolve; phone.ask(); });
    }
    constructor(title, options) { phone.remind(title, options.body); }
  };

  // Serialize exports and bound memory use even for full-surah recordings.
  let tail = Promise.resolve();
  window.phoneSave = (file, share = false) => {
    const task = tail.then(async () => {
      if (!files.begin(file.name, share)) throw Error('export');
      try {
        const step = 192 * 1024;
        for (let i = 0; i < file.size; i += step) {
          const data = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.split(',')[1]);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file.slice(i, i + step));
          });
          if (!files.append(data)) throw Error('export');
        }
        if (!files.finish(file.name)) throw Error('export');
      } catch (e) { files.cancel(); throw e; }
    });
    tail = task.catch(() => {});
    return task;
  };
  Object.defineProperties(navigator, {
    canShare: { value: ({files}) => files?.length === 1 && files[0].type === 'audio/mpeg' },
    share: { value: async data => data.url ? files.link(data.url) : window.phoneSave(data.files[0], true) }
  });
})();
