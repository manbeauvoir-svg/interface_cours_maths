/*
  LES FRACTIONS EN IMAGES : une pizza coupée en parts, ou une brochette de kebab en morceaux.
  Parts.dessin(n, d, "pizza" | "brochette" | "barre") : n parts prises sur d.
  Au-delà d'une unité (n > d), on dessine plusieurs pizzas ou brochettes.
*/
const Parts = (() => {
  const rad = a => a * Math.PI / 180;
  const pt = (r, a) => [50 + r * Math.cos(rad(a)), 50 + r * Math.sin(rad(a))];
  function pizza(prises, d, taille){
    const R = 44;
    let s = `<circle cx="50" cy="50" r="${R + 3}" fill="#f2efe8" stroke="#d9d3c6" stroke-width="1"/>`;   // l'assiette
    for(let k = 0; k < d; k++){
      const a0 = -90 + 360 * k / d, a1 = -90 + 360 * (k + 1) / d, prise = k < prises;
      const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), grand = a1 - a0 > 180 ? 1 : 0;
      const chemin = d === 1 ? `M50 ${50 - R} A${R} ${R} 0 1 1 49.99 ${50 - R} Z` : `M50 50 L${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 ${grand} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
      if(prise){
        s += `<path d="${chemin}" fill="#f2b84b" stroke="#c9822f" stroke-width="2.5" stroke-linejoin="round"/>`;
        // Garniture : une rondelle de chorizo et une olive par part ; deux rondelles de plus sur les grandes parts.
        const am = (a0 + a1) / 2, ecart = (a1 - a0) / 4, rc = Math.max(3.5, 9 - d * .45).toFixed(1);
        const chorizo = (r, a) => { const [cx, cy] = pt(r, a); return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rc}" fill="#c0392b" stroke="#8e2a20" stroke-width="1"/>`; };
        const [ox, oy] = pt(R * .38, am);
        s += chorizo(R * .66, am) + `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="2.6" fill="#2d2d2d"/>`;
        if(d <= 4) s += chorizo(R * .6, am - ecart) + chorizo(R * .6, am + ecart);
      } else s += `<path d="${chemin}" fill="#fbf3e2" stroke="#e2cfa8" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    }
    s += `<circle cx="50" cy="50" r="${R}" fill="none" stroke="#c9822f" stroke-width="4" stroke-opacity=".55"/>`;
    return `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" aria-hidden="true">${s}</svg>`;
  }
  function brochette(prises, d, taille){
    const w = 18, gap = 3, L = 16 + d * (w + gap) + 18, types = [['#8b4a2b', '#5e2f1a'], ['#3fa34d', '#2a7535'], ['#8b4a2b', '#5e2f1a'], ['#a35fb5', '#7b3f8c'], ['#8b4a2b', '#5e2f1a'], ['#d9412b', '#a32d1c']];
    // Une planche claire sous la brochette, pour la voir sur un fond sombre.
    let s = `<rect x="0" y="2" width="${L}" height="44" rx="8" fill="#f2efe8" stroke="#d9d3c6"/><line x1="4" y1="24" x2="${L - 2}" y2="24" stroke="#b08a5a" stroke-width="3" stroke-linecap="round"/><path d="M${L - 8} 21 L${L} 24 L${L - 8} 27 Z" fill="#b08a5a"/>`;
    for(let k = 0; k < d; k++){
      const [c, b] = types[k % types.length], x = 12 + k * (w + gap), prise = k < prises;
      // Morceau pris : en couleur. Morceau restant : en pointillés, comme une part de pizza non prise.
      s += prise ? `<rect x="${x}" y="8" width="${w}" height="32" rx="${c === '#a35fb5' ? 9 : 5}" fill="${c}" stroke="${b}" stroke-width="1.5"/>`
        : `<rect x="${x}" y="8" width="${w}" height="32" rx="5" fill="#fbf3e2" stroke="#c9b48a" stroke-width="1.5" stroke-dasharray="3 3"/>`;
      if(prise && c === '#8b4a2b') s += `<path d="M${x + 4} 16 L${x + w - 4} 14 M${x + 4} 27 L${x + w - 4} 25" stroke="#4a2414" stroke-width="1.5"/>`;
    }
    const h = taille * .62;
    return `<svg viewBox="0 0 ${L} 48" width="${Math.max(h * L / 48, 60)}" height="${h}" aria-hidden="true">${s}</svg>`;
  }
  function barre(prises, d, taille){
    let s = '';
    for(let k = 0; k < d; k++) s += `<rect x="${1 + k * 200 / d}" y="1" width="${200 / d - 2}" height="30" rx="3" fill="${k < prises ? '#9B1C31' : '#fff'}" stroke="#2b2b2b" stroke-width="1.5"/>`;
    return `<svg viewBox="0 0 202 32" width="${taille * 2}" height="${taille * .32}" aria-hidden="true">${s}</svg>`;
  }
  const DESSINS = {pizza, brochette, barre};
  function dessin(n, d, mode = 'pizza', taille = 110){
    if(!(d >= 1) || n < 0) return '';
    const unites = Math.max(1, Math.ceil(n / d)), f = DESSINS[mode] || pizza;
    let out = '';
    for(let u = 0; u < unites; u++) out += f(Math.min(d, n - u * d), d, taille);
    return `<span class="parts" role="img" aria-label="${n} part${n > 1 ? 's' : ''} sur ${d}">${out}</span>`;
  }
  return {dessin};
})();
