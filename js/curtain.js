/**
 * Draggable Normal (Soft) <-> Diseased (Stiff) Split-Screen Cell Curtain.
 * Supports mouse drag, touch drag, click-to-seek, keyboard arrows, and 3 real G2T-PhysX layers.
 */

const LAYER_ASSETS = {
  actin: {
    soft: './assets/figures/actin_soft.png',
    stiff: './assets/figures/actin_stiff.png',
    bg: '#05060a',
  },
  contraction: {
    soft: './assets/figures/contraction_soft.png',
    stiff: './assets/figures/contraction_stiff.png',
    bg: '#0b0612',
  },
  traction: {
    soft: './assets/figures/traction_soft.png',
    stiff: './assets/figures/traction_stiff.png',
    bg: '#08061c',
  },
};

export function initCurtain() {
  const stage = document.getElementById('curtain-stage');
  const knob = document.getElementById('curtain-knob');
  const softImg = document.getElementById('curtain-soft-img');
  const stiffImg = document.getElementById('curtain-stiff-img');
  const layerBtns = Array.from(document.querySelectorAll('[data-layer]'));
  if (!stage || !knob || !softImg || !stiffImg) return;

  let splitPct = 50;
  let dragging = false;

  function setSplit(pct) {
    splitPct = Math.max(4, Math.min(96, pct));
    stage.style.setProperty('--split', `${splitPct.toFixed(2)}%`);
    knob.setAttribute('aria-valuenow', String(Math.round(splitPct)));
  }

  function updateFromClientX(clientX) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(pct);
  }

  stage.addEventListener('pointerdown', (ev) => {
    dragging = true;
    if (stage.setPointerCapture) {
      try {
        stage.setPointerCapture(ev.pointerId);
      } catch {
        // Ignore capture failure on synthetic clicks
      }
    }
    updateFromClientX(ev.clientX);
  });

  stage.addEventListener('pointermove', (ev) => {
    if (!dragging) return;
    updateFromClientX(ev.clientX);
  });

  const endDrag = () => {
    dragging = false;
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  knob.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      setSplit(splitPct - 5);
    } else if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      setSplit(splitPct + 5);
    } else if (ev.key === 'Home') {
      ev.preventDefault();
      setSplit(4);
    } else if (ev.key === 'End') {
      ev.preventDefault();
      setSplit(96);
    }
  });

  layerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const layer = btn.getAttribute('data-layer');
      const spec = LAYER_ASSETS[layer];
      if (!spec) return;
      softImg.src = spec.soft;
      stiffImg.src = spec.stiff;
      stage.style.backgroundColor = spec.bg;
      layerBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  setSplit(50);
}
