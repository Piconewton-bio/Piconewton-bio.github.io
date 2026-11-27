/**
 * Piconewton Theme Engine (Version 3).
 * Follows OS/browser prefers-color-scheme by default, with live updates and optional manual toggle.
 */

import { getLang, t } from './i18n.js';

export const THEME_STORAGE_KEY = 'piconewton_theme';

const BRAND_ASSETS = {
  dark: {
    wordmark: './assets/brand/piconewton_wordmark_dark.svg',
    icon: './assets/brand/piconewton_icon_dark.svg',
    themeColor: '#0D2641',
  },
  light: {
    wordmark: './assets/brand/piconewton_wordmark_light.svg',
    icon: './assets/brand/piconewton_icon_light.svg',
    themeColor: '#F6F9FC',
  },
};

function normalizeTheme(raw) {
  return raw === 'light' ? 'light' : 'dark';
}

function getQueryTheme() {
  try {
    const q = new URLSearchParams(window.location.search).get('theme');
    if (q === 'light' || q === 'dark') return q;
  } catch {
    // Ignore URL errors
  }
  return null;
}

function getSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

function getSystemTheme() {
  try {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function updateThemeToggleLabel(theme = getTheme(), lang = getLang()) {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  const label = t(theme === 'light' ? 'theme_to_dark' : 'theme_to_light', lang);
  btn.setAttribute('aria-label', label);
  btn.setAttribute('title', label);
  btn.setAttribute('aria-pressed', String(theme === 'light'));
}

export function applyTheme(theme, { persist = false } = {}) {
  const next = normalizeTheme(theme);
  const assets = BRAND_ASSETS[next];

  document.documentElement.setAttribute('data-theme', next);
  document.documentElement.style.colorScheme = next;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', assets.themeColor);

  const favicon = document.getElementById('site-favicon');
  if (favicon) favicon.setAttribute('href', assets.icon);

  document.querySelectorAll('img[data-brand-wordmark]').forEach((img) => {
    img.setAttribute('src', assets.wordmark);
  });

  updateThemeToggleLabel(next, getLang());

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }

  window.dispatchEvent(new CustomEvent('piconewton:themechange', { detail: { theme: next } }));
}

export function initTheme() {
  const initial = getQueryTheme() || getSavedTheme() || getSystemTheme();
  applyTheme(initial, { persist: false });

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = getTheme() === 'light' ? 'dark' : 'light';
      applyTheme(next, { persist: true });
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = (ev) => {
      if (!getQueryTheme() && !getSavedTheme()) {
        applyTheme(ev.matches ? 'light' : 'dark', { persist: false });
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', onSystemChange);
    } else if (mq.addListener) {
      mq.addListener(onSystemChange);
    }
  }

  window.addEventListener('piconewton:langchange', (ev) => {
    updateThemeToggleLabel(getTheme(), ev.detail?.lang || getLang());
  });
}
