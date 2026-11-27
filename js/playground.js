/**
 * Ultra-Minimal Interactive Cell Playground (Act 4).
 * Zero datasheet numbers: driven solely by Soft <-> Stiff slider & Reverse with AI switch.
 */

import { getLang, t } from './i18n.js';
import { getTheme } from './theme.js';

export function initPlayground() {
  const slider = document.getElementById('play-slider');
  const canvas = document.getElementById('playground-canvas');
  const modeBtns = Array.from(document.querySelectorAll('[data-play-mode]'));
  const statePill = document.getElementById('play-state-pill');
  if (!slider || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let isVisible = true;
  let rafId = null;

  const state = {
    stiffnessFrac: 1.0, // 0 = Soft, 1 = Stiff
    reversed: false,
    visFrac: 1.0,
    visRev: 0.0,
    phase: 0,
  };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCell();
  }

  function updateControls() {
    const lang = getLang();
    const pct = state.stiffnessFrac * 100;
    const unfilled = getTheme() === 'light' ? 'rgba(13,38,65,0.14)' : 'rgba(127,224,238,0.16)';
    slider.style.background = `linear-gradient(90deg, #2AB2C6 0%, #FF6C59 ${pct.toFixed(0)}%, ${unfilled} ${pct.toFixed(0)}%)`;

    modeBtns.forEach((btn) => {
      const isRev = btn.getAttribute('data-play-mode') === 'reverse';
      const active = isRev === state.reversed;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (statePill) {
      let key = 'play_state_stiff';
      let isCyan = false;
      if (state.reversed) {
        key = 'play_state_reversed';
        isCyan = true;
      } else if (state.stiffnessFrac < 0.4) {
        key = 'play_state_soft';
        isCyan = true;
      }
      statePill.textContent = t(key, lang);
      statePill.classList.toggle('is-cyan', isCyan);
    }
  }

  function cellPoint(theta, baseR, uEff, phase) {
    const lobe3 = Math.cos(3 * (theta - 0.55));
    const lobe2 = Math.cos(2 * (theta + 0.42));
    return baseR * (1 + uEff * (0.28 * lobe3 + 0.14 * lobe2) + 0.014 * Math.sin(phase * 1.2 + theta * 2));
  }

  function drawCell() {
    ctx.clearRect(0, 0, width, height);

    const rawU = Math.pow(state.visFrac, 1.35);
    const uEff = Math.max(0, Math.min(1, rawU * (1 - state.visRev * 0.72)));
    const forceNorm = Math.max(0.08, uEff * (1 - state.visRev * 0.55));

    const cx = width * 0.5;
    const cy = height * 0.52;
    const baseR = Math.min(width, height) * (0.19 + 0.16 * uEff);

    // 1. Deformed substrate mesh
    const spacing = 26;
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const ox = (width - (cols - 1) * spacing) / 2;
    const oy = (height - (rows - 1) * spacing) / 2;
    const pullAmp = forceNorm * 11;

    ctx.lineWidth = 1;
    const pts = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const gx = ox + c * spacing;
        const gy = oy + r * spacing;
        const dx = cx - gx;
        const dy = cy - gy;
        const dist = Math.hypot(dx, dy) + 1e-4;
        const th = Math.atan2(dy, dx);
        const edgeR = cellPoint(th + Math.PI, baseR, uEff, state.phase);
        const fall = Math.exp(-Math.pow(Math.abs(dist - edgeR) / 50, 2));
        pts.push({
          x: gx + (dx / dist) * pullAmp * fall,
          y: gy + (dy / dist) * pullAmp * fall,
          strain: fall * forceNorm,
        });
      }
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const p = pts[i];
        if (c + 1 < cols) {
          const p2 = pts[i + 1];
          const s = (p.strain + p2.strain) * 0.5;
          ctx.strokeStyle =
            s > 0.25 ? `rgba(255, 108, 89, ${(0.1 + s * 0.4).toFixed(3)})` : `rgba(42, 178, 198, ${(0.07 + s * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        if (r + 1 < rows) {
          const p2 = pts[i + cols];
          const s = (p.strain + p2.strain) * 0.5;
          ctx.strokeStyle =
            s > 0.25 ? `rgba(255, 108, 89, ${(0.1 + s * 0.4).toFixed(3)})` : `rgba(42, 178, 198, ${(0.07 + s * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    // 2. Under-cell traction glow
    const glow = ctx.createRadialGradient(cx, cy, baseR * 0.35, cx, cy, baseR * 1.45);
    glow.addColorStop(0, 'rgba(13, 38, 65, 0.1)');
    glow.addColorStop(0.65, `rgba(220, 72, 104, ${(0.1 + 0.45 * forceNorm).toFixed(3)})`);
    glow.addColorStop(0.86, `rgba(253, 156, 109, ${(0.1 + 0.5 * forceNorm).toFixed(3)})`);
    glow.addColorStop(1, 'rgba(6, 11, 20, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // 3. Cell outline & stress fibers
    const steps = 96;
    const rim = [];
    for (let s = 0; s < steps; s++) {
      const th = (s / steps) * Math.PI * 2;
      const rad = cellPoint(th, baseR, uEff, state.phase);
      rim.push({ x: cx + Math.cos(th) * rad, y: cy + Math.sin(th) * rad, th });
    }

    ctx.save();
    ctx.beginPath();
    rim.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.closePath();

    const bodyGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseR * 1.25);
    bodyGrad.addColorStop(0, 'rgba(13, 38, 65, 0.94)');
    bodyGrad.addColorStop(1, `rgba(42, 178, 198, ${(0.18 + 0.22 * uEff).toFixed(3)})`);
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(210, 228, 244, 0.76)';
    ctx.stroke();
    ctx.clip();

    const fiberCount = Math.round(10 + 18 * uEff);
    ctx.lineWidth = 1.1 + 0.8 * uEff;
    for (let f = 0; f < fiberCount; f++) {
      const a = (f / fiberCount) * Math.PI;
      const i1 = Math.floor(((a / (Math.PI * 2)) % 1) * steps);
      const i2 = (i1 + Math.floor(steps / 2)) % steps;
      ctx.strokeStyle = `rgba(42, 178, 198, ${(0.18 + 0.46 * uEff).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(rim[i1].x, rim[i1].y);
      ctx.quadraticCurveTo(cx + Math.cos(a + 0.8) * 14 * uEff, cy + Math.sin(a + 0.8) * 14 * uEff, rim[i2].x, rim[i2].y);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Focal adhesions & inward traction arrows
    const faCount = Math.round(14 + 14 * uEff);
    for (let k = 0; k < faCount; k++) {
      const pt = rim[Math.floor((k / faCount) * steps)];
      const nx = Math.cos(pt.th);
      const ny = Math.sin(pt.th);
      ctx.save();
      ctx.translate(pt.x - nx * 4, pt.y - ny * 4);
      ctx.rotate(pt.th);
      ctx.fillStyle = `rgba(255, 200, 87, ${(0.45 + 0.5 * forceNorm).toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.5 + 6.5 * forceNorm, 2 + 1.4 * uEff, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (k % 2 === 0) {
        const len = 7 + 19 * forceNorm;
        const ax0 = pt.x - nx * 6;
        const ay0 = pt.y - ny * 6;
        const ax1 = ax0 - nx * len;
        const ay1 = ay0 - ny * len;
        ctx.strokeStyle = 'rgba(252, 249, 188, 0.78)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(ax0, ay0);
        ctx.lineTo(ax1, ay1);
        ctx.stroke();

        const hd = 4.2;
        ctx.fillStyle = 'rgba(252, 249, 188, 0.85)';
        ctx.beginPath();
        ctx.moveTo(ax1, ay1);
        ctx.lineTo(ax1 + nx * hd - ny * (hd * 0.55), ay1 + ny * hd + nx * (hd * 0.55));
        ctx.lineTo(ax1 + nx * hd + ny * (hd * 0.55), ay1 + ny * hd - nx * (hd * 0.55));
        ctx.closePath();
        ctx.fill();
      }
    }

    // 5. Coral YAP/TAZ nucleus glow
    const nucR = 13 + 7 * uEff;
    const nucX = cx + 8 * uEff;
    const nucY = cy - 4 * uEff;
    const nucGlow = ctx.createRadialGradient(nucX, nucY, 2, nucX, nucY, nucR * 2.1);
    nucGlow.addColorStop(0, `rgba(255, 108, 89, ${(0.22 + 0.65 * forceNorm).toFixed(3)})`);
    nucGlow.addColorStop(1, 'rgba(255, 108, 89, 0)');
    ctx.fillStyle = nucGlow;
    ctx.beginPath();
    ctx.arc(nucX, nucY, nucR * 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(nucX, nucY);
    ctx.rotate(-0.28);
    ctx.fillStyle = forceNorm > 0.45 ? '#FF6C59' : 'rgba(255, 108, 89, 0.55)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, nucR * 1.12, nucR * 0.92, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function animate() {
    if (!isVisible || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    state.visFrac += (state.stiffnessFrac - state.visFrac) * 0.14;
    const tgtRev = state.reversed ? 1 : 0;
    state.visRev += (tgtRev - state.visRev) * 0.14;
    state.phase += 0.025;
    drawCell();
    rafId = window.requestAnimationFrame(animate);
  }

  function startLoop() {
    if (reducedMotion || rafId !== null || !isVisible || document.hidden) return;
    rafId = window.requestAnimationFrame(animate);
  }

  slider.addEventListener('input', () => {
    state.stiffnessFrac = Number(slider.value) / 100;
    if (reducedMotion) {
      state.visFrac = state.stiffnessFrac;
      drawCell();
    }
    updateControls();
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.reversed = btn.getAttribute('data-play-mode') === 'reverse';
      if (reducedMotion) {
        state.visRev = state.reversed ? 1 : 0;
        drawCell();
      }
      updateControls();
    });
  });

  window.addEventListener('piconewton:langchange', updateControls);
  window.addEventListener('piconewton:themechange', updateControls);

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isVisible) startLoop();
  });

  window.addEventListener('resize', resize);
  resize();
  updateControls();
  startLoop();
}
