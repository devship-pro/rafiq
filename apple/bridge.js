import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { LocalNotifications } from '@capacitor/local-notifications';

window.rafiqMobile = true;
if (window.Capacitor?.isPluginAvailable('RafiqGoogle')) {
  window.rafiqGoogleIOS = async () => (await window.Capacitor.Plugins.RafiqGoogle.login()).token;
}
let permission = 'default';
const readPermission = async result => {
  const { display } = await result;
  return permission = display === 'prompt' ? 'default' : display;
};
window.phoneReady = readPermission(LocalNotifications.checkPermissions()).catch(() => {});
window.Notification = class {
  static get permission() { return permission; }
  static requestPermission() { return readPermission(LocalNotifications.requestPermissions()); }
  constructor(title, { body }) {
    LocalNotifications.schedule({ notifications: [{ id: 1, title, body }] });
  }
};

// Each chunk is an integral number of base64 triples, except for the last.
window.phoneSave = async file => {
  const directory = Directory.Cache;
  const path = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-') + '/' + file.name.replace(/[\\/]/g, '_');
  const step = 192 * 1024;
  try {
    for (let i = 0; i < file.size; i += step) {
      const data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file.slice(i, i + step));
      });
      if (i === 0) await Filesystem.writeFile({ path, directory, data, recursive: true });
      else await Filesystem.appendFile({ path, directory, data });
    }
    const { uri } = await Filesystem.getUri({ path, directory });
    await Share.share({ files: [uri] });
  } finally {
    await Filesystem.rmdir({ path: path.split('/')[0], directory, recursive: true }).catch(() => {});
  }
};
Object.defineProperties(navigator, {
  canShare: { value: ({files}) => files?.length === 1 && files[0].type === 'audio/mpeg' },
  share: { value: data => data.url ? Share.share(data) : window.phoneSave(data.files[0]) }
});

// Custom WKWebView schemes can lack Cache Storage. Keep the audio library in IndexedDB.
const database = new Promise((resolve, reject) => {
  const req = indexedDB.open('rafiq-audio-ios', 1);
  req.onupgradeneeded = () => req.result.createObjectStore('tracks');
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
async function request(method, ...args) {
  const db = await database;
  return new Promise((resolve, reject) => {
    const tx = db.transaction('tracks', ['put','delete'].includes(method) ? 'readwrite' : 'readonly');
    const req = tx.objectStore('tracks')[method](...args);
    tx.oncomplete = () => resolve(req.result);
    tx.onabort = () => reject(tx.error);
  });
}
window.rafiqAudio = {
  keys: async () => (await request('getAllKeys')).map(url => ({ url })),
  match: async key => {
    const record = await request('get', key.url || key);
    if (record) return new Response(record.body, { headers: record.headers });
  },
  put: async (key, response) => request('put', {
    body: await response.arrayBuffer(), headers: [...response.headers]
  }, key.url || key),
  delete: key => request('delete', key.url || key)
};
