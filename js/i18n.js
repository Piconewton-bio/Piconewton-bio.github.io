/**
 * Piconewton Option 2 (Visual-First Cinema) — Bilingual Engine.
 * Default: English ('en'). Priority: ?lang=fr|en -> localStorage -> 'en'.
 */

const STORAGE_KEY = 'piconewton_lang';

export const CONTACT_EMAIL = 'zhongya.lin@outlook.com';
export const GITHUB_URL = 'https://github.com/Piconewton-bio';

export const TRANSLATIONS = {
  en: {
    meta_title: 'Piconewton — From Base Pairs to Piconewtons · Decoding Disease with Physics & AI',
    meta_description:
      'Mapping disease mechanisms from DNA and chromatin to cell and tissue force to identify optimal biomarkers and therapeutic targets.',
    skip_link: 'Skip to content',

    nav_genome: 'Genome',
    nav_mechanics: 'Mechanics',
    nav_tissue: 'Tissue',
    nav_reprogram: 'Targets',
    nav_contact: 'Contact',
    nav_menu_open: 'Open menu',
    nav_menu_close: 'Close menu',
    lang_label: 'Language',

    hero_eyebrow: 'PHYSICS + AI TECHBIO',
    hero_title: 'From Base Pairs to Piconewtons.',
    hero_tagline: 'Decoding disease with physics and AI.',
    hero_cta: 'Explore',

    flow_1_title: 'DNA Grammar',
    flow_1_sub: 'Chromatin & enhancer syntax',
    flow_2_title: 'Mechano-GRN',
    flow_2_sub: 'YAP/TAZ · TEAD · SMAD',
    flow_3_title: 'Cell Mechanics',
    flow_3_sub: 'Adhesion · myosin · traction',
    flow_4_title: 'Tissue Force',
    flow_4_sub: 'Stiffness & fibrosis reversal',

    genome_eyebrow: 'CHROMATIN GRAMMAR & MECHANO-GRN',
    genome_title: 'Stiffness opens chromatin to drive force.',
    genome_lead:
      'A stiffer environment opens chromatin, exposing enhancers that activate downstream contractile and matrix networks.',
    genome_btn_soft: 'Normal · Soft',
    genome_btn_stiff: 'Diseased · Stiff',
    genome_btn_edit: 'Edit Motif',
    genome_status_soft: 'Closed Chromatin',
    genome_status_stiff: 'Open Chromatin · Active GRN',
    genome_status_edit: 'Motif Edited · Signaling Attenuated',
    genome_tier_dna: 'CHROMATIN & ENHANCER DNA',
    genome_tier_grn: 'MECHANO-GRN',
    genome_tier_out: 'CELLULAR PROGRAMS',
    genome_out_myosin: 'Myosin',
    genome_out_adhesion: 'Adhesions',
    genome_out_matrix: 'Matrix',
    genome_coop_active: 'Enhancer Cooperativity',
    genome_coop_broken: 'Cooperativity Weakened',
    genome_caption_soft:
      'In soft, healthy tissue, mechanosensitive chromatin stays less accessible and baseline gene activity remains low.',
    genome_caption_stiff:
      'A stiffer environment opens chromatin, exposing paired enhancers to activate downstream contractile and matrix genes.',
    genome_caption_edit:
      'Editing a core motif weakens enhancer cooperativity and attenuates downstream contractile signaling.',

    curtain_eyebrow: 'CELLULAR MECHANICS',
    curtain_title: 'From compliant tissue to contractile lock.',
    curtain_lead:
      'Drag across the cell to compare normal compliance against diseased mechanical activation—mapping quantitative markers at single-cell scale.',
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
      'See how matrix stiffening spreads across tissue—and how intervening at an optimal target restores compliance.',
    tissue_badge_disease: 'Untreated · Progression',
    tissue_badge_reversal: 'Targeted Reversal',
    tissue_cap_disease: 'Matrix stiffening and cellular activation propagate into neighboring tissue.',
    tissue_cap_reversal:
      'Intervening at a causal target resolves stiffening and restores soft tissue homeostasis.',
    ctrl_pause: 'Pause',
    ctrl_play: 'Play',
    ctrl_replay: 'Replay',

    lock_eyebrow: 'MECHANISTIC TARGETING',
    lock_title: 'Intervene at the optimal target.',
    lock_lead:
      'By linking upstream chromatin and downstream force, we identify optimal targets with clear mechanisms to release cellular tension.',
    play_badge_live: 'Interactive Cell',
    play_state_soft: 'Soft · Normal',
    play_state_stiff: 'Stiff · Diseased',
    play_state_reversed: 'Tension Reduced',
    play_slider_soft: 'Soft',
    play_slider_stiff: 'Stiff',
    play_slider_aria: 'Tissue stiffness',
    play_btn_normal: 'Untreated',
    play_btn_reverse: 'Targeted Reversal',

    collapse_badge: 'Contractile Relaxation',
    collapse_caption:
      'Diseased myofibroblast relaxing from elevated contractile stress after targeted pathway intervention.',

    cta_eyebrow: 'MULTISCALE BIOMARKERS & TARGETS · FIBROSIS FIRST',
    cta_title: 'Decoding disease with physics and AI.',
    cta_desc:
      'From DNA to tissue, we uncover multiscale mechanisms to pinpoint optimal biomarkers and therapeutic targets.',
    cta_email: 'Email Us',
    cta_copy: 'Copy Email',
    cta_copied: 'Copied zhongya.lin@outlook.com',
    cta_github: 'GitHub',

    footer_domain: 'piconewton.bio',
    footer_copyright: '© 2026 Piconewton.',
  },

  fr: {
    meta_title: 'Piconewton — Des paires de bases aux piconewtons · Décoder par la physique et l’IA',
    meta_description:
      'Cartographier les mécanismes pathologiques de l’ADN et de la chromatine à la force tissulaire pour identifier biomarqueurs et cibles optimales.',
    skip_link: 'Aller au contenu',

    nav_genome: 'Génome',
    nav_mechanics: 'Mécanique',
    nav_tissue: 'Tissu',
    nav_reprogram: 'Cibles',
    nav_contact: 'Contact',
    nav_menu_open: 'Ouvrir le menu',
    nav_menu_close: 'Fermer le menu',
    lang_label: 'Langue',

    hero_eyebrow: 'TECHBIO PHYSIQUE + IA',
    hero_title: 'Des paires de bases aux piconewtons.',
    hero_tagline: 'Décoder les maladies par la physique et l’IA.',
    hero_cta: 'Explorer',

    flow_1_title: 'Grammaire ADN',
    flow_1_sub: 'Chromatine & enhancers',
    flow_2_title: 'GRN mécanique',
    flow_2_sub: 'YAP/TAZ · TEAD · SMAD',
    flow_3_title: 'Mécanique cellulaire',
    flow_3_sub: 'Adhésions · myosine · traction',
    flow_4_title: 'Force tissulaire',
    flow_4_sub: 'Rigidité & réversion fibrotique',

    genome_eyebrow: 'CHROMATINE, ADN & GRN MÉCANIQUE',
    genome_title: 'La rigidité ouvre la chromatine et active la force.',
    genome_lead:
      'Un milieu plus rigide ouvre la chromatine, exposant les enhancers qui activent les réseaux contractiles et matriciels.',
    genome_btn_soft: 'Normal · Souple',
    genome_btn_stiff: 'Malade · Rigide',
    genome_btn_edit: 'Éditer un motif',
    genome_status_soft: 'Chromatine fermée',
    genome_status_stiff: 'Chromatine ouverte · GRN actif',
    genome_status_edit: 'Motif édité · Signal atténué',
    genome_tier_dna: 'CHROMATINE & ADN ENHANCER',
    genome_tier_grn: 'GRN MÉCANIQUE',
    genome_tier_out: 'PROGRAMMES CELLULAIRES',
    genome_out_myosin: 'Myosine',
    genome_out_adhesion: 'Adhésions',
    genome_out_matrix: 'Matrice',
    genome_coop_active: 'Coopérativité des enhancers',
    genome_coop_broken: 'Coopérativité affaiblie',
    genome_caption_soft:
      'Dans un tissu sain et souple, la chromatine mécanosensible reste peu accessible et l’activité génique basse.',
    genome_caption_stiff:
      'Un environnement plus rigide ouvre la chromatine, exposant les enhancers appariés pour activer les gènes contractiles et matriciels.',
    genome_caption_edit:
      'L’édition d’un motif clé affaiblit la coopérativité des enhancers et atténue la signalisation contractile en aval.',

    curtain_eyebrow: 'MÉCANIQUE CELLULAIRE',
    curtain_title: 'Du tissu souple au verrou contractile.',
    curtain_lead:
      'Glissez sur la cellule pour comparer souplesse normale et activation mécanique — cartographiant des marqueurs à l’échelle cellulaire.',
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
      'Observez comment la rigidification se propage — et comment intervenir sur une cible optimale restaure la souplesse.',
    tissue_badge_disease: 'Sans traitement · Progression',
    tissue_badge_reversal: 'Réversion ciblée',
    tissue_cap_disease:
      'La rigidification matricielle et l’activation cellulaire se propagent au tissu voisin.',
    tissue_cap_reversal:
      'Intervenir sur une cible causale résout la rigidification et restaure l’homéostasie souple.',
    ctrl_pause: 'Pause',
    ctrl_play: 'Lecture',
    ctrl_replay: 'Rejouer',

    lock_eyebrow: 'CIBLAGE MÉCANISTE',
    lock_title: 'Intervenir sur la cible optimale.',
    lock_lead:
      'En reliant chromatine en amont et force en aval, nous identifions les cibles optimales pour relâcher la tension cellulaire.',
    play_badge_live: 'Cellule interactive',
    play_state_soft: 'Souple · Normal',
    play_state_stiff: 'Rigide · Malade',
    play_state_reversed: 'Tension réduite',
    play_slider_soft: 'Souple',
    play_slider_stiff: 'Rigide',
    play_slider_aria: 'Rigidité tissulaire',
    play_btn_normal: 'Sans traitement',
    play_btn_reverse: 'Réversion ciblée',

    collapse_badge: 'Relâchement contractile',
    collapse_caption:
      'Myofibroblaste malade se relâchant d’une contrainte contractile élevée après intervention ciblée.',

    cta_eyebrow: 'BIOMARQUEURS & CIBLES MULTI-ÉCHELLES · FIBROSE',
    cta_title: 'Décoder les maladies par la physique et l’IA.',
    cta_desc:
      'De l’ADN au tissu, nous dévoilons les mécanismes multi-échelles pour identifier biomarqueurs et cibles thérapeutiques optimales.',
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
