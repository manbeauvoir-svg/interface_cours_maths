/*
  LES MEUBLES DESSINÉS VUS DU DESSUS, pour « Aménage la pièce ».
  Chaque dessin reçoit la largeur l et la profondeur p (en cm) et dessine dans un repère où
  le haut (v = 0) est le DOS du meuble, celui qui va contre le mur.
*/
const Meubles = (() => {
  const R = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const C = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const bois = '#a8784a', boisFonce = '#6d4c33', trait = 'stroke="#3d2b1f" stroke-width="1.5"';
  const D = {
    'Lit'(l, p){
      const n = l >= 120 ? 2 : 1, ow = (l - 20) / n - 6;
      let s = R(0, 0, l, p, '#8b5a2b', `rx="4" ${trait}`) + R(0, 0, l, 9, '#5e3b1c', 'rx="3"') + R(5, 9, l - 10, p - 13, '#f4f1ea', 'rx="4"');
      for(let k = 0; k < n; k++) s += R(10 + k * (ow + 6) + 3, 15, ow, 28, '#ffffff', 'rx="8" stroke="#c9c4b8" stroke-width="1.5"');
      s += R(5, p * .3, l - 10, p * .7 - 4, '#6f9cc4', 'rx="5"') + R(5, p * .3, l - 10, 14, '#9ec0de', 'rx="5"');
      for(let x = 25; x < l - 15; x += 30) s += `<line x1="${x}" y1="${p * .3 + 22}" x2="${x}" y2="${p - 10}" stroke="#5b87ae" stroke-width="1"/>`;
      return s;
    },
    'Chevet'(l, p){ const r = Math.min(l, p) * .3; return R(0, 0, l, p, bois, `rx="3" ${trait}`) + C(l / 2, p / 2, r, '#f6dc8c', 'stroke="#c9a646" stroke-width="2"') + C(l / 2, p / 2, r * .35, '#c9a646'); },
    'Armoire'(l, p){
      let s = R(0, 0, l, p, boisFonce, `rx="2" ${trait}`) + R(3, 3, l - 6, p - 6, '#7d5a3f') + `<line x1="6" y1="${p / 2}" x2="${l - 6}" y2="${p / 2}" stroke="#c8c8c8" stroke-width="2.5"/>`;
      for(let x = 12; x < l - 8; x += 11) s += `<path d="M${x} ${p / 2 - 10} L${x + 3} ${p / 2} L${x} ${p / 2 + 10}" fill="none" stroke="#e8e2d6" stroke-width="2"/>`;
      return s + `<line x1="${l / 2}" y1="${p - 4}" x2="${l / 2}" y2="${p}" stroke="#3d2b1f" stroke-width="2"/>` + R(l / 2 - 8, p - 5, 5, 3, '#d9c27a') + R(l / 2 + 3, p - 5, 5, 3, '#d9c27a');
    },
    'Bureau'(l, p){
      return R(0, 0, l, p, '#c89b6d', `rx="3" ${trait}`) + R(l * .3, 5, l * .4, 7, '#2f3237', 'rx="2"') + R(l * .45, 12, l * .1, 5, '#555')
        + R(l * .3, p * .45, l * .38, p * .22, '#e4e6ea', 'rx="2" stroke="#9aa0a8"') + C(l * .85, p * .35, Math.min(6, p * .12), '#ffffff', 'stroke="#b33" stroke-width="2"')
        + R(l * .07, p * .25, l * .15, p * .45, '#f5f0d8', 'stroke="#c8bf95"');
    },
    'Canapé'(l, p){
      const bras = Math.max(12, l * .08), dos = p * .3, n = l >= 200 ? 3 : 2, cw = (l - 2 * bras) / n;
      let s = R(0, 0, l, p, '#46557a', `rx="8" ${trait}`) + R(bras, 0, l - 2 * bras, dos, '#3a4766', 'rx="6"');
      for(let k = 0; k < n; k++) s += R(bras + k * cw + 2, dos + 2, cw - 4, p - dos - 6, '#6a7ca6', 'rx="6" stroke="#3a4766"');
      return s + R(bras + 8, dos - 14, 22, 18, '#e6b44c', 'rx="4" transform="rotate(-12 ' + (bras + 19) + ' ' + (dos - 5) + ')"') + R(l - bras - 30, dos - 14, 22, 18, '#d97a5b', 'rx="4" transform="rotate(10 ' + (l - bras - 19) + ' ' + (dos - 5) + ')"');
    },
    'Table basse'(l, p){
      return R(0, 0, l, p, '#b8875a', `rx="6" ${trait}`) + R(6, 6, l - 12, p - 12, '#cfe3ea', 'rx="4" opacity=".55"')
        + R(l * .15, p * .3, l * .25, p * .38, '#e65f5c', 'rx="1" transform="rotate(-8 ' + l * .27 + ' ' + p * .5 + ')"')
        + C(l * .72, p * .5, Math.min(l, p) * .18, '#5f9e5a') + C(l * .67, p * .42, Math.min(l, p) * .11, '#77b86f') + C(l * .78, p * .58, Math.min(l, p) * .1, '#4e8a4a');
    },
    'Meuble TV'(l, p){
      return R(0, 0, l, p, '#7a5638', `rx="3" ${trait}`) + R(l * .12, 4, l * .76, 8, '#16181c', 'rx="2"') + R(l * .12, 12, l * .76, 2, '#4a90d9')
        + R(l * .45, 14, l * .1, 6, '#2a2d33') + R(6, p * .5, 10, 10, '#333', 'rx="2"') + R(l - 16, p * .5, 10, 10, '#333', 'rx="2"');
    },
    'Table'(l, p){
      let s = '';
      const chaise = (x, y, haut) => R(x, y, 34, 14, '#8a6a4a', `rx="3" ${trait}`) + R(x, haut ? y : y + 10, 34, 4, '#5e4630');
      [l * .2, l * .58].forEach(x => { s += chaise(x, 0, true) + chaise(x, p - 14, false); });
      s += R(8, 12, l - 16, p - 24, '#c19060', `rx="4" ${trait}`);
      [l * .2, l * .58].forEach(x => { s += C(x + 17, 26, 7, '#fff', 'stroke="#ccc"') + C(x + 17, p - 26, 7, '#fff', 'stroke="#ccc"'); });
      return s + C(l / 2, p / 2, 6, '#e6b44c');
    },
    'Bibliothèque'(l, p){
      let s = R(0, 0, l, p, boisFonce, `rx="2" ${trait}`), x = 4;
      const cols = ['#c0392b', '#2e86c1', '#f1c40f', '#27ae60', '#8e44ad', '#e67e22', '#ecf0f1', '#16a085'];
      for(let k = 0; x < l - 6; k++){ const w = 4 + (k * 7 % 5); s += R(x, 4, Math.min(w, l - 4 - x), p - 8, cols[k % cols.length], 'stroke="#2b2b2b" stroke-width=".6"'); x += w + 1; }
      return s;
    },
    'Bureau pro'(l, p){
      return R(0, 0, l, p, '#d9dcdf', `rx="3" ${trait}`) + R(l * .3, 4, l * .4, 6, '#1f2328', 'rx="2"') + R(l * .47, 10, l * .06, 6, '#555')
        + R(l * .32, p * .35, l * .32, p * .14, '#f4f5f6', 'rx="2" stroke="#8e959c"') + R(l * .68, p * .38, 10, 14, '#f4f5f6', 'rx="5" stroke="#8e959c"')
        + C(l / 2, p - 14, 13, '#2c3e50', 'stroke="#111" stroke-width="2"') + R(l / 2 - 13, p - 30, 26, 6, '#2c3e50', 'rx="3"')
        + R(l * .08, p * .2, l * .14, p * .4, '#ffffff', 'stroke="#c8c8c8"');
    },
    'Imprimante'(l, p){
      return R(0, 0, l, p, '#9ca3ab', `rx="4" ${trait}`) + R(l * .15, 4, l * .7, p * .3, '#ffffff', 'stroke="#ccc"') + R(l * .1, p * .55, l * .8, 4, '#2b2f33')
        + R(l * .2, p - 10, l * .6, 8, '#ffffff', 'stroke="#ccc"') + C(l * .85, p * .25, 3, '#2ecc71');
    },
    'Table de réunion'(l, p){
      let s = '';
      [.2, .5, .8].forEach(f => { s += C(l * f, 9, 9, '#34495e', trait) + C(l * f, p - 9, 9, '#34495e', trait); });
      s += `<rect x="12" y="14" width="${l - 24}" height="${p - 28}" rx="${(p - 28) / 2}" fill="#a87c52" ${trait}/>`;
      [.2, .5, .8].forEach(f => { s += R(l * f - 8, 20, 16, 11, '#fff', 'stroke="#ccc"') + R(l * f - 8, p - 31, 16, 11, '#fff', 'stroke="#ccc"'); });
      return s;
    }
  };
  D['Bureau 1'] = D['Bureau 2'] = D['Bureau pro'];
  // Le dessin d'un meuble placé en (x, y), tourné de r quarts de tour.
  function dessin(nom, l, p, x, y, r){
    const f = D[nom] || ((l, p) => R(0, 0, l, p, bois, `rx="4" ${trait}`));
    const t = [`translate(${x} ${y})`, `translate(${x + p} ${y}) rotate(90)`, `translate(${x + l} ${y + p}) rotate(180)`, `translate(${x} ${y + l}) rotate(270)`][r % 4];
    return `<g transform="${t}">${f(l, p)}</g>`;
  }
  return {dessin};
})();
