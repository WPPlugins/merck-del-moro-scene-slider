/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/************************************************************************/

;// external ["wp","blocks"]
const external_wp_blocks_namespaceObject = window["wp"]["blocks"];
;// ./src/block/block.json
const block_namespaceObject = /*#__PURE__*/JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"mdscene/slider","version":"1.1.0","title":"Merck Del Moro - Scene Slider","category":"media","description":"Shows a slider, carousel or hero scene made in Scene Slider › Sliders.","keywords":["slider","carousel","hero","slideshow","banner"],"textdomain":"merck-del-moro-scene-slider","attributes":{"sliderId":{"type":"number","default":0}},"supports":{"html":false,"align":["wide","full"],"anchor":true,"spacing":{"margin":["top","bottom"]}},"editorScript":"file:./index.js","editorStyle":"file:./index.css","style":"mdscene-player"}');
;// external ["wp","apiFetch"]
const external_wp_apiFetch_namespaceObject = window["wp"]["apiFetch"];
var external_wp_apiFetch_default = /*#__PURE__*/__webpack_require__.n(external_wp_apiFetch_namespaceObject);
;// external ["wp","blockEditor"]
const external_wp_blockEditor_namespaceObject = window["wp"]["blockEditor"];
;// external ["wp","components"]
const external_wp_components_namespaceObject = window["wp"]["components"];
;// external ["wp","element"]
const external_wp_element_namespaceObject = window["wp"]["element"];
;// external ["wp","i18n"]
const external_wp_i18n_namespaceObject = window["wp"]["i18n"];
;// ./src/shared/types.ts
// Slider document types. They mirror the server's validator (includes/class-mdscene-schema.php),
// which is the only authority on what may be stored: JSON only, never HTML, scripts or free CSS.
// Keep both files in step.

const BREAKPOINTS = ['desktop', 'laptop', 'tablet', 'mobile'];
/** Container widths where each screen size starts (the module measures its own width). */
const BREAKPOINT_MAX = {
  laptop: 1280,
  tablet: 1024,
  mobile: 640
};
const LIMITS = (/* unused pure expression or super */ null && ({
  slides: 30,
  layersPerSlide: 40,
  steps: 6
}));

/** A value per screen size; a missing one falls back to the next larger screen. */

/** "#rgb[a]", "#rrggbb[aa]", "transparent" or "theme:<slug>" (a colour of the active theme's palette). */

const EASINGS = (/* unused pure expression or super */ null && (['linear', 'ease', 'easeIn', 'easeOut', 'easeInOut', 'backOut', 'expoOut', 'bounce']));
const IN_EFFECTS = ['none', 'fade', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'zoomIn', 'zoomOut', 'rotateIn', 'flipX', 'flipY', 'blurIn', 'maskUp', 'maskLeft'];
const OUT_EFFECTS = ['none', 'fade', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'zoomIn', 'zoomOut', 'blurOut'];
const LOOP_EFFECTS = ['none', 'pulse', 'float', 'wobble', 'spin', 'bounce', 'glow'];
const TRANSITIONS = (/* unused pure expression or super */ null && (['slide', 'fade', 'zoom', 'slideUp', 'parallax', 'flip', 'none']));
const LAYER_TYPES = (/* unused pure expression or super */ null && (['heading', 'text', 'button', 'image', 'shape', 'icon', 'group']));

/** A built-in stack, or "font:<slug>" for a font family of the active theme. */

/** A slide's background, or the slider's own one behind every slide. none: see-through. */

/** Resolves a per-device value with the fallback chain (mobile → tablet → laptop → desktop). */
function byDevice(value, device) {
  if (!value) return undefined;
  const order = BREAKPOINTS.slice(0, BREAKPOINTS.indexOf(device) + 1).reverse();
  for (const bp of order) if (value[bp] !== undefined) return value[bp];
  return undefined;
}

/** The screen size a module of `width` pixels uses. */
function deviceForWidth(width) {
  if (width <= BREAKPOINT_MAX.mobile) return 'mobile';
  if (width <= BREAKPOINT_MAX.tablet) return 'tablet';
  if (width <= BREAKPOINT_MAX.laptop) return 'laptop';
  return 'desktop';
}

/** The layers drawn directly in the layer area (not inside a group), back to front. */
const topLayers = slide => slide.layers.filter(layer => !layer.group || !slide.layers.some(item => item.id === layer.group && item.type === 'group'));
/** A group's layers, back to front. */
const groupChildren = (slide, groupId) => slide.layers.filter(layer => layer.group === groupId);

/** How long a slide shows before the next one (ms). */
const slideDuration = (doc, slide) => slide.duration ?? doc.settings.delay ?? 6000;

/** A new id for a slide or layer (the validator accepts 4–40 letters, digits, - and _). */
const newId = prefix => `${prefix}${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
;// ./src/shared/css.ts
// Builds the stylesheet of one slider from its document. Only numbers, closed lists and checked
// colours reach it (the server validated them, and every value is checked again here), so the
// output is never free CSS. Rules are scoped to `.mdsc-<scope>` and the four screen sizes are
// container queries on the module (`container: mdsc`), so the editor's device frames behave like
// real screens and a slider placed in a narrow column adapts to the column.

const EASING_CSS = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'cubic-bezier(.4,0,1,1)',
  easeOut: 'cubic-bezier(0,0,.2,1)',
  easeInOut: 'cubic-bezier(.4,0,.2,1)',
  backOut: 'cubic-bezier(.34,1.56,.64,1)',
  expoOut: 'cubic-bezier(.16,1,.3,1)',
  bounce: 'cubic-bezier(.68,-.55,.27,1.55)'
};
const FONT_STACKS = {
  inherit: 'inherit',
  sans: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  serif: "ui-serif, Georgia, Cambria, 'Times New Roman', serif",
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  display: "'Playfair Display', 'Cormorant Garamond', Georgia, 'Times New Roman', serif"
};
const HEX = /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const THEME = /^theme:([a-z0-9][a-z0-9-]{0,39})$/;
const FONT_REF = /^font:([a-z0-9][a-z0-9-]{0,39})$/;

/** A checked colour: hex, transparent, or a colour of the theme's palette (theme.json presets). */
function cssColor(value) {
  if (!value || typeof value !== 'string') return null;
  if (value === 'transparent') return 'transparent';
  if (HEX.test(value)) return value;
  const theme = THEME.exec(value);
  return theme ? `var(--wp--preset--color--${theme[1]})` : null;
}

/** A built-in font stack, or a font family of the theme (theme.json presets). */
function cssFont(value) {
  if (!value || value === 'inherit') return null;
  if (Object.prototype.hasOwnProperty.call(FONT_STACKS, value)) return FONT_STACKS[value];
  const ref = FONT_REF.exec(value);
  return ref ? `var(--wp--preset--font-family--${ref[1]}, inherit)` : null;
}
const n = (value, min, max) => typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : null;
/** Ids become class names: keep the characters the server allows. */
const cssId = id => String(id).replace(/[^A-Za-z0-9_-]/g, '');
const round = value => Math.round(value * 1000) / 1000;

/** Container ranges that belong to exactly one screen size (for visibility). */
const ONLY = {
  desktop: `(min-width: ${BREAKPOINT_MAX.laptop + 1}px)`,
  laptop: `(min-width: ${BREAKPOINT_MAX.tablet + 1}px) and (max-width: ${BREAKPOINT_MAX.laptop}px)`,
  tablet: `(min-width: ${BREAKPOINT_MAX.mobile + 1}px) and (max-width: ${BREAKPOINT_MAX.tablet}px)`,
  mobile: `(max-width: ${BREAKPOINT_MAX.mobile}px)`
};
const emptyRules = () => ({
  desktop: [],
  laptop: [],
  tablet: [],
  mobile: []
});

/** One rule per screen size that has a value (smaller screens override larger ones). */
function perDevice(rules, selector, value, declare) {
  if (!value) return;
  for (const bp of ['desktop', 'laptop', 'tablet', 'mobile']) {
    if (value[bp] === undefined) continue;
    const body = declare(value[bp]);
    if (body) rules[bp].push(`${selector}{${body}}`);
  }
}
const transform = step => `translate(${round(n(step.x, -500, 500) ?? 0)}%,${round(n(step.y, -500, 500) ?? 0)}%) scale(${round(n(step.scale, 0.05, 10) ?? 1)}) rotate(${round(n(step.rotate, -1440, 1440) ?? 0)}deg)`;

/**
 * Keyframe steps become one @keyframes per layer, from the first step's start to the last
 * step's end. Each step holds the previous state until its own start, then moves to its values.
 */
function stepKeyframes(layer, name) {
  const steps = [...(layer.animation?.steps ?? [])].filter(step => n(step.at, 0, 60000) !== null).sort((a, b) => a.at - b.at).slice(0, 6);
  if (!steps.length) return null;
  const start = steps[0].at;
  const end = Math.max(...steps.map(step => step.at + (n(step.duration, 50, 20000) ?? 600)));
  const total = Math.max(1, end - start);
  const pct = time => `${round((time - start) / total * 100)}%`;
  let state = {
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    opacity: 1
  };
  const frames = [`0%{transform:${transform(state)};opacity:1}`];
  for (const step of steps) {
    const ease = EASING_CSS[step.easing ?? 'easeInOut'] ?? 'ease';
    frames.push(`${pct(step.at)}{transform:${transform(state)};opacity:${state.opacity};animation-timing-function:${ease}}`);
    state = {
      x: step.x ?? 0,
      y: step.y ?? 0,
      scale: step.scale ?? 1,
      rotate: step.rotate ?? 0,
      opacity: n(step.opacity, 0, 1) ?? 1
    };
    frames.push(`${pct(step.at + (n(step.duration, 50, 20000) ?? 600))}{transform:${transform(state)};opacity:${state.opacity}}`);
  }
  return {
    css: `@keyframes ${name}{${frames.join('')}}`,
    start,
    total
  };
}
function buildSliderCss(doc, scope, {
  editing = false
} = {}) {
  const s = doc.settings ?? {};
  const root = `.${scope}`;
  const rules = emptyRules();
  const out = [];

  // ---- Module ----
  const base = [];
  const max = n(s.maxWidth, 320, 2400);
  if (max) base.push(`--mdsc-max:${max}px`);
  const accent = cssColor(s.accentColor);
  if (accent) base.push(`--mdsc-accent:${accent}`);
  const bg = cssColor(s.backgroundColor);
  if (bg) base.push(`--mdsc-bg:${bg}`);
  const radius = n(s.borderRadius, 0, 80);
  if (radius) base.push(`--mdsc-radius:${radius}px`);
  const speed = n(s.transitionSpeed, 100, 4000);
  if (speed) base.push(`--mdsc-speed:${speed}ms`);
  const content = n(s.contentWidth, 320, 2400);
  if (content) base.push(`--mdsc-content-w:${content}px`);
  if (s.layout === 'fullScreen' && !editing) base.push(`--mdsc-h:calc(100svh - ${n(s.fullScreenOffset, 0, 400) ?? 0}px)`);
  out.push(`${root}{${base.join(';')}}`);
  // Per-screen-size values go on the module's children, not the module: it is the `mdsc` size
  // container, and a container query cannot style its own container. Custom properties inherit.
  const inner = `${root}>*`;
  if (s.layout !== 'fullScreen' || editing) perDevice(rules, inner, s.height, h => {
    const v = n(h, 40, 1600);
    return v ? `--mdsc-h:${v}px` : null;
  });
  perDevice(rules, inner, s.itemsPerView, v => {
    const items = n(v, 1, 6);
    return items ? `--mdsc-items:${Math.round(items)}` : null;
  });
  perDevice(rules, inner, s.contentPadding, v => {
    const pad = n(v, 0, 200);
    return pad !== null ? `--mdsc-pad:${pad}px` : null;
  });
  perDevice(rules, inner, s.gap, v => {
    const gap = n(v, 0, 120);
    return gap !== null ? `--mdsc-gap:${gap}px` : null;
  });

  // ---- Layers ----
  for (const slide of doc.slides ?? []) {
    for (const layer of slide.layers ?? []) {
      const id = cssId(layer.id);
      const sel = `${root} .mdsc-l-${id}`;
      perDevice(rules, sel, layer.position, p => {
        const x = n(p?.x, -50, 150);
        const y = n(p?.y, -50, 150);
        if (x === null || y === null) return null;
        // Every rule sets both sides, so a screen size anchored differently from the one it
        // overrides does not keep the other side's value.
        const h = p?.anchorX === 'right' ? `left:auto;right:${round(x)}%` : `left:${round(x)}%;right:auto`;
        const v = p?.anchorY === 'bottom' ? `top:auto;bottom:${round(y)}%` : `top:${round(y)}%;bottom:auto`;
        return `${h};${v}`;
      });
      perDevice(rules, sel, layer.size, size => {
        const parts = [];
        const w = n(size?.w, 1, 200);
        if (w) parts.push(`width:${round(w)}%`);
        const h = n(size?.h, 1, 200);
        if (h) parts.push(`height:${round(h)}%`);
        return parts.join(';') || null;
      });
      perDevice(rules, sel, layer.style?.fontSize, v => {
        const size = n(v, 6, 240);
        return size ? `font-size:${size}px` : null;
      });
      perDevice(rules, sel, layer.style?.textAlign, v => ['left', 'center', 'right'].includes(v) ? `text-align:${v}` : null);
      // Hidden on a screen size: gone on the site, faded in the editor.
      if (layer.visibility) {
        for (const bp of Object.keys(ONLY)) {
          if (layer.visibility[bp] === false) out.push(`@container mdsc ${ONLY[bp]}{${sel}{${editing ? 'opacity:.3;outline:1px dashed #94a3b8' : 'display:none!important'}}}`);
        }
      }
      const kf = stepKeyframes(layer, `mdsc-kf-${scope}-${id}`);
      if (kf) {
        out.push(kf.css);
        out.push(`${root} .mdsc-slide.is-playing .mdsc-l-${id}{animation:mdsc-kf-${scope}-${id} ${kf.total}ms linear ${kf.start}ms both}`);
      }
    }
  }
  out.push(...rules.desktop);
  for (const bp of ['laptop', 'tablet', 'mobile']) {
    if (rules[bp].length) out.push(`@container mdsc (max-width: ${BREAKPOINT_MAX[bp]}px){${rules[bp].join('')}}`);
  }
  return out.join('\n');
}
const SHADOWS = {
  sm: '0 2px 8px rgba(0,0,0,.18)',
  md: '0 10px 28px rgba(0,0,0,.25)',
  lg: '0 24px 60px rgba(0,0,0,.35)',
  glow: '0 0 28px color-mix(in srgb, var(--mdsc-accent) 70%, transparent)'
};

/** The fixed (not per-device) look of a layer, as CSS properties for element.style. */
function layerContentStyle(layer) {
  const st = layer.style ?? {};
  const style = {};
  const color = cssColor(st.color);
  if (color) style.color = color;
  const bg = cssColor(st.backgroundColor);
  if (bg) style.background = bg;
  const border = cssColor(st.borderColor);
  const bw = n(st.borderWidth, 0, 20);
  if (bw) {
    style['border-width'] = `${bw}px`;
    style['border-style'] = 'solid';
    style['border-color'] = border ?? 'currentColor';
  }
  const radius = n(st.borderRadius, 0, 999);
  if (radius !== null) style['border-radius'] = `${radius}px`;
  const px = n(st.paddingX, 0, 200);
  const py = n(st.paddingY, 0, 200);
  if (px !== null || py !== null) style.padding = `${py ?? 0}px ${px ?? 0}px`;
  const lh = n(st.lineHeight, 0.7, 3);
  if (lh) style['line-height'] = String(lh);
  const ls = n(st.letterSpacing, -5, 40);
  if (ls !== null) style['letter-spacing'] = `${ls}px`;
  if (st.fontWeight && ['300', '400', '500', '600', '700', '800', '900'].includes(st.fontWeight)) style['font-weight'] = st.fontWeight;
  const font = cssFont(st.fontFamily);
  if (font) style['font-family'] = font;
  if (st.italic) style['font-style'] = 'italic';
  if (st.textTransform && ['none', 'uppercase', 'lowercase', 'capitalize'].includes(st.textTransform)) style['text-transform'] = st.textTransform;
  const opacity = n(st.opacity, 0, 1);
  if (opacity !== null) style.opacity = String(opacity);
  const rotate = n(st.rotate, -360, 360);
  if (rotate) style.transform = `rotate(${rotate}deg)`;
  const blur = n(st.blur, 0, 30);
  if (blur) style.filter = `blur(${blur}px)`;
  const shadow = st.shadow ? SHADOWS[st.shadow] : undefined;
  if (shadow) style['box-shadow'] = shadow;
  if (st.textShadow) style['text-shadow'] = '0 2px 14px rgba(0,0,0,.45)';
  return style;
}

/** A gradient or colour background, or undefined. */
function backgroundCss(bg) {
  if (!bg || bg.kind === 'none') return undefined;
  if (bg.kind === 'gradient' && bg.gradient) {
    const from = cssColor(bg.gradient.from);
    const to = cssColor(bg.gradient.to);
    if (from && to) return `linear-gradient(${n(bg.gradient.angle ?? 135, 0, 360) ?? 135}deg, ${from}, ${to})`;
  }
  return cssColor(bg.color) ?? undefined;
}
;// ./src/shared/icons.ts
// Icon outlines a slider may use, as [tag, attributes] lists drawn into a 24 × 24 SVG.
// Generated from Lucide (https://lucide.dev), ISC License, Copyright (c) Lucide Contributors.
// Regenerate with `npm run icons` (tools/build-icons.mjs) rather than editing by hand.

const ICONS = {
  'check': [["path", {
    "d": "M20 6 9 17l-5-5"
  }]],
  'star': [["path", {
    "d": "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
  }]],
  'heart': [["path", {
    "d": "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
  }]],
  'truck': [["path", {
    "d": "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"
  }], ["path", {
    "d": "M15 18H9"
  }], ["path", {
    "d": "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"
  }], ["circle", {
    "cx": "17",
    "cy": "18",
    "r": "2"
  }], ["circle", {
    "cx": "7",
    "cy": "18",
    "r": "2"
  }]],
  'shield': [["path", {
    "d": "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
  }]],
  'gift': [["path", {
    "d": "M12 7v14"
  }], ["path", {
    "d": "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"
  }], ["path", {
    "d": "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"
  }], ["rect", {
    "x": "3",
    "y": "7",
    "width": "18",
    "height": "4",
    "rx": "1"
  }]],
  'clock': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 6v6l4 2"
  }]],
  'phone': [["path", {
    "d": "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
  }]],
  'mail': [["path", {
    "d": "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"
  }], ["rect", {
    "x": "2",
    "y": "4",
    "width": "20",
    "height": "16",
    "rx": "2"
  }]],
  'map-pin': [["path", {
    "d": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
  }], ["circle", {
    "cx": "12",
    "cy": "10",
    "r": "3"
  }]],
  'shopping-bag': [["path", {
    "d": "M16 10a4 4 0 0 1-8 0"
  }], ["path", {
    "d": "M3.103 6.034h17.794"
  }], ["path", {
    "d": "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"
  }]],
  'tag': [["path", {
    "d": "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"
  }], ["circle", {
    "cx": "7.5",
    "cy": "7.5",
    "r": ".5",
    "fill": "currentColor"
  }]],
  'award': [["path", {
    "d": "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
  }], ["circle", {
    "cx": "12",
    "cy": "8",
    "r": "6"
  }]],
  'zap': [["path", {
    "d": "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"
  }]],
  'leaf': [["path", {
    "d": "M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"
  }], ["path", {
    "d": "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"
  }]],
  'sparkles': [["path", {
    "d": "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
  }], ["path", {
    "d": "M20 2v4"
  }], ["path", {
    "d": "M22 4h-4"
  }], ["circle", {
    "cx": "4",
    "cy": "20",
    "r": "2"
  }]],
  'users': [["path", {
    "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }], ["path", {
    "d": "M16 3.128a4 4 0 0 1 0 7.744"
  }], ["path", {
    "d": "M22 21v-2a4 4 0 0 0-3-3.87"
  }], ["circle", {
    "cx": "9",
    "cy": "7",
    "r": "4"
  }]],
  'store': [["path", {
    "d": "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"
  }], ["path", {
    "d": "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
  }], ["path", {
    "d": "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"
  }]],
  'credit-card': [["rect", {
    "width": "20",
    "height": "14",
    "x": "2",
    "y": "5",
    "rx": "2"
  }], ["line", {
    "x1": "2",
    "x2": "22",
    "y1": "10",
    "y2": "10"
  }], ["path", {
    "d": "M6 14h2"
  }]],
  'refresh-ccw': [["path", {
    "d": "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
  }], ["path", {
    "d": "M3 3v5h5"
  }], ["path", {
    "d": "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"
  }], ["path", {
    "d": "M16 16h5v5"
  }]],
  'thumbs-up': [["path", {
    "d": "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88"
  }], ["path", {
    "d": "M7 10v12"
  }]],
  'smile': [["path", {
    "d": "M15 10V9"
  }], ["path", {
    "d": "M16.472 15a6 6 0 0 1-8.943 0"
  }], ["path", {
    "d": "M9 10V9"
  }], ["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }]],
  'package': [["path", {
    "d": "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"
  }], ["path", {
    "d": "M12 22V12"
  }], ["polyline", {
    "points": "3.29 7 12 12 20.71 7"
  }], ["path", {
    "d": "m7.5 4.27 9 5.15"
  }]],
  'globe': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"
  }], ["path", {
    "d": "M2 12h20"
  }]],
  'lock': [["rect", {
    "width": "18",
    "height": "11",
    "x": "3",
    "y": "11",
    "rx": "2",
    "ry": "2"
  }], ["path", {
    "d": "M7 11V7a5 5 0 0 1 10 0v4"
  }]],
  'arrow-right': [["path", {
    "d": "M5 12h14"
  }], ["path", {
    "d": "m12 5 7 7-7 7"
  }]],
  'info': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 16v-4"
  }], ["path", {
    "d": "M12 8h.01"
  }]],
  'sun': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "4"
  }], ["path", {
    "d": "M12 2v2"
  }], ["path", {
    "d": "M12 20v2"
  }], ["path", {
    "d": "m4.93 4.93 1.41 1.41"
  }], ["path", {
    "d": "m17.66 17.66 1.41 1.41"
  }], ["path", {
    "d": "M2 12h2"
  }], ["path", {
    "d": "M20 12h2"
  }], ["path", {
    "d": "m6.34 17.66-1.41 1.41"
  }], ["path", {
    "d": "m19.07 4.93-1.41 1.41"
  }]],
  'moon': [["path", {
    "d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
  }]],
  'camera': [["path", {
    "d": "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"
  }], ["circle", {
    "cx": "12",
    "cy": "13",
    "r": "3"
  }]],
  'music': [["path", {
    "d": "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"
  }], ["circle", {
    "cx": "18",
    "cy": "16",
    "r": "3"
  }], ["circle", {
    "cx": "6",
    "cy": "19",
    "r": "3"
  }]],
  'coffee': [["path", {
    "d": "M10 2v2"
  }], ["path", {
    "d": "M14 2v2"
  }], ["path", {
    "d": "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"
  }], ["path", {
    "d": "M6 2v2"
  }]],
  'flame': [["path", {
    "d": "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
  }]],
  'crown': [["path", {
    "d": "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"
  }], ["path", {
    "d": "M5 21h14"
  }]],
  'compass': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
  }]],
  'footprints': [["path", {
    "d": "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"
  }], ["path", {
    "d": "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"
  }], ["path", {
    "d": "M16 17h4"
  }], ["path", {
    "d": "M4 13h4"
  }]],
  'house': [["path", {
    "d": "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"
  }], ["path", {
    "d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
  }]],
  'rocket': [["path", {
    "d": "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
  }], ["path", {
    "d": "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"
  }], ["path", {
    "d": "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"
  }], ["path", {
    "d": "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"
  }]],
  'calendar': [["path", {
    "d": "M8 2v3"
  }], ["path", {
    "d": "M16 2v3"
  }], ["rect", {
    "x": "3",
    "y": "3",
    "width": "18",
    "height": "18",
    "rx": "2"
  }], ["path", {
    "d": "M3 9h18"
  }]],
  'bell': [["path", {
    "d": "M10.268 21a2 2 0 0 0 3.464 0"
  }], ["path", {
    "d": "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
  }]],
  'bookmark': [["path", {
    "d": "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"
  }]],
  'search': [["path", {
    "d": "m21 21-4.34-4.34"
  }], ["circle", {
    "cx": "11",
    "cy": "11",
    "r": "8"
  }]],
  'shopping-cart': [["path", {
    "d": "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"
  }], ["path", {
    "d": "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"
  }], ["circle", {
    "cx": "18",
    "cy": "20",
    "r": "2"
  }], ["circle", {
    "cx": "8",
    "cy": "20",
    "r": "2"
  }]],
  'percent': [["line", {
    "x1": "19",
    "x2": "5",
    "y1": "5",
    "y2": "19"
  }], ["circle", {
    "cx": "6.5",
    "cy": "6.5",
    "r": "2.5"
  }], ["circle", {
    "cx": "17.5",
    "cy": "17.5",
    "r": "2.5"
  }]],
  'badge-check': [["path", {
    "d": "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"
  }], ["path", {
    "d": "m16 9-5.5 5.5L8 12"
  }]],
  'circle-check': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "m16 9-5.5 5.5L8 12"
  }]],
  'headphones': [["path", {
    "d": "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"
  }]],
  'briefcase': [["path", {
    "d": "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
  }], ["rect", {
    "width": "20",
    "height": "14",
    "x": "2",
    "y": "6",
    "rx": "2"
  }]],
  'graduation-cap': [["path", {
    "d": "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
  }], ["path", {
    "d": "M22 10v6"
  }], ["path", {
    "d": "M6 12.5V16a6 3 0 0 0 12 0v-3.5"
  }]],
  'car': [["path", {
    "d": "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"
  }], ["circle", {
    "cx": "7",
    "cy": "17",
    "r": "2"
  }], ["path", {
    "d": "M9 17h6"
  }], ["circle", {
    "cx": "17",
    "cy": "17",
    "r": "2"
  }]],
  'plane': [["path", {
    "d": "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"
  }]],
  'wifi': [["path", {
    "d": "M12 20h.01"
  }], ["path", {
    "d": "M2 8.82a15 15 0 0 1 20 0"
  }], ["path", {
    "d": "M5 12.859a10 10 0 0 1 14 0"
  }], ["path", {
    "d": "M8.5 16.429a5 5 0 0 1 7 0"
  }]],
  'shirt': [["path", {
    "d": "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"
  }]],
  'gem': [["path", {
    "d": "M10.5 3 8 9l4 13 4-13-2.5-6"
  }], ["path", {
    "d": "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"
  }], ["path", {
    "d": "M2 9h20"
  }]],
  'diamond': [["path", {
    "d": "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"
  }]],
  'quote': [["path", {
    "d": "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
  }], ["path", {
    "d": "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
  }]],
  'play': [["path", {
    "d": "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
  }]],
  'chevron-right': [["path", {
    "d": "m9 18 6-6-6-6"
  }]],
  'arrow-down': [["path", {
    "d": "M12 5v14"
  }], ["path", {
    "d": "m19 12-7 7-7-7"
  }]],
  'mouse-pointer-click': [["path", {
    "d": "M14 4.1 12 6"
  }], ["path", {
    "d": "m5.1 8-2.9-.8"
  }], ["path", {
    "d": "m6 12-1.9 2"
  }], ["path", {
    "d": "M7.2 2.2 8 5.1"
  }], ["path", {
    "d": "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"
  }]]
};
const ICON_NAMES = Object.keys(ICONS);
;// ./src/shared/render.ts
// Draws a slider document into the page and plays it: the site module (autoplay, transitions,
// swipe, arrows, bullets, thumbnails, progress bar, scroll pinning and parallax) and, with
// `editing`, the still canvas of the admin's visual editor.
//
// Plain DOM, no framework: the same file runs on the site (assets/player), in the block editor and
// in the admin builder. Text is only ever set with textContent, links and media are checked again
// (safeHref / safeMedia) and the stylesheet comes from numbers only (css.ts), so nothing a
// document holds can inject markup or CSS.



/** English defaults; the site passes translated ones (PHP, data-mdsc-labels). %1$d / %2$d are numbers. */
const DEFAULT_LABELS = {
  region: 'Slider',
  slide: '%1$d of %2$d',
  previous: 'Previous slide',
  next: 'Next slide',
  goTo: 'Go to slide %1$d',
  show: 'Show slide %1$d',
  pause: 'Pause the slideshow',
  play: 'Play the slideshow',
  image: 'Image',
  empty: 'This slider has no slides.'
};
// ---------------------------------------------------------------------------------------------
// Checks and small helpers
// ---------------------------------------------------------------------------------------------

/** A link a document may hold: /path, #anchor, http(s)://, mailto: or tel:. Anything else is dropped. */
function safeHref(value) {
  if (!value || typeof value !== 'string' || value.length > 2048 || /[\s<>"'`\\]/.test(value)) return null;
  if (value.startsWith('#')) return /^#[A-Za-z][A-Za-z0-9_-]*$/.test(value) ? value : null;
  if (value.startsWith('/')) return value.startsWith('//') ? null : value;
  if (/^mailto:[^@\s]+@[^@\s]+$/i.test(value) || /^tel:\+?[0-9().-]{3,30}$/i.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}
/** An image or video address: a site path or an http(s) URL. */
const safeMedia = value => {
  const href = safeHref(value);
  return href && (href.startsWith('/') || /^https?:\/\//.test(href)) ? href : null;
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const has = (list, value) => list.includes(value);
const format = (template, ...values) => template.replace(/%(\d)\$d/g, (_, i) => String(values[Number(i) - 1] ?? '')).replace(/%d/, String(values[0] ?? ''));
/** Creates an element; attribute values are set as text (never parsed), `style` takes a map. */
function h(tag, attrs = null, children = [], style) {
  const el = document.createElement(tag);
  if (attrs) for (const [key, value] of Object.entries(attrs)) if (value !== null && value !== undefined && value !== false) el.setAttribute(key, value === true ? '' : String(value));
  if (style) for (const [prop, value] of Object.entries(style)) el.style.setProperty(prop, value);
  for (const child of children) if (child !== null && child !== undefined && child !== false) el.append(child);
  return el;
}

/** Whether two objects hold the same values (by identity), leaving out `keys`. */
const sameExcept = (a, b, keys) => a === b || Object.keys({
  ...a,
  ...b
}).every(key => keys.includes(key) || a[key] === b[key]);

/**
 * Makes `from` look like `to`, touching only what differs, so images stay decoded and running
 * animations go on. A node whose children changed in number or kind is replaced.
 */
function morph(from, to) {
  if (from instanceof Element && to instanceof Element && from.tagName === to.tagName && from.childNodes.length === to.childNodes.length) {
    for (const {
      name
    } of Array.from(from.attributes)) if (!to.hasAttribute(name)) from.removeAttribute(name);
    for (const {
      name,
      value
    } of Array.from(to.attributes)) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
    const next = Array.from(to.childNodes);
    Array.from(from.childNodes).forEach((child, i) => morph(child, next[i]));
  } else if (from instanceof Text && to instanceof Text) {
    if (from.data !== to.data) from.data = to.data;
  } else from.replaceWith(to);
}
const SVG = 'http://www.w3.org/2000/svg';
/** A 24 × 24 outline icon from the built-in set (icons.ts); unknown names draw nothing. */
function iconSvg(name, size = 24, label) {
  const nodes = name ? ICONS[name] : undefined;
  if (!nodes) return null;
  const svg = document.createElementNS(SVG, 'svg');
  const attrs = {
    width: String(size),
    height: String(size),
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.75',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    focusable: 'false'
  };
  for (const [key, value] of Object.entries(attrs)) svg.setAttribute(key, value);
  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
  } else svg.setAttribute('aria-hidden', 'true');
  for (const [tag, props] of nodes) {
    if (!/^(path|circle|rect|line|polyline|polygon|ellipse)$/.test(tag)) continue;
    const child = document.createElementNS(SVG, tag);
    for (const [key, value] of Object.entries(props)) if (/^[a-z-]+$/i.test(key)) child.setAttribute(key, String(value));
    svg.append(child);
  }
  return svg;
}
const chevron = dir => {
  const svg = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({
    width: '22',
    height: '22',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    focusable: 'false'
  })) svg.setAttribute(k, v);
  const p = document.createElementNS(SVG, 'path');
  p.setAttribute('d', dir === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6');
  svg.append(p);
  return svg;
};
const pauseIcon = paused => {
  const svg = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({
    width: '14',
    height: '14',
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': 'true',
    focusable: 'false'
  })) svg.setAttribute(k, v);
  const p = document.createElementNS(SVG, 'path');
  p.setAttribute('d', paused ? 'M7 4.5v15l12-7.5z' : 'M6 4h4v16H6zM14 4h4v16h-4z');
  svg.append(p);
  return svg;
};

// ---------------------------------------------------------------------------------------------
// Text with highlighted *words*
// ---------------------------------------------------------------------------------------------

function highlightText(text, layer, delay) {
  const style = layer.highlight?.style && layer.highlight.style !== 'none' ? layer.highlight.style : 'color';
  const color = cssColor(layer.highlight?.color) ?? 'var(--mdsc-accent)';
  const textColor = style === 'box' ? cssColor(layer.highlight?.textColor) : null;
  return text.split('\n').map((line, i) => {
    const row = h('span');
    if (i > 0) row.append(h('br'));
    for (const part of line.split(/(\*[^*\n]+\*)/).filter(Boolean)) {
      if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
        const mark = h('mark', {
          class: `mdsc-hl mdsc-hl-${style}`
        }, [part.slice(1, -1)], {
          '--mdsc-hl': color,
          '--mdsc-hl-delay': `${delay}ms`,
          ...(textColor ? {
            '--mdsc-hl-text': textColor
          } : {})
        });
        row.append(mark);
      } else row.append(h('span', null, [part]));
    }
    return row;
  });
}

// ---------------------------------------------------------------------------------------------
// The module
// ---------------------------------------------------------------------------------------------

let counter = 0;
class MDSceneSlider {
  /** The outermost element (the module, or its scroll-pinning wrapper). */

  abort = new AbortController();
  scope = `mdsc-i${(counter += 1).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  styleEl = null;
  slideEls = [];
  bulletsEl = null;
  bulletCount = -1;
  thumbs = [];
  arrows = {};
  progress = null;
  progressKey = '';
  pauseBtn = null;
  track = null;
  observers = [];

  // State
  width = 1440;
  own = 0;
  transition = null;
  userPaused = false;
  hovered = false;
  autoTimer = 0;
  autoKey = -1;
  autoStarted = 0;
  remaining = 0;
  lastIndex = -1;
  transitionTimer = 0;
  transitionFrames = [];
  constructor(host, doc, opts = {}) {
    this.doc = doc;
    this.opts = opts;
    this.labels = {
      ...DEFAULT_LABELS,
      ...opts.labels
    };
    const editing = Boolean(opts.editing);
    const s = doc.settings ?? {};
    this.kind = s.kind === 'carousel' || s.kind === 'hero' ? s.kind : 'slider';
    const visible = editing ? doc.slides : doc.slides.filter(slide => !slide.hidden);
    this.slides = !editing && this.kind === 'hero' ? visible.slice(0, 1) : visible;
    this.reduced = typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    this.scrollEffect = editing || this.reduced ? 'none' : s.scrollEffect ?? 'none';
    this.pinned = this.scrollEffect === 'pin' && this.kind === 'slider' && this.slides.length > 1;
    this.autoplay = !editing && this.kind !== 'hero' && s.autoplay !== false && this.slides.length > 1 && !this.reduced && !this.pinned;
    this.inView = editing;
    this.seen = editing;
    this.root = this.build();
    this.el = this.pinned ? this.pinWrap(this.root) : this.root;
    host.append(this.el);
    this.width = this.root.offsetWidth || 1440;
    this.listen();
    this.update();
  }
  destroy() {
    this.abort.abort();
    this.observers.forEach(observer => observer.disconnect());
    window.clearTimeout(this.autoTimer);
    window.clearTimeout(this.transitionTimer);
    this.transitionFrames.forEach(frame => cancelAnimationFrame(frame));
    this.el.remove();
  }

  /**
   * Editing: shows a changed document without a rebuild, when only the selected slide's background
   * and layers, or the module's colours, differ (dragging a layer or a colour sends many such
   * changes a second). Returns false, with nothing touched, when the slider has to be built again.
   */
  patch(doc, layerAttrs) {
    const i = doc.slides.findIndex(slide => slide.id === this.opts.selectedSlideId);
    const before = this.slides[i];
    const after = doc.slides[i];
    const stage = this.slideEls[i]?.querySelector('.mdsc-stage');
    const area = stage?.querySelector('.mdsc-layers');
    if (!this.editing || !before || !stage || !area || !this.styleEl || doc.slides.length !== this.slides.length) return false;
    if (doc.slides.some((slide, j) => j !== i && slide !== this.slides[j])) return false;
    if (!sameExcept(this.doc.settings, doc.settings, ['accentColor', 'backgroundColor']) || !sameExcept(before, after, ['background', 'layers'])) return false;
    if (this.thumbs.length && before.background !== after.background) return false;
    // Same layers, in the same order and groups: nodes pair up one to one.
    if (before.layers.length !== after.layers.length || before.layers.some((layer, j) => layer.id !== after.layers[j].id || layer.type !== after.layers[j].type || layer.group !== after.layers[j].group)) return false;
    this.doc = doc;
    this.slides = doc.slides;
    this.opts = {
      ...this.opts,
      layerAttrs
    };
    const css = buildSliderCss(doc, this.scope, {
      editing: true
    });
    if (this.styleEl.textContent !== css) this.styleEl.textContent = css;
    const next = this.slide(after, i);
    const bg = stage.querySelector(':scope > .mdsc-bg');
    const nextBg = next.querySelector('.mdsc-stage > .mdsc-bg');
    if (bg && nextBg) morph(bg, nextBg);else {
      bg?.remove();
      if (nextBg) stage.prepend(nextBg);
    }
    // Layer by layer: the editor keeps its overlay in the area, after the layers.
    Array.from(next.querySelector('.mdsc-layers').children).forEach((layer, j) => morph(area.children[j], layer));
    this.update();
    return true;
  }

  // ---- Derived values ----
  get editing() {
    return Boolean(this.opts.editing);
  }
  get count() {
    return this.slides.length;
  }
  get items() {
    return this.kind === 'carousel' ? clamp(Math.round(byDevice(this.doc.settings.itemsPerView, deviceForWidth(this.width)) ?? 3), 1, 6) : 1;
  }
  get maxIndex() {
    return Math.max(0, this.kind === 'carousel' ? this.count - this.items : this.count - 1);
  }
  get loop() {
    return this.doc.settings.loop !== false;
  }
  get speed() {
    return clamp(this.doc.settings.transitionSpeed ?? 800, 100, 4000);
  }
  get animated() {
    return this.kind === 'slider' && !this.editing && !this.reduced && (this.doc.settings.transition ?? 'slide') !== 'none';
  }
  get index() {
    const selected = this.opts.selectedSlideId ? this.slides.findIndex(slide => slide.id === this.opts.selectedSlideId) : -1;
    return clamp(selected >= 0 ? selected : this.own, 0, this.maxIndex);
  }
  get running() {
    return this.autoplay && !this.userPaused && !(this.hovered && this.doc.settings.pauseOnHover !== false) && this.inView && (this.loop || this.index < this.maxIndex);
  }
  isPlaying(i) {
    if (this.editing) return Boolean(this.opts.playing) && i === this.index;
    return this.seen && (this.kind === 'carousel' ? i >= this.index && i < this.index + this.items : i === this.index && this.transition?.phase !== 'start');
  }

  // ---- Navigation ----
  goTo(target, dir) {
    if (this.editing) return;
    const index = this.index;
    let next = target;
    if (next > this.maxIndex) next = this.loop ? 0 : this.maxIndex;
    if (next < 0) next = this.loop ? this.maxIndex : 0;
    if (next === index || !this.count) return;
    window.clearTimeout(this.transitionTimer);
    this.transitionFrames.forEach(frame => cancelAnimationFrame(frame));
    this.transitionFrames = [];
    this.own = next;
    if (this.animated) {
      // Two phases: the incoming slide is placed on its side, then both slides move.
      this.transition = {
        from: index,
        dir: dir ?? (next > index ? 1 : -1),
        phase: 'start'
      };
      const first = requestAnimationFrame(() => {
        const second = requestAnimationFrame(() => {
          if (this.transition) this.transition = {
            ...this.transition,
            phase: 'run'
          };
          this.update();
          this.transitionTimer = window.setTimeout(() => {
            this.transition = null;
            this.update();
          }, this.speed + 40);
        });
        this.transitionFrames.push(second);
      });
      this.transitionFrames.push(first);
    }
    this.update();
  }
  next() {
    this.goTo(this.index + 1, 1);
  }
  prev() {
    this.goTo(this.index - 1, -1);
  }

  // ---- Building ----
  build() {
    const s = this.doc.settings ?? {};
    const editing = this.editing;
    const kind = this.kind;
    const layout = s.layout ?? 'fullWidth';
    const bullets = kind === 'hero' ? 'none' : s.bullets ?? 'dots';
    const keyboardOn = !editing && s.keyboard !== false && this.count > 1;
    const showNav = this.count > 1 && kind !== 'hero';
    const arrowsOn = showNav && s.arrows !== false;
    const root = h('div', {
      class: `mdsc ${this.scope} mdsc-${layout} mdsc-kind-${kind} mdsc-t-${s.transition ?? 'slide'} mdsc-arrows-${s.arrowStyle ?? 'round'} mdsc-shadow-${s.shadow ?? 'none'}${this.scrollEffect === 'parallax' ? ' mdsc-parallax' : ''}${editing ? ' mdsc-editing' : ''}${bullets !== 'none' ? ' mdsc-has-bullets' : ''}${arrowsOn ? ' mdsc-has-arrows' : ''}`,
      role: 'region',
      'aria-roledescription': 'carousel',
      'aria-label': this.opts.label || this.labels.region,
      tabindex: keyboardOn ? 0 : null
    });
    if (!this.count) {
      root.append(h('div', {
        class: 'mdsc-empty'
      }, [this.labels.empty]));
      return root;
    }
    const style = document.createElement('style');
    style.textContent = buildSliderCss(this.doc, this.scope, {
      editing
    });
    root.append(style);
    this.styleEl = style;
    const frame = h('div', {
      class: 'mdsc-frame'
    });
    const globalBg = () => s.background ? this.background({
      ...s.background,
      kenBurns: 'none'
    }, true, 0, 'mdsc-bg mdsc-global-bg') : null;
    if (kind === 'carousel') {
      const viewport = h('div', {
        class: 'mdsc-viewport-carousel'
      });
      this.track = h('div', {
        class: 'mdsc-track'
      });
      this.slides.forEach((slide, i) => {
        const item = h('div', {
          class: 'mdsc-item'
        }, [globalBg()]);
        const el = this.slide(slide, i);
        this.slideEls.push(el);
        item.append(el);
        this.track.append(item);
      });
      viewport.append(this.track);
      this.swipe(viewport);
      frame.append(viewport);
    } else {
      const viewport = h('div', {
        class: 'mdsc-viewport'
      }, [globalBg()]);
      this.slides.forEach((slide, i) => {
        const el = this.slide(slide, i);
        this.slideEls.push(el);
        viewport.append(el);
      });
      this.swipe(viewport);
      frame.append(viewport);
    }
    if (arrowsOn) {
      this.arrows.prev = h('button', {
        type: 'button',
        class: 'mdsc-arrow is-prev',
        'aria-label': this.labels.previous
      }, [chevron('left')]);
      this.arrows.next = h('button', {
        type: 'button',
        class: 'mdsc-arrow is-next',
        'aria-label': this.labels.next
      }, [chevron('right')]);
      this.arrows.prev.addEventListener('click', () => this.prev(), {
        signal: this.abort.signal
      });
      this.arrows.next.addEventListener('click', () => this.next(), {
        signal: this.abort.signal
      });
      frame.append(this.arrows.prev, this.arrows.next);
    }
    if (showNav && bullets !== 'none') {
      this.bulletsEl = h('div', {
        class: `mdsc-bullets mdsc-bullets-${bullets}`
      });
      if (kind !== 'carousel') frame.append(this.bulletsEl);
    }
    if (showNav && s.progressBar && this.autoplay) {
      this.progress = h('div', {
        class: 'mdsc-progress',
        'aria-hidden': 'true'
      });
      frame.append(this.progress);
    }
    if (this.autoplay) {
      this.pauseBtn = h('button', {
        type: 'button',
        class: 'mdsc-pause'
      });
      this.pauseBtn.addEventListener('click', () => {
        this.userPaused = !this.userPaused;
        this.update();
      }, {
        signal: this.abort.signal
      });
      frame.append(this.pauseBtn);
    }
    root.append(frame);
    if (this.bulletsEl && kind === 'carousel') root.append(this.bulletsEl);
    if (showNav && s.thumbnails && kind !== 'carousel') {
      const thumbs = h('div', {
        class: 'mdsc-thumbs'
      });
      this.slides.forEach((slide, i) => {
        const button = h('button', {
          type: 'button',
          class: 'mdsc-thumb',
          'aria-label': `${format(this.labels.show, i + 1)}${slide.label ? `: ${slide.label}` : ''}`
        }, [], this.thumbStyle(slide));
        button.addEventListener('click', () => this.goTo(i), {
          signal: this.abort.signal
        });
        this.thumbs.push(button);
        thumbs.append(button);
      });
      root.append(thumbs);
    }
    return root;
  }
  pinWrap(module) {
    const sticky = h('div', {
      class: 'mdsc-pin-sticky'
    }, [module], {
      '--mdsc-pin-top': `${clamp(this.doc.settings.fullScreenOffset ?? 0, 0, 400)}px`
    });
    return h('div', {
      class: 'mdsc-pin'
    }, [sticky], {
      height: `calc(${this.count} * 100svh)`
    });
  }
  thumbStyle(slide) {
    const own = slide.background ?? {};
    const bg = own.kind === 'none' && this.doc.settings.background ? this.doc.settings.background : own;
    const image = bg.kind === 'image' ? safeMedia(bg.image) : null;
    return image ? {
      'background-image': `url("${image}")`
    } : {
      background: backgroundCss(bg) ?? '#222'
    };
  }
  background(bg, eager, kenBurnsMs, className = 'mdsc-bg') {
    if (bg.kind === 'none') return null;
    const fit = bg.fit === 'contain' ? 'contain' : 'cover';
    const position = has(['center', 'top', 'bottom', 'left', 'right'], bg.position) ? bg.position : 'center';
    const blur = clamp(bg.blur ?? 0, 0, 20);
    const mediaStyle = {
      'object-fit': fit,
      'object-position': position,
      ...(blur ? {
        filter: `blur(${blur}px)`,
        transform: 'scale(1.06)'
      } : {})
    };
    const image = bg.kind === 'image' ? safeMedia(bg.image) : null;
    const video = bg.kind === 'video' ? safeMedia(bg.video) : null;
    const kenBurns = bg.kenBurns && bg.kenBurns !== 'none' && has(['zoomIn', 'zoomOut', 'panLeft', 'panRight'], bg.kenBurns) ? ` mdsc-kb-${bg.kenBurns}` : '';
    const overlay = cssColor(bg.overlayColor);
    const css = backgroundCss(bg);
    const el = h('div', {
      class: className,
      'aria-hidden': !image || !bg.imageAlt ? 'true' : null
    }, [], css ? {
      background: css
    } : undefined);
    if (image || video) {
      const media = h('div', {
        class: `mdsc-bg-media${kenBurns}`
      }, [], {
        '--mdsc-kb': `${kenBurnsMs}ms`
      });
      if (image) {
        const img = h('img', {
          src: image,
          alt: bg.imageAlt ?? '',
          loading: eager ? 'eager' : 'lazy',
          decoding: this.editing ? 'sync' : 'async',
          draggable: 'false',
          fetchpriority: eager && !this.editing ? 'high' : null
        }, [], mediaStyle);
        media.append(img);
      }
      if (video) {
        const el2 = h('video', {
          src: video,
          muted: true,
          loop: true,
          playsinline: true,
          preload: 'metadata',
          autoplay: this.editing ? null : true
        }, [], mediaStyle);
        el2.muted = true;
        media.append(el2);
      }
      el.append(media);
    }
    if (overlay && (bg.overlayOpacity ?? 0) > 0) el.append(h('div', {
      class: 'mdsc-bg-overlay'
    }, [], {
      background: overlay,
      opacity: String(clamp(bg.overlayOpacity ?? 0, 0, 1))
    }));
    return el;
  }
  slide(slide, i) {
    const selected = this.editing && slide.id === this.opts.selectedSlideId;
    const el = h('div', {
      class: 'mdsc-slide',
      'data-mdsc-slide': slide.id,
      role: 'group',
      'aria-roledescription': 'slide',
      'aria-label': `${format(this.labels.slide, i + 1, this.count)}${slide.label ? `: ${slide.label}` : ''}`
    });
    const stage = h('div', {
      class: 'mdsc-stage',
      'data-mdsc-stage': slide.id
    });
    const bg = this.background(slide.background ?? {}, i === 0, slideDuration(this.doc, slide) + this.speed);
    if (bg) stage.append(bg);
    const link = !this.editing && slide.link ? safeHref(slide.link) : null;
    if (link) stage.append(h('a', {
      class: 'mdsc-slide-link',
      href: link,
      'aria-label': slide.label || format(this.labels.slide, i + 1, this.count),
      ...(slide.newTab && {
        target: '_blank',
        rel: 'noopener noreferrer'
      })
    }));
    // The layer area (the whole stage, or the centred content box): positions are % of it.
    const area = h('div', {
      class: 'mdsc-layers',
      'data-mdsc-area': slide.id
    });
    for (const layer of topLayers(slide)) {
      const children = layer.type === 'group' ? groupChildren(slide, layer.id).map(child => this.layer(child, selected)) : [];
      area.append(this.layer(layer, selected, children));
    }
    stage.append(area);
    el.append(stage);
    return el;
  }

  /** A layer's click: a link, or a slide change. Inert while editing. */
  clickable(action, className, style, children, label) {
    if (!action || action.kind === 'none') return h('span', {
      class: className
    }, children, style);
    if (action.kind === 'link') {
      const href = safeHref(action.href);
      if (!href) return h('span', {
        class: className
      }, children, style);
      const external = !href.startsWith('/') && !href.startsWith('#');
      const a = h('a', {
        class: className,
        href,
        'aria-label': label ?? null,
        ...(action.newTab ? {
          target: '_blank',
          rel: 'noopener noreferrer'
        } : external ? {
          rel: 'noopener'
        } : {})
      }, children, style);
      if (this.editing) a.addEventListener('click', event => event.preventDefault());
      return a;
    }
    const button = h('button', {
      type: 'button',
      class: `${className} mdsc-clickable`,
      'aria-label': label ?? null
    }, children, style);
    if (!this.editing) button.addEventListener('click', () => {
      if (action.kind === 'next') this.next();else if (action.kind === 'prev') this.prev();else this.goTo(action.slide ?? 0);
    }, {
      signal: this.abort.signal
    });
    return button;
  }
  layer(layer, selected, children = []) {
    const a = layer.animation ?? {};
    const inEffect = has(IN_EFFECTS, a.in?.effect) && a.in?.effect !== 'none' ? a.in.effect : null;
    const outEffect = has(OUT_EFFECTS, a.out?.effect) && a.out?.effect !== 'none' ? a.out.effect : null;
    const loopEffect = has(LOOP_EFFECTS, a.loop?.effect) && a.loop?.effect !== 'none' ? a.loop.effect : null;
    const inDelay = clamp(a.in?.delay ?? 0, 0, 60000);
    const inDuration = inEffect ? clamp(a.in?.duration ?? 800, 0, 10000) : 0;
    const animStyle = {
      ...(inEffect ? {
        '--mdsc-in': `mdsc-in-${inEffect}`,
        '--mdsc-in-dur': `${inDuration}ms`,
        '--mdsc-in-delay': `${inDelay}ms`,
        '--mdsc-in-ease': EASING_CSS[a.in?.easing ?? 'easeOut'] ?? 'ease'
      } : {}),
      ...(outEffect ? {
        '--mdsc-out': `mdsc-out-${outEffect}`,
        '--mdsc-out-dur': `${clamp(a.out?.duration ?? 500, 0, 5000)}ms`,
        '--mdsc-out-ease': EASING_CSS[a.out?.easing ?? 'easeIn'] ?? 'ease'
      } : {})
    };
    const loopStyle = loopEffect ? {
      '--mdsc-loop': `mdsc-loop-${loopEffect}`,
      '--mdsc-loop-dur': `${clamp(a.loop?.duration ?? 2000, 200, 20000)}ms`,
      '--mdsc-loop-delay': `${inDelay + inDuration}ms`
    } : {};
    const style = layerContentStyle(layer);
    const sized = Boolean(layer.size && Object.values(layer.size).some(size => size?.w));
    const highlightDelay = inDelay + Math.round(inDuration * 0.6);
    const words = layer.text ?? '';
    let content = null;
    switch (layer.type) {
      case 'heading':
        {
          const tag = `h${clamp(layer.level ?? 2, 1, 6)}`;
          content = this.clickable(layer.action, 'mdsc-content mdsc-heading', style, [h(tag, {
            class: 'mdsc-h'
          }, highlightText(words, layer, highlightDelay))]);
          break;
        }
      case 'text':
        content = this.clickable(layer.action, 'mdsc-content mdsc-text', style, highlightText(words, layer, highlightDelay));
        break;
      case 'button':
        content = this.clickable(layer.action ?? {
          kind: 'none'
        }, `mdsc-content mdsc-button${sized ? ' is-sized' : ''}`, style, [h('span', null, [words.replace(/\*/g, '') || 'Button']), iconSvg(layer.icon, 18)]);
        break;
      case 'image':
        {
          const src = safeMedia(layer.src);
          content = this.clickable(layer.action, 'mdsc-content mdsc-image', {
            ...style,
            'object-fit': layer.style?.objectFit ?? 'cover'
          }, [src ? h('img', {
            src,
            alt: layer.alt ?? '',
            loading: this.editing ? 'eager' : 'lazy',
            decoding: this.editing ? 'sync' : 'async',
            draggable: 'false'
          }) : h('span', {
            class: 'mdsc-missing'
          }, [this.labels.image])], layer.action?.kind === 'link' ? layer.alt : undefined);
          break;
        }
      case 'shape':
        content = this.clickable(layer.action, `mdsc-content mdsc-shape mdsc-shape-${layer.shape ?? 'rect'}`, style, [h('span', {
          'aria-hidden': 'true'
        })], layer.label);
        break;
      case 'group':
        // The group's box: its layers are placed in % of it (data-mdsc-group-area, for the editor).
        content = h('div', {
          class: 'mdsc-content mdsc-group',
          'data-mdsc-group-area': layer.id
        }, children, style);
        break;
      case 'icon':
        content = this.clickable(layer.action, 'mdsc-content mdsc-icon', style, [iconSvg(layer.icon, 24, layer.label)], layer.label);
        break;
      default:
        content = null;
    }
    const extra = selected && this.opts.layerAttrs ? this.opts.layerAttrs(layer) : {};
    const {
      class: extraClass,
      ...rest
    } = extra;
    const el = h('div', {
      ...rest,
      class: `mdsc-layer mdsc-l-${cssId(layer.id)}${layer.type === 'group' ? ' mdsc-group-layer' : ''}${extraClass ? ` ${extraClass}` : ''}`
    });
    const loopEl = h('div', {
      class: 'mdsc-loop',
      'data-loop': loopEffect ? true : null
    }, [content], loopStyle);
    el.append(h('div', {
      class: 'mdsc-anim',
      'data-in': inEffect ? true : null,
      'data-out': outEffect ? true : null
    }, [loopEl], animStyle));
    return el;
  }

  // ---- Interaction ----
  swipe(viewport) {
    if (this.editing || this.doc.settings.swipe === false || this.count < 2) return;
    let start = null;
    const signal = this.abort.signal;
    viewport.addEventListener('pointerdown', event => {
      if (event.isPrimary) start = {
        x: event.clientX,
        y: event.clientY
      };
    }, {
      signal
    });
    viewport.addEventListener('pointerup', event => {
      const from = start;
      start = null;
      if (!from) return;
      const dx = event.clientX - from.x;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(event.clientY - from.y)) {
        if (dx < 0) this.next();else this.prev();
      }
    }, {
      signal
    });
    viewport.addEventListener('pointercancel', () => {
      start = null;
    }, {
      signal
    });
  }
  listen() {
    const signal = this.abort.signal;
    const root = this.root;
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(([entry]) => {
        const width = entry.contentRect.width;
        if (!width || deviceForWidth(width) === deviceForWidth(this.width)) {
          this.width = width || this.width;
          return;
        }
        this.width = width;
        this.update();
      });
      observer.observe(root);
      this.observers.push(observer);
    }
    if (this.editing || !this.count) return;

    // Play only once the module has been seen, and pause while it is off screen or the tab is hidden.
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting;
        if (entry.isIntersecting) this.seen = true;
        this.update();
      }, {
        threshold: 0.25
      });
      observer.observe(root);
      this.observers.push(observer);
    } else {
      this.inView = true;
      this.seen = true;
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.inView = false;else {
        const rect = root.getBoundingClientRect();
        this.inView = rect.bottom > 0 && rect.top < window.innerHeight;
      }
      this.update();
    }, {
      signal
    });
    root.addEventListener('pointerenter', () => {
      this.hovered = true;
      this.update();
    }, {
      signal
    });
    root.addEventListener('pointerleave', () => {
      this.hovered = false;
      this.update();
    }, {
      signal
    });
    root.addEventListener('focusin', () => {
      this.hovered = true;
      this.update();
    }, {
      signal
    });
    root.addEventListener('focusout', () => {
      this.hovered = false;
      this.update();
    }, {
      signal
    });
    if (this.doc.settings.keyboard !== false && this.count > 1) {
      root.addEventListener('keydown', event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          this.next();
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          this.prev();
        }
      }, {
        signal
      });
    }

    // Scroll effects: pinning (one screen of scrolling per slide) and background parallax.
    if (this.scrollEffect !== 'none') {
      let frame = 0;
      const update = () => {
        frame = 0;
        if (this.pinned) {
          const rect = this.el.getBoundingClientRect();
          const travel = Math.max(1, rect.height - window.innerHeight);
          const progress = clamp(-rect.top / travel, 0, 0.9999);
          const target = Math.floor(progress * this.count);
          if (target !== this.index) this.goTo(target);
        }
        if (this.scrollEffect === 'parallax') root.style.setProperty('--mdsc-par', `${Math.round(root.getBoundingClientRect().top * -0.12)}px`);
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      this.abort.signal.addEventListener('abort', () => cancelAnimationFrame(frame));
      update();
      window.addEventListener('scroll', onScroll, {
        passive: true,
        signal
      });
      window.addEventListener('resize', onScroll, {
        signal
      });
    }
  }

  // ---- Drawing the state ----
  update() {
    if (!this.count) return;
    const index = this.index;
    const s = this.doc.settings;
    const root = this.root;
    const t = this.transition;
    const current = this.slides[index] ?? this.slides[0];
    const duration = current ? slideDuration(this.doc, current) : 6000;
    const running = this.running;
    this.slideEls.forEach((el, i) => {
      let state = '';
      if (this.kind === 'carousel') state = 'mdsc-item-slide';else if (i === index) state = t?.phase === 'start' ? 'is-entering' : `is-active${t?.phase === 'run' ? ' is-running' : ''}`;else if (t && i === t.from) state = `is-leaving${t.phase === 'run' ? ' is-running' : ''}`;
      el.className = `mdsc-slide ${state}${this.isPlaying(i) ? ' is-playing' : ''}`;
      if (this.kind === 'slider' && i !== index) el.setAttribute('aria-hidden', 'true');else el.removeAttribute('aria-hidden');
    });
    root.classList.toggle('is-waiting', !this.seen);
    root.classList.toggle('is-paused', !running);
    root.style.setProperty('--mdsc-dir', String(t?.dir ?? 1));
    root.style.setProperty('--mdsc-slide-ms', `${duration}ms`);
    if (this.track) this.track.style.setProperty('--mdsc-i', String(index));

    // Bullets: one per position (with several cards in view, fewer positions than cards).
    if (this.bulletsEl) {
      const navCount = this.maxIndex + 1;
      if (navCount !== this.bulletCount) {
        this.bulletCount = navCount;
        this.bulletsEl.replaceChildren();
        const style = s.bullets ?? 'dots';
        for (let i = 0; i < navCount; i += 1) {
          const bullet = h('button', {
            type: 'button',
            class: 'mdsc-bullet',
            'aria-label': format(this.labels.goTo, i + 1)
          }, style === 'numbers' ? [String(i + 1)] : []);
          bullet.addEventListener('click', () => this.goTo(i), {
            signal: this.abort.signal
          });
          this.bulletsEl.append(bullet);
        }
        this.bulletsEl.hidden = this.kind === 'carousel' && navCount < 2;
      }
      Array.from(this.bulletsEl.children).forEach((bullet, i) => bullet.setAttribute('aria-current', String(i === index)));
    }
    this.thumbs.forEach((thumb, i) => thumb.setAttribute('aria-current', String(i === index)));
    if (this.arrows.prev && this.arrows.next) {
      this.arrows.prev.disabled = !this.loop && index === 0;
      this.arrows.next.disabled = !this.loop && index >= this.maxIndex;
    }
    if (this.progress) {
      const key = `${index}-${current?.id}`;
      if (key !== this.progressKey) {
        this.progressKey = key;
        this.progress.replaceChildren(h('span'));
      }
    }
    if (this.pauseBtn) {
      this.pauseBtn.setAttribute('aria-label', this.userPaused ? this.labels.play : this.labels.pause);
      this.pauseBtn.replaceChildren(pauseIcon(this.userPaused));
    }
    this.syncAutoplay(index, duration, running);
  }

  /** Autoplay, keeping the time left when paused (hover, the pause button, off screen). */
  syncAutoplay(index, duration, running) {
    const key = running ? index : -1;
    if (this.autoTimer && this.autoKey !== key) {
      window.clearTimeout(this.autoTimer);
      this.autoTimer = 0;
      this.remaining = Math.max(0, this.remaining - (performance.now() - this.autoStarted));
    }
    if (index !== this.lastIndex) {
      this.lastIndex = index;
      this.remaining = duration;
    }
    if (running && !this.autoTimer) {
      this.autoKey = key;
      this.autoStarted = performance.now();
      this.autoTimer = window.setTimeout(() => {
        this.autoTimer = 0;
        this.autoKey = -1;
        this.next();
      }, this.remaining);
    }
  }
}
;// external ["wp","primitives"]
const external_wp_primitives_namespaceObject = window["wp"]["primitives"];
;// external "ReactJSXRuntime"
const external_ReactJSXRuntime_namespaceObject = window["ReactJSXRuntime"];
;// ./src/block/icon.tsx
// The block's icon: a slide with a picture and three bullets.


function BlockIcon() {
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_primitives_namespaceObject.SVG, {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: 24,
    height: 24,
    "aria-hidden": "true",
    focusable: "false",
    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_primitives_namespaceObject.Path, {
      d: "M4.5 4h15A1.5 1.5 0 0 1 21 5.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 15.5v-10A1.5 1.5 0 0 1 4.5 4Zm0 1.5v8.4l4-4.15 3 3 2-2 6 5.25V5.5h-15Zm9.75 1.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM8 19a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
    })
  });
}
;// ./src/block/edit.tsx
// The block's editor view: pick a slider, then see it as a still preview (the real player in its
// editing mode, so no timers run in the editor). The block saves only the slider's id; the page
// is drawn on the server (includes/class-mdscene-block.php).








const env = window.mdsceneBlock ?? {
  adminUrl: '',
  labels: {}
};
const editUrl = id => env.adminUrl ? `${env.adminUrl}&slider=${id}` : '';
const newUrl = () => env.adminUrl ? `${env.adminUrl}&new=1` : '';

/** Every slider (id, name, status), once per editor session. */
let optionsRequest = null;
function loadOptions(refresh = false) {
  if (!optionsRequest || refresh) {
    optionsRequest = external_wp_apiFetch_default()({
      path: '/mdscene/v1/sliders/options'
    }).then(result => result.sliders);
    optionsRequest.catch(() => {
      optionsRequest = null;
    });
  }
  return optionsRequest;
}

/** The player, still, inside the editor canvas (which may be an iframe). */
function Preview({
  doc,
  label
}) {
  const host = (0,external_wp_element_namespaceObject.useRef)(null);
  (0,external_wp_element_namespaceObject.useLayoutEffect)(() => {
    const el = host.current;
    if (!el) return;
    const first = doc.slides.find(slide => !slide.hidden) ?? doc.slides[0];
    let slider = null;
    try {
      slider = new MDSceneSlider(el, {
        ...doc,
        settings: {
          ...doc.settings,
          scrollEffect: 'none'
        }
      }, {
        editing: true,
        selectedSlideId: first?.id,
        label,
        labels: env.labels
      });
    } catch {/* an unreadable document shows nothing */}
    return () => slider?.destroy();
  }, [doc, label]);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
    ref: host,
    className: "mdsc-block-preview"
  });
}
function Edit({
  attributes,
  setAttributes
}) {
  const sliderId = attributes.sliderId ?? 0;
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)({
    className: 'mdsc-block'
  });
  const [options, setOptions] = (0,external_wp_element_namespaceObject.useState)(null);
  const [optionsError, setOptionsError] = (0,external_wp_element_namespaceObject.useState)('');
  const [slider, setSlider] = (0,external_wp_element_namespaceObject.useState)(null);
  const [sliderError, setSliderError] = (0,external_wp_element_namespaceObject.useState)('');
  const [manualId, setManualId] = (0,external_wp_element_namespaceObject.useState)('');
  const refresh = (force = false) => {
    setOptionsError('');
    loadOptions(force).then(setOptions, err => setOptionsError(err?.message || (0,external_wp_i18n_namespaceObject.__)('The sliders could not be loaded.', 'merck-del-moro-scene-slider')));
  };
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    refresh();
  }, []);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    setSlider(null);
    setSliderError('');
    if (!sliderId) return;
    let live = true;
    external_wp_apiFetch_default()({
      path: `/mdscene/v1/sliders/${sliderId}`
    }).then(result => {
      if (live) setSlider(result.slider);
    }, err => {
      if (live) setSliderError(err?.code === 'mdscene_not_found' ? (0,external_wp_i18n_namespaceObject.__)('This slider no longer exists. Choose another one.', 'merck-del-moro-scene-slider') : err?.message || (0,external_wp_i18n_namespaceObject.__)('The slider could not be loaded.', 'merck-del-moro-scene-slider'));
    });
    return () => {
      live = false;
    };
  }, [sliderId]);
  const choices = [{
    value: '0',
    label: (0,external_wp_i18n_namespaceObject.__)('— Choose a slider —', 'merck-del-moro-scene-slider')
  }, ...(options ?? []).map(item => ({
    value: String(item.id),
    label: item.status === 'published' ? item.name : (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('%s (draft)', 'merck-del-moro-scene-slider'), item.name)
  }))];
  const picker = /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.SelectControl, {
    __nextHasNoMarginBottom: true,
    __next40pxDefaultSize: true,
    label: (0,external_wp_i18n_namespaceObject.__)('Slider', 'merck-del-moro-scene-slider'),
    value: String(sliderId),
    options: choices,
    onChange: value => setAttributes({
      sliderId: Number(value) || 0
    })
  });
  const sidebar = /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_blockEditor_namespaceObject.InspectorControls, {
    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_wp_components_namespaceObject.PanelBody, {
      title: (0,external_wp_i18n_namespaceObject.__)('Slider', 'merck-del-moro-scene-slider'),
      children: [options ? picker : optionsError ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Notice, {
        status: "warning",
        isDismissible: false,
        children: optionsError
      }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Spinner, {}), sliderId > 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("p", {
        className: "mdsc-block-shortcode",
        children: [(0,external_wp_i18n_namespaceObject.__)('Shortcode:', 'merck-del-moro-scene-slider'), " ", /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("code", {
          children: ["[mdscene id=\"", sliderId, "\"]"]
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-block-links",
        children: [sliderId > 0 && editUrl(sliderId) && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.ExternalLink, {
          href: editUrl(sliderId),
          children: (0,external_wp_i18n_namespaceObject.__)('Edit this slider', 'merck-del-moro-scene-slider')
        }), env.adminUrl && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.ExternalLink, {
          href: env.adminUrl,
          children: (0,external_wp_i18n_namespaceObject.__)('Manage sliders', 'merck-del-moro-scene-slider')
        })]
      })]
    })
  });
  if (!sliderId) {
    return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      ...blockProps,
      children: [sidebar, /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_wp_components_namespaceObject.Placeholder, {
        icon: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(BlockIcon, {}),
        label: (0,external_wp_i18n_namespaceObject.__)('Merck Del Moro - Scene Slider', 'merck-del-moro-scene-slider'),
        instructions: (0,external_wp_i18n_namespaceObject.__)('Choose a slider to show here. Make and edit sliders in Scene Slider › Sliders.', 'merck-del-moro-scene-slider'),
        className: "mdsc-block-placeholder",
        children: [options === null && !optionsError && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Spinner, {}), optionsError && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-block-manual",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Notice, {
            status: "warning",
            isDismissible: false,
            children: optionsError
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.TextControl, {
            __nextHasNoMarginBottom: true,
            __next40pxDefaultSize: true,
            label: (0,external_wp_i18n_namespaceObject.__)('Slider id', 'merck-del-moro-scene-slider'),
            type: "number",
            min: 1,
            value: manualId,
            onChange: value => setManualId(value)
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Button, {
            variant: "primary",
            disabled: !(Number(manualId) > 0),
            onClick: () => setAttributes({
              sliderId: Number(manualId)
            }),
            children: (0,external_wp_i18n_namespaceObject.__)('Use this slider', 'merck-del-moro-scene-slider')
          })]
        }), options && options.length > 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-block-pick",
          children: picker
        }), options && options.length === 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          className: "mdsc-block-empty",
          children: (0,external_wp_i18n_namespaceObject.__)('You have no sliders yet.', 'merck-del-moro-scene-slider')
        }), options && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-block-actions",
          children: [newUrl() && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Button, {
            variant: options.length ? 'secondary' : 'primary',
            href: newUrl(),
            target: "_blank",
            rel: "noreferrer",
            children: (0,external_wp_i18n_namespaceObject.__)('Create a slider', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Button, {
            variant: "tertiary",
            onClick: () => refresh(true),
            children: (0,external_wp_i18n_namespaceObject.__)('Refresh the list', 'merck-del-moro-scene-slider')
          })]
        })]
      })]
    });
  }
  const doc = slider ? slider.published ?? slider.draft : null;
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    ...blockProps,
    children: [sidebar, /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_blockEditor_namespaceObject.BlockControls, {
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_wp_components_namespaceObject.ToolbarGroup, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.ToolbarButton, {
          onClick: () => setAttributes({
            sliderId: 0
          }),
          children: (0,external_wp_i18n_namespaceObject.__)('Replace', 'merck-del-moro-scene-slider')
        }), editUrl(sliderId) && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.ToolbarButton, {
          onClick: () => window.open(editUrl(sliderId), '_blank', 'noopener'),
          children: (0,external_wp_i18n_namespaceObject.__)('Edit slider', 'merck-del-moro-scene-slider')
        })]
      })
    }), sliderError ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Placeholder, {
      icon: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(BlockIcon, {}),
      label: (0,external_wp_i18n_namespaceObject.__)('Merck Del Moro - Scene Slider', 'merck-del-moro-scene-slider'),
      instructions: sliderError,
      children: options ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-block-pick",
        children: picker
      }) : null
    }) : !doc ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
      className: "mdsc-block-loading",
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(external_wp_components_namespaceObject.Spinner, {})
    }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-block-frame",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Preview, {
        doc: doc,
        label: slider.name
      }), slider.status !== 'published' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        className: "mdsc-block-badge",
        children: (0,external_wp_i18n_namespaceObject.__)('Draft: visitors see nothing here until it is published', 'merck-del-moro-scene-slider')
      })]
    })]
  });
}
;// ./src/block/index.tsx
// The "Merck Del Moro - Scene Slider" block (mdscene/slider). Its settings are in block.json; it is a
// dynamic block, so it saves nothing but its attributes and the server draws it.






(0,external_wp_blocks_namespaceObject.registerBlockType)(block_namespaceObject, {
  icon: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(BlockIcon, {}),
  edit: Edit,
  save: () => null
});
/******/ })()
;