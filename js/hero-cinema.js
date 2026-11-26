/**
 * Living DNA-to-Force Hero Cinema Canvas.
 * Left flowing luminous DNA strands transition into an elastic ECM matrix & force dipole.
 */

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
    const spacing = width < 640 ? 46 : 54;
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

  function drawFrame(timeSec) {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.78;
    const cy = height * 0.5;
    const pulse = 1 + 0.14 * Math.sin(timeSec * 1.35);
    const radius = Math.min(width, height) * 0.36;

    // 1. Deformed elastic ECM mesh
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      let dx = 0;
      let dy = 0;
      let strain = 0;

      const vx = cx - n.rx;
      const vy = cy - n.ry;
      const dist = Math.hypot(vx, vy) + 1e-4;
      if (dist < radius * 1.65) {
        const fall = Math.exp(-Math.pow(dist / radius, 2));
        const pull = 20 * pulse * fall * Math.min(1, dist / 60);
        dx += (vx / dist) * pull;
        dy += (vy / dist) * pull;
        strain += fall;
      }

      if (pointer.active) {
        const px = pointer.x - n.rx;
        const py = pointer.y - n.ry;
        const pdist = Math.hypot(px, py) + 1e-4;
        if (pdist < 190) {
          const pf = Math.pow(1 - pdist / 190, 2);
          dx += (px / pdist) * 15 * pf;
          dy += (py / pdist) * 15 * pf;
          strain += pf * 0.85;
        }
      }

      n.x = n.rx + dx;
      n.y = n.ry + dy;
      n.strain = Math.min(1, strain);
    }

    ctx.lineWidth = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const n = nodes[idx];
        if (c + 1 < cols) {
          const right = nodes[idx + 1];
          const s = (n.strain + right.strain) * 0.5;
          ctx.strokeStyle =
            s > 0.24
              ? `rgba(255, 108, 89, ${(0.08 + s * 0.28).toFixed(3)})`
              : `rgba(42, 178, 198, ${(0.05 + s * 0.14).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(right.x, right.y);
          ctx.stroke();
        }
        if (r + 1 < rows) {
          const down = nodes[idx + cols];
          const s = (n.strain + down.strain) * 0.5;
          ctx.strokeStyle =
            s > 0.24
              ? `rgba(255, 108, 89, ${(0.08 + s * 0.28).toFixed(3)})`
              : `rgba(42, 178, 198, ${(0.05 + s * 0.14).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(down.x, down.y);
          ctx.stroke();
        }
      }
    }

    // 2. Flowing luminous DNA helix ribbon across background (base pairs -> dipole)
    const strandPts = 64;
    const xStart = -width * 0.04;
    const xEnd = cx;
    const baseY = height * 0.52;
    const amp = Math.min(48, height * 0.08);

    for (let i = 0; i < strandPts; i++) {
      const f = i / (strandPts - 1);
      const x = xStart + (xEnd - xStart) * f;
      const envelope = Math.sin(f * Math.PI);
      const phase = f * 12 - timeSec * 1.4;
      const y1 = baseY + Math.sin(phase) * amp * (0.4 + 0.6 * envelope);
      const y2 = baseY - Math.sin(phase) * amp * (0.4 + 0.6 * envelope);

      // Base-pair rung every 2 steps
      if (i % 2 === 0) {
        const rungAlpha = 0.06 + 0.14 * envelope;
        ctx.strokeStyle = f > 0.68
          ? `rgba(255, 108, 89, ${rungAlpha.toFixed(3)})`
          : `rgba(127, 224, 238, ${rungAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.stroke();
      }

      // Base-pair nucleotides
      const dotAlpha = 0.14 + 0.28 * envelope;
      ctx.fillStyle = `rgba(42, 178, 198, ${dotAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y1, 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = f > 0.68
        ? `rgba(255, 108, 89, ${dotAlpha.toFixed(3)})`
        : `rgba(127, 224, 238, ${dotAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Force dipole halo + brand coral mechano-cell nucleus
    const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius * 0.95);
    halo.addColorStop(0, 'rgba(255, 108, 89, 0.25)');
    halo.addColorStop(0.5, 'rgba(42, 178, 198, 0.12)');
    halo.addColorStop(1, 'rgba(5, 10, 20, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.95, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.28 + 0.04 * Math.sin(timeSec * 0.6));
    for (let ring = 0; ring < 3; ring++) {
      const rx = (58 + ring * 44) * (1 + 0.03 * Math.sin(timeSec * 1.35 - ring));
      const ry = (44 + ring * 34) * (1 + 0.03 * Math.sin(timeSec * 1.35 - ring));
      ctx.strokeStyle =
        ring === 0 ? 'rgba(255, 108, 89, 0.36)' : `rgba(127, 224, 238, ${(0.2 - ring * 0.05).toFixed(3)})`;
      ctx.lineWidth = ring === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255, 108, 89, 0.58)';
    ctx.beginPath();
    ctx.ellipse(16, 1, 13 * pulse, 11.5 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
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

  window.addEventListener('resize', resize);
  resize();
  startLoop();
}
