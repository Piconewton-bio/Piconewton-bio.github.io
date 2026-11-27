/**
 * Interactive Sequence Grammar -> Mechano-GRN Canvas (Act 2, Theme-Aware).
 * Visualizes regulatory DNA motif syntax (GGAATG / TGACTCA / CCATATATGG)
 * wiring into YAP/TAZ·TEAD, MRTF·SRF, SMAD hubs and Myosin/Adhesion/Matrix outputs.
 */

import { getLang, t } from './i18n.js';
import { getTheme } from './theme.js';

const FONT_MONO_CJK = '"JetBrains Mono", "PingFang SC", "Noto Sans SC", monospace';
const FONT_SANS_CJK = '"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif';

function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function bezierPoint(p0, p1, p2, p3, u) {
  const m = 1 - u;
  const m2 = m * m;
  const u2 = u * u;
  return {
    x: m2 * m * p0.x + 3 * m2 * u * p1.x + 3 * m * u2 * p2.x + u2 * u * p3.x,
    y: m2 * m * p0.y + 3 * m2 * u * p1.y + 3 * m * u2 * p2.y + u2 * u * p3.y,
  };
}

export function initGenomeGrn() {
  const canvas = document.getElementById('genome-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const btns = Array.from(document.querySelectorAll('[data-genome-mode]'));
  const statusPill = document.getElementById('genome-status-pill');
  const captionEl = document.getElementById('genome-caption');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let isVisible = true;
  let rafId = null;

  const state = {
    mode: 'stiff', // 'soft' | 'stiff' | 'edit'
    visActivity: 1.0,
    visEdit: 0.0,
    phase: 0,
  };

  function targetValues(mode) {
    if (mode === 'soft') return { activity: 0.14, edit: 0.0 };
    if (mode === 'edit') return { activity: 0.38, edit: 1.0 };
    return { activity: 1.0, edit: 0.0 };
  }

  function updateDom() {
    const lang = getLang();
    btns.forEach((btn) => {
      const active = btn.getAttribute('data-genome-mode') === state.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (statusPill) {
      const key =
        state.mode === 'soft'
          ? 'genome_status_soft'
          : state.mode === 'edit'
            ? 'genome_status_edit'
            : 'genome_status_stiff';
      statusPill.textContent = t(key, lang);
      statusPill.classList.toggle('is-cyan', state.mode !== 'stiff');
    }

    if (captionEl) {
      const cKey =
        state.mode === 'soft'
          ? 'genome_caption_soft'
          : state.mode === 'edit'
            ? 'genome_caption_edit'
            : 'genome_caption_stiff';
      captionEl.textContent = t(cKey, lang);
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const lang = getLang();
    const light = getTheme() === 'light';
    const act = state.visActivity; // 0.14..1.0
    const ed = state.visEdit;      // 0..1
    const narrow = width < 560;

    // Subtle background radial energy
    const bgGlow = ctx.createRadialGradient(width * 0.5, height * 0.34, 16, width * 0.5, height * 0.44, width * 0.55);
    if (light) {
      bgGlow.addColorStop(0, `rgba(226, 83, 63, ${(0.03 + 0.08 * act).toFixed(3)})`);
      bgGlow.addColorStop(0.55, `rgba(18, 127, 153, ${(0.05 + 0.06 * (1 - act * 0.4)).toFixed(3)})`);
      bgGlow.addColorStop(1, 'rgba(249, 252, 254, 0)');
    } else {
      bgGlow.addColorStop(0, `rgba(255, 108, 89, ${(0.03 + 0.14 * act).toFixed(3)})`);
      bgGlow.addColorStop(0.55, `rgba(42, 178, 198, ${(0.06 + 0.08 * (1 - act * 0.4)).toFixed(3)})`);
      bgGlow.addColorStop(1, 'rgba(6, 11, 20, 0)');
    }
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    const padX = narrow ? 14 : 42;
    const dnaY = narrow ? height * 0.29 : height * 0.25;
    const grnY = narrow ? height * 0.61 : height * 0.58;
    const outY = narrow ? height * 0.88 : height * 0.86;

    // Tier labels
    ctx.font = `600 ${narrow ? 9.5 : 10.5}px ${FONT_MONO_CJK}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = light ? 'rgba(13, 38, 65, 0.64)' : 'rgba(127, 224, 238, 0.58)';
    ctx.fillText(t('genome_tier_dna', lang), padX, dnaY - (narrow ? 72 : 52));
    ctx.fillText(t('genome_tier_grn', lang), padX, grnY - 34);
    ctx.fillText(t('genome_tier_out', lang), padX, outY - (narrow ? 28 : 32));

    // 1. Enhancer DNA ribbon
    ctx.strokeStyle = light ? 'rgba(18, 127, 153, 0.34)' : 'rgba(127, 224, 238, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, dnaY - 12);
    ctx.lineTo(width - padX, dnaY - 12);
    ctx.moveTo(padX, dnaY + 12);
    ctx.lineTo(width - padX, dnaY + 12);
    ctx.stroke();

    // Flanking base-pair ticks
    const tickStep = narrow ? 14 : 18;
    ctx.strokeStyle = light ? 'rgba(18, 127, 153, 0.18)' : 'rgba(127, 224, 238, 0.1)';
    ctx.lineWidth = 1;
    for (let tx = padX + 8; tx < width - padX - 4; tx += tickStep) {
      ctx.beginPath();
      ctx.moveTo(tx, dnaY - 11);
      ctx.lineTo(tx, dnaY + 11);
      ctx.stroke();
    }

    // Enhancer motifs anchored across ribbon
    const xs = narrow ? [width * 0.19, width * 0.51, width * 0.82] : [width * 0.24, width * 0.5, width * 0.76];
    const motifSpecs = [
      {
        x: xs[0],
        family: 'TEAD',
        seq: ed > 0.5 ? 'TCAGTC' : 'GGAATG',
        edited: ed > 0.35,
        w: narrow ? 76 : 112,
      },
      {
        x: xs[1],
        family: 'AP-1',
        seq: 'TGACTCA',
        edited: false,
        w: narrow ? 82 : 118,
      },
      {
        x: xs[2],
        family: 'SRF',
        seq: narrow ? 'CCAT..GG' : 'CCATATATGG',
        edited: false,
        w: narrow ? 84 : 134,
      },
    ];

    // Cooperativity arcs above DNA ribbon (TEAD <-> AP-1 <-> SRF)
    const arcPairs = [
      [motifSpecs[0], motifSpecs[1]],
      [motifSpecs[1], motifSpecs[2]],
    ];
    arcPairs.forEach(([a, b], idx) => {
      const midX = (a.x + b.x) / 2;
      const arcH = narrow ? 28 : 38;
      ctx.save();
      if (ed > 0.35 && idx === 0) {
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = light ? 'rgba(18, 127, 153, 0.45)' : 'rgba(127, 224, 238, 0.32)';
        ctx.lineWidth = 1.4;
      } else {
        if (light) {
          ctx.strokeStyle =
            act > 0.45
              ? `rgba(226, 83, 63, ${(0.35 + 0.55 * act).toFixed(3)})`
              : `rgba(18, 127, 153, ${(0.25 + 0.25 * act).toFixed(3)})`;
        } else {
          ctx.strokeStyle =
            act > 0.45
              ? `rgba(255, 108, 89, ${(0.25 + 0.65 * act).toFixed(3)})`
              : `rgba(42, 178, 198, ${(0.2 + 0.25 * act).toFixed(3)})`;
        }
        ctx.lineWidth = 1.5 + 1.4 * act;
      }
      ctx.beginPath();
      ctx.moveTo(a.x, dnaY - 17);
      ctx.quadraticCurveTo(midX, dnaY - 17 - arcH, b.x, dnaY - 17);
      ctx.stroke();

      // Traveling pulse spark on active stiff arc
      if (act > 0.45 && ed < 0.35) {
        const u = (state.phase * 0.45 + idx * 0.5) % 1;
        const m = 1 - u;
        const px = m * m * a.x + 2 * m * u * midX + u * u * b.x;
        const py = m * m * (dnaY - 17) + 2 * m * u * (dnaY - 17 - arcH) + u * u * (dnaY - 17);
        ctx.fillStyle = light ? '#E2533F' : '#FCF9BC';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    // Cooperativity label centered above arcs
    ctx.font = `600 ${narrow ? 9.5 : 10.5}px ${FONT_MONO_CJK}`;
    ctx.textAlign = 'center';
    if (light) {
      ctx.fillStyle = ed > 0.45 ? '#0E6F87' : act > 0.45 ? '#C83B28' : '#536A84';
    } else {
      ctx.fillStyle = ed > 0.45 ? 'rgba(127, 224, 238, 0.85)' : act > 0.45 ? '#FFB2A8' : 'rgba(155, 178, 201, 0.6)';
    }
    ctx.fillText(
      t(ed > 0.45 ? 'genome_coop_broken' : 'genome_coop_active', lang),
      width * 0.5,
      dnaY - (narrow ? 49 : 52)
    );

    // Draw motif boxes
    motifSpecs.forEach((m) => {
      const boxH = 30;
      const bx = m.x - m.w / 2;
      const by = dnaY - boxH / 2;

      if (act > 0.45 && !m.edited) {
        const glow = ctx.createRadialGradient(m.x, dnaY, 4, m.x, dnaY, m.w * 0.72);
        glow.addColorStop(0, `rgba(${light ? '226, 83, 63' : '255, 108, 89'}, ${(0.24 * act).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${light ? '226, 83, 63' : '255, 108, 89'}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(m.x, dnaY, m.w * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      drawRoundRect(ctx, bx, by, m.w, boxH, 9);
      if (light) {
        if (m.edited) {
          ctx.fillStyle = '#E6F4F7';
          ctx.strokeStyle = '#127F99';
        } else if (act > 0.45) {
          ctx.fillStyle = '#FFF2EE';
          ctx.strokeStyle = `rgba(226, 83, 63, ${(0.5 + 0.45 * act).toFixed(3)})`;
        } else {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = 'rgba(18, 127, 153, 0.5)';
        }
      } else {
        if (m.edited) {
          ctx.fillStyle = 'rgba(18, 48, 72, 0.96)';
          ctx.strokeStyle = '#7FE0EE';
        } else if (act > 0.45) {
          ctx.fillStyle = 'rgba(42, 18, 26, 0.92)';
          ctx.strokeStyle = `rgba(255, 108, 89, ${(0.4 + 0.55 * act).toFixed(3)})`;
        } else {
          ctx.fillStyle = 'rgba(10, 26, 46, 0.92)';
          ctx.strokeStyle = 'rgba(42, 178, 198, 0.48)';
        }
      }
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = `700 ${narrow ? 10.5 : 12}px "JetBrains Mono", monospace`;
      ctx.fillStyle = light
        ? m.edited
          ? '#0E6F87'
          : act > 0.45
            ? '#8C1F12'
            : '#0D2641'
        : m.edited
          ? '#7FE0EE'
          : act > 0.45
            ? '#FFF3E8'
            : '#BCECF4';
      ctx.fillText(m.seq, m.x, dnaY + 4);

      // Family pill tag below motif
      ctx.font = `600 ${narrow ? 9 : 10}px "JetBrains Mono", monospace`;
      ctx.fillStyle = light
        ? m.edited
          ? '#0E6F87'
          : act > 0.45
            ? '#C83B28'
            : '#485E78'
        : m.edited
          ? '#7FE0EE'
          : act > 0.45
            ? '#FF9E90'
            : '#7D9AB6';
      ctx.fillText(m.family, m.x, dnaY + 28);
    });

    // 2. Mechano-GRN Nodes & 3. Cellular Program Nodes
    const grnNodes = [
      { x: xs[0], y: grnY, label: 'YAP/TAZ · TEAD', w: narrow ? 102 : 148 },
      { x: xs[1], y: grnY, label: 'MRTF · SRF', w: narrow ? 86 : 124 },
      { x: xs[2], y: grnY, label: 'SMAD', w: narrow ? 66 : 102 },
    ];

    const outNodes = [
      { x: xs[0], y: outY, label: t('genome_out_myosin', lang), w: narrow ? 84 : 122 },
      { x: xs[1], y: outY, label: t('genome_out_adhesion', lang), w: narrow ? 90 : 128 },
      { x: xs[2], y: outY, label: t('genome_out_matrix', lang), w: narrow ? 82 : 120 },
    ];

    // Curved edges DNA -> GRN
    const edges = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
      [1, 2],
      [2, 1],
      [2, 2],
    ];
    edges.forEach(([i, j], eIdx) => {
      const p0 = { x: motifSpecs[i].x, y: dnaY + 33 };
      const p3 = { x: grnNodes[j].x, y: grnY - 21 };
      const p1 = { x: p0.x, y: (p0.y + p3.y) * 0.52 };
      const p2 = { x: p3.x, y: (p0.y + p3.y) * 0.48 };
      drawSignalEdge(ctx, p0, p1, p2, p3, act, state.phase + eIdx * 0.21, light);
    });

    // GRN -> Cellular Programs
    const outEdges = [
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 1],
      [2, 1],
      [2, 2],
    ];
    outEdges.forEach(([i, j], eIdx) => {
      const p0 = { x: grnNodes[i].x, y: grnY + 21 };
      const p3 = { x: outNodes[j].x, y: outY - 19 };
      const p1 = { x: p0.x, y: (p0.y + p3.y) * 0.52 };
      const p2 = { x: p3.x, y: (p0.y + p3.y) * 0.48 };
      drawSignalEdge(ctx, p0, p1, p2, p3, act, state.phase + eIdx * 0.31 + 0.4, light);
    });

    // Render GRN nodes
    grnNodes.forEach((n) => {
      const h = 38;
      if (act > 0.45) {
        const g = ctx.createRadialGradient(n.x, n.y, 4, n.x, n.y, n.w * 0.68);
        g.addColorStop(0, `rgba(${light ? '226, 83, 63' : '255, 108, 89'}, ${(0.18 * act).toFixed(3)})`);
        g.addColorStop(1, `rgba(${light ? '226, 83, 63' : '255, 108, 89'}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.w * 0.68, 0, Math.PI * 2);
        ctx.fill();
      }
      drawRoundRect(ctx, n.x - n.w / 2, n.y - h / 2, n.w, h, 19);
      if (light) {
        ctx.fillStyle = act > 0.45 ? '#FFF3F0' : '#FFFFFF';
        ctx.strokeStyle =
          act > 0.45
            ? `rgba(226, 83, 63, ${(0.48 + 0.46 * act).toFixed(3)})`
            : 'rgba(18, 127, 153, 0.42)';
      } else {
        ctx.fillStyle = act > 0.45 ? 'rgba(34, 19, 30, 0.94)' : 'rgba(11, 27, 48, 0.94)';
        ctx.strokeStyle =
          act > 0.45
            ? `rgba(255, 108, 89, ${(0.4 + 0.55 * act).toFixed(3)})`
            : 'rgba(127, 224, 238, 0.36)';
      }
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = `600 ${narrow ? 9.5 : 12}px ${FONT_SANS_CJK}`;
      ctx.fillStyle = light ? (act > 0.45 ? '#8C1F12' : '#0D2641') : act > 0.45 ? '#FFF2EE' : '#CFE6F5';
      ctx.fillText(n.label, n.x, n.y + 4);
    });

    // Render Cellular Output nodes
    outNodes.forEach((n) => {
      const h = 34;
      drawRoundRect(ctx, n.x - n.w / 2, n.y - h / 2, n.w, h, 10);
      if (light) {
        ctx.fillStyle = act > 0.45 ? '#FFF5F1' : '#F3F8FC';
        ctx.strokeStyle =
          act > 0.45
            ? `rgba(226, 83, 63, ${(0.42 + 0.45 * act).toFixed(3)})`
            : 'rgba(18, 127, 153, 0.38)';
      } else {
        ctx.fillStyle = act > 0.45 ? 'rgba(48, 22, 28, 0.92)' : 'rgba(9, 22, 40, 0.92)';
        ctx.strokeStyle =
          act > 0.45
            ? `rgba(255, 165, 120, ${(0.35 + 0.55 * act).toFixed(3)})`
            : 'rgba(42, 178, 198, 0.32)';
      }
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = `700 ${narrow ? 10.5 : 12}px ${FONT_SANS_CJK}`;
      ctx.fillStyle = light ? (act > 0.45 ? '#8C1F12' : '#0D2641') : act > 0.45 ? '#FFD4C7' : '#9EC5DE';
      ctx.fillText(n.label, n.x, n.y + 4);
    });
  }

  function drawSignalEdge(ctx, p0, p1, p2, p3, act, seedPhase, light) {
    if (light) {
      ctx.strokeStyle =
        act > 0.45
          ? `rgba(226, 83, 63, ${(0.18 + 0.34 * act).toFixed(3)})`
          : `rgba(18, 127, 153, ${(0.14 + 0.2 * act).toFixed(3)})`;
    } else {
      ctx.strokeStyle =
        act > 0.45
          ? `rgba(255, 108, 89, ${(0.12 + 0.32 * act).toFixed(3)})`
          : `rgba(42, 178, 198, ${(0.09 + 0.16 * act).toFixed(3)})`;
    }
    ctx.lineWidth = 1 + 1.1 * act;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
    ctx.stroke();

    if (act > 0.32) {
      const u = (seedPhase * 0.48) % 1;
      const pt = bezierPoint(p0, p1, p2, p3, u);
      ctx.fillStyle = light
        ? `rgba(226, 83, 63, ${(0.55 + 0.4 * act).toFixed(3)})`
        : `rgba(252, 249, 188, ${(0.4 + 0.55 * act).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.1 + 1.1 * act, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick() {
    if (!isVisible || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    const tgt = targetValues(state.mode);
    state.visActivity += (tgt.activity - state.visActivity) * 0.12;
    state.visEdit += (tgt.edit - state.visEdit) * 0.14;
    state.phase += 0.018;
    draw();
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMotion || rafId !== null || !isVisible || document.hidden) return;
    rafId = window.requestAnimationFrame(tick);
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.getAttribute('data-genome-mode');
      if (!nextMode) return;
      state.mode = nextMode;
      if (reducedMotion) {
        const tgt = targetValues(nextMode);
        state.visActivity = tgt.activity;
        state.visEdit = tgt.edit;
        draw();
      }
      updateDom();
    });
  });

  window.addEventListener('piconewton:langchange', () => {
    updateDom();
    draw();
  });
  window.addEventListener('piconewton:themechange', draw);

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
  updateDom();
  startLoop();
}
