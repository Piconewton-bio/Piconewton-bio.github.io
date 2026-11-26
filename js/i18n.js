/**
 * Piconewton Option 2 (Visual-First Cinema) — Bilingual Engine.
 * Default: English ('en'). Priority: ?lang=fr|en -> localStorage -> 'en'.
 */

const STORAGE_KEY = 'piconewton_lang';

export const CONTACT_EMAIL = 'zhongya.lin@outlook.com';
export const GITHUB_URL = 'https://github.com/Piconewton-bio';

export const TRANSLATIONS = {
  en: {
    meta_title: 'Piconewton — From Base Pairs to Piconewtons · Curing Disease with Physics & AI',
    meta_description:
      'Curing fibrotic disease by uniting DNA regulatory grammar with cellular and tissue mechanics.',
    skip_link: 'Skip to content',

    nav_genome: 'Genome',
    nav_mechanics: 'Mechanics',
    nav_tissue: 'Tissue',
    nav_reprogram: 'Reprogram',
    nav_contact: 'Contact',
    nav_menu_open: 'Open menu',
    nav_menu_close: 'Close menu',
    lang_label: 'Language',

    hero_eyebrow: 'PHYSICS + AI TECHBIO',
    hero_title: 'From Base Pairs to Piconewtons.',
    hero_tagline: 'Curing disease with physics and AI.',
    hero_cta: 'Explore',

    flow_1_title: 'DNA Grammar',
    flow_1_sub: 'Enhancer syntax',
    flow_2_title: 'Mechano-GRN',
    flow_2_sub: 'YAP/TAZ · TEAD · SMAD',
    flow_3_title: 'Cell Mechanics',
    flow_3_sub: 'Adhesion · myosin · stress',
    flow_4_title: 'Tissue Force',
    flow_4_sub: 'Traction & fibrosis reversal',

    genome_eyebrow: 'SEQUENCE GRAMMAR & MECHANO-GRN',
    genome_title: 'Force begins in non-coding DNA.',
    genome_lead:
      'Enhancer sequence syntax wires mechanical cues into a living gene regulatory network.',
    genome_btn_soft: 'Normal · Soft',
    genome_btn_stiff: 'Diseased · Stiff',
    genome_btn_edit: 'Edit Sequence',
    genome_status_soft: 'Quiet Chromatin',
    genome_status_stiff: 'Enhancer Lock-On',
    genome_status_edit: 'Motif Edited · Cascade Silenced',
    genome_tier_dna: 'NON-CODING ENHANCER DNA',
    genome_tier_grn: 'MECHANO-GRN',
    genome_tier_out: 'CELLULAR PROGRAMS',
    genome_out_myosin: 'Myosin',
    genome_out_adhesion: 'Adhesions',
    genome_out_matrix: 'Matrix',
    genome_coop_active: 'Spacing Cooperativity',
    genome_coop_broken: 'Cooperativity Disrupted',
    genome_caption_soft: 'Regulatory enhancers stay silent in soft, healthy tissue.',
    genome_caption_stiff:
      'Stiff matrix ignites paired DNA motifs, locking contractile and matrix genes on.',
    genome_caption_edit:
      'A single motif edit breaks enhancer cooperativity and calms the entire network.',

    curtain_eyebrow: 'CELLULAR MECHANICS',
    curtain_title: 'From soft tissue to locked force.',
    curtain_lead:
      'Drag across the cell to compare normal softness against diseased mechanical lock.',
    curtain_left: 'Normal · Soft',
    curtain_right: 'Diseased · Stiff',
    curtain_drag_hint: 'Drag',
    curtain_aria: 'Comparison slider between normal soft and diseased stiff cell states',
    layer_actin: 'Cytoskeleton',
    layer_contraction: 'Contraction',
    layer_traction: 'Traction',

    tissue_eyebrow: 'TISSUE DYNAMICS',
    tissue_title: 'Same scar. Two futures.',
    tissue_lead:
      'See how stiff scar tissue invades healthy space—and how physics-guided therapy dissolves it.',
    tissue_badge_disease: 'Untreated · Progression',
    tissue_badge_reversal: 'Physics + AI · Reversal',
    tissue_cap_disease: 'Mechanical lock spreads through neighboring tissue.',
    tissue_cap_reversal: 'Targeted intervention restores soft, healthy calm.',
    ctrl_pause: 'Pause',
    ctrl_play: 'Play',
    ctrl_replay: 'Replay',

    lock_eyebrow: 'REPROGRAMMING FORCE',
    lock_title: 'Turn off the mechanical lock.',
    lock_lead:
      'Shift tissue stiffness or trigger targeted reversal—and watch cellular tension release.',
    play_badge_live: 'Interactive Cell',
    play_state_soft: 'Soft · Healthy',
    play_state_stiff: 'Stiff · Diseased',
    play_state_reversed: 'Tension Released',
    play_slider_soft: 'Soft',
    play_slider_stiff: 'Stiff',
    play_slider_aria: 'Tissue stiffness',
    play_btn_normal: 'Normal',
    play_btn_reverse: 'Reverse with AI',

    collapse_badge: 'Contractile Collapse',
    collapse_caption: 'Diseased myofibroblast relaxing from peak tension under therapy.',

    cta_eyebrow: 'FIBROSIS FIRST · PULMONARY & LIVER',
    cta_title: 'Curing disease with physics and AI.',
    cta_desc: 'Partner with us on physics-driven antifibrotic medicines.',
    cta_email: 'Email Us',
    cta_copy: 'Copy Email',
    cta_copied: 'Copied zhongya.lin@outlook.com',
    cta_github: 'GitHub',

    footer_domain: 'piconewton.bio',
    footer_copyright: '© 2026 Piconewton.',
  },

  fr: {
    meta_title: 'Piconewton — Des paires de bases aux piconewtons · Guérir par la physique et l’IA',
    meta_description:
      'Guérir les maladies fibrotiques en unissant la grammaire régulatrice de l’ADN et la mécanique cellulaire.',
    skip_link: 'Aller au contenu',

    nav_genome: 'Génome',
    nav_mechanics: 'Mécanique',
    nav_tissue: 'Tissu',
    nav_reprogram: 'Réversion',
    nav_contact: 'Contact',
    nav_menu_open: 'Ouvrir le menu',
    nav_menu_close: 'Fermer le menu',
    lang_label: 'Langue',

    hero_eyebrow: 'TECHBIO PHYSIQUE + IA',
    hero_title: 'Des paires de bases aux piconewtons.',
    hero_tagline: 'Guérir les maladies par la physique et l’IA.',
    hero_cta: 'Explorer',

    flow_1_title: 'Grammaire ADN',
    flow_1_sub: 'Syntaxe des enhancers',
    flow_2_title: 'GRN mécanique',
    flow_2_sub: 'YAP/TAZ · TEAD · SMAD',
    flow_3_title: 'Mécanique cellulaire',
    flow_3_sub: 'Adhésions · myosine · contrainte',
    flow_4_title: 'Force tissulaire',
    flow_4_sub: 'Traction & réversion fibrotique',

    genome_eyebrow: 'GRAMMAIRE ADN & GRN MÉCANIQUE',
    genome_title: 'La force commence dans l’ADN non codant.',
    genome_lead:
      'La syntaxe des enhancers câble les signaux mécaniques en un réseau génique vivant.',
    genome_btn_soft: 'Normal · Souple',
    genome_btn_stiff: 'Malade · Rigide',
    genome_btn_edit: 'Éditer la séquence',
    genome_status_soft: 'Chromatine calme',
    genome_status_stiff: 'Enhancers verrouillés',
    genome_status_edit: 'Motif édité · Cascade éteinte',
    genome_tier_dna: 'ADN ENHANCER NON CODANT',
    genome_tier_grn: 'GRN MÉCANIQUE',
    genome_tier_out: 'PROGRAMMES CELLULAIRES',
    genome_out_myosin: 'Myosine',
    genome_out_adhesion: 'Adhésions',
    genome_out_matrix: 'Matrice',
    genome_coop_active: 'Coopérativité d’espacement',
    genome_coop_broken: 'Coopérativité rompue',
    genome_caption_soft: 'Les enhancers régulateurs restent silencieux dans un tissu sain et souple.',
    genome_caption_stiff:
      'Une matrice rigide active les motifs ADN appariés et verrouille les gènes contractiles.',
    genome_caption_edit:
      'Une simple édition de motif rompt la coopérativité et apaise tout le réseau.',

    curtain_eyebrow: 'MÉCANIQUE CELLULAIRE',
    curtain_title: 'Du tissu souple à la force verrouillée.',
    curtain_lead:
      'Glissez sur la cellule pour comparer un état normal souple au verrou mécanique.',
    curtain_left: 'Normal · Souple',
    curtain_right: 'Malade · Rigide',
    curtain_drag_hint: 'Glisser',
    curtain_aria: 'Curseur de comparaison entre cellule normale souple et cellule malade rigide',
    layer_actin: 'Cytosquelette',
    layer_contraction: 'Contraction',
    layer_traction: 'Traction',

    tissue_eyebrow: 'DYNAMIQUE TISSULAIRE',
    tissue_title: 'Même cicatrice. Deux futurs.',
    tissue_lead:
      'Voyez comment la cicatrice rigide envahit le tissu sain — et comment la thérapie la dissout.',
    tissue_badge_disease: 'Sans traitement · Progression',
    tissue_badge_reversal: 'Physique + IA · Réversion',
    tissue_cap_disease: 'Le verrou mécanique se propage au tissu voisin.',
    tissue_cap_reversal: 'L’intervention ciblée restaure un tissu souple et sain.',
    ctrl_pause: 'Pause',
    ctrl_play: 'Lecture',
    ctrl_replay: 'Rejouer',

    lock_eyebrow: 'REPROGRAMMER LA FORCE',
    lock_title: 'Désactiver le verrou mécanique.',
    lock_lead:
      'Modifiez la rigidité tissulaire ou activez la réversion — et observez la tension se relâcher.',
    play_badge_live: 'Cellule interactive',
    play_state_soft: 'Souple · Sain',
    play_state_stiff: 'Rigide · Malade',
    play_state_reversed: 'Tension relâchée',
    play_slider_soft: 'Souple',
    play_slider_stiff: 'Rigide',
    play_slider_aria: 'Rigidité tissulaire',
    play_btn_normal: 'Normal',
    play_btn_reverse: 'Inverser par l’IA',

    collapse_badge: 'Relâchement contractile',
    collapse_caption: 'Myofibroblaste malade se détendant sous thérapie ciblée.',

    cta_eyebrow: 'FIBROSE D’ABORD · POUMON & FOIE',
    cta_title: 'Guérir les maladies par la physique et l’IA.',
    cta_desc: 'Collaborez avec nous sur les thérapies antifibrotiques guidées par la physique.',
    cta_email: 'Nous écrire',
    cta_copy: 'Copier l’e-mail',
    cta_copied: 'Copié : zhongya.lin@outlook.com',
    cta_github: 'GitHub',

    footer_domain: 'piconewton.bio',
    footer_copyright: '© 2026 Piconewton.',
  },
};

let currentLang = 'en';

export function getLang() {
  return currentLang;
}

export function t(key, lang = currentLang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] ?? TRANSLATIONS.en[key] ?? key;
}

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'fr' || urlLang === 'en') {
      return urlLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage/URL errors
  }
  return 'en';
}

export function setLang(lang, { updateUrl = true } = {}) {
  const next = lang === 'fr' ? 'fr' : 'en';
  currentLang = next;
  const dict = TRANSLATIONS[next];

  document.documentElement.lang = next;
  document.title = dict.meta_title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.meta_description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', dict.meta_title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', dict.meta_description);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key && dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const active = btn.getAttribute('data-lang-btn') === next;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (next === 'en') url.searchParams.delete('lang');
      else url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    }
  } catch {
    // Ignore history/storage restrictions
  }

  window.dispatchEvent(new CustomEvent('piconewton:langchange', { detail: { lang: next } }));
}

export function initI18n() {
  setLang(detectInitialLang(), { updateUrl: false });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang-btn');
      if (next && next !== currentLang) {
        setLang(next, { updateUrl: true });
      }
    });
  });
}
