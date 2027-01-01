/* eslint-disable */
// Design-your-own builder engine (plain JS, ported from the approved sample).
// Renders the CSS-3D model, the drag-and-drop board and the WhatsApp drawing into the
// markup of components/site/builder/DesignBuilder.tsx. Contact details come from content/site.json.

/**
 * @param {HTMLElement} root  the .bld element
 * @param {{ whatsappNumber: string, whatsappDisplay: string, phoneDisplay: string }} cfg
 * @returns {() => void} cleanup
 */
export function mountBuilder(root, cfg) {
  // ======================================================================================
  // Design-your-own builder (CSS 3D + drag-and-drop layout board, no libraries).
  // Options are examples: confirm the real list with the workshop before going live.
  // ======================================================================================
  const POS = [['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']];
  const COLOURS = [['Classic beige', '#CDBB93'], ['Ivory', '#E6DFCC'], ['Steel grey', '#8E9693'], ['Silver', '#B9BFBD']];
  const colour = (name) => COLOURS.find((c) => c[0] === name);
  const LOCK_NAMES = { key: 'Key lock', dial: 'Combination dial', digital: 'Digital keypad', hasp: 'Padlock hasp', hybrid: 'Hybrid lock' };
  const isLock = (v) => v === 'key' || v === 'dial' || v === 'digital' || v === 'hybrid';
  const SAFE_LOCK_LIMIT = 21; // up to 21″ tall: 1 lock; taller: 2 locks

  /** Every part that can be dragged onto the board. w = share of free space when size is "Auto". */
  const KIND = {
    shelf: { name: 'Shelf space', w: 2.2 }, rod: { name: 'Hanging rod', w: 4.2 }, kit: { name: 'Drawer + locker', w: 2 },
    drawer: { name: 'Drawer', w: 1, lockable: true }, drawers2: { name: '2 drawers', w: 1, lockable: true },
    locker: { name: 'Locker', w: 1.7, lockable: true, lock: true, secretable: true },
    lockers2: { name: '2 lockers', w: 1.7, lockable: true, lock: true, secretable: true },
    big: { name: 'Big locker', w: 2, lockable: true, lock: true, secretable: true },
    deep: { name: 'Deep drawer', w: 1.7, lockable: true }, shallow: { name: 'Shallow drawer', w: .55, lockable: true },
    cubby: { name: 'Open shelf', w: 1.4 }, keyboard: { name: 'Keyboard tray', w: .5, fixed: true },
    hidden: { name: 'Hidden compartment', w: .9 },
    lock: { name: 'Lock', tool: true }, lever: { name: 'Lever', tool: true },
    key: { name: 'Key lock', tool: true }, dial: { name: 'Combination', tool: true }, hybrid: { name: 'Hybrid lock', tool: true }, digital: { name: 'Digital', tool: true },
  };
  /** Small / Medium / Large heights in inches (per item where it differs). */
  const SIZES = {
    shelf: [8, 12, 18], rod: [30, 36, 44], kit: [6, 8, 12], drawer: [4, 6, 9], drawers2: [4, 6, 9], locker: [8, 12, 16], lockers2: [8, 12, 16],
    big: [24, 30, 36], deep: [10, 12, 15], shallow: [3, 4, 5], cubby: [6, 8, 10], hidden: [2, 3, 5],
  };
  const ICON = {
    shelf: '<path d="M3 8h18M3 16h18"/>', rod: '<path d="M3 5h18M12 5v3M6 14l6-6 6 6z"/>',
    kit: '<rect x="2" y="7" width="9" height="10"/><rect x="13" y="4" width="9" height="16"/><path d="M5 12h3M17 10h1"/>',
    drawer: '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M9 12h6"/>',
    drawers2: '<rect x="2" y="7" width="9" height="10"/><rect x="13" y="7" width="9" height="10"/><path d="M5 12h3M16 12h3"/>',
    locker: '<rect x="5" y="3" width="14" height="18" rx="1"/><circle cx="15" cy="12" r="1.3"/>',
    lockers2: '<rect x="2" y="4" width="9" height="16"/><rect x="13" y="4" width="9" height="16"/><circle cx="8" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    big: '<rect x="4" y="2" width="16" height="20" rx="1"/><circle cx="16" cy="12" r="1.3"/>',
    deep: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M9 12h6"/>', shallow: '<rect x="3" y="9" width="18" height="6" rx="1"/><path d="M10 12h4"/>',
    cubby: '<path d="M4 5v14h16V5M4 12h16"/>', keyboard: '<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M6 12h12"/>',
    hidden: '<rect x="3" y="6" width="18" height="12" rx="1" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    lever: '<circle cx="12" cy="8" r="4"/><path d="M12 12v9"/>',
    key: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="2"/><path d="M12 12v4"/>',
    dial: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M21 12h-2M12 21v-2M3 12h2"/>',
    hybrid: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M21 12h-2M12 21v-2M3 12h2"/>',
    digital: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h.01M12 8h.01M15 8h.01M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const B = (k, lock) => ({ k, lock: lock ?? !!KIND[k].lock, h: 0, secret: false });
  const fill = (n, k, lock) => Array.from({ length: n }, () => B(k, lock));

  const TYPES = {
    safe: {
      label: 'Iron Safe', note: 'Lever + locks', size: { h: [6, 100, 36], w: [6, 60, 24], d: [6, 50, 20] }, wall: 2.2, door: 3.2, plinth: 2,
      locks: ['key', 'dial', 'digital', 'hybrid'], lock: 'key', colour: 'Classic beige',
      sizes: { drawer: [3, 4, 6], drawers2: [3, 4, 6], locker: [6, 9, 12], lockers2: [6, 9, 12], shelf: [5, 8, 12], hidden: [2, 3, 4] },
      palette: ['key', 'dial', 'digital', 'hybrid', 'lever', 'shelf', 'drawer', 'drawers2', 'locker', 'lockers2', 'hidden'],
      opt: () => ({ hinge: 'right', pull: true, bolts: 4, crest: true, slots: { top: 'key', middle: 'lever', bottom: 'dial' },
        cols: { main: [B('locker'), B('shelf'), B('drawer'), B('shelf')] }, tray: false, falseBack: false }),
    },
    almirah: {
      label: 'Almirah', note: 'Tall cupboard', size: { h: [30, 120, 78], w: [12, 72, 36], d: [10, 40, 20] }, wall: .9, door: 1.1, plinth: 3,
      locks: ['key', 'digital', 'dial', 'hybrid'], lock: 'key', colour: 'Steel grey',
      palette: ['lock', 'shelf', 'kit', 'rod', 'drawer', 'drawers2', 'locker', 'lockers2', 'hidden'],
      opt: () => ({ doors: 2, hinge: 'left', partition: true, handle: 'lever', handlePos: 'middle', mirror: false,
        // Default: a small drawer on the left half and a small locker on the right half.
        cols: { left: [B('shelf'), { ...B('drawer'), h: 4 }], right: [B('shelf'), { ...B('locker'), h: 8 }], main: [B('locker'), B('shelf'), B('drawers2'), B('shelf')] } }),
    },
    cabinet: {
      label: 'File Cabinet', note: 'Pull-out drawers', size: { h: [8, 80, 52], w: [4, 50, 18], d: [6, 40, 24] }, wall: .8, plinth: 2,
      locks: ['key', 'digital', 'dial', 'hybrid'], lock: 'key', colour: 'Steel grey', weights: { hidden: .45 },
      sizes: { drawer: [8, 11, 14], deep: [14, 17, 20], shallow: [4, 6, 8], hidden: [2, 3, 4] },
      palette: ['lock', 'drawer', 'locker', 'deep', 'shallow', 'hidden'],
      opt: () => ({ cols: { main: fill(4, 'drawer', true) }, handle: 'oval', central: false, lockPlace: 'above', keys: true, labels: true }),
    },
    lockers: {
      label: 'Staff Lockers', note: 'Multi-door unit', size: { h: [24, 120, 72], w: [6, 96, 36], d: [8, 36, 18] }, wall: .8, plinth: 3,
      locks: ['key', 'digital', 'dial', 'hasp'], lock: 'key', colour: 'Steel grey', weights: { locker: 1, drawer: .5, hidden: .45 },
      sizes: { locker: [12, 16, 20], big: [24, 30, 36], drawer: [5, 7, 9], hidden: [3, 4, 6] },
      palette: ['lock', 'locker', 'big', 'drawer', 'hidden'],
      opt: () => ({ ncols: 3, cols: { c0: fill(4, 'locker'), c1: fill(4, 'locker'), c2: fill(4, 'locker') }, shelfInside: true, vents: true, plates: true }),
    },
    table: {
      label: 'Office Table', note: 'Steel desk', size: { h: [18, 50, 30], w: [18, 120, 54], d: [12, 60, 30] },
      locks: ['key', 'digital', 'dial', 'hybrid'], lock: 'key', colour: 'Steel grey', weights: { drawer: 1, deep: 1.8, hidden: .55 },
      sizes: { drawer: [4, 6, 8], deep: [10, 12, 14], cubby: [6, 8, 10], hidden: [2, 3, 4] },
      palette: ['lock', 'drawer', 'locker', 'deep', 'cubby', 'shelf', 'hidden', 'keyboard'],
      opt: () => ({ cols: { left: [], centre: [], right: [B('drawer', true), B('drawer'), B('deep')] }, legs: 'panel', top: 'wood', modesty: true, cable: true }),
    },
  };
  // Fire-resistant versions: the almirah / file cabinet layout and options, with the safe's double-wall body.
  TYPES.fireAlmirah = { ...TYPES.almirah, label: 'Fire-Resistant Almirah', note: '', size: { ...TYPES.almirah.size }, wall: 2.2, door: 3.2,
    opt: () => ({ ...TYPES.almirah.opt(), slots: { top: 'key', bottom: 'empty' }, pull: false, crest: false }) };
  TYPES.fireCabinet = { ...TYPES.cabinet, label: 'Fire-Resistant File Cabinet', note: '', size: { ...TYPES.cabinet.size }, wall: 2.2 };
  const isAlm = () => state.type === 'almirah' || state.type === 'fireAlmirah';
  const isCab = () => state.type === 'cabinet' || state.type === 'fireCabinet';
  const wt = (k) => (TYPES[state.type].weights || {})[k] ?? KIND[k].w;
  const presets = (k) => (TYPES[state.type].sizes || {})[k] || SIZES[k];

  /** Board columns for the current item: key, label, accepted kinds, max parts. */
  function columns() {
    const o = state.o, T = TYPES[state.type], parts = T.palette.filter((k) => !KIND[k].tool);
    const col = (key, label, extra = {}) => ({ key, label, accepts: parts, max: 8, ...extra });
    switch (state.type) {
      case 'almirah': case 'fireAlmirah': return o.partition ? [col('left', 'Left side'), col('right', 'Right side')] : [col('main', 'Inside')];
      case 'lockers': return Array.from({ length: o.ncols }, (_, i) => col('c' + i, 'Column ' + (i + 1), { max: 12 }));
      case 'table': {
        const ped = ['drawer', 'locker', 'deep', 'cubby', 'shelf', 'hidden'];
        return [col('left', 'Left pedestal', { accepts: ped, max: 4, empty: 'Empty = legs' }),
          col('centre', 'Under top', { accepts: ['drawer', 'shelf', 'hidden', 'keyboard'], max: 2, empty: 'Plain rail', noSize: true }),
          col('right', 'Right pedestal', { accepts: ped, max: 4, empty: 'Empty = legs' })];
      }
      case 'cabinet': case 'fireCabinet': return [col('main', 'Drawers', { max: 10 })];
      default: return [col('main', 'Inside')];
    }
  }
  /** Usable inside height (inches) of a column. */
  function colHeight(key) {
    const T = TYPES[state.type];
    if (state.type === 'table') return key === 'centre' ? 3 : state.h - 1.3 - 1.5;
    return state.h - T.plinth - 2 * T.wall;
  }
  /** Heights in inches: parts with a chosen size keep it; "Auto" parts share what is left. */
  function heights(list, total) {
    const MIN = 2, flex = list.filter((b) => !b.h), sumF = list.reduce((a, b) => a + (b.h || 0), 0);
    let scale = 1;
    if (!flex.length) scale = sumF ? total / sumF : 1;
    else if (sumF > total - flex.length * MIN) scale = (total - flex.length * MIN) / sumF;
    const out = list.map((b) => (b.h ? b.h * scale : 0));
    const left = total - out.reduce((a, b) => a + b, 0), flexW = flex.reduce((a, b) => a + wt(b.k), 0) || 1;
    list.forEach((b, i) => { if (!b.h) out[i] = (left * wt(b.k)) / flexW; });
    out.scaled = Math.abs(scale - 1) > .01 && sumF > 0;
    return out;
  }

  const state = { type: 'safe', h: 36, w: 24, d: 20, lock: 'key', colour: COLOURS[0], view: 'closed', ry: -30, rx: -10, o: TYPES.safe.opt(), msg: '', active: 'main', sel: null };

  // ---------------- realistic lock faces (SVG) ----------------
  const DIAL_SVG = (() => {
    let ticks = '', nums = '';
    for (let i = 0; i < 100; i++) {
      const a = (i * 3.6 * Math.PI) / 180, r2 = i % 10 === 0 ? 33.5 : i % 5 === 0 ? 35.5 : 37;
      ticks += `<line x1="${(50 + 39.5 * Math.sin(a)).toFixed(2)}" y1="${(50 - 39.5 * Math.cos(a)).toFixed(2)}" x2="${(50 + r2 * Math.sin(a)).toFixed(2)}" y2="${(50 - r2 * Math.cos(a)).toFixed(2)}"/>`;
    }
    for (let n = 0; n < 100; n += 10) {
      const a = (n * 3.6 * Math.PI) / 180;
      nums += `<text x="${(50 + 28.5 * Math.sin(a)).toFixed(2)}" y="${(51.8 - 28.5 * Math.cos(a)).toFixed(2)}" transform="rotate(${n * 3.6} ${(50 + 28.5 * Math.sin(a)).toFixed(2)} ${(50 - 28.5 * Math.cos(a)).toFixed(2)})">${n}</text>`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
  <linearGradient id="dlg-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".35" stop-color="#8e8e8e"/><stop offset=".55" stop-color="#efefef"/><stop offset="1" stop-color="#5f5f5f"/></linearGradient>
  <linearGradient id="dlg-r" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b9b9b9"/><stop offset=".5" stop-color="#f2f2f2"/><stop offset="1" stop-color="#a5a5a5"/></linearGradient>
  <radialGradient id="dlg-k" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#2b2b2b"/><stop offset="1" stop-color="#050505"/></radialGradient></defs>
  <circle cx="50" cy="50" r="49" fill="url(#dlg-c)" stroke="#4b4b4b" stroke-width="1"/>
  <circle cx="50" cy="50" r="41.5" fill="#3a3a3a"/>
  <circle cx="50" cy="50" r="40.5" fill="url(#dlg-r)"/>
  <g stroke="#2a2a2a" stroke-width=".7">${ticks}</g>
  <g font-family="Arial, sans-serif" font-size="6.2" font-weight="700" fill="#222" text-anchor="middle">${nums}</g>
  <circle cx="50" cy="50" r="22" fill="url(#dlg-k)" stroke="#9c9c9c" stroke-width="1.6"/>
  <path d="M50 6.5 47.6 2.5h4.8z" fill="#111"/></svg>`;
  })();
  // Hybrid lock: steel bezel with 0-9 ring, black dial face with 0-90 numbers, red indicators, "SAFES COMBINATION" arc.
  const HYBRID_SVG = (() => {
    let ticks = '', outer = '', face = '';
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 * Math.PI) / 180, r2 = i % 5 === 0 ? 22.5 : 24.5;
      ticks += `<line x1="${(50 + 26 * Math.sin(a)).toFixed(2)}" y1="${(50 - 26 * Math.cos(a)).toFixed(2)}" x2="${(50 + r2 * Math.sin(a)).toFixed(2)}" y2="${(50 - r2 * Math.cos(a)).toFixed(2)}"/>`;
    }
    for (let n = 0; n < 10; n++) {
      const a = (n * 36 * Math.PI) / 180, x = 50 + 42 * Math.sin(a), y = 50 - 42 * Math.cos(a);
      outer += `<text x="${x.toFixed(2)}" y="${(y + 1.6).toFixed(2)}" text-anchor="middle" font-size="5" font-weight="700" fill="${n % 2 ? '#c8c8c8' : '#d2232a'}">${n}</text>`;
    }
    for (let n = 0; n < 100; n += 10) {
      const a = (n * 3.6 * Math.PI) / 180, x = 50 + 17.5 * Math.sin(a), y = 50 - 17.5 * Math.cos(a);
      face += `<text x="${x.toFixed(2)}" y="${(y + 1.1).toFixed(2)}" text-anchor="middle" font-size="3.4" font-weight="700" fill="#e9e9e9">${n}</text>`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
  <radialGradient id="hy-steel" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".55" stop-color="#9a9a9a"/><stop offset="1" stop-color="#4a4a4a"/></radialGradient>
  <radialGradient id="hy-face" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4a4a4a"/><stop offset="1" stop-color="#0d0d0d"/></radialGradient>
  <radialGradient id="hy-hub" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#b5b5b5"/><stop offset="1" stop-color="#5c5c5c"/></radialGradient>
  <path id="hy-arc" d="M 20 78 Q 50 98 80 78" fill="none"/></defs>
  <circle cx="50" cy="50" r="49" fill="url(#hy-steel)"/>
  <circle cx="50" cy="50" r="47.5" fill="none" stroke="#2a2a2a" stroke-width=".6"/>
  ${outer}
  <circle cx="50" cy="50" r="30" fill="url(#hy-face)" stroke="#202020" stroke-width="1"/>
  <g stroke="#e6e6e6" stroke-width=".5">${ticks}</g>
  ${face}
  <circle cx="8" cy="46" r="2.6" fill="#d2232a"/><circle cx="8" cy="56" r="2.6" fill="#d2232a"/>
  <circle cx="50" cy="50" r="13" fill="url(#hy-hub)" stroke="#333" stroke-width=".6"/>
  <path d="M46.5 50 L50 46 L53.5 50 L50 54 Z" fill="#b8913f" stroke="#5c4212" stroke-width=".4"/>
  <text font-size="4" font-weight="800" letter-spacing=".5" fill="#f2f2f2"><textPath href="#hy-arc" startOffset="50%" text-anchor="middle">SAFES COMBINATION</textPath></text>
</svg>`;
  })();
  const KEYPAD_SVG = (() => {
    const keys = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PRS'], ['8', 'TUV'], ['9', 'WXY'], ['*', ''], ['0', 'Z'], ['#', '']];
    let k = '';
    keys.forEach(([d, l], i) => {
      const x = 33 + (i % 3) * 16.5, y = 20 + Math.floor(i / 3) * 16.5;
      k += `<rect x="${x}" y="${y}" width="14" height="13" rx="3" fill="url(#kp-b)" stroke="#000" stroke-width=".6"/>`;
      if (l) k += `<text x="${x + 7}" y="${y + 5}" font-size="3.4" fill="#ddd">${l}</text>`;
      k += `<text x="${x + 7}" y="${y + (l ? 10.6 : 9.2)}" font-size="${l ? 5 : 6.5}" font-weight="700" fill="#fff">${d}</text>`;
    });
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
  <radialGradient id="kp-c" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c4c4c4"/><stop offset="1" stop-color="#7b7b7b"/></radialGradient>
  <linearGradient id="kp-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient></defs>
  <circle cx="50" cy="50" r="49" fill="url(#kp-c)" stroke="#5a5a5a" stroke-width="1"/>
  <rect x="29" y="16" width="56" height="70" rx="6" fill="#121212" stroke="#555" stroke-width="1"/>
  <circle cx="19" cy="42" r="2.4" fill="#e9e9e9" stroke="#777" stroke-width=".7"/><circle cx="19" cy="52" r="2.4" fill="#58d68d" stroke="#2c7a4b" stroke-width=".7"/>
  <g font-family="Arial, sans-serif" text-anchor="middle">${k}</g></svg>`;
  })();

  // ---------------- CSS-3D primitives ----------------
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
  const put = (parent, cls, css) => { const e = el('div', cls, parent); Object.assign(e.style, css); return e; };
  let K = 8;
  function box(parent, x, y, z, w, h, d, o = {}) {
    const b = el('div', 'box ' + (o.cls || ''), parent);
    b.style.transform = `translate3d(${x * K}px, ${y * K}px, ${z * K}px)`;
    if (o.c) b.style.setProperty('--c', o.c);
    if (o.part) b.dataset.part = o.part;
    const W = w * K, H = h * K, D = d * K;
    const faces = [['front', W, H, `translateZ(${D / 2}px)`], ['back', W, H, `rotateY(180deg) translateZ(${D / 2}px)`],
      ['right', D, H, `rotateY(90deg) translateZ(${W / 2}px)`], ['left', D, H, `rotateY(-90deg) translateZ(${W / 2}px)`],
      ['top', W, D, `rotateX(90deg) translateZ(${H / 2}px)`], ['bottom', W, D, `rotateX(-90deg) translateZ(${H / 2}px)`]];
    for (const [n, fw, fh, tf] of faces) {
      if (o.skip && o.skip.includes(n)) continue;
      const f = el('div', `face f-${n}`, b);
      f.style.width = fw + 'px'; f.style.height = fh + 'px';
      f.style.transform = `translate(${-fw / 2}px, ${-fh / 2}px) ${tf}`;
      if (o[n]) o[n](f, fw, fh);
    }
    return b;
  }
  function grp(parent, cls, x = 0, y = 0, z = 0, part) {
    const g = el('div', 'grp ' + cls, parent);
    g.dataset.base = `translate3d(${x * K}px, ${y * K}px, ${z * K}px)`; g.style.transform = g.dataset.base;
    if (part) g.dataset.part = part; return g;
  }
  function door(parent, hx, y, hz, w, h, t, side, part, angle, opts) {
    const g = grp(parent, 'door-grp skin', hx, y, hz, part);
    g.dataset.open = side === 'left' ? -angle : angle;
    box(g, side === 'left' ? w / 2 : -w / 2, 0, t / 2, w, h, t, opts);
    return g;
  }
  function drawer(parent, x, y, zFront, w, h, depth, c, innerC, slide, part, deco) {
    const g = grp(parent, 'slide-grp', 0, 0, 0, part); g.dataset.slide = slide;
    box(g, x, y, zFront - depth / 2 - .3, w - .3, h - .4, depth, { c: innerC, skip: ['top', 'front'], cls: 'inner' });
    box(g, x, y, zFront - .3, w, h, .6, { c, cls: 'skin', front: deco });
    return g;
  }
  /** Secret drawer: plain front (no handle), slides out only in X-ray. */
  function secretDrawer(parent, x, y, zFront, w, h, depth, c, ic, part) {
    const g = grp(parent, 'slide-grp secret', 0, 0, 0, part); g.dataset.slide = depth * .6; g.dataset.xrayOnly = '1';
    box(g, x, y, zFront - depth / 2 - .3, w - .3, h - .3, depth, { c: ic, skip: ['top'] });
    box(g, x, y, zFront - .3, w, h, .6, { c });
  }
  /** Lock centred at (x%, y%) of a face; size = % of the face width. */
  function lockAt(f, kind, x, y, size) {
    if (kind === 'dial' || kind === 'digital' || kind === 'hybrid') {
      const L = put(f, 'c svgl', { left: x + '%', top: y + '%', width: size * (kind === 'dial' ? 1.45 : 1.5) + '%' });
      L.innerHTML = kind === 'digital' ? KEYPAD_SVG : kind === 'hybrid' ? HYBRID_SVG : DIAL_SVG; return L;
    }
    const cls = { key: 'c knob', hasp: 'c lk-hasp', cyl: 'c cyl' }[kind];
    return put(f, cls, { left: x + '%', top: y + '%', width: size * { key: 1, hasp: .9, cyl: .7 }[kind] + '%' });
  }
  const smallLock = () => (state.lock === 'key' ? 'cyl' : state.lock);
  const drawerFront = (lock, label) => (f) => {
    if (label) put(f, 'label', { left: '8%', top: '20%', width: '16%', height: '22%' });
    put(f, 'handle', { left: '35%', right: '35%', top: lock ? '56%' : '42%', height: '11%', minHeight: '4px' });
    if (lock) lockAt(f, smallLock(), 50, 26, state.lock === 'key' ? 7 : 6);
  };

  function body(W, H, D, t, P, c) {
    const s = el('div', 'grp skin', model);
    box(s, 0, -P / 2, -D / 2 + t / 2, W, H - P, t, { c });
    box(s, -W / 2 + t / 2, -P / 2, t / 2, t, H - P, D - t, { c });
    box(s, W / 2 - t / 2, -P / 2, t / 2, t, H - P, D - t, { c });
    box(s, 0, -H / 2 + t / 2, t / 2, W - 2 * t, t, D - t, { c });
    box(s, 0, H / 2 - P - t / 2, t / 2, W - 2 * t, t, D - t, { c });
    box(s, 0, H / 2 - P / 2, -D / 2 + t / 2, W, P, t, { c });
    box(s, -W / 2 + t / 2, H / 2 - P / 2, t / 2, t, P, D - t, { c });
    box(s, W / 2 - t / 2, H / 2 - P / 2, t / 2, t, P, D - t, { c });
    box(s, 0, H / 2 - P / 2, D / 2 - .4, W - 2 * t, P, .8, { c });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(s, sx * (W / 2 - 1.2), H / 2 + .4, sz * (D / 2 - 1.2), 1.6, .8, 1.6, { c: '#222' });
    return { x0: -W / 2 + t, x1: W / 2 - t, y0: -H / 2 + t, y1: H / 2 - P - t, z0: -D / 2 + t, z1: D / 2 };
  }

  const model = document.getElementById('model');
  const innerColour = () => `color-mix(in srgb, ${state.colour[1]} 55%, #2a2a2a)`;

  /** Stack a column's parts from y0 to y1 using their sizes; adds shelf plates between parts. */
  function stack(list, key, y0, y1, draw, divider, gap = .5) {
    const hs = heights(list, y1 - y0);
    let y = y0;
    list.forEach((b, i) => {
      const h = hs[i], part = `sec-${key}-${i}`;
      if (divider && i < list.length - 1) divider(y + h, part);
      draw(b, y + gap / 2, y + h - gap / 2, part, i);
      y += h;
    });
  }

  // ---------------- safe & almirah ----------------
  function cupboardPart(b, x0, x1, y0, y1, I, part, c, ic) {
    const w = x1 - x0, h = y1 - y0, cy = (y0 + y1) / 2, id = I.z1 - I.z0, zc = (I.z0 + I.z1) / 2;
    if (b.k === 'shelf') return;
    if (b.k === 'kit') {
      // Left half: two drawers stacked. Right half: one locker.
      const mx = (x0 + x1) / 2, ym = (y0 + y1) / 2;
      cupboardPart({ k: 'drawer', lock: false }, x0, mx, y0, ym - .2, I, part, c, ic);
      cupboardPart({ k: 'drawer', lock: false }, x0, mx, ym + .2, y1, I, part, c, ic);
      cupboardPart({ k: 'locker', lock: true, door: b.door }, mx, x1, y0, y1, I, part, c, ic);
      return;
    }
    if (b.k === 'rod') { box(model, (x0 + x1) / 2, y0 + 1.6, zc, w - .3, .8, .8, { c: '#a4acaa', part }); return; }
    if (b.k === 'hidden') { secretDrawer(model, (x0 + x1) / 2, cy, I.z1 - .4, w - .3, h, id - .8, ic, ic, part); return; }
    const n = b.k.endsWith('2') ? 2 : 1, gap = .35, cw = (w - gap * (n + 1)) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + gap + cw / 2 + i * (cw + gap);
      if (b.k.startsWith('drawer')) drawer(model, x, cy, I.z1 - .4, cw, h, id * .85, c, ic, id * .6, part, drawerFront(b.lock));
      else {
        const ld = id * .8, lz = I.z0 + ld / 2 + .4;
        box(model, x, cy, lz, cw, h, ld, { c: ic, skip: ['front'], cls: 'inner', part });
        if (b.secret) { const sh = Math.min(3, h * .28); secretDrawer(model, x, cy + h / 2 - sh / 2 - .15, lz + ld / 2 - .2, cw - .5, sh, ld - .6, ic, ic, part); }
        { const dg = door(model, x - cw / 2, cy, lz + ld / 2, cw, h, .6, 'left', part, 100, { c, front: (f) => { put(f, 'handle', { right: '8%', top: '38%', width: '5%', minWidth: '3px', height: '24%' }); if (b.lock) lockAt(f, smallLock(), 70, 50, 12); } }); if (b.door) dg.dataset.door = b.door; }
      }
    }
  }

  function buildCupboard() {
    const T = TYPES[state.type], o = state.o, { h: H, w: W, d: D } = state, c = state.colour[1], ic = innerColour();
    const t = T.wall, P = T.plinth, isSafe = state.type === 'safe';
    const I = body(W, H, D, t, P, c);
    const iw = I.x1 - I.x0, ih = I.y1 - I.y0, id = I.z1 - I.z0, zc = (I.z0 + I.z1) / 2;
    box(model, 0, (I.y0 + I.y1) / 2, I.z0 + .15, iw, ih, .3, { c: ic, cls: 'inner' });
    const split = !isSafe && o.partition;
    if (split) box(model, 0, (I.y0 + I.y1) / 2, zc, .7, ih, id - .2, { c: ic, cls: 'inner' });
    for (const [key, x0, x1] of split ? [['left', I.x0, -.35], ['right', .35, I.x1]] : [['main', I.x0, I.x1]]) {
      stack(o.cols[key], key, I.y0, I.y1,
        (b, y0, y1, part) => cupboardPart(b, x0, x1, y0 + .45, y1 - .45, I, part, c, ic),
        (y, part) => box(model, (x0 + x1) / 2, y, zc - .3, x1 - x0 - .1, .6, id - .8, { c, cls: 'inner', part }));
    }
    if (o.tray) box(model, 0, I.y1 - 1, zc, iw * .6, 1.6, id * .6, { c: '#7d1f2a', cls: 'inner', part: 'tray' });
    if (o.falseBack) box(model, 0, (I.y0 + I.y1) / 2, I.z0 + .9, iw * .7, ih * .35, 1.2, { c: ic, cls: 'secret', part: 'falseBack' });
    (isSafe ? safeDoor : almirahDoors)(W, H, D, P, c);
  }

  function safeDoor(W, H, D, P, c) {
    const o = state.o, side = o.hinge, hx = side === 'left' ? -W / 2 : W / 2, open = side === 'left' ? 'right' : 'left';
    const dh = H - P, dy = -P / 2, tt = TYPES.safe.door, small = state.h <= SAFE_LOCK_LIMIT;
    const ys = small ? { top: 27, middle: 53, bottom: 77 } : { top: 23, middle: 47, bottom: 73 };
    const cx = 50 + (open === 'left' ? 4 : -4), size = Math.min(16, 300 / W);
    const front = (f) => {
      f.classList.add('door-front'); el('div', 'frame', f);
      if (o.crest) el('div', 'crest', f);
      for (const s of ['top', 'middle', 'bottom']) {
        const v = o.slots[s];
        if (isLock(v)) lockAt(f, v, cx, ys[s], size * (v === 'key' ? .9 : 1.3));
        if (v === 'lever') put(f, 'c lever', { left: cx + '%', top: (ys[s] - 3) + '%', width: size + '%' });
      }
      if (o.pull) put(f, 'pullbar', { [open]: '7%', top: '33%', height: '30%' });
    };
    const bolts = (f) => { for (let i = 0; i < o.bolts; i++) put(f, 'c bolt', { left: '50%', top: (100 * (i + 1)) / (o.bolts + 1) + '%', width: '55%' }); };
    door(model, hx, dy, D / 2, W, dh, tt, side, 'door', 115, { c, front, [open]: bolts });
    for (const k of [.15, .8]) box(model, hx + (side === 'left' ? -.4 : .4), dy - dh / 2 + dh * k + dh * .06, D / 2 + tt / 2, 1.6, dh * .12, tt + 1.4, { c, cls: 'skin', part: 'hinge' });
  }

  function almirahDoors(W, H, D, P, c) {
    const o = state.o, dh = H - P, dy = -P / 2, tt = TYPES[state.type].door;
    const yh = { upper: 40, middle: 50, lower: 58 }[o.handlePos], hw = Math.min(16, 480 / W);
    const deco = (edge, withHandle, withLock) => (f) => {
      f.classList.add('door-front');
      const x = edge === 'left' ? 10 : 90, dir = edge === 'left' ? 1 : -1;
      if (state.type === 'fireAlmirah') {
        if (o.pull && withHandle) put(f, 'pullbar', { [edge === 'left' ? 'right' : 'left']: '7%', top: '33%', height: '30%' });
      }
      if (withHandle) {
        if (state.type === 'fireAlmirah' && withLock) {
          put(f, 'c lever', { left: x + '%', top: (yh - 3) + '%', width: hw * 1.1 + '%' });
        } else if (state.type === 'fireAlmirah') {
          put(f, 'handle', { [edge]: '8%', top: '40%', width: '3%', minWidth: '4px', height: '20%' });
        } else if (o.handle === 'lever') {
          put(f, 'c rose', { left: x + '%', top: yh + '%', width: hw * .55 + '%' });
          put(f, 'chrome-bar', { [edge]: (x - 1) + '%', top: (yh - .5) + '%', width: hw * 2.2 + '%', height: '1.1%', minHeight: '4px' });
        } else if (o.handle === 'bar') put(f, 'handle', { [edge]: '7%', top: (yh - 9) + '%', width: '3.5%', minWidth: '5px', height: '18%' });
        else put(f, 'handle recessed', { [edge]: '5%', top: (yh - 5) + '%', width: '6%', height: '10%' });
      }
      if (withLock && state.type === 'fireAlmirah') {
        for (const [slot, ly] of [['top', yh - 3]]) {
          const v = o.slots[slot];
          if (isLock(v)) lockAt(f, v, x + dir * (hw * 1.1 + 18), ly, hw * (v === 'key' ? .9 : 1.3));
          else if (v === 'lever') put(f, 'c lever', { left: x + '%', top: (ly - 3) + '%', width: hw * 1.1 + '%' });
        }
      } else if (withLock) {
        const ly = o.handle === 'lever' ? yh + 7 : yh + (o.handle === 'bar' ? 14 : 10), lx = o.handle === 'bar' ? x + dir * 3 : x;
        lockAt(f, state.lock === 'key' ? 'cyl' : state.lock, lx, ly, hw * (state.lock === 'key' ? .9 : 1.3));
        if (state.lock === 'key') put(f, 'hkey', { left: lx - 1 + '%', top: ly + 1 + '%', height: '4%' });
      }
    };
    const back = o.mirror ? (f) => el('div', 'mirror', f) : null;
    if (o.doors === 1) {
      const side = o.hinge, edge = side === 'left' ? 'right' : 'left';
      door(model, side === 'left' ? -W / 2 : W / 2, dy, D / 2, W, dh, tt, side, 'door', 112, { c, front: deco(edge, true, true), back });
    } else {
      const lever = o.handle === 'lever', gap = state.type === 'fireAlmirah' ? .25 : .08;
      door(model, -W / 2, dy, D / 2, W / 2 - gap, dh, tt, 'left', 'door', 112, { c, front: deco('right', !lever || state.type === 'fireAlmirah', false), back });
      door(model, W / 2, dy, D / 2, W / 2 - gap, dh, tt, 'right', 'door', 112, { c, front: deco('left', true, true), back });
    }
    if (state.type === 'fireAlmirah') for (const sx of [-1, 1]) for (const k of [.15, .8]) box(model, sx * (W / 2 + .4), dy - dh / 2 + dh * k + dh * .06, D / 2 + tt / 2, 1.6, dh * .12, tt + 1.4, { c, cls: 'skin', part: 'hinge' });
  }

  // ---------------- staff lockers ----------------
  function buildLockers() {
    const T = TYPES.lockers, o = state.o, { h: H, w: W, d: D } = state, c = state.colour[1], ic = innerColour();
    const I = body(W, H, D, T.wall, T.plinth, c);
    const iw = I.x1 - I.x0, id = I.z1 - I.z0, zc = (I.z0 + I.z1) / 2, cw = iw / o.ncols;
    box(model, 0, (I.y0 + I.y1) / 2, I.z0 + .15, iw, I.y1 - I.y0, .3, { c: ic, cls: 'inner' });
    let num = 1, idx = 0;
    for (let ci = 0; ci < o.ncols; ci++) {
      const key = 'c' + ci, x0 = I.x0 + ci * cw, cx = x0 + cw / 2;
      if (ci > 0) box(model, x0, (I.y0 + I.y1) / 2, zc, .5, I.y1 - I.y0, id, { c, cls: 'inner' });
      stack(o.cols[key], key, I.y0, I.y1, (b, y0, y1, part) => {
        const rh = y1 - y0, cy = (y0 + y1) / 2;
        if (b.k === 'hidden') { secretDrawer(model, cx, cy, D / 2 + .2, cw - .3, rh - .3, id - 1, c, ic, part); return; }
        if (b.k === 'drawer') { drawer(model, cx, cy, D / 2 + .2, cw - .3, rh - .3, id - 1, c, ic, id * .55, part, drawerFront(b.lock)); return; }
        if (o.shelfInside && rh > 12) box(model, cx, y0 + rh * .3, zc, cw - .6, .5, id - .6, { c: ic, cls: 'inner', part });
        if (b.secret) { const sh = Math.min(4, rh * .22); secretDrawer(model, cx, y1 - sh / 2 - .4, D / 2 - .9, cw - .9, sh, id - 1.6, ic, ic, part); }
        const label = String(num++).padStart(2, '0'), big = rh > 22;
        const g = door(model, x0 + .75, cy, D / 2, cw - 1.5, rh, .6, 'left', part, 105, { c, front: (f) => {
          f.classList.add('door-front');
          if (o.vents) el('div', 'vents', f);
          if (o.plates) { const p = el('div', 'plate', f); p.textContent = label; if (big) { p.style.top = '14%'; p.style.height = '5%'; } }
          put(f, 'handle', { right: '9%', top: big ? '36%' : '40%', width: '6%', minWidth: '3px', height: big ? '12%' : '18%' });
          if (b.lock) lockAt(f, smallLock(), 70, big ? 47 : 52, state.lock === 'key' ? 16 : 14);
        } });
        g.dataset.openIdx = String(idx++); g.dataset.big = b.secret || big ? '1' : ''; if (b.door) g.dataset.door = b.door;
      }, (y, part) => box(model, cx, y, zc, cw - .2, .5, id, { c, cls: 'inner', part }), 1.5);
    }
  }

  // ---------------- file cabinet ----------------
  // A locker door: hinged on its left edge, like the staff lockers.
  function hingedLocker(hingeX, cy, z, w, h, part, c, lock) {
    door(model, hingeX, cy, z, w, h, .6, 'left', part, 105, { c, front: (f) => {
      f.classList.add('door-front');
      put(f, 'handle', { right: '9%', top: '40%', width: '6%', minWidth: '3px', height: '18%' });
      if (lock) lockAt(f, smallLock(), 70, 52, state.lock === 'key' ? 16 : 14);
    } });
  }

  function buildCabinet() {
    const T = TYPES[state.type], o = state.o, { h: H, w: W, d: D } = state, c = state.colour[1], ic = innerColour(), t = T.wall;
    const I = body(W, H, D, t, T.plinth, c);
    const iw = I.x1 - I.x0, id = I.z1 - I.z0, fw = iw + 2 * t - .4;
    const list = o.cols.main, firstLock = list.findIndex((b) => b.k !== 'hidden');
    let n = 0;
    stack(list, 'main', I.y0, I.y1, (b, y0, y1, part, i) => {
      const dh = y1 - y0, cy = (y0 + y1) / 2, rel = Math.max(.4, dh / 11);
      if (b.k === 'hidden') { secretDrawer(model, 0, cy, D / 2 + .2, fw, dh, id - 1, c, ic, part); return; }
      if (b.k === 'locker') { hingedLocker(-fw / 2 + .75, cy, D / 2 + .2, fw - 1.5, dh, part, c, b.lock); return; }
      const hasLock = o.central ? i === firstLock : b.lock;
      drawer(model, 0, cy, D / 2 + .2, fw, dh, id - 1, c, ic, (id - 1) * Math.max(.3, .72 - n++ * .08), part, (f) => {
        if (o.labels) put(f, 'label', { left: '8%', top: '18%', width: '18%', height: Math.min(30, 20 / rel) + '%' });
        if (o.handle === 'oval') put(f, 'c oval', { left: '50%', top: '60%', width: '30%', height: Math.min(40, 22 / rel) + '%' });
        else if (o.handle === 'bar') put(f, 'handle', { left: '35%', right: '35%', top: '56%', height: Math.min(18, 9 / rel) + '%' });
        else put(f, 'handle recessed', { left: '38%', right: '38%', top: '52%', height: Math.min(30, 16 / rel) + '%' });
        if (hasLock) {
          const corner = o.central || o.lockPlace === 'corner', lx = corner ? 88 : 50, ly = corner ? 20 : Math.max(18, 26 / rel);
          lockAt(f, smallLock(), lx, ly, state.lock === 'key' ? 6 : 6);
          if (o.keys && state.lock === 'key') put(f, 'hkey', { left: lx - 1 + '%', top: ly + 2 + '%', height: Math.min(30, 16 / rel) + '%' });
        }
      });
    }, (y, part) => box(model, 0, y, (I.z0 + I.z1) / 2, fw, .5, id, { c, cls: 'inner', part }));
    if (o.central) box(model, I.x1 - .6, (I.y0 + I.y1) / 2, D / 2 - 1.2, .5, I.y1 - I.y0 - 1, .5, { c: '#9a9f9d', cls: 'inner' });
  }

  // ---------------- office table ----------------
  function buildTable() {
    const o = state.o, { h: H, w: W, d: D } = state, c = state.colour[1], ic = innerColour();
    const topT = 1.3, legH = H - topT, yTop = -H / 2, yLegMid = yTop + topT + legH / 2, legT = 1.2;
    const topC = o.top === 'black' ? '#1f2321' : o.top === 'wood' ? '#8a5a35' : c;
    // Shelves take a colour that contrasts with the table top: dark shelves on wood/steel tops, wood shelves on a black top.
    const shelfC = o.top === 'black' ? '#8a5a35' : '#1f2321';
    box(model, 0, yTop + topT / 2, 0, W, topT, D, { c: topC, cls: o.top === 'wood' ? 'skin wood' : 'skin', top: (f) => { if (o.cable) put(f, 'grommet', { right: '10%', top: '12%' }); } });
    const pw = Math.min(16, W * .3), sx = (s) => (s === 'left' ? -1 : 1);
    const has = (s) => o.cols[s].length > 0;
    for (const s of ['left', 'right']) {
      if (!has(s)) {
        if (o.legs === 'panel') box(model, sx(s) * (W / 2 - legT / 2 - .2), yLegMid, 0, legT, legH, D - 2, { c, cls: 'skin' });
        else for (const z of [-1, 1]) box(model, sx(s) * (W / 2 - 1.5), yLegMid, z * (D / 2 - 1.5), 1.6, legH, 1.6, { c: '#2d302f', cls: 'skin' });
        continue;
      }
      const px = sx(s) * (W / 2 - pw / 2 - .2), ph = legH - 1.5, py = yTop + topT + ph / 2, y0 = yTop + topT;
      const pg = el('div', 'grp skin', model);
      box(pg, px, py, -1, pw, ph, D - 3, { c, skip: ['front'] });
      for (const z of [-1, 1]) for (const e of [-1, 1]) box(model, px + e * (pw / 2 - 1.2), y0 + ph + .7, z * (D / 2 - 3), 1.2, 1.4, 1.2, { c: '#222' });
      stack(o.cols[s], s, y0, y0 + ph, (b, a, z, part) => {
        const dh = z - a, cy = (a + z) / 2;
        if (b.k === 'cubby') { box(model, px, z - .3, -1, pw - .6, .5, D - 4, { c: ic, cls: 'inner', part }); return; }
        if (b.k === 'shelf') { box(model, px, z - .4, -1, pw - .6, .8, D - 4, { c: shelfC, cls: 'skin', part }); return; }
        if (b.k === 'hidden') { secretDrawer(model, px, cy, D / 2 - 1.3, pw - .4, dh - .3, D - 6, c, ic, part); return; }
        if (b.k === 'locker') { hingedLocker(px - (pw - .4) / 2 + .3, cy, D / 2 - 1.3, pw - 1, dh - .3, part, c, b.lock); return; }
        drawer(model, px, cy, D / 2 - 1.3, pw - .4, dh - .3, D - 5, c, ic, (D - 5) * .65, part, drawerFront(b.lock, b.k === 'deep'));
      }, (y, part) => box(model, px, y, -1, pw - .4, .5, D - 5, { c, cls: 'inner', part }));
    }
    const leftEdge = has('left') ? -W / 2 + pw + .4 : -W / 2 + (o.legs === 'panel' ? legT + .4 : 1);
    const rightEdge = has('right') ? W / 2 - pw - .4 : W / 2 - (o.legs === 'panel' ? legT + .4 : 1);
    const span = rightEdge - leftEdge, mid = (leftEdge + rightEdge) / 2;
    if (o.modesty) box(model, mid, yTop + topT + legH * .22, -D / 2 + 3, span, legH * .42, .6, { c, cls: 'skin', part: 'modesty' });
    // Optional board along the bottom edge of the modesty panel, running front-to-back.
    if (o.modesty && o.modestyShelf) box(model, mid, yTop + topT + legH * .43, 0, span, .8, D - 6, { c: shelfC, cls: 'skin', part: 'modesty-shelf' });
    const railH = 2.6, ry = yTop + topT + railH / 2, zr = D / 2 - 1.3, list = o.cols.centre;
    const ri = list.findIndex((b) => b.k !== 'keyboard'), rail = list[ri];
    if (rail) {
      const sw = Math.min(22, span * .55), part = `sec-centre-${ri}`;
      box(model, leftEdge + (span - sw) / 4, ry, zr, (span - sw) / 2, railH, .6, { c, cls: 'skin' });
      box(model, rightEdge - (span - sw) / 4, ry, zr, (span - sw) / 2, railH, .6, { c, cls: 'skin' });
      if (rail.k === 'hidden') secretDrawer(model, mid, ry, zr, sw, railH, D * .55, c, ic, part);
      else if (rail.k === 'shelf') box(model, mid, yTop + topT + .5, zr, sw, .8, D * .55, { c: shelfC, cls: 'skin', part }); else drawer(model, mid, ry, zr, sw, railH, D * .55, c, ic, D * .4, part, drawerFront(rail.lock));
    } else if (o.top === 'shelf') box(model, mid, yTop + topT + railH - .4, 0, span, 1.2, D - 3, { c: shelfC, cls: 'skin' });
    else box(model, mid, ry, zr, span, railH, .6, { c, cls: 'skin' });
    const ki = list.findIndex((b) => b.k === 'keyboard');
    if (ki >= 0) drawer(model, mid, yTop + topT + railH + 1.2, D / 2 - 1.6, Math.min(26, span * .7), 1.2, D * .5, '#2b2f2d', ic, D * .4, `sec-centre-${ki}`, null);
  }

  function build() {
    const st = document.getElementById('stage');
    const sh = st.clientHeight || 500, sw = st.clientWidth || 600, { h: H, w: W, d: D } = state;
    K = Math.min((sh * .64) / H, (sw * .6) / (W + D * .7), 11);
    model.innerHTML = '';
    ({ safe: buildCupboard, almirah: buildCupboard, fireAlmirah: buildCupboard, lockers: buildLockers, cabinet: buildCabinet, fireCabinet: buildCabinet, table: buildTable })[state.type]();
    document.getElementById('anchor').style.top = `calc(87% - ${(H / 2 + 1) * K}px)`;
    if (state.sel) highlight(`sec-${state.sel.col}-${state.sel.i}`, true);
    applyView();
  }

  function applyView() {
    const v = state.view, cupboard = state.type === 'safe' || isAlm();
    const open = v === 'open' || (v === 'xray' && cupboard);
    root.classList.toggle('xray', v === 'xray');
    model.querySelectorAll('.door-grp').forEach((g) => {
      let o = open;
      if (open && g.dataset.openIdx !== undefined && !g.dataset.big) o = (+g.dataset.openIdx % 2) === 0;
      if (g.dataset.door) o = g.dataset.door === 'open';
      g.style.transform = g.dataset.base + ` rotateY(${o ? g.dataset.open : 0}deg)`;
    });
    model.querySelectorAll('.slide-grp').forEach((g) => {
      const out = g.dataset.xrayOnly ? v === 'xray' : open;
      g.style.transform = `translateZ(${out ? (+g.dataset.slide) * K : 0}px)`;
    });
    document.getElementById('xrayNote').textContent = model.querySelector('.secret') ? '✦ Glowing parts are hidden compartments' : 'No hidden compartment yet';
    model.style.transform = `rotateX(${state.rx}deg) rotateY(${state.ry}deg)`;
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
  }

  // ---------------- safe door rules ----------------
  const maxLocks = () => (state.h > SAFE_LOCK_LIMIT ? 2 : 1);
  const lockCount = () => Object.values(state.o.slots).filter(isLock).length;
  function fitSafeLocks(prevH) {
    const s = state.o.slots;
    for (const k of ['bottom', 'top', 'middle']) if (lockCount() > maxLocks() && isLock(s[k])) s[k] = 'empty';
    if (prevH <= SAFE_LOCK_LIMIT && state.h > SAFE_LOCK_LIMIT && lockCount() < 2) {
      const e = ['bottom', 'top', 'middle'].find((k) => s[k] === 'empty'); if (e) s[e] = 'dial';
    }
  }
  function setSlot(slot, v) {
    const s = state.o.slots, cur = s[slot]; state.msg = '';
    if (v === cur) return refresh('cards');
    if (cur === 'lever' && v !== 'lever') state.msg = 'Every safe needs one lever. Drag the lever to another place to move it.';
    else if (v === 'lever') { const from = Object.keys(s).find((k) => s[k] === 'lever'); s[from] = cur; s[slot] = 'lever'; }
    else if (isLock(v) && !isLock(cur) && lockCount() >= maxLocks()) state.msg = state.h > SAFE_LOCK_LIMIT ? 'This size takes at most 2 locks. Replace one, or remove one first.' : `Safes up to ${SAFE_LOCK_LIMIT}″ tall take only 1 lock. Make it taller for 2 locks.`;
    else s[slot] = v;
    refresh('cards');
  }

  // ---------------- drag & drop engine (pointer events: mouse + touch) ----------------
  let dnd = null;
  const $ = (id) => document.getElementById(id);
  function clearDropMarks() {
    document.querySelectorAll('.drop-ok').forEach((n) => n.classList.remove('drop-ok'));
    document.querySelectorAll('.ins').forEach((n) => (n.style.display = 'none'));
  }
  function startDrag(e, payload, label, onTap) {
    if (e.button > 0) return;
    dnd = { payload, label, onTap, x: e.clientX, y: e.clientY, moved: false, ghost: null, target: null, src: e.currentTarget };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    e.currentTarget.addEventListener('pointermove', onDragMove);
    e.currentTarget.addEventListener('pointerup', onDragEnd, { once: true });
    e.currentTarget.addEventListener('pointercancel', onDragEnd, { once: true });
  }
  function findTarget(x, y) {
    const node = document.elementFromPoint(x, y); if (!node) return null;
    const k = dnd.payload.kind;
    if (k && KIND[k].tool) {
      const slot = node.closest('.slot'); if (slot && k !== 'lock') return { slot: slot.dataset.slot, node: slot };
      if (k === 'lock') { const blk = node.closest('.blk[data-lockable]'); if (blk) return { lockOn: { col: blk.dataset.col, i: +blk.dataset.i }, node: blk }; }
      return null;
    }
    const stackEl = node.closest('.bstack'); if (!stackEl) return null;
    const spec = columns().find((c) => c.key === stackEl.dataset.col);
    const kind = k || state.o.cols[dnd.payload.from.col][dnd.payload.from.i].k;
    if (!spec.accepts.includes(kind)) return null;
    const sameCol = dnd.payload.from && dnd.payload.from.col === spec.key;
    if (!sameCol && state.o.cols[spec.key].length >= spec.max) return null;
    const blocks = [...stackEl.querySelectorAll('.blk')];
    let idx = blocks.findIndex((b) => { const r = b.getBoundingClientRect(); return y < r.top + r.height / 2; });
    if (idx < 0) idx = blocks.length;
    const ins = stackEl.querySelector('.ins');
    ins.style.top = (blocks.length ? (idx < blocks.length ? blocks[idx].offsetTop - 3 : blocks[blocks.length - 1].offsetTop + blocks[blocks.length - 1].offsetHeight + 1) : 6) + 'px';
    return { col: spec.key, idx, node: stackEl, ins };
  }
  function onDragMove(e) {
    if (!dnd) return;
    if (!dnd.moved) {
      if (Math.hypot(e.clientX - dnd.x, e.clientY - dnd.y) < 6) return;
      dnd.moved = true; root.classList.add('dragging-part');
      dnd.ghost = el('div', 'ghost', root); dnd.ghost.innerHTML = dnd.label;
      if (dnd.payload.from) dnd.src.classList.add('lifting');
    }
    dnd.ghost.style.left = e.clientX + 'px'; dnd.ghost.style.top = e.clientY + 'px';
    clearDropMarks();
    dnd.target = findTarget(e.clientX, e.clientY);
    dnd.ghost.classList.toggle('no', !dnd.target && !dnd.payload.from);
    dnd.ghost.classList.toggle('bin', !dnd.target && !!dnd.payload.from && !document.elementFromPoint(e.clientX, e.clientY)?.closest('.board'));
    if (dnd.target) { dnd.target.node.classList.add('drop-ok'); if (dnd.target.ins) dnd.target.ins.style.display = 'block'; }
  }
  function onDragEnd(e) {
    const d = dnd; dnd = null; if (!d) return;
    d.src.removeEventListener('pointermove', onDragMove);
    root.classList.remove('dragging-part'); clearDropMarks(); d.ghost?.remove(); d.src.classList.remove('lifting');
    if (!d.moved) { if (e.type === 'pointerup') d.onTap?.(); return; }
    const t = d.target, cols = state.o.cols, k = d.payload.kind;
    if (k && KIND[k].tool) {
      if (t?.slot) return setSlot(t.slot, k);
      if (t?.lockOn) { cols[t.lockOn.col][t.lockOn.i].lock = true; state.sel = t.lockOn; return refresh('cards'); }
      return;
    }
    if (!t) {
      const outside = !document.elementFromPoint(e.clientX, e.clientY)?.closest('.board');
      if (d.payload.from && outside) { cols[d.payload.from.col].splice(d.payload.from.i, 1); state.sel = null; refresh('cards'); }
      return;
    }
    let part, idx = t.idx;
    if (d.payload.from) {
      const { col, i } = d.payload.from;
      part = cols[col].splice(i, 1)[0];
      if (col === t.col && i < idx) idx--;
    } else part = B(k);
    cols[t.col].splice(idx, 0, part);
    state.active = t.col; state.sel = { col: t.col, i: idx };
    if (part.k === 'hidden') state.view = 'xray'; else if (state.view === 'closed') state.view = 'open';
    refresh('cards');
  }
  /** Tap a palette part: add it to the highlighted column. */
  function tapPart(k) {
    if (KIND[k].tool) { state.msg = k === 'lock' ? 'Drag the lock onto a drawer or locker.' : `Drag the ${KIND[k].name.toLowerCase()} onto the door (Top, Middle or Bottom).`; return refresh('cards'); }
    const spec = columns().find((c) => c.key === state.active) || columns()[0];
    const target = spec.accepts.includes(k) && state.o.cols[spec.key].length < spec.max ? spec : columns().find((c) => c.accepts.includes(k) && state.o.cols[c.key].length < c.max);
    if (!target) { state.msg = 'No space for that part. Remove something first.'; return refresh('cards'); }
    state.o.cols[target.key].push(B(k)); state.active = target.key; state.msg = '';
    state.sel = { col: target.key, i: state.o.cols[target.key].length - 1 };
    if (k === 'hidden') state.view = 'xray'; else if (state.view === 'closed') state.view = 'open';
    refresh('cards');
  }

  // ---------------- controls ----------------
  function btn(parent, label, pressed, onClick, cls = 'opt') { const b = el('button', cls, parent); b.type = 'button'; b.innerHTML = label; if (pressed !== null) b.setAttribute('aria-pressed', String(pressed)); b.onclick = onClick; return b; }
  function highlight(part, on) { model.querySelectorAll(`[data-part="${part}"]`).forEach((n) => n.classList.toggle('part-hl', on)); }
  function card(title, opts = {}) {
    const c = el('div', 'card', $('cards'));
    c.innerHTML = `<h2><b>${card.no++}</b> ${title}${opts.secret ? '<span class="tag">Hidden</span>' : ''}</h2>`;
    return c;
  }
  function seg(parent, label, value, opts, onPick) {
    const row = el('div', 'row', parent); el('span', '', row).textContent = label;
    const s = el('div', 'seg', row); s.setAttribute('role', 'group'); s.setAttribute('aria-label', label);
    for (const [v, l] of opts) btn(s, l, value === v, () => onPick(v));
  }
  function stepper(parent, label, value, min, max, onSet, unit = '') {
    const row = el('div', 'row', parent); el('span', '', row).textContent = label;
    const s = el('div', 'stepper', row);
    btn(s, '−', null, () => onSet(Math.max(min, value - 1)), '').setAttribute('aria-label', 'Less ' + label);
    el('span', '', s).textContent = value + unit;
    btn(s, '+', null, () => onSet(Math.min(max, value + 1)), '').setAttribute('aria-label', 'More ' + label);
  }
  function check(parent, label, note, value, onSet) {
    const row = el('label', 'check', parent);
    row.innerHTML = `<input type="checkbox" ${value ? 'checked' : ''}><span class="t">${label}<small>${note}</small></span>`;
    row.querySelector('input').onchange = (e) => onSet(e.target.checked);
  }
  const pick = (k) => (v) => { state.o[k] = v; refresh('cards'); };
  const tick = (k, xray) => (v) => { state.o[k] = v; if (v && xray) state.view = 'xray'; refresh('cards'); };
  const lockSeg = (c, label = 'Lock type') => seg(c, label, state.lock, TYPES[state.type].locks.map((k) => [k, LOCK_NAMES[k]]), (v) => { state.lock = v; refresh('cards'); });
  const inch = (n) => `${Math.round(n)}″`;

  /** Edit panel for the tapped block: size, lock, hidden bottom, move/remove. */
  function renderInspector(c) {
    const sel = state.sel, list = sel && state.o.cols[sel.col], b = list && list[sel.i];
    const spec = sel && columns().find((s) => s.key === sel.col);
    if (!b || !spec) { state.sel = null; el('p', 'tip', c).innerHTML = '👆 <b>Tap any block</b> to choose its size, add a lock, or add a hidden bottom.'; return; }
    const box = el('div', 'insp', c), kd = KIND[b.k];
    const total = colHeight(sel.col), hs = heights(list, total);
    const head = el('div', 'insp-h', box);
    head.innerHTML = `${svg(b.k)}<div><b>${kd.name}</b><small>${spec.label} · ${sel.i + 1} from top${spec.noSize || kd.fixed ? '' : ` · ${inch(hs[sel.i])} high`}</small></div>`;
    btn(head, 'Done', null, () => { state.sel = null; refresh('cards'); }, 'insp-done');
    if (!spec.noSize && !kd.fixed) {
      const pre = presets(b.k), cur = !b.h ? 'auto' : ['s', 'm', 'l'][pre.indexOf(b.h)] || 'custom';
      seg(box, b.k === 'shelf' ? 'Space height' : 'Size', cur, [['auto', 'Auto'], ['s', `Small ${pre[0]}″`], ['m', `Medium ${pre[1]}″`], ['l', `Large ${pre[2]}″`]],
        (v) => { b.h = v === 'auto' ? 0 : pre['sml'.indexOf(v)]; refresh('cards'); });
      stepper(box, 'Exact height', Math.round(hs[sel.i]), 2, Math.floor(total), (v) => { b.h = v; refresh('cards'); }, '″');
      const used = list.reduce((a, x) => a + (x.h || 0), 0);
      el('p', 'note', box).innerHTML = `Inside height is <b>${inch(total)}</b>. Parts set to <b>Auto</b> share the space that is left${used ? ` (${inch(Math.max(0, total - used))})` : ''}.`;
      if (hs.scaled) el('p', 'warn', box).textContent = 'The sizes you chose do not add up to the inside height, so they were adjusted to fit. Set one part to Auto to fill the gap exactly.';
    }
    if (kd.lockable) seg(box, 'Lock', b.lock ? 'yes' : 'no', [['no', 'No lock'], ['yes', `With ${LOCK_NAMES[state.lock].toLowerCase()}`]], (v) => { b.lock = v === 'yes'; refresh('cards'); });
    if ((kd.lock && !kd.tool) || b.k === 'kit') seg(box, 'Door', b.door || 'auto', [['auto', 'Follows Open / Closed'], ['open', 'Always open'], ['closed', 'Always closed']], (v) => { b.door = v === 'auto' ? undefined : v; refresh('cards'); });
    if (kd.secretable) check(box, 'Hidden compartment in the bottom', 'A secret tray under the locker floor. Glows gold in X-ray.', b.secret, (v) => { b.secret = v; if (v) state.view = 'xray'; refresh('cards'); });
    const acts = el('div', 'insp-acts', box);
    const mv = (j) => { [list[sel.i], list[j]] = [list[j], list[sel.i]]; state.sel = { col: sel.col, i: j }; refresh('cards'); };
    btn(acts, '↑ Move up', null, () => mv(sel.i - 1), 'opt').disabled = sel.i === 0;
    btn(acts, '↓ Move down', null, () => mv(sel.i + 1), 'opt').disabled = sel.i === list.length - 1;
    btn(acts, '✕ Remove', null, () => { list.splice(sel.i, 1); state.sel = null; refresh('cards'); }, 'opt danger');
  }

  /** The drag-and-drop board: palette + front-view columns (+ door positions for the safe). */
  function renderBoard(c) {
    const T = TYPES[state.type], o = state.o, cols = columns();
    if (!cols.some((s) => s.key === state.active)) state.active = cols[0].key;
    const steps = el('ol', 'steps', c);
    steps.innerHTML = '<li><b>Drag</b> a part onto the board</li><li><b>Tap</b> a block to set its size or lock</li><li><b>Send</b> the design on WhatsApp</li>';
    const pal = el('div', 'palette', c); pal.setAttribute('aria-label', 'Parts');
    for (const k of T.palette) {
      const chip = el('button', 'pchip' + (KIND[k].tool ? ' tool' : '') + (k === 'hidden' ? ' secret' : ''), pal);
      chip.type = 'button'; chip.innerHTML = svg(k) + `<span>${KIND[k].name}</span>`;
      chip.addEventListener('pointerdown', (e) => startDrag(e, { kind: k }, chip.innerHTML, () => tapPart(k)));
      chip.addEventListener('click', (e) => { if (e.detail === 0) tapPart(k); });
    }
    if (state.msg) el('p', 'warn', c).textContent = state.msg;
    const board = el('div', 'board', c);
    if (state.type === 'safe') {
      const dc = el('div', 'bcol door-col', board);
      el('div', 'bhead static', dc).textContent = 'Door';
      const slots = el('div', 'slots', dc); slots.style.setProperty('--door', state.colour[1]);
      for (const [s, name] of POS) {
        const v = o.slots[s], lk = isLock(v);
        const slot = el('div', 'slot s-' + (lk ? 'lock' : v), slots); slot.dataset.slot = s;
        slot.innerHTML = v === 'empty' ? `<small>${name}<br>empty</small>` : `${svg(v)}<small>${lk ? KIND[v].name : 'Lever'}</small>`;
        if (lk) { const x = btn(slot, '✕', null, () => setSlot(s, 'empty'), 'slot-x'); x.setAttribute('aria-label', `Remove ${name.toLowerCase()} lock`); }
        if (v === 'lever') slot.addEventListener('pointerdown', (e) => startDrag(e, { kind: 'lever' }, svg('lever') + 'Lever', null));
      }
    }
    for (const spec of cols) {
      const col = el('div', 'bcol', board);
      const head = btn(col, spec.label, spec.key === state.active, () => { state.active = spec.key; refresh('cards'); }, 'bhead');
      head.title = 'Tapped parts are added here';
      const st = el('div', 'bstack', col); st.dataset.col = spec.key;
      if (spec.noSize) st.classList.add('short');
      const list = o.cols[spec.key], hs = heights(list, colHeight(spec.key));
      if (!list.length) el('div', 'empty', st).textContent = spec.empty || 'Drop parts here';
      list.forEach((b, i) => {
        const part = `sec-${spec.key}-${i}`, kd = KIND[b.k], selected = state.sel && state.sel.col === spec.key && state.sel.i === i;
        const blk = el('div', `blk k-${b.k}${selected ? ' sel' : ''}`, st); blk.tabIndex = 0;
        blk.style.flexGrow = spec.noSize ? 1 : hs[i]; blk.dataset.col = spec.key; blk.dataset.i = i;
        if (kd.lockable) blk.dataset.lockable = '1';
        blk.setAttribute('aria-label', `${kd.name}${spec.noSize ? '' : ', ' + inch(hs[i])}${b.lock ? ', with lock' : ''}${b.secret ? ', hidden bottom' : ''}. Enter to edit, arrow keys move, Delete removes.`);
        blk.innerHTML = svg(b.k) + `<span class="bn">${kd.name}</span>` + (spec.noSize || kd.fixed ? '' : `<span class="bh">${inch(hs[i])}</span>`);
        if (b.lock) el('span', 'blk-badge', blk).innerHTML = svg('lock');
        if (b.secret) el('span', 'blk-secret', blk);
        const x = btn(blk, '✕', null, () => { list.splice(i, 1); state.sel = null; refresh('cards'); }, 'blk-x'); x.setAttribute('aria-label', 'Remove ' + kd.name);
        const select = () => { state.sel = { col: spec.key, i }; state.active = spec.key; refresh('cards'); };
        blk.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; startDrag(e, { from: { col: spec.key, i } }, svg(b.k) + kd.name, select); });
        blk.onmouseenter = () => highlight(part, true); blk.onmouseleave = () => { if (!selected) highlight(part, false); };
        blk.onkeydown = (e) => {
          const mv = (j) => { [list[i], list[j]] = [list[j], list[i]]; state.sel = { col: spec.key, i: j }; refresh('cards'); document.querySelector(`.blk[data-col="${spec.key}"][data-i="${j}"]`)?.focus(); };
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); }
          else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); mv(i - 1); }
          else if (e.key === 'ArrowDown' && i < list.length - 1) { e.preventDefault(); mv(i + 1); }
          else if (e.key === 'Delete' || e.key === 'Backspace') { list.splice(i, 1); state.sel = null; refresh('cards'); }
        };
      });
      el('div', 'ins', st);
    }
    renderInspector(c);
  }

  function renderCards() {
    const o = state.o; $('cards').innerHTML = ''; card.no = 3;
    const cb = card('Build it: drag & drop');
    if (state.type === 'lockers') stepper(cb, 'Columns', o.ncols, 1, 6, (v) => { for (let i = o.ncols; i < v; i++) o.cols['c' + i] ||= fill(4, 'locker'); o.ncols = v; state.sel = null; refresh('cards'); });
    if (isAlm()) seg(cb, 'Middle partition', o.partition ? 'yes' : 'no', [['yes', 'Yes, 2 sides'], ['no', 'No, one space']], (v) => { o.partition = v === 'yes'; if (o.partition) o.doors = 2; state.sel = null; refresh('cards'); });
    if (state.type === 'safe') {
      const p = el('p', 'note', cb);
      p.innerHTML = state.h > SAFE_LOCK_LIMIT ? `Over ${SAFE_LOCK_LIMIT}″ tall: <b>2 locks + 1 lever</b>. Mix lock types as you like.` : `${SAFE_LOCK_LIMIT}″ or shorter: <b>1 lock + 1 lever</b>.`;
    }
    renderBoard(cb);

    if (state.type === 'safe') {
      const c = card('Door: locks & lever');
      el('p', 'note', c).textContent = 'Choose what goes in each place on the door. Each lock can be a different type.';
      for (const [s, name] of POS) seg(c, name, o.slots[s], [['key', 'Key lock'], ['dial', 'Combination'], ['digital', 'Digital'], ['hybrid', 'Hybrid'], ['lever', 'Lever'], ['empty', 'None']], (v) => setSlot(s, v));
      const d = card('Door build');
      seg(d, 'Hinges on', o.hinge, [['right', 'Right'], ['left', 'Left']], pick('hinge'));
      stepper(d, 'Locking bolts', o.bolts, 2, 6, pick('bolts'));
      check(d, 'Pull handle', 'Vertical bar on the opening side', o.pull, tick('pull'));
      check(d, 'Name plate', 'Small plate at the top of the door', o.crest, tick('crest'));
      check(d, 'Jewellery tray', 'Velvet-lined tray at the bottom', o.tray, tick('tray'));
      check(d, 'False back panel', 'Secret slot behind the back wall', o.falseBack, tick('falseBack', true));
      lockSeg(d, 'Inner locks');
    }
    if (isAlm()) {
      const c = card('Doors & handle');
      if (!o.partition) seg(c, 'Doors', o.doors, [[1, 'Single'], [2, 'Double']], pick('doors'));
      if (o.doors === 1) seg(c, 'Hinges on', o.hinge, [['left', 'Left'], ['right', 'Right']], pick('hinge'));
      if (state.type !== 'fireAlmirah') seg(c, 'Handle', o.handle, [['lever', 'Lever'], ['bar', 'Bar'], ['recessed', 'Recessed']], pick('handle'));
      seg(c, 'Handle height', o.handlePos, [['upper', 'Upper'], ['middle', 'Middle'], ['lower', 'Lower']], pick('handlePos'));
      if (state.type === 'fireAlmirah') {
        // Two lock slots on the door, chosen from the safe's lock set.
        seg(c, 'Lock', o.slots.top, [['key', 'Key lock'], ['lever', 'Lever'], ['dial', 'Combination'], ['digital', 'Digital'], ['hybrid', 'Hybrid']], (v) => { o.slots.top = v; o.slots.bottom = 'empty'; refresh('cards'); });
        check(c, 'Pull bar', 'Pull handle on the door', o.pull, tick('pull'));
      } else lockSeg(c);
      check(c, 'Mirror inside door', 'Full-length mirror on the inner side', o.mirror, tick('mirror'));
    }
    if (isCab()) {
      const c = card('Drawer fronts & locks');
      seg(c, 'Handle', o.handle, [['oval', 'Oval pull'], ['bar', 'Bar'], ['recessed', 'Recessed']], pick('handle'));
      seg(c, 'Lock system', o.central ? 'central' : 'each', [['each', 'Separate lock per drawer'], ['central', 'One lock for all']], (v) => { o.central = v === 'central'; refresh('cards'); });
      if (!o.central) seg(c, 'Lock place', o.lockPlace, [['above', 'Above handle'], ['corner', 'Top corner']], pick('lockPlace'));
      lockSeg(c);
      if (state.lock === 'key') check(c, 'Show keys', 'Keys in the locks', o.keys, tick('keys'));
      check(c, 'Label holders', 'Card slot on each drawer front', o.labels, tick('labels'));
    }
    if (state.type === 'lockers') {
      const c = card('Each locker');
      lockSeg(c);
      check(c, 'Shelf inside each locker', 'Upper shelf for small items', o.shelfInside, tick('shelfInside'));
      check(c, 'Air vents', 'Slots at the top of each door', o.vents, tick('vents'));
      check(c, 'Number plates', '01, 02, 03… on every door', o.plates, tick('plates'));
    }
    if (state.type === 'table') {
      const c = card('Top, legs & extras');
      seg(c, 'Table top', o.top, [['wood', 'Wood finish'], ['steel', 'Same as body'], ['shelf', 'Raxene']], pick('top'));
      seg(c, 'Legs', o.legs, [['panel', 'Steel panels'], ['metal', 'Square legs']], pick('legs'));
      lockSeg(c);
      check(c, 'Front modesty panel', 'Hides legs from the visitor side', o.modesty, tick('modesty'));
      if (o.modesty) check(c, 'Shelf on modesty panel', 'Board along the bottom of the modesty panel', !!o.modestyShelf, tick('modestyShelf'));
      check(c, 'Cable hole', 'Round grommet for wires', o.cable, tick('cable'));
    }
    const cc = card('Colour');
    const sws = el('div', 'swatches', cc);
    for (const col of COLOURS) btn(sws, `<span class="sw-dot" style="background:${col[1]}"></span><span>${col[0]}</span>`, col === state.colour, () => { state.colour = col; refresh('cards'); }, 'swn');
  }

  function renderTop() {
    const T = TYPES[state.type];
    const types = $('types'); types.innerHTML = '';
    for (const [k, t] of Object.entries(TYPES)) btn(types, `${t.label}<small>${t.note}</small>`, k === state.type, () => selectType(k));
    const sizes = $('sizes'); sizes.innerHTML = '';
    for (const [k, name] of [['h', 'Height'], ['w', 'Width'], ['d', 'Depth']]) {
      const [mn, mx] = T.size[k];
      const row = el('label', 'slider', sizes); row.innerHTML = `${name} <input type="range" min="${mn}" max="${mx}" step="1" value="${state[k]}"><output>${state[k]}″</output>`;
      const input = row.querySelector('input'), out = row.querySelector('output');
      input.oninput = () => {
        const prev = state[k]; state[k] = +input.value; out.textContent = state[k] + '″';
        if (k === 'h' && state.type === 'safe' && (prev > SAFE_LOCK_LIMIT) !== (state.h > SAFE_LOCK_LIMIT)) { fitSafeLocks(prev); state.msg = ''; }
        refresh(k === 'h' ? 'cards' : false);
      };
    }
  }

  function describe() {
    const o = state.o, T = TYPES[state.type], L = [];
    L.push(['Item', T.label], ['Outer size', `${state.h}″ H × ${state.w}″ W × ${state.d}″ D`]);
    if (state.type === 'safe') {
      L.push(['Door (top → bottom)', POS.map(([s, n]) => `${n}: ${o.slots[s] === 'empty' ? '—' : o.slots[s] === 'lever' ? 'Lever' : LOCK_NAMES[o.slots[s]]}`).join(', ')]);
      L.push(['Door', `Hinges on ${o.hinge}, ${o.bolts} locking bolts${o.pull ? ', pull handle' : ''}`]);
    } else if (isAlm()) {
      L.push(['Doors', o.doors === 1 ? `Single, hinges on ${o.hinge}` : 'Double'], ['Handle', `${{ lever: 'Lever handle', bar: 'Bar', recessed: 'Recessed' }[o.handle]}, ${o.handlePos} height, ${LOCK_NAMES[state.lock].toLowerCase()}`]);
      if (o.mirror) L.push(['Mirror', 'Inside door']);
    } else if (isCab()) {
      L.push(['Locks', o.central ? `One ${LOCK_NAMES[state.lock].toLowerCase()} locks all drawers` : `Separate ${LOCK_NAMES[state.lock].toLowerCase()}s on the marked drawers`], ['Handles', { oval: 'Oval pulls', bar: 'Bar handles', recessed: 'Recessed' }[o.handle]]);
    } else if (state.type === 'lockers') {
      L.push(['Lock', LOCK_NAMES[state.lock]], ['Each locker', [o.shelfInside && 'shelf', o.vents && 'vents', o.plates && 'number plate'].filter(Boolean).join(', ') || 'plain']);
    } else {
      L.push(['Top', { wood: 'Wood finish', steel: 'Same as body', black: 'Black' }[o.top]], ['Legs', o.legs === 'panel' ? 'Steel panels' : 'Square legs'], ['Lock', LOCK_NAMES[state.lock]]);
      L.push(['Extras', [o.modesty && 'modesty panel', o.cable && 'cable hole'].filter(Boolean).join(', ') || 'none']);
    }
    if (state.type !== 'safe' && state.type !== 'lockers' && state.type !== 'table' && state.type !== 'cabinet') { /* lock type already listed */ }
    for (const spec of columns()) {
      const list = o.cols[spec.key], hs = heights(list, colHeight(spec.key));
      const text = list.map((b, i) => `${KIND[b.k].name}${spec.noSize || KIND[b.k].fixed ? '' : ' ' + inch(hs[i])}${b.lock ? ' + lock' : ''}${b.secret ? ' + hidden bottom' : ''}`).join(' / ');
      L.push([`${spec.label} (top → bottom)`, list.length ? text : (spec.empty || 'Empty')]);
    }
    const extra = [o.falseBack && 'false back panel', o.tray && 'jewellery tray'].filter(Boolean);
    if (extra.length) L.push(['Extras inside', extra.join(', ')]);
    L.push(['Colour', state.colour[0]]);
    return L;
  }

  function refresh(mode = true) {
    if (mode === true) renderTop();
    if (mode) renderCards();
    build();
    const T = TYPES[state.type];
    $('chipType').textContent = T.label;
    $('chipLock').textContent = state.type === 'safe' ? Object.values(state.o.slots).filter(isLock).map((v) => KIND[v].name).concat('Lever').join(' + ') : LOCK_NAMES[state.lock];
    $('chipDims').textContent = `${state.h}″ × ${state.w}″ × ${state.d}″`;
    const list = describe();
    $('details').innerHTML = list.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    schedulePreview();
    cfg.onChange?.({ type: state.type, h: state.h, w: state.w, d: state.d, lock: state.lock, colour: state.colour[0], o: state.o }, list);
  }

  // ---------------- design drawing (PNG sent with the quote request) ----------------
  const FONT = '"Segoe UI", Roboto, Arial, sans-serif';
  const FILL = { drawer: '#EDE5D1', drawers2: '#EDE5D1', deep: '#EDE5D1', shallow: '#EDE5D1', locker: '#D5E2D9', lockers2: '#D5E2D9', big: '#D5E2D9', hidden: '#FBE9BE', cubby: '#FFFFFF', keyboard: '#4A504D' };
  const INK = '#1D2A21', MUTED = '#5B6B60';
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  /** Centre 1–2 lines of text inside a box, shrinking to fit; skips the 2nd line if there is no room. */
  function fitLines(ctx, lines, cx, cy, w, h, color = INK, max = 24) {
    lines = lines.filter(Boolean);
    const widest = (sz, ls) => { ctx.font = `700 ${sz}px ${FONT}`; return Math.max(...ls.map((l) => ctx.measureText(l).width)); };
    let use = lines, size = Math.min(max, h / (use.length * 1.3));
    while (size > 11 && widest(size, use) > w - 10) size -= 1;
    if (size <= 11 && use.length > 1) { use = [lines[0]]; size = Math.min(max, h / 1.3); while (size > 10 && widest(size, use) > w - 8) size -= 1; }
    if (size < 10 || widest(size, use) > w - 6) return;
    ctx.font = `700 ${size}px ${FONT}`; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lh = size * 1.25, top = cy - ((use.length - 1) * lh) / 2;
    use.forEach((l, i) => ctx.fillText(l, cx, top + i * lh));
  }
  function hatch(ctx, x, y, w, h) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.strokeStyle = 'rgba(200,150,62,.5)'; ctx.lineWidth = 2;
    for (let i = -h; i < w; i += 11) { ctx.beginPath(); ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); ctx.stroke(); }
    ctx.restore();
  }
  function blockFig(ctx, b, x, y, w, h, inches, showSize = true) {
    const k = b.k, kd = KIND[k];
    const extra = [showSize && !kd.fixed ? `${Math.round(inches)}″` : '', b.lock ? 'with lock' : '', b.secret ? 'hidden bottom' : ''].filter(Boolean).join(' · ');
    if (k === 'shelf' || k === 'rod') {
      ctx.fillStyle = '#8F9A93'; ctx.fillRect(x - 4, y + h + 2, w + 8, 5);
      if (k === 'rod') {
        ctx.strokeStyle = '#7D8682'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 6, y + 16); ctx.lineTo(x + w - 6, y + 16); ctx.stroke();
        ctx.lineWidth = 2; for (let i = 1; i < 5; i++) { const hx = x + (w * i) / 5; ctx.beginPath(); ctx.moveTo(hx, y + 16); ctx.lineTo(hx, y + 26); ctx.lineTo(hx - 16, y + 40); ctx.lineTo(hx + 16, y + 40); ctx.lineTo(hx, y + 26); ctx.stroke(); }
      }
      fitLines(ctx, [kd.name, extra], x + w / 2, y + h / 2 + (k === 'rod' ? 14 : 0), w, h, MUTED, 22);
      return;
    }
    const n = k.endsWith('2') ? 2 : 1, g = 6, cw = (w - g * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const bx = x + i * (cw + g);
      rr(ctx, bx, y, cw, h, 6); ctx.fillStyle = FILL[k]; ctx.fill();
      if (k === 'hidden') { hatch(ctx, bx, y, cw, h); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#C8963E'; } else ctx.strokeStyle = '#7D877F';
      ctx.lineWidth = 2; rr(ctx, bx, y, cw, h, 6); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#2B2F2D';
      if (/drawer|deep|shallow/.test(k) && h > 54) ctx.fillRect(bx + cw / 2 - Math.min(30, cw * .15), y + h - 12, Math.min(60, cw * .3), 4);
      if (/locker|big/.test(k)) ctx.fillRect(bx + cw - 14, y + h / 2 - Math.min(16, h * .2), 5, Math.min(32, h * .4));
    }
    if (b.secret) { ctx.fillStyle = '#E3B35A'; ctx.fillRect(x + 2, y + h - 8, w - 4, 6); }
    fitLines(ctx, [kd.name, extra], x + w / 2, y + h / 2 - (b.secret ? 3 : 0), w - 20, h - 10, k === 'keyboard' ? '#fff' : INK, 24);
  }
  /** Arrow-style overall size marks. */
  function dims(ctx, x, y, w, h) {
    ctx.strokeStyle = MUTED; ctx.fillStyle = MUTED; ctx.lineWidth = 1.5;
    const line = (a, b, c, d) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
    line(x, y - 22, x + w, y - 22); line(x, y - 30, x, y - 14); line(x + w, y - 30, x + w, y - 14);
    line(x - 22, y, x - 22, y + h); line(x - 30, y, x - 14, y); line(x - 30, y + h, x - 14, y + h);
    ctx.font = `700 19px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    const tw = `${state.w}″ wide`; ctx.fillStyle = '#fff'; ctx.fillRect(x + w / 2 - ctx.measureText(tw).width / 2 - 6, y - 34, ctx.measureText(tw).width + 12, 24);
    ctx.fillStyle = MUTED; ctx.fillText(tw, x + w / 2, y - 12);
    ctx.save(); ctx.translate(x - 22, y + h / 2); ctx.rotate(-Math.PI / 2); const th = `${state.h}″ high`;
    ctx.fillStyle = '#fff'; ctx.fillRect(-ctx.measureText(th).width / 2 - 6, -12, ctx.measureText(th).width + 12, 24);
    ctx.fillStyle = MUTED; ctx.textBaseline = 'middle'; ctx.fillText(th, 0, 0); ctx.restore();
  }
  function fitFrame(x0, y0, fw, fh) { const s = Math.min((fw - 40) / state.w, (fh - 52) / state.h); const w = state.w * s, h = state.h * s; return { s, w, h, x: x0 + 20 + (fw - 40 - w) / 2, y: y0 + 46 + (fh - 52 - h) / 2 }; }
  function carcass(ctx, f, P) {
    ctx.fillStyle = state.colour[1]; rr(ctx, f.x, f.y, f.w, f.h - P, 4); ctx.fill();
    ctx.fillStyle = shade(state.colour[1], -.25); ctx.fillRect(f.x + 4, f.y + f.h - P, f.w - 8, P);
    ctx.strokeStyle = shade(state.colour[1], -.45); ctx.lineWidth = 2.5; rr(ctx, f.x, f.y, f.w, f.h - P, 4); ctx.stroke();
  }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v + (amt < 0 ? v * amt : (255 - v) * amt))));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }
  function insideFig(ctx, x0, y0, fw, fh) {
    const T = TYPES[state.type], o = state.o, f = fitFrame(x0, y0, fw, fh), P = T.plinth * f.s, t = Math.max(4, T.wall * f.s);
    carcass(ctx, f, P);
    const ix = f.x + t, iy = f.y + t, iw = f.w - 2 * t, ih = f.h - P - 2 * t;
    ctx.fillStyle = '#F7F8F7'; ctx.fillRect(ix, iy, iw, ih);
    const cols = columns(), cw = iw / cols.length;
    cols.forEach((spec, ci) => {
      const cx = ix + ci * cw, list = o.cols[spec.key], ch = colHeight(spec.key), hs = heights(list, ch);
      if (ci > 0) { ctx.fillStyle = shade(state.colour[1], -.2); ctx.fillRect(cx - 3, iy, 6, ih); }
      if (!list.length) fitLines(ctx, ['Empty'], cx + cw / 2, iy + ih / 2, cw, 40, MUTED, 20);
      let yy = iy;
      list.forEach((b, i) => { const hh = (hs[i] * ih) / ch; blockFig(ctx, b, cx + 7, yy + 5, cw - 14, hh - 10, hs[i]); yy += hh; });
    });
    dims(ctx, f.x, f.y, f.w, f.h);
  }
  function lockFig(ctx, v, x, y, r) {
    ctx.lineWidth = 2;
    if (v === 'key') { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(x, y, r * .75, 0, 7); ctx.fill(); ctx.fillStyle = '#777'; ctx.fillRect(x - 2, y - r * .3, 4, r * .6); }
    if (v === 'dial' || v === 'hybrid') { ctx.fillStyle = '#D9D9D9'; ctx.strokeStyle = '#555'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#333'; for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * r * .92, y - Math.cos(a) * r * .92); ctx.lineTo(x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78); ctx.stroke(); } ctx.fillStyle = '#0B0B0B'; ctx.beginPath(); ctx.arc(x, y, r * .5, 0, 7); ctx.fill(); }
    if (v === 'digital') { ctx.fillStyle = '#D9D9D9'; ctx.strokeStyle = '#555'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; rr(ctx, x - r * .45, y - r * .62, r * .95, r * 1.24, 4); ctx.fill(); ctx.fillStyle = '#ddd'; for (let i = 0; i < 12; i++) ctx.fillRect(x - r * .33 + (i % 3) * r * .3, y - r * .5 + Math.floor(i / 3) * r * .29, r * .16, r * .14); }
    if (v === 'lever') { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(x, y, r * .65, 0, 7); ctx.fill(); rr(ctx, x - r * .2, y, r * .4, r * 1.7, 5); ctx.fill(); }
  }
  function safeFrontFig(ctx, x0, y0, fw, fh) {
    const o = state.o, f = fitFrame(x0, y0, fw, fh), P = TYPES.safe.plinth * f.s;
    carcass(ctx, f, P);
    const dx = f.x + 8, dy = f.y + 8, dw = f.w - 16, dh = f.h - P - 16;
    ctx.fillStyle = shade(state.colour[1], .08); rr(ctx, dx, dy, dw, dh, 4); ctx.fill(); ctx.strokeStyle = shade(state.colour[1], -.35); ctx.lineWidth = 2; ctx.stroke();
    const small = state.h <= SAFE_LOCK_LIMIT, ys = small ? { top: .27, middle: .53, bottom: .77 } : { top: .23, middle: .47, bottom: .73 };
    const cx = dx + dw * (o.hinge === 'right' ? .46 : .54), r = Math.min(dw, dh) * .075;
    ctx.fillStyle = '#2B2F2D';
    if (o.pull) rr(ctx, o.hinge === 'right' ? dx + dw * .07 : dx + dw * .93 - 8, dy + dh * .33, 8, dh * .3, 4), ctx.fill();
    for (const k of [.15, .8]) { ctx.fillStyle = shade(state.colour[1], -.3); ctx.fillRect(o.hinge === 'right' ? f.x + f.w - 4 : f.x - 6, f.y + (f.h - P) * k, 10, (f.h - P) * .12); }
    for (const [s] of POS) {
      const v = o.slots[s]; if (v === 'empty') continue;
      const py = dy + dh * ys[s] - (v === 'lever' ? r * .3 : 0);
      lockFig(ctx, v, cx, py, r);
      ctx.font = `700 18px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = o.hinge === 'right' ? 'left' : 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(v === 'lever' ? 'Lever' : LOCK_NAMES[v], cx + (o.hinge === 'right' ? 1 : -1) * r * 1.4, dy + dh * ys[s]);
    }
    dims(ctx, f.x, f.y, f.w, f.h);
  }
  function almirahFrontFig(ctx, x0, y0, fw, fh) {
    const o = state.o, f = fitFrame(x0, y0, fw, fh), P = TYPES[state.type].plinth * f.s;
    carcass(ctx, f, P);
    const dy = f.y + 4, dh = f.h - P - 8, doors = o.doors === 2 ? [[f.x + 4, f.w / 2 - 6], [f.x + f.w / 2 + 2, f.w / 2 - 6]] : [[f.x + 4, f.w - 8]];
    doors.forEach(([x, w]) => { ctx.fillStyle = shade(state.colour[1], .06); rr(ctx, x, dy, w, dh, 3); ctx.fill(); ctx.strokeStyle = shade(state.colour[1], -.35); ctx.lineWidth = 2; ctx.stroke(); });
    const hy = dy + dh * { upper: .4, middle: .5, lower: .58 }[o.handlePos];
    const hx = o.doors === 2 ? f.x + f.w / 2 + 16 : (o.hinge === 'left' ? f.x + f.w - 22 : f.x + 22);
    ctx.fillStyle = '#6F7471'; ctx.beginPath(); ctx.arc(hx, hy, 11, 0, 7); ctx.fill();
    if (o.handle === 'lever') { rr(ctx, hx, hy - 5, 70, 10, 5); ctx.fill(); } else { rr(ctx, hx - 5, hy - 45, 10, 90, 5); ctx.fill(); }
    lockFig(ctx, state.lock, hx, hy + (o.handle === 'lever' ? 42 : 72), 17);
    ctx.font = `700 18px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(`${{ lever: 'Lever handle', bar: 'Bar handle', recessed: 'Recessed handle' }[o.handle]} + ${LOCK_NAMES[state.lock].toLowerCase()}`, f.x + f.w / 2, f.y + f.h + 12);
    dims(ctx, f.x, f.y, f.w, f.h);
  }
  function tableFig(ctx, x0, y0, fw, fh) {
    const o = state.o, f = fitFrame(x0, y0, fw, fh), s = f.s, topT = 1.3 * s, legT = 1.2 * s;
    const pw = Math.min(16, state.w * .3) * s, ph = (state.h - 1.3 - 1.5) * s, py = f.y + topT;
    ctx.fillStyle = o.top === 'wood' ? '#8A5A35' : o.top === 'black' ? '#1F2321' : state.colour[1]; rr(ctx, f.x, f.y, f.w, topT, 3); ctx.fill();
    const side = (k) => k === 'left' ? f.x + 4 : f.x + f.w - pw - 4;
    for (const k of ['left', 'right']) {
      const list = o.cols[k];
      if (!list.length) { ctx.fillStyle = o.legs === 'panel' ? state.colour[1] : '#2D302F'; ctx.fillRect(k === 'left' ? f.x + 6 : f.x + f.w - 6 - legT * 1.5, py, legT * 1.5, f.h - topT); continue; }
      const x = side(k); ctx.fillStyle = state.colour[1]; ctx.fillRect(x, py, pw, ph); ctx.strokeStyle = shade(state.colour[1], -.4); ctx.lineWidth = 2; ctx.strokeRect(x, py, pw, ph);
      const ch = colHeight(k), hs = heights(list, ch); let yy = py;
      list.forEach((b, i) => { const hh = (hs[i] * ph) / ch; blockFig(ctx, b, x + 5, yy + 4, pw - 10, hh - 8, hs[i]); yy += hh; });
    }
    const l = o.cols.left.length ? f.x + pw + 10 : f.x + legT * 2 + 10, r = o.cols.right.length ? f.x + f.w - pw - 10 : f.x + f.w - legT * 2 - 10;
    let cy = py + 4;
    for (const b of o.cols.centre) { const hh = b.k === 'keyboard' ? 22 : Math.max(32, 2.6 * s); blockFig(ctx, b, l + (r - l) * .2, cy, (r - l) * .6, hh, 0, false); cy += hh + 8; }
    if (o.modesty) { ctx.strokeStyle = MUTED; ctx.setLineDash([6, 5]); ctx.strokeRect(l, cy + 6, r - l, (f.h - topT) * .4); ctx.setLineDash([]); fitLines(ctx, ['Modesty panel'], (l + r) / 2, cy + 6 + (f.h - topT) * .2, r - l, 30, MUTED, 18); }
    dims(ctx, f.x, f.y, f.w, f.h);
  }

  /** Full A4-style spec sheet: header, drawings, every option, footer. */
  function drawSpec() {
    const W = 1080, pad = 52, L = describe(), T = TYPES[state.type];
    const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
    const keyW = 290, valW = W - pad * 2 - keyW - 30;
    ctx.font = `500 23px ${FONT}`;
    const wrap = (text) => { const out = []; let cur = ''; for (const w of String(text).split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > valW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; };
    const rows = L.map(([k, v]) => ({ k, lines: wrap(v) }));
    const rowsH = rows.reduce((a, r) => a + r.lines.length * 31 + 20, 0);
    const headH = 150, titleH = 90, figH = 680, H = headH + titleH + figH + 70 + rowsH + 130;
    cv.width = W; cv.height = H;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#01411C'; ctx.fillRect(0, 0, W, headH);
    ctx.fillStyle = '#E3C186'; ctx.font = `800 20px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('P A K I S T A N', pad, 58);
    ctx.fillStyle = '#FFFFFF'; ctx.font = `800 40px ${FONT}`; ctx.fillText('IRON SAFE WORKS', pad, 104);
    ctx.textAlign = 'right'; ctx.font = `700 22px ${FONT}`; ctx.fillStyle = '#E3C186'; ctx.fillText('Custom design request', W - pad, 66);
    ctx.fillStyle = '#CFE0D4'; ctx.font = `500 20px ${FONT}`; ctx.fillText(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), W - pad, 100);
    let y = headH + 56;
    ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = `800 36px ${FONT}`; ctx.fillText(T.label, pad, y);
    ctx.font = `600 26px ${FONT}`; ctx.fillStyle = MUTED; ctx.textAlign = 'right';
    ctx.fillText(`${state.h}″ H × ${state.w}″ W × ${state.d}″ D · ${state.colour[0]}`, W - pad, y);
    y += 30;
    ctx.fillStyle = '#F4F7F5'; rr(ctx, pad, y, W - pad * 2, figH, 18); ctx.fill();
    const caption = (t, x, w) => { ctx.font = `800 17px ${FONT}`; ctx.fillStyle = '#86601F'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(t.toUpperCase(), x + w / 2, y + 36); };
    const two = state.type === 'safe' || isAlm();
    if (two) {
      const hw = (W - pad * 2) / 2;
      caption('Front (closed)', pad, hw); caption('Inside layout', pad + hw, hw);
      (state.type === 'safe' ? safeFrontFig : almirahFrontFig)(ctx, pad + 20, y + 40, hw - 30, figH - 70);
      insideFig(ctx, pad + hw + 10, y + 40, hw - 30, figH - 70);
    } else {
      caption('Front view', pad, W - pad * 2);
      (state.type === 'table' ? tableFig : insideFig)(ctx, pad + 60, y + 40, W - pad * 2 - 120, figH - 70);
    }
    y += figH + 58;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = INK; ctx.font = `800 26px ${FONT}`; ctx.fillText('Specification', pad, y); y += 16;
    rows.forEach((r, i) => {
      const rh = r.lines.length * 31 + 20;
      if (i % 2 === 0) { ctx.fillStyle = '#F4F7F5'; ctx.fillRect(pad, y, W - pad * 2, rh); }
      ctx.fillStyle = MUTED; ctx.font = `600 22px ${FONT}`; ctx.fillText(r.k, pad + 16, y + 33);
      ctx.fillStyle = INK; ctx.font = `700 23px ${FONT}`; r.lines.forEach((l, j) => ctx.fillText(l, pad + keyW + 30, y + 33 + j * 31));
      y += rh;
    });
    ctx.fillStyle = '#01411C'; ctx.fillRect(0, H - 86, W, 86);
    ctx.fillStyle = '#FFFFFF'; ctx.font = `700 22px ${FONT}`; ctx.fillText(`WhatsApp ${cfg.whatsappDisplay} · Call ${cfg.phoneDisplay}`, pad, H - 50);
    ctx.fillStyle = '#CFE0D4'; ctx.font = `500 18px ${FONT}`; ctx.fillText("Customer's own design. Final sizes and price are confirmed by the workshop.", pad, H - 22);
    return cv;
  }

  let previewT, previewURL;
  function schedulePreview() {
    clearTimeout(previewT);
    previewT = setTimeout(() => drawSpec().toBlob((blob) => {
      if (!blob) return;
      if (previewURL) URL.revokeObjectURL(previewURL);
      previewURL = URL.createObjectURL(blob); $('specImg').src = previewURL;
    }, 'image/png'), 300);
  }
  const designText = () => `Assalam o Alaikum, I designed this on your website (${cfg.productName ? 'based on ' + cfg.productName : 'custom builder'}). Drawing of my design is attached.\n\n` + describe().map(([k, v]) => `${k}: ${v}`).join('\n');
  const designFile = () => new Promise((res) => drawSpec().toBlob((b) => res(new File([b], `pisw-${state.type}-design.png`, { type: 'image/png' })), 'image/png'));
  function saveFile(file) {
    const a = el('a', '', document.body); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function note(text) { $('sendNote').textContent = text; $('sendNote').classList.add('on'); }
  const designBlob = () => new Promise((res) => drawSpec().toBlob(res, 'image/png'));
  /** Copy the drawing as an image, so it can be pasted straight into a WhatsApp chat. */
  async function copyDrawing() {
    if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') return false;
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': designBlob() })]); return true; }
    catch { return false; }
  }
  const waURL = (text) => `https://wa.me/${cfg.whatsappNumber}?text=` + encodeURIComponent(text);
  /**
   * Phones/tablets: the share menu sends drawing + text to WhatsApp together.
   * Computers: WhatsApp links can only carry text, so the drawing is copied to the
   * clipboard and the customer pastes it (Ctrl+V) into the chat that opens.
   */
  async function sendDesign() {
    const text = designText();
    if (matchMedia('(pointer: coarse)').matches) {
      const file = await designFile();
      if (navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], text }); return; }
        catch (e) { if (e.name === 'AbortError') return; }
      }
    }
    const copied = await copyDrawing();
    if (!copied) saveFile(await designFile());
    window.open(waURL(text), '_blank', 'noopener');
    showPasteHelp(copied);
  }
  function showPasteHelp(copied) {
    const d = $('pasteHelp');
    d.querySelector('.ph-copied').hidden = !copied;
    d.querySelector('.ph-saved').hidden = copied;
    d.showModal();
  }
  $('phAgain').addEventListener('click', async () => { const ok = await copyDrawing(); $('phAgain').textContent = ok ? 'Copied again ✓' : 'Could not copy'; setTimeout(() => ($('phAgain').textContent = 'Copy drawing again'), 2000); });
  $('phClose').addEventListener('click', () => $('pasteHelp').close());
  $('wa').addEventListener('click', sendDesign);
  $('dl').addEventListener('click', async () => { const f = await designFile(); saveFile(f); note(`Saved as "${f.name}".`); });
  function selectType(k) {
    const T = TYPES[k]; state.type = k; state.o = T.opt(); state.lock = T.lock; state.colour = colour(T.colour); state.msg = ''; state.sel = null;
    state.h = T.size.h[2]; state.w = T.size.w[2]; state.d = T.size.d[2]; state.view = 'closed'; state.ry = -30; state.rx = k === 'table' ? -18 : -10;
    state.active = columns()[0].key;
    refresh();
  }
  document.querySelectorAll('[data-view]').forEach((b) => (b.onclick = () => { state.view = b.dataset.view; applyView(); }));

  const stageEl = $('stage'); let rot = null;
  stageEl.addEventListener('pointerdown', (e) => { rot = { x: e.clientX, y: e.clientY, ry: state.ry, rx: state.rx }; stageEl.setPointerCapture(e.pointerId); model.classList.add('dragging'); });
  stageEl.addEventListener('pointermove', (e) => {
    if (!rot) return;
    state.ry = rot.ry + (e.clientX - rot.x) * .45; state.rx = Math.max(-36, Math.min(8, rot.rx - (e.clientY - rot.y) * .2));
    model.style.transform = `rotateX(${state.rx}deg) rotateY(${state.ry}deg)`;
  });
  const endRot = () => { rot = null; model.classList.remove('dragging'); };
  stageEl.addEventListener('pointerup', endRot); stageEl.addEventListener('pointercancel', endRot);
  let rz; const onResize = () => { clearTimeout(rz); rz = setTimeout(build, 150); }; addEventListener('resize', onResize);

  // A product page passes a preset: start from that product's type, size, lock and drawers.
  const P = cfg.preset;
  if (P && TYPES[P.type]) {
    const T = TYPES[P.type];
    for (const k of ['h', 'w', 'd']) {
      const v = P[k];
      if (!v) continue;
      T.size[k] = [Math.min(T.size[k][0], v), Math.max(T.size[k][1], v), v];
    }
    if (P.lock && T.locks.includes(P.lock)) T.lock = P.lock;
    if (P.type === 'safe' && (P.lock === 'digital' || P.lock === 'dial' || P.lock === 'hybrid')) {
      const base = T.opt;
      T.opt = () => ({ ...base(), slots: { top: P.lock, middle: 'lever', bottom: 'key' } });
    }
    if (P.drawers && P.type === 'cabinet') {
      const base = T.opt, n = Math.max(1, Math.min(10, P.drawers));
      T.opt = () => ({ ...base(), cols: { main: fill(n, 'drawer', true) } });
    }
    selectType(P.type);
  } else {
    selectType('safe');
  }

  // A saved design (from the admin panel) restores every choice: size, locks, layout, colour.
  const I = cfg.initial;
  if (I && TYPES[I.type]) {
    const T = TYPES[I.type];
    for (const k of ['h', 'w', 'd']) {
      const v = I[k];
      if (v) T.size[k] = [Math.min(T.size[k][0], v), Math.max(T.size[k][1], v), T.size[k][2]];
    }
    if (state.type !== I.type) selectType(I.type);
    state.h = I.h || state.h; state.w = I.w || state.w; state.d = I.d || state.d;
    if (I.lock && T.locks.includes(I.lock)) state.lock = I.lock;
    state.colour = colour(I.colour) || state.colour;
    if (I.o) state.o = { ...T.opt(), ...I.o };
    state.active = columns()[0].key;
    refresh();
  }


  return () => { removeEventListener('resize', onResize); clearTimeout(rz); clearTimeout(previewT); if (previewURL) URL.revokeObjectURL(previewURL); };
}
