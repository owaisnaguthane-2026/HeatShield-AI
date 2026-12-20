import { url } from './base.js';

/**
 * Multilingual Localization Manager (Default: en-IN)
 * Supports: en-IN, en-US, en-GB, hi-IN, mr-IN
 */
const SUPPORTED_LANGS = ['en-IN', 'en-US', 'en-GB', 'hi-IN', 'mr-IN'];
const STORAGE_KEY = 'heatshield_lang';

let currentDict = {};
let currentLang = 'en-IN';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

export function t(key, fallback = '') {
  return getNestedValue(currentDict, key) ?? fallback ?? key;
}

export function getCurrentLanguage() {
  return currentLang;
}

export async function loadLanguage(lang) {
  const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en-IN';
  try {
    const res = await fetch(url(`locales/${targetLang}.json`));
    if (!res.ok) throw new Error(`Locale ${targetLang} not found`);
    currentDict = await res.json();
    currentLang = targetLang;
    localStorage.setItem(STORAGE_KEY, targetLang);
    document.documentElement.lang = targetLang;
    applyTranslations();
    document.dispatchEvent(new CustomEvent('heatshield:langchange', { detail: { lang: targetLang } }));
  } catch (err) {
    console.error('Localization load error:', err.message);
  }
}

export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = getNestedValue(currentDict, key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = getNestedValue(currentDict, key);
    if (val) el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const val = getNestedValue(currentDict, key);
    if (val) el.setAttribute('aria-label', val);
  });
}

export async function initI18n() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initialLang = SUPPORTED_LANGS.includes(saved) ? saved : 'en-IN';
  await loadLanguage(initialLang);

  const selector = document.getElementById('lang-selector');
  if (selector) {
    selector.value = currentLang;
    selector.addEventListener('change', (e) => {
      loadLanguage(e.target.value);
    });
  }
}
