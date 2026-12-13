const messages = globalThis.rafiqMessages || {}; // put there by start.js before any other file runs

export const lang = typeof document === 'undefined' ? 'ar' : document.documentElement.lang;
export const locale = lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-GB';
export const tr = key => lang === 'ar' ? key : messages[key]?.[lang === 'fr' ? 1 : 0] ?? key;
export const label = (ar, en, fr) => ({ar, en, fr})[lang];
