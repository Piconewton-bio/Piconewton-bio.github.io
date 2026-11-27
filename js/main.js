/**
 * Piconewton Option 2 Entrypoint
 */

import { CONTACT_EMAIL, getLang, initI18n, t } from './i18n.js';
import { initTheme } from './theme.js';
import { initHeroCinema } from './hero-cinema.js';
import { initGenomeGrn } from './genome-grn.js';
import { initCurtain } from './curtain.js';
import { initPlayground } from './playground.js';

function initHeaderAndDrawer() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuBtn && drawer) {
    const toggle = (forceOpen) => {
      const open = forceOpen !== undefined ? forceOpen : !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', t(open ? 'nav_menu_close' : 'nav_menu_open', getLang()));
    };
    menuBtn.addEventListener('click', () => toggle());
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false)));
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        toggle(false);
        menuBtn.focus();
      }
    });
  }
}

function initTissueCinemaSync() {
  const vDisease = document.getElementById('video-disease');
  const vReversal = document.getElementById('video-reversal');
  const playBtn = document.getElementById('cinema-play-btn');
  const replayBtn = document.getElementById('cinema-replay-btn');
  const fill = document.getElementById('cinema-progress-fill');
  if (!vDisease || !vReversal) return;

  let playing = true;

  function updatePlayLabel() {
    if (!playBtn) return;
    playBtn.textContent = t(playing ? 'ctrl_pause' : 'ctrl_play', getLang());
  }

  vDisease.addEventListener('timeupdate', () => {
    if (fill && vDisease.duration) {
      fill.style.width = `${((vDisease.currentTime / vDisease.duration) * 100).toFixed(1)}%`;
    }
    if (Math.abs(vDisease.currentTime - vReversal.currentTime) > 0.18 && vReversal.readyState >= 2) {
      vReversal.currentTime = vDisease.currentTime;
    }
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (playing) {
        vDisease.pause();
        vReversal.pause();
        playing = false;
      } else {
        vDisease.play().catch(() => {});
        vReversal.play().catch(() => {});
        playing = true;
      }
      updatePlayLabel();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      vDisease.currentTime = 0;
      vReversal.currentTime = 0;
      vDisease.play().catch(() => {});
      vReversal.play().catch(() => {});
      playing = true;
      updatePlayLabel();
    });
  }

  window.addEventListener('piconewton:langchange', updatePlayLabel);
  updatePlayLabel();
}

function initReveal() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  els.forEach((el) => obs.observe(el));
}

function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  if (!btn || !toast) return;
  let timer = null;

  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2500);
  };

  btn.addEventListener('click', async () => {
    const email = btn.getAttribute('data-email') || CONTACT_EMAIL;
    try {
      await navigator.clipboard.writeText(email);
      showToast(t('cta_copied', getLang()));
    } catch {
      showToast(email);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initTheme();
  initHeaderAndDrawer();
  initHeroCinema();
  initGenomeGrn();
  initTissueCinemaSync();
  initCurtain();
  initPlayground();
  initReveal();
  initCopyEmail();
});
