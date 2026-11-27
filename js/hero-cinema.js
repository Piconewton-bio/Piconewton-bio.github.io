/**
 * Living DNA-to-Force Hero Cinema Canvas (Theme-Aware).
 * Hierarchical background: subtle DNA double helix on the left feeds into an even softer
 * deformed ECM matrix & mechano-active cell on the right, keeping hero content unmistakably #1.
 */

import { getTheme } from './theme.js';

export function initHeroCinema() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let cols = 0;
  let rows = 0;
  let rafId = null;
  let isVisible = true;
  let t = 0;

  const pointer = { x: -9999, y: -9999, active: false };

  function buildGrid() {
    const spacing = width < 768 ? 42 : 48;
    cols = Math.ceil(width / spacing) + 2;
    rows = Math.ceil(height / spacing) + 2;
    const ox = (width - (cols - 1) * spacing) / 2;
    const oy = (height - (rows - 1) * spacing) / 2;
    nodes = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        nodes.push({ rx: ox + c * spacing, ry: oy + r * spacing, x: 0, y: 0, strain: 0 });
      }
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGrid();
    if (reducedMotion) drawFrame(0.6);
  }

  function centerMask(x, y) {
    const compact = width < 768;
    const rx = width * (compact ? 0.42 : 0.28);
    const ry = height * (compact ? 0.26 : 0.23);
    const dx = (x - width * 0.5) / rx;
    const dy = (y - height * 0.42) / ry;
    return 1 - 0.72 * Math.exp(-(dx * dx + dy * dy));
  }

  function cellR(theta, baseR, timeSec) {
    const rot = 0.04 * Math.sin(timeSec * 0.5);
    return (
      baseR *
      (1 +
        0.24 * Math.cos(3 * (theta - 0.52 + rot)) +
        0.12 * Math.cos(2 * (theta + 0.44)) +
        0.014 * Math.sin(timeSec * 1.4 + theta * 2))
    );
  }

  function drawFrame(timeSec) {
    ctx.clearRect(0, 0, width, height);
    const light = getTheme() === 'light';
    const compact = width < 768;
    const visScale = compact ? 0.48 : 1.0;

    const cx = width * 0.82;
    const cy = height * (compact ? 0.24 : 0.44);
    const pulse = 1 + 0.14 * Math.sin(timeSec * 1.35);
    const radius = Math.min(width, height) * (compact ? 0.28 : 0.38);

    // 1. Subtly deformed elastic ECM matrix grid (softer than DNA)
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let dx = 0;
      let dy = 0;
      let strain = 0;

      const vx = cx - n.rx;
      const vy = cy - n.ry;
      const dist = Math.hypot(vx, vy) + 1e-4;
      if (dist < radius * 1.75) {
        const fall = Math.exp(-Math.pow(dist / radius, 2));
        const pull = 28 * pulse * fall * Math.min(1, dist / 52);
        dx += (vx / dist) * pull;
        dy += (vy / dist) * pull;
        strain += fall;
      }

      if (pointer.active) {
        const px = pointer.x - n.rx;
        const py = pointer.y - n.ry;
        const pdist = Math.hypot(px, py) + 1e-4;
        if (pdist < 200) {
          const pf = Math.pow(1 - pdist / 200, 2);
          dx += (px / pdist) * 18 * pf;
          dy += (py / pdist) * 18 * pf;
          strain += pf * 0.9;
        }
      }

      n.x = n.rx + dx;
      n.y = n.ry + dy;
      n.strain = Math.min(1, strain);
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const n = nodes[idx];

        if (c + 1 < cols) {
          const right = nodes[idx + 1];
          const s = (n.strain + right.strain) * 0.5;
          const m = centerMask((n.x + right.x) * 0.5, (n.y + right.y) * 0.5) * visScale;
          ctx.lineWidth = 0.85 + s * 0.55;
          if (light) {
            ctx.strokeStyle =
              s > 0.2
                ? `rgba(226, 83, 63, ${((0.09 + s * 0.25) * m).toFixed(3)})`
                : `rgba(18, 127, 153, ${((0.065 + s * 0.13) * m).toFixed(3)})`;
          } else {
            ctx.strokeStyle =
              s > 0.2
                ? `rgba(255, 108, 89, ${((0.08 + s * 0.25) * m).toFixed(3)})`
                : `rgba(42, 178, 198, ${((0.05 + s * 0.13) * m).toFixed(3)})`;
          }
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(right.x, right.y);
          ctx.stroke();
        }

        if (r + 1 < rows) {
          const down = nodes[idx + cols];
          const s = (n.strain + down.strain) * 0.5;
          const m = centerMask((n.x + down.x) * 0.5, (n.y + down.y) * 0.5) * visScale;
          ctx.lineWidth = 0.85 + s * 0.55;
          if (light) {
            ctx.strokeStyle =
              s > 0.2
                ? `rgba(226, 83, 63, ${((0.09 + s * 0.25) * m).toFixed(3)})`
                : `rgba(18, 127, 153, ${((0.065 + s * 0.13) * m).toFixed(3)})`;
          } else {
            ctx.strokeStyle =
              s > 0.2
                ? `rgba(255, 108, 89, ${((0.08 + s * 0.25) * m).toFixed(3)})`
                : `rgba(42, 178, 198, ${((0.05 + s * 0.13) * m).toFixed(3)})`;
          }
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(down.x, down.y);
          ctx.stroke();
        }
      }
    }

    // 2. Refined DNA Double Helix (Left Flank -> Cell Dipole, ~25% softer)
    const strandPts = 88;
    const xStart = -width * 0.03;
    const xEnd = cx - (compact ? 36 : 86);
    const spineStart = height * (compact ? 0.28 : 0.47);
    const waveAmpY = compact ? 12 : 24;
    const helixAmp = compact ? 28 : Math.min(62, height * 0.095);

    const pts = [];
    for (let i = 0; i < strandPts; i++) {
      const f = i / (strandPts - 1);
      const x = xStart + (xEnd - xStart) * f;
      const arch = spineStart + Math.sin(f * Math.PI * 1.1) * waveAmpY;
      const blendToCell = 0.38 * f * f;
      const midY = arch * (1 - blendToCell) + cy * blendToCell;
      const amp = helixAmp * (1 - 0.52 * Math.pow(f, 2.2));
      const phase = f * 15 - timeSec * 1.45;
      const depth = Math.cos(phase);
      const y1 = midY + Math.sin(phase) * amp;
      const y2 = midY - Math.sin(phase) * amp;
      const endFade = f > 0.88 ? 1 - ((f - 0.88) / 0.12) * 0.45 : 1;
      const mask = centerMask(x, midY) * visScale * endFade;
      pts.push({ f, x, y1, y2, depth, mask });
    }

    // 2a. Base-pair rungs
    for (let i = 0; i < pts.length; i += 2) {
      const p = pts[i];
      const depthWeight = 0.45 + 0.55 * Math.abs(p.depth);
      const alpha = (light ? 0.25 : 0.22) * depthWeight * p.mask;
      const coralShift = p.f > 0.64;
      if (light) {
        ctx.strokeStyle = coralShift
          ? `rgba(226, 83, 63, ${alpha.toFixed(3)})`
          : `rgba(18, 127, 153, ${alpha.toFixed(3)})`;
      } else {
        ctx.strokeStyle = coralShift
          ? `rgba(255, 108, 89, ${alpha.toFixed(3)})`
          : `rgba(127, 224, 238, ${alpha.toFixed(3)})`;
      }
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y1);
      ctx.lineTo(p.x, p.y2);
      ctx.stroke();
    }

    // 2b. Continuous depth-shaded double-helix backbones
    ctx.lineCap = 'round';
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i];
      const q = pts[i + 1];
      const avgMask = (p.mask + q.mask) * 0.5;
      const avgF = (p.f + q.f) * 0.5;
      const frontA = p.depth >= 0;

      const alphaA = ((frontA ? 0.5 : 0.27) * avgMask).toFixed(3);
      ctx.lineWidth = frontA ? 1.9 : 1.35;
      if (light) {
        ctx.strokeStyle =
          avgF > 0.62 ? `rgba(226, 83, 63, ${alphaA})` : `rgba(18, 127, 153, ${alphaA})`;
      } else {
        ctx.strokeStyle =
          avgF > 0.62 ? `rgba(255, 108, 89, ${alphaA})` : `rgba(42, 178, 198, ${alphaA})`;
      }
      ctx.beginPath();
      ctx.moveTo(p.x, p.y1);
      ctx.lineTo(q.x, q.y1);
      ctx.stroke();

      const alphaB = ((frontA ? 0.27 : 0.5) * avgMask).toFixed(3);
      ctx.lineWidth = frontA ? 1.35 : 1.9;
      if (light) {
        ctx.strokeStyle =
          avgF > 0.58 ? `rgba(226, 83, 63, ${alphaB})` : `rgba(13, 38, 65, ${alphaB})`;
      } else {
        ctx.strokeStyle =
          avgF > 0.58 ? `rgba(255, 108, 89, ${alphaB})` : `rgba(127, 224, 238, ${alphaB})`;
      }
      ctx.beginPath();
      ctx.moveTo(p.x, p.y2);
      ctx.lineTo(q.x, q.y2);
      ctx.stroke();
    }

    // 2c. Soft nucleotide nodes along both strands
    for (let i = 2; i < pts.length; i += 4) {
      const p = pts[i];
      const frontA = p.depth >= 0;
      const rA = frontA ? 2.6 : 1.8;
      const rB = frontA ? 1.8 : 2.6;
      const nodeAlpha = Math.min(0.64, 0.54 * p.mask).toFixed(3);

      ctx.fillStyle = light
        ? p.f > 0.62
          ? `rgba(226, 83, 63, ${nodeAlpha})`
          : `rgba(18, 127, 153, ${nodeAlpha})`
        : p.f > 0.62
          ? `rgba(255, 108, 89, ${nodeAlpha})`
          : `rgba(127, 224, 238, ${nodeAlpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y1, rA, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = light
        ? p.f > 0.58
          ? `rgba(226, 83, 63, ${nodeAlpha})`
          : `rgba(13, 38, 65, ${nodeAlpha})`
        : p.f > 0.58
          ? `rgba(255, 108, 89, ${nodeAlpha})`
          : `rgba(42, 178, 198, ${nodeAlpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y2, rB, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Subtle Mechano-Active Cell & Traction Halo (distinctly quieter than DNA)
    const baseR = compact ? 42 : Math.min(width, height) * 0.135;
    const cellAlpha = visScale * Math.min(1, centerMask(cx, cy) + 0.08) * 0.54;

    const halo = ctx.createRadialGradient(cx, cy, baseR * 0.2, cx, cy, baseR * 2.25);
    if (light) {
      halo.addColorStop(0, `rgba(226, 83, 63, ${(0.16 * cellAlpha).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(18, 127, 153, ${(0.1 * cellAlpha).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(246, 249, 252, 0)');
    } else {
      halo.addColorStop(0, `rgba(255, 108, 89, ${(0.2 * cellAlpha).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(42, 178, 198, ${(0.11 * cellAlpha).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(5, 10, 20, 0)');
    }
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR * 2.25, 0, Math.PI * 2);
    ctx.fill();

    // Concentric iso-force contours outside cell membrane
    for (let ring = 1; ring <= 2; ring++) {
      const rScale = 1 + ring * 0.24 * (1 + 0.04 * Math.sin(timeSec * 1.35 - ring));
      ctx.beginPath();
      const ringSteps = 64;
      for (let s = 0; s <= ringSteps; s++) {
        const th = (s / ringSteps) * Math.PI * 2;
        const rr = cellR(th, baseR * rScale, timeSec);
        const rx = cx + Math.cos(th) * rr;
        const ry = cy + Math.sin(th) * rr;
        if (s === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      const ringA = ((ring === 1 ? 0.24 : 0.12) * cellAlpha).toFixed(3);
      ctx.strokeStyle = light ? `rgba(18, 127, 153, ${ringA})` : `rgba(127, 224, 238, ${ringA})`;
      ctx.lineWidth = ring === 1 ? 1.1 : 0.85;
      ctx.stroke();
    }

    // Organic cell silhouette + internal actin stress fibers
    const rimSteps = 84;
    const rim = [];
    for (let s = 0; s < rimSteps; s++) {
      const th = (s / rimSteps) * Math.PI * 2;
      const rad = cellR(th, baseR, timeSec);
      rim.push({ x: cx + Math.cos(th) * rad, y: cy + Math.sin(th) * rad, th });
    }

    ctx.save();
    ctx.beginPath();
    for (let s = 0; s < rimSteps; s++) {
      if (s === 0) ctx.moveTo(rim[s].x, rim[s].y);
      else ctx.lineTo(rim[s].x, rim[s].y);
    }
    ctx.closePath();

    const bodyGrad = ctx.createRadialGradient(cx, cy, baseR * 0.1, cx, cy, baseR * 1.35);
    if (light) {
      bodyGrad.addColorStop(0, `rgba(18, 127, 153, ${(0.13 * cellAlpha).toFixed(3)})`);
      bodyGrad.addColorStop(0.7, `rgba(226, 83, 63, ${(0.08 * cellAlpha).toFixed(3)})`);
      bodyGrad.addColorStop(1, `rgba(18, 127, 153, ${(0.15 * cellAlpha).toFixed(3)})`);
    } else {
      bodyGrad.addColorStop(0, `rgba(13, 38, 65, ${(0.52 * cellAlpha).toFixed(3)})`);
      bodyGrad.addColorStop(1, `rgba(42, 178, 198, ${(0.24 * cellAlpha).toFixed(3)})`);
    }
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = light
      ? `rgba(13, 38, 65, ${(0.42 * cellAlpha).toFixed(3)})`
      : `rgba(127, 224, 238, ${(0.52 * cellAlpha).toFixed(3)})`;
    ctx.stroke();

    // Actin stress fibers clipped inside membrane
    ctx.clip();
    const fiberCount = 15;
    ctx.lineWidth = 0.95;
    ctx.strokeStyle = light
      ? `rgba(18, 127, 153, ${(0.24 * cellAlpha).toFixed(3)})`
      : `rgba(127, 224, 238, ${(0.24 * cellAlpha).toFixed(3)})`;
    for (let f = 0; f < fiberCount; f++) {
      const a = (f / fiberCount) * Math.PI;
      const i1 = Math.floor(((a / (Math.PI * 2)) % 1) * rimSteps);
      const i2 = (i1 + Math.floor(rimSteps / 2)) % rimSteps;
      ctx.beginPath();
      ctx.moveTo(rim[i1].x, rim[i1].y);
      ctx.quadraticCurveTo(
        cx + Math.cos(a + 0.85) * 14,
        cy + Math.sin(a + 0.85) * 14,
        rim[i2].x,
        rim[i2].y
      );
      ctx.stroke();
    }
    ctx.restore();

    // 4. Perimeter focal adhesions & delicate inward traction ticks
    const faCount = 16;
    for (let k = 0; k < faCount; k++) {
      const pt = rim[Math.floor((k / faCount) * rimSteps)];
      const nx = Math.cos(pt.th);
      const ny = Math.sin(pt.th);
      ctx.save();
      ctx.translate(pt.x - nx * 4, pt.y - ny * 4);
      ctx.rotate(pt.th);
      ctx.fillStyle = light
        ? `rgba(226, 120, 48, ${(0.64 * cellAlpha).toFixed(3)})`
        : `rgba(255, 196, 92, ${(0.64 * cellAlpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, compact ? 4 : 5.4, compact ? 1.6 : 2.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (k % 2 === 0) {
        const vecLen = compact ? 8 : 13;
        const ax0 = pt.x - nx * 6;
        const ay0 = pt.y - ny * 6;
        const ax1 = ax0 - nx * vecLen;
        const ay1 = ay0 - ny * vecLen;
        ctx.strokeStyle = light
          ? `rgba(226, 83, 63, ${(0.48 * cellAlpha).toFixed(3)})`
          : `rgba(252, 249, 188, ${(0.48 * cellAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(ax0, ay0);
        ctx.lineTo(ax1, ay1);
        ctx.stroke();

        const hd = 2.9;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(ax1, ay1);
        ctx.lineTo(ax1 + nx * hd - ny * (hd * 0.55), ay1 + ny * hd + nx * (hd * 0.55));
        ctx.lineTo(ax1 + nx * hd + ny * (hd * 0.55), ay1 + ny * hd - nx * (hd * 0.55));
        ctx.closePath();
        ctx.fill();
      }
    }

    // 5. Tilted Piconewton coral mechano-nucleus
    const nucX = cx + baseR * 0.08;
    const nucY = cy - baseR * 0.04;
    const nucRx = baseR * 0.24 * pulse;
    const nucRy = baseR * 0.19 * pulse;
    const nucGlow = ctx.createRadialGradient(nucX, nucY, 2, nucX, nucY, nucRx * 2.4);
    nucGlow.addColorStop(
      0,
      light
        ? `rgba(226, 83, 63, ${(0.32 * cellAlpha).toFixed(3)})`
        : `rgba(255, 108, 89, ${(0.42 * cellAlpha).toFixed(3)})`
    );
    nucGlow.addColorStop(1, 'rgba(255, 108, 89, 0)');
    ctx.fillStyle = nucGlow;
    ctx.beginPath();
    ctx.arc(nucX, nucY, nucRx * 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(nucX, nucY);
    ctx.rotate(-0.28);
    ctx.fillStyle = light
      ? `rgba(226, 83, 63, ${(0.72 * cellAlpha).toFixed(3)})`
      : `rgba(255, 108, 89, ${(0.72 * cellAlpha).toFixed(3)})`;
    ctx.strokeStyle = light
      ? `rgba(255, 255, 255, ${(0.82 * cellAlpha).toFixed(3)})`
      : `rgba(255, 255, 255, ${(0.7 * cellAlpha).toFixed(3)})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 0, nucRx, nucRy, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function tick() {
    if (!isVisible || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    t += 0.016;
    drawFrame(t);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMotion || rafId !== null || !isVisible || document.hidden) return;
    rafId = window.requestAnimationFrame(tick);
  }

  const heroEl = canvas.parentElement;
  heroEl.addEventListener('pointermove', (ev) => {
    const rect = heroEl.getBoundingClientRect();
    pointer.x = ev.clientX - rect.left;
    pointer.y = ev.clientY - rect.top;
    pointer.active = true;
    if (reducedMotion) drawFrame(0.6);
  });
  heroEl.addEventListener('pointerleave', () => {
    pointer.active = false;
    if (reducedMotion) drawFrame(0.6);
  });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    obs.observe(heroEl);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isVisible) startLoop();
  });

  window.addEventListener('piconewton:themechange', () => drawFrame(t || 0.6));
  window.addEventListener('resize', resize);
  resize();
  startLoop();
}
