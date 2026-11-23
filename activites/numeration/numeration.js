/*
  LE MOTEUR DU CAHIER DE CALCUL (repris de la version faite sur claude.ai).
  Chaque page d'activité indique ce qu'elle montre, juste avant ce fichier :
    <script>const PAGE = { type: "cours", module: "num-a" };</script>
  type : "cours" (le rappel de cours d'un module), "exercices" (les séries d'un module)
         "quiz" (un test : PAGE.test = "num-1", par exemple) ou "positionnement" (quiz-positionnement.html).
  Les pages s'appellent cours-<module>.html, exercices-<module>.html et quiz-<test>.html.
  Les questions sont dans donnees.js. Les résultats sont gardés sur le poste, pour « Mon bilan ».
*/
const THEMES = DATA.themes;
const MODS = THEMES.flatMap(t => t.modules.map(m => Object.assign(m, {theme: t.id})));
// Les tests et les évaluations se passent de la même façon ; une évaluation est notée « Évaluation » dans le bilan.
const TESTS = THEMES.flatMap(t => [...t.tests, ...(t.evaluations || []).map(x => Object.assign(x, {evaluation: true}))].map(x => Object.assign(x, {theme: t.id})));
const NNBSP = ' ';

// Ouvre une autre activité du site, par l'accueil (le bandeau garde ainsi le bon titre et le bouton retour).
const vers = id => `href="../index.html#/${id}" target="_top"`;
const coursDe = id => 'cours-' + id, exosDe = id => 'exercices-' + id;

/* ---------- la page ---------- */
const MOD = MODS.find(m => m.id === PAGE.module);
// Le quiz de positionnement se passe comme un test, avec des questions prises dans tous les modules.
const POSI = PAGE.type === 'positionnement';
const TST = POSI ? {id: 'positionnement', title: 'Quiz de positionnement', sections: []} : TESTS.find(x => x.id === PAGE.test);
const THM = POSI ? {title: 'Par où commencer'} : THEMES.find(t => t.id === (MOD || TST).theme);
const wrap = document.getElementById('wrap');
wrap.innerHTML = `<header class="top">
    <span class="brand"><span class="mark" aria-hidden="true">${POSI ? '?' : TST ? (TST.evaluation ? 'É' : 'T') : MOD.letter}</span><span class="t">${POSI ? 'Quiz de positionnement' : `${THM.title} · ${TST ? (TST.evaluation ? 'Évaluation' : 'Test') : MOD.title}`}</span></span>
    <div class="sizes" role="group" aria-label="Taille du texte">
      <button type="button" data-size="0" aria-label="Texte normal">A</button>
      <button type="button" data-size="1" aria-label="Texte grand">A</button>
      <button type="button" data-size="2" aria-label="Texte très grand">A</button>
    </div>
  </header>
  <main id="app" tabindex="-1"></main>`;
const app = document.getElementById('app');

/* ---------- ce qui est gardé sur le poste (lu par « Mon bilan ») ---------- */
const ID = location.pathname.split('/').pop().replace(/\.html?$/i, '');
const CLE = 'cours-maths:livret:' + ID;
const CLE_TAILLE = 'cours-maths:livret:grand';
function lireEtat(){
  try{ const e = JSON.parse(localStorage.getItem(CLE)); if(e && e.resultats) return e; }catch(e){}
  return {etoiles: {}, faites: {}, temps: {}, resultats: {}};
}
let etat = lireEtat();
function ecrireEtat(){
  etat.meta = {fichier: ID, titre: document.title, etapes: PAGE.type === 'exercices' ? MOD.series.length : 0, etoiles: 0};
  try{ localStorage.setItem(CLE, JSON.stringify(etat)); }catch(e){}
}
const pourcent = (s, t) => t ? Math.round(s / t * 100) : 0;
// Une série ou un test terminés : même forme que les autres activités du site.
function noter(cle, {type, titre, score, total, detail, duree}){
  etat = lireEtat();
  const r = etat.resultats[cle] || {type, titre, etape: titre, essais: 0, meilleur: 0, total, temps: 0};
  r.essais++;
  r.dernier = score;
  if(pourcent(score, total) >= pourcent(r.meilleur, r.total)){ r.meilleur = score; r.total = total; }
  r.dernierTotal = total;
  r.temps += Math.min(duree, 4 * 3600 * 1000);
  r.dernierTemps = duree;
  r.date = new Date().toISOString();
  r.detail = detail;
  etat.resultats[cle] = r;
  if(type === 'Exercice') etat.faites[cle] = (etat.faites[cle] || 0) + 1;
  ecrireEtat();
}
const resultat = cle => etat.resultats[cle];

function setSize(n){
  document.documentElement.dataset.size = String(n);
  try{ localStorage.setItem(CLE_TAILLE, String(n)); }catch(e){}
  document.querySelectorAll('.sizes button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.size === n)));
}
document.querySelectorAll('.sizes button').forEach(b => b.addEventListener('click', () => setSize(+b.dataset.size)));
setSize((() => { try{ return +localStorage.getItem(CLE_TAILLE) || 0; }catch(e){ return 0; } })());

/* ---------- outils texte et nombres ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NUM_RE = /(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)?/g;
const numSpan = s => s.replace(NUM_RE, m => `<span class="n">${m.replace(/ /g, NNBSP)}</span>`);
const fracHtml = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const rich = s => esc(s).split(/(\{\d+\/\d+\})/).map(p => { const m = p.match(/^\{(\d+)\/(\d+)\}$/); return m ? fracHtml(m[1], m[2]) : numSpan(p); }).join('');
function fmtNum(s){
  const [i, d] = String(s).replace(/\s/g, '').split(',');
  const g = i.length >= 4 ? i.replace(/\B(?=(\d{3})+$)/g, NNBSP) : i;
  return d !== undefined ? g + ',' + d : g;
}
function numKey(s){
  s = String(s).replace(/[\s  ]/g, '').replace('.', ',').replace(/[–−]/g, '-');
  const neg = s[0] === '-'; s = s.replace(/^[-+]/, '');
  if(!/^\d+(,\d*)?$/.test(s)) return null;
  let [i, d = ''] = s.split(',');
  i = i.replace(/^0+(?=\d)/, ''); d = d.replace(/0+$/, '');
  const k = i + (d ? ',' + d : '');
  return (neg && k !== '0' ? '-' : '') + k;
}
const SUP = {'2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷'};
function factKey(s){
  s = String(s).toLowerCase().replace(/[x*·.]/g, '×').replace(/\s/g, '').replace(/[²³⁴⁵⁶⁷]/g, c => '^' + ({'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7})[c]);
  const out = [];
  for(const t of s.split('×')){ const m = t.match(/^(\d+)(?:\^(\d+))?$/); if(!m) return null; for(let i = 0; i < +(m[2] || 1); i++) out.push(+m[1]); }
  return out.sort((a, b) => a - b).join('×');
}
const factShow = a => String(a).replace(/\^(\d)/g, (m, d) => SUP[d] || m);
// Pour les nombres en lettres : accents et majuscules ignorés, mais les tirets comptent (règle de 1990).
function normWords(s, euro){
  let x = String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[‐‑–—]/g, '-').replace(/[,;.’']/g, ' ').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();
  if(euro) x = x.replace(/ euros?$/, '');
  return x;
}
const stripWs = s => String(s).replace(/[\s  ]/g, '').replace('.', ',');
const spaced = s => String(s).replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
function shuffle(a){ a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* nombres décimaux sans erreur d'arrondi : on compare des chaînes */
function parseDec(s){ const k = numKey(s); if(k === null) return null; const [i, d = ''] = k.split(','); return {i, d}; }
function cmpDec(a, b){
  const A = parseDec(a), B = parseDec(b);
  if(A.i.length !== B.i.length) return A.i.length > B.i.length ? 1 : -1;
  if(A.i !== B.i) return A.i > B.i ? 1 : -1;
  const n = Math.max(A.d.length, B.d.length), x = A.d.padEnd(n, '0'), y = B.d.padEnd(n, '0');
  return x === y ? 0 : x > y ? 1 : -1;
}
const ICON_OK = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_BAD = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';

/* ---------- types de questions ---------- */
const TYPES = {
  text(q){
    const num = q.k === 'num';
    let inp, api;
    return {
      html: `<label class="sr" for="in">Ta réponse</label>
        <div class="withunit"><input id="in" class="field" type="text" inputmode="${num ? 'decimal' : 'text'}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">${q.u ? `<span class="u">${esc(q.u)}</span>` : ''}</div>
        ${q.hint ? `<p class="hint">${rich(q.hint)}</p>` : ''}`,
      mount(el, a){ api = a; inp = el.querySelector('input'); inp.addEventListener('input', () => api.change(inp.value.trim() !== '')); inp.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); api.submit(); } }); setTimeout(() => inp.focus(), 50); },
      isOk(){
        const v = inp.value;
        if(q.k === 'num'){ const k = numKey(v); return k !== null && q.a.some(a => numKey(a) === k); }
        if(q.k === 'fact'){ const k = factKey(v); return k !== null && q.a.some(a => factKey(a) === k); }
        if(q.k === 'exact') return q.a.some(a => stripWs(a) === stripWs(v));
        if(q.k === 'spaced') return q.a.some(a => spaced(a) === spaced(v));
        const x = normWords(v, q.euro); return q.a.some(a => normWords(a, q.euro) === x);
      },
      given(){ return inp.value.trim(); },
      answer(){ return (q.k === 'num' ? fmtNum(q.a[0]) : q.k === 'fact' ? factShow(q.a[0]) : q.a[0]) + (q.u ? ' ' + q.u : ''); },
      reveal(ok){ inp.classList.add(ok ? 'ok' : 'bad'); inp.readOnly = true; }
    };
  },
  choice(q){
    const order = shuffle(q.o.map((_, i) => i));
    let el, api;
    const boxes = () => [...el.querySelectorAll('input')];
    return {
      html: `<div role="${q.multi ? 'group' : 'radiogroup'}" aria-label="Réponses">${order.map((i, k) =>
        `<label class="opt" data-i="${i}"><input type="${q.multi ? 'checkbox' : 'radio'}" name="c" value="${i}"><span>${rich(q.o[i])}</span></label>`).join('')}</div>`,
      mount(e, a){ el = e; api = a; boxes().forEach(b => b.addEventListener('change', () => api.change(boxes().some(x => x.checked)))); },
      isOk(){ const sel = boxes().filter(b => b.checked).map(b => +b.value).sort(); const c = q.c.slice().sort(); return sel.length === c.length && sel.every((v, i) => v === c[i]); },
      given(){ return boxes().filter(b => b.checked).map(b => q.o[+b.value]).join(' ; '); },
      answer(){ return q.c.map(i => q.o[i]).join(' ; '); },
      reveal(){ el.querySelectorAll('.opt').forEach(l => { const i = +l.dataset.i, chk = l.querySelector('input').checked, good = q.c.includes(i);
        if(good) l.classList.add('ok'); else if(chk) l.classList.add('bad'); l.querySelector('input').disabled = true; }); }
    };
  },
  multi(q){
    let el, api, ins;
    const lay = q.layout || 'row';
    const field = (f, i) => lay === 'frac'
      ? `<input class="field" data-i="${i}" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" aria-label="${esc(f.l)}">`
      : lay === 'dur'
        ? `<label><input class="field" data-i="${i}" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" aria-label="${esc(f.l)}"><span>${esc(f.l)}</span></label>`
        : `<label>${esc(f.l)}<input class="field" data-i="${i}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"></label>`;
    const body = lay === 'frac'
      ? `<div class="fracin" role="group" aria-label="Fraction : numérateur au-dessus, dénominateur en dessous">${field(q.f[0], 0)}<span class="bar2" aria-hidden="true"></span>${field(q.f[1], 1)}</div>`
      : `<div class="multi ${lay}" role="group" aria-label="Réponses">${q.f.map(field).join('')}</div>`;
    const val = i => ins[i].value.trim();
    const good = i => { const v = val(i), a = q.f[i].a; if(v === '') return !!q.z && numKey(a) === '0'; return numKey(v) !== null && numKey(v) === numKey(a); };
    return {
      html: body,
      mount(e, a){ el = e; api = a; ins = [...el.querySelectorAll('input')];
        const ch = () => api.change(q.z ? ins.some((_, i) => val(i) !== '') : ins.every((_, i) => val(i) !== ''));
        ins.forEach((inp, i) => { inp.addEventListener('input', ch); inp.addEventListener('keydown', ev => { if(ev.key !== 'Enter') return; ev.preventDefault(); if(i < ins.length - 1) ins[i + 1].focus(); else api.submit(); }); });
        setTimeout(() => ins[0].focus(), 50); },
      isOk(){ return ins.every((_, i) => good(i)); },
      given(){ return ins.map((_, i) => val(i) || '—').join(lay === 'frac' ? ' / ' : ' ; '); },
      answer(){ return q.show || q.f.map(f => f.a).join(' ; '); },
      reveal(){ ins.forEach((inp, i) => { inp.classList.add(good(i) ? 'ok' : 'bad'); inp.readOnly = true; }); }
    };
  },
  sym(q){
    let el, api, sel = null;
    return {
      html: `<div class="sym"><span class="n">${esc(q.l).replace(/ /g, NNBSP)}</span><span class="slot" id="slot" aria-live="polite">?</span><span class="n">${esc(q.r).replace(/ /g, NNBSP)}</span></div>
        <div class="symbtns" role="group" aria-label="Choisis le signe">${q.set.map(s => `<button type="button" data-s="${s}" aria-pressed="false" aria-label="${{'<':'plus petit que','>':'plus grand que','=':'égal','≠':'différent'}[s]}">${s}</button>`).join('')}</div>`,
      mount(e, a){ el = e; api = a; el.querySelectorAll('.symbtns button').forEach(b => b.addEventListener('click', () => { sel = b.dataset.s; el.querySelectorAll('.symbtns button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); el.querySelector('#slot').textContent = sel; api.change(true); })); },
      isOk(){ return sel === q.a; },
      given(){ return sel ? `${q.l} ${sel} ${q.r}` : ''; },
      answer(){ return `${q.l} ${q.a} ${q.r}`; },
      reveal(ok){ el.querySelector('#slot').classList.add(ok ? 'ok' : 'bad'); el.querySelectorAll('.symbtns button').forEach(b => b.disabled = true); }
    };
  },
  order(q){
    let el, api, picked = [], pool;
    const sign = q.dir === 'asc' ? '<' : '>';
    const draw = () => {
      el.querySelector('.seq').innerHTML = picked.length
        ? picked.map((v, i) => (i ? `<span class="sg">${sign}</span>` : '') + `<span class="it">${esc(v).replace(/ /g, NNBSP)}</span>`).join('')
        : `<span class="ph">Touche les nombres ci-dessous, du ${q.dir === 'asc' ? 'plus petit au plus grand' : 'plus grand au plus petit'}.</span>`;
      el.querySelectorAll('.chip').forEach(c => c.disabled = picked.includes(c.dataset.v));
      el.querySelector('#undo').disabled = !picked.length;
      api.change(picked.length === q.items.length);
    };
    return {
      html: `<p class="hint" style="margin:0 0 .6rem">Classe dans l’ordre <b>${q.dir === 'asc' ? 'croissant' : 'décroissant'}</b> (${q.dir === 'asc' ? 'du plus petit au plus grand' : 'du plus grand au plus petit'}).</p>
        <div class="seq" aria-live="polite"></div>
        <div class="chips">${shuffle(q.items).map(v => `<button type="button" class="chip" data-v="${esc(v)}">${esc(v).replace(/ /g, NNBSP)}</button>`).join('')}</div>
        <button type="button" class="btn ghost small" id="undo">Annuler le dernier</button>`,
      mount(e, a){ el = e; api = a;
        el.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => { picked.push(c.dataset.v); draw(); }));
        el.querySelector('#undo').addEventListener('click', () => { picked.pop(); draw(); }); draw(); },
      isOk(){ return picked.length === q.a.length && picked.every((v, i) => cmpDec(v, q.a[i]) === 0); },
      given(){ return picked.join(` ${sign} `); },
      answer(){ return q.a.join(` ${sign} `); },
      reveal(ok){ el.querySelector('.seq').classList.add(ok ? 'ok' : 'bad'); el.querySelectorAll('.chip,#undo').forEach(b => b.disabled = true); }
    };
  },
  pick(q){
    let el, api, sel = null, di = -1;
    const cells = [...q.n].map(ch => ch === ' ' ? '<span class="gap"></span>' : ch === ',' ? '<span class="vir" aria-label="virgule">,</span>' : (di++, `<button type="button" data-i="${di}" aria-pressed="false" aria-label="chiffre ${ch}">${ch}</button>`));
    return {
      html: `<div class="digits" role="group" aria-label="Les chiffres du nombre ${esc(q.n)}">${cells.join('')}</div>`,
      mount(e, a){ el = e; api = a; el.querySelectorAll('.digits button').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.i; el.querySelectorAll('.digits button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); api.change(true); })); },
      isOk(){ return sel === q.a; },
      given(){ const b = el.querySelector(`button[data-i="${sel}"]`); return b ? b.textContent : ''; },
      answer(){ return el.querySelector(`button[data-i="${q.a}"]`).textContent; },
      reveal(){ el.querySelectorAll('.digits button').forEach(b => { const i = +b.dataset.i; b.disabled = true; b.removeAttribute('aria-pressed'); if(i === q.a) b.classList.add('ok'); else if(i === sel) b.classList.add('bad'); }); }
    };
  },
  brk(q){
    let el, api, lo, hi;
    return {
      html: `<div class="brk"><label class="sr" for="lo">Nombre plus petit</label><input id="lo" class="field" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" enterkeyhint="next" placeholder="plus petit">
        <span class="lt">&lt;</span><span class="mid">${esc(q.n).replace(/ /g, NNBSP)}</span><span class="lt">&lt;</span>
        <label class="sr" for="hi">Nombre plus grand</label><input id="hi" class="field" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="plus grand"></div>`,
      mount(e, a){ el = e; api = a; lo = el.querySelector('#lo'); hi = el.querySelector('#hi');
        const ch = () => api.change(lo.value.trim() !== '' && hi.value.trim() !== '');
        lo.addEventListener('input', ch); hi.addEventListener('input', ch);
        lo.addEventListener('keydown', ev => { if(ev.key === 'Enter'){ ev.preventDefault(); hi.focus(); } });
        hi.addEventListener('keydown', ev => { if(ev.key === 'Enter'){ ev.preventDefault(); api.submit(); } }); setTimeout(() => lo.focus(), 50); },
      isOk(){ return numKey(lo.value) === numKey(q.lo) && numKey(hi.value) === numKey(q.hi); },
      given(){ return `${lo.value.trim()} < ${q.n} < ${hi.value.trim()}`; },
      answer(){ return `${q.loS} < ${q.n} < ${q.hiS}`; },
      reveal(){ lo.classList.add(numKey(lo.value) === numKey(q.lo) ? 'ok' : 'bad'); hi.classList.add(numKey(hi.value) === numKey(q.hi) ? 'ok' : 'bad'); lo.readOnly = hi.readOnly = true; }
    };
  }
};
const tblHtml = tb => !tb ? '' : `<div class="scroll"><table class="dt"><tbody><tr>${tb.h.map((c, i) => i ? `<td>${numSpan(esc(c))}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>${tb.r.map(r => `<tr>${r.map((c, i) => i ? `<td class="${c === '?' ? 'q' : ''}">${numSpan(esc(c))}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const promptOf = q => q.t === 'sym' ? (q.p || 'Compare ces deux nombres.') : q.t === 'order' ? (q.p || 'Range ces nombres.') : q.p;


/* ---------- séries et tests ---------- */
let run = null;
// Dans les séries de fractions, les fractions de la question peuvent être dessinées (sans donner la réponse).
let pizzasOuvert = false, pizzasMode = 'pizza';
const fractionsDe = q => [...String(q.p || '').matchAll(/\{(\d+)\/(\d+)\}/g)].map(m => [+m[1], +m[2]]).filter(([n, d]) => d >= 2 && d <= 12 && n <= 3 * d);
const aidePizzas = q => run && run.mode === 'serie' && MOD && MOD.theme === 'fra' && fractionsDe(q).length;
function findSeries(id){ for(const m of MODS){ const s = m.series.find(x => x.id === id); if(s) return {m, s}; } return null; }
function seriesStatus(id){
  const r = resultat(id);
  if(!r) return {cls: '', label: 'À faire'};
  const p = r.meilleur / r.total;
  return p >= .8 ? {cls: 'ok', label: `Réussie ${r.meilleur}/${r.total}`} : {cls: 'mid', label: `${r.meilleur}/${r.total}`};
}
function startRun(cfg, questions){
  run = Object.assign({qs: questions, pos: 0, res: [], debut: Date.now()}, cfg);
  renderQuestion();
}
function renderQuestion(){
  const item = run.qs[run.pos], q = item.q;
  const tp = TYPES[q.t](q);
  const n = run.qs.length;
  const last = run.pos === n - 1;
  const test = run.mode === 'test';
  app.innerHTML = `<div class="runbar"><a class="crumb" href="#">← Quitter</a><span>Question <span class="n">${run.pos + 1}</span> sur <span class="n">${n}</span></span></div>
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${run.pos}"><i style="width:${run.pos / n * 100}%"></i></div>
    <section class="qcard">
      <div class="kicker">${esc(item.sec || run.title)}</div>
      <p class="prompt" id="prompt">${rich(promptOf(q))}</p>${tblHtml(q.tbl)}
      <div id="ans">${tp.html}</div>
      ${run.posi && (outilsPosi(item.mod).calc || outilsPosi(item.mod).conv) ? `<div class="actions outils-posi">${outilsPosi(item.mod).calc ? '<button type="button" class="btn ghost small" data-outil="calc">🧮 Calculatrice</button>' : ''}${outilsPosi(item.mod).conv ? '<button type="button" class="btn ghost small" data-outil="conv">🔄 Convertisseur</button>' : ''}</div>` : ''}
      ${aidePizzas(q) ? `<details class="aide-tableau aide-pizzas" ${pizzasOuvert ? 'open' : ''}><summary>🍕 Voir les fractions en pizzas</summary>
        <div class="niveaux" role="group" aria-label="Dessin" style="margin:.5rem 0"><button type="button" data-m="pizza">🍕 Pizzas</button><button type="button" data-m="brochette">🍢 Brochettes</button></div><div class="pizzas-zone"></div></details>` : ''}
      <div id="fb" aria-live="polite"></div>
      <div class="actions"><button type="button" class="btn" id="check" disabled>${test ? (last ? (POSI ? 'Voir mes conseils' : TST && TST.evaluation ? 'Terminer l’évaluation' : 'Terminer le test') : 'Valider') : 'Vérifier'}</button></div>
    </section>`;
  const check = app.querySelector('#check');
  let checked = false;
  const submit = () => {
    if(check.disabled) return;
    if(!checked){
      const ok = tp.isOk();
      run.res.push({q, sec: item.sec, secId: item.secId, mod: item.mod, ok, given: tp.given(), answer: tp.answer()});
      checked = true;
      if(test){ next(); return; }
      tp.reveal(ok);
      const why = q.why ? `<p class="why">${rich(q.why)}</p>` : '';
      app.querySelector('#fb').innerHTML = ok
        ? `<div class="fb ok" role="status"><strong>${ICON_OK} Bien joué</strong>${why}</div>`
        : `<div class="fb bad" role="status"><strong>${ICON_BAD} Pas tout à fait</strong><p>Réponse attendue : <span class="n" style="white-space:normal">${rich(tp.answer())}</span></p>${why}</div>`;
      check.textContent = last ? 'Voir mon résultat' : 'Question suivante';
      check.focus();
    } else next();
  };
  const next = () => { if(last) renderResult(); else { run.pos++; renderQuestion(); window.scrollTo(0, 0); } };
  tp.mount(app.querySelector('#ans'), {change: v => { if(!checked) check.disabled = !v; }, submit});
  if(run.posi) VoletOutils.question(item.mod);
  const aideP = app.querySelector('.aide-pizzas');
  if(aideP){
    const dessiner = () => {
      aideP.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === pizzasMode)));
      aideP.querySelector('.pizzas-zone').innerHTML = fractionsDe(q).map(([n, d]) => `<figure class="pizza-fig">${Parts.dessin(n, d, pizzasMode, 96)}<figcaption>${fracHtml(n, d)}</figcaption></figure>`).join('');
    };
    aideP.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { pizzasMode = b.dataset.m; dessiner(); }));
    aideP.addEventListener('toggle', () => { pizzasOuvert = aideP.open; });
    dessiner();
  }
  check.addEventListener('click', submit);
}
function msgFor(p){
  return p >= .9 ? 'Excellent. Cette notion est acquise.' : p >= .8 ? 'Très bien. Quelques détails à surveiller.' : p >= .6 ? 'Bien parti. Relis le cours, puis refais les erreurs.' : 'Cette notion demande encore du travail. Relis le cours, puis recommence.';
}
function missedList(res){
  const bad = res.filter(r => !r.ok);
  if(!bad.length) return '';
  return `<div class="miss"><h3>À retenir</h3><ul>${bad.map(r => `<li>${rich(promptOf(r.q))}<br>${r.given ? `<span class="g">Ta réponse : ${rich(r.given)}</span><br>` : ''}<span class="a">Réponse : ${rich(r.answer)}</span></li>`).join('')}</ul></div>`;
}
// Les réponses, telles que « Mon bilan » et le fichier Excel les montrent.
const detailDe = res => res.map(r => ({q: promptOf(r.q) + (r.q.t === 'sym' ? ` ${r.q.l} … ${r.q.r}` : r.q.t === 'pick' ? ` (${r.q.n})` : ''), donne: r.given, bonne: r.answer, ok: r.ok, e: r.q.why || ''}));
function renderResult(){
  const total = run.res.length, good = run.res.filter(r => r.ok).length, p = good / total;
  window.scrollTo(0, 0);
  if(run.posi) return resultatPosi();
  if(run.mode === 'test'){
    noter(TST.id, {type: TST.evaluation ? 'Évaluation' : 'Quiz final', titre: TST.title, score: good, total, detail: detailDe(run.res), duree: Date.now() - run.debut});
    const secs = {};
    run.res.forEach(r => { const s = secs[r.secId] = secs[r.secId] || {title: r.sec, mod: r.mod, g: 0, t: 0}; s.t++; if(r.ok) s.g++; });
    const weak = Object.entries(secs).filter(([, s]) => s.g / s.t < .7);
    app.innerHTML = `<a class="crumb" href="#">← ${TST.evaluation ? 'L’évaluation' : 'Le test'}</a>
      <section class="qcard res"><div class="kicker">${esc(TST.title)}</div>
        <div class="score"><span>${good}</span><small> / ${total}</small></div>
        <p><b>${pourcent(good, total)} %</b> · ${p >= .8 ? (TST.evaluation ? 'Évaluation réussie 🏅' : 'Test validé 🏅') : `Il faut 80 % pour valider ${TST.evaluation ? 'l’évaluation' : 'le test'}.`}</p>
        <p>${msgFor(p)}</p>
        <div class="secres">${Object.values(secs).map(s => `<div><span>${esc(s.title)}</span><span class="n">${s.g}/${s.t}</span><span class="bar ${s.g / s.t >= .7 ? 'ok' : ''}"><i style="width:${s.g / s.t * 100}%"></i></span></div>`).join('')}</div>
        ${weak.length ? `<p>À revoir : ${weak.map(([, s]) => `<a ${vers(coursDe(s.mod))}>${esc(s.title)} (module ${MODS.find(x => x.id === s.mod).letter})</a>`).join(', ')}.</p>` : '<p>Aucun point faible. Bravo.</p>'}
        <div class="actions"><button type="button" class="btn" id="again">Refaire ${TST.evaluation ? 'l’évaluation' : 'le test'}</button></div>
        <details><summary>Voir toutes les réponses</summary>${missedList(run.res) || '<p>Toutes les réponses sont justes.</p>'}</details>
      </section>`;
    app.querySelector('#again').addEventListener('click', () => go('test'));
    app.focus(); return;
  }
  if(!run.retry) noter(run.id, {type: 'Exercice', titre: run.title, score: good, total, detail: detailDe(run.res), duree: Date.now() - run.debut});
  const f = findSeries(run.id), idx = f.m.series.indexOf(f.s), nxt = f.m.series[idx + 1];
  app.innerHTML = `<a class="crumb" href="#">← Séries du module ${f.m.letter}</a>
    <section class="qcard res"><div class="kicker">${esc(f.s.title)}</div>
      <div class="score"><span>${good}</span><small> / ${total}</small></div>
      <p>${msgFor(p)}</p>
      <div class="actions">
        ${good < total ? '<button type="button" class="btn" id="redo">Refaire les erreurs</button>' : ''}
        ${nxt ? `<a class="btn ${good < total ? 'ghost' : ''}" href="#serie-${nxt.id}">Série suivante</a>` : ''}
        <button type="button" class="btn ghost" id="restart">Recommencer la série</button>
        <a class="btn ghost" ${vers(coursDe(f.m.id))}>Relire le cours</a>
      </div>
      ${missedList(run.res)}
    </section>`;
  const redo = app.querySelector('#redo');
  if(redo) redo.addEventListener('click', () => { const wrong = run.res.filter(r => !r.ok).map(r => ({q: r.q})); startRun({id: run.id, title: run.title, mode: 'serie', retry: true}, wrong); });
  app.querySelector('#restart').addEventListener('click', () => startSeries(run.id));
  app.focus();
}
function startSeries(id){
  const f = findSeries(id); if(!f || f.m !== MOD) return go('');
  startRun({id, title: f.s.title, mode: 'serie'}, f.s.q.map(q => ({q})));
}
function startTest(){
  const qs = [];
  TST.sections.forEach(sec => sec.q.forEach(q => qs.push({q, sec: sec.title, secId: sec.id, mod: sec.module})));
  startRun({id: TST.id, title: TST.title, mode: 'test'}, qs);
}

/* ---------- cours ---------- */
const COURS = {
'num-a': () => `
<h2>Les nombres entiers</h2>
<p class="max">Les nombres que tu écris sont des nombres entiers naturels. Ils font partie de l’ensemble N, qui est infini : il n’y a pas de limite aux nombres.</p>
<p class="max">Tous les nombres sont écrits avec 10 chiffres : 0 1 2 3 4 5 6 7 8 9.</p>
<h2>Les nombres décimaux</h2>
<div class="eg">Exemple : 12,56</div>
<p class="max">La partie décimale représente des parties d’une unité. Le premier chiffre à droite de la virgule est le chiffre des <b>dixièmes</b>, le deuxième celui des <b>centièmes</b>, le troisième celui des <b>millièmes</b>.</p>
<p class="max">Tout nombre entier peut s’écrire sous forme décimale : 25 = 25,00.</p>
<div class="tool" id="w-table"><h3>Le tableau de numération</h3><p class="sub">Écris un nombre, il se place dans les colonnes.</p>
  <div class="row"><label>Ton nombre<input class="field" id="tin" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="25 608 039,5"></label></div>
  <div class="scroll" id="tout"></div><p class="hint" id="tmsg"></p></div>
<h2>Chiffre ou nombre de… ?</h2>
<p class="max">Les nombres entiers s’écrivent par classes : unités, dizaines et centaines. Dans <span class="n">25 608 039</span> :</p>
<ul class="max">
 <li>9 est le <b>chiffre</b> des unités et 25 608 039 est le <b>nombre</b> d’unités.</li>
 <li>3 est le chiffre des dizaines et 2 560 803 est le nombre de dizaines.</li>
 <li>0 est le chiffre des centaines et 256 080 est le nombre de centaines.</li>
 <li>8 est le chiffre des unités de mille et 25 608 est le nombre d’unités de mille.</li>
 <li>6 est le chiffre des centaines de mille et 256 est le nombre de centaines de mille.</li>
</ul>
<div class="rule"><b>À retenir</b><p>Le chiffre est un seul symbole. Le nombre de… se lit en entier, jusqu’au rang demandé.</p></div>
<p class="max">Le même nombre peut s’écrire de plusieurs façons :</p>
<ul class="max"><li>vingt-cinq millions six-cent-huit-mille-trente-neuf</li><li>(2 × 10 000 000) + (5 × 1 000 000) + (6 × 100 000) + (8 × 1 000) + (3 × 10) + 9</li><li>20 000 000 + 5 000 000 + 600 000 + 8 000 + 30 + 9</li></ul>
<h2>Les zéros inutiles</h2>
<div class="rule"><b>Règle</b><p>Les zéros <b>devant</b> un nombre entier sont inutiles. Les zéros <b>à la fin</b> de la partie décimale sont inutiles.</p></div>
<div class="eg">0054,320 = 54,32 &nbsp;·&nbsp; 24,200 = 24,2 &nbsp;·&nbsp; 860 reste 860 (ces zéros comptent)</div>
<h2>Lire plus facilement</h2>
<p class="max">On groupe les chiffres de la partie entière par 3, en partant de la droite. Chaque groupe est séparé par une espace. Ces groupes sont les classes du tableau : unités simples, mille, millions, milliards.</p>
<div class="eg">1 322 334,545</div>`,

'num-b': () => `
<h2>Les mots de base</h2>
<div class="words">${['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'].map((w, i) => `<div><span class="n">${i}</span><span>${w}</span></div>`).join('')}</div>
<div class="scroll"><table class="t"><thead><tr><th>Dizaine</th><th>+ un</th><th>+ deux…</th></tr></thead><tbody>
<tr><td>20 vingt</td><td>vingt-et-un</td><td>vingt-deux, vingt-trois…</td></tr>
<tr><td>30 trente</td><td>trente-et-un</td><td>trente-deux…</td></tr>
<tr><td>40 quarante</td><td>quarante-et-un</td><td>quarante-deux…</td></tr>
<tr><td>50 cinquante</td><td>cinquante-et-un</td><td>cinquante-deux…</td></tr>
<tr><td>60 soixante</td><td>soixante-et-un</td><td>soixante-deux…</td></tr>
<tr><td>70 soixante-dix</td><td>soixante-et-onze</td><td>soixante-douze…</td></tr>
<tr><td>80 quatre-vingts</td><td>quatre-vingt-un</td><td>quatre-vingt-deux…</td></tr>
<tr><td>90 quatre-vingt-dix</td><td>quatre-vingt-onze</td><td>quatre-vingt-douze…</td></tr></tbody></table></div>
<div class="scroll"><table class="t"><tbody>
<tr><td>100 cent</td><td>110 cent-dix</td></tr><tr><td>200 deux-cents</td><td>250 deux-cent-cinquante</td></tr><tr><td>300 trois-cents</td><td>320 trois-cent-vingt</td></tr>
<tr><td>1 000 mille</td><td>1 000 000 un million</td></tr><tr><td>10 000 dix-mille</td><td>10 000 000 dix millions</td></tr>
<tr><td>100 000 cent-mille</td><td>1 000 000 000 un milliard</td></tr><tr><td>200 000 deux-cent-mille</td><td>10 000 000 000 dix milliards</td></tr></tbody></table></div>
<h2>Les règles d’orthographe</h2>
<div class="rule"><b>Vingt et cent</b><p>Les nombres sont invariables, sauf <b>vingt</b> et <b>cent</b>. Ils prennent un s quand ils sont multipliés et qu’aucun autre nombre ne les suit.</p>
<p>400 → quatre-cent<b>s</b> &nbsp;·&nbsp; 80 → quatre-vingt<b>s</b><br>415 → quatre-cent-quinze &nbsp;·&nbsp; 82 → quatre-vingt-deux<br>200 000 → deux-cent-mille</p></div>
<div class="rule"><b>Mille, million, milliard</b><p><b>Mille</b> ne change jamais : trois-mille. <b>Million</b> et <b>milliard</b> sont des noms et prennent un s au pluriel : trois millions, dix milliards.</p></div>
<div class="rule"><b>Les tirets (règle de 1990)</b><p>On met un <b>tiret entre tous les mots du nombre</b>, « et » compris : dix-sept, cinquante-cinq, vingt-et-un, soixante-et-onze, trois-cent-quatre-vingt-douze, deux-mille-vingt-six.</p>
<p>Seule exception : <b>million</b> et <b>milliard</b> sont des noms, on ne les relie pas : trois millions deux-cent-mille ; un milliard cinq-cents millions.</p>
<p>« Et » s’écrit seulement pour 21, 31, 41, 51, 61 et 71 : vingt-et-un… soixante-et-onze ; mais quatre-vingt-un, quatre-vingt-onze.</p></div>
<h2>Lire un nombre décimal</h2>
<p class="max">Deux façons de lire <span class="n">28,012</span> :</p>
<ul class="max"><li>vingt-huit <b>virgule</b> zéro douze : on lit tous les chiffres après la virgule, <b>zéros compris</b> ;</li><li>vingt-huit unités et douze <b>millièmes</b> : le dernier chiffre donne le nom (dixièmes, centièmes, millièmes).</li></ul>
<div class="rule"><b>Attention</b><p>On ne mélange pas les deux : « vingt-huit virgule douze millièmes » ne se dit pas. Et « vingt-huit virgule douze », c’est 28,12, pas 28,012.</p></div>`,

'num-c': () => `
<h2>Ordre croissant, ordre décroissant</h2>
<p class="max">Un classement qui va du plus petit au plus grand est <b>croissant</b>. Du plus grand au plus petit, il est <b>décroissant</b>.</p>
<div class="eg">Alexandre pèse 57 kg et Julien 45 kg. 57 est supérieur à 45, ou plus grand que 45 : <span class="n">57 &gt; 45</span>.<br>Virginie a 12 ans et Julie 23 ans. 12 est inférieur à 23 : <span class="n">12 &lt; 23</span>.</div>
<div class="rule"><b>Les signes</b><p><span class="n">&lt;</span> : plus petit, ou inférieur à. <span class="n">&gt;</span> : plus grand, ou supérieur à.<br>Le côté <b>ouvert</b> du signe est du côté du <b>plus grand</b> nombre. Le côté pointu regarde le plus petit.</p></div>
<h2>Classer des nombres décimaux</h2>
<ol class="max" style="padding-left:1.3rem"><li>On compare d’abord les <b>parties entières</b>.</li><li>Si elles sont identiques, on compare les <b>dixièmes</b>, puis les <b>centièmes</b> si les dixièmes sont égaux, et ainsi de suite.</li></ol>
<div class="eg">125,38 et 112,434 : 125 est plus grand que 112, donc <span class="n">125,38 &gt; 112,434</span>.<br>14,53 et 14,57 : même partie entière, mêmes dixièmes, centièmes 3 et 7. Comme 3 &lt; 7, <span class="n">14,53 &lt; 14,57</span>.</div>
<div class="rule"><b>Piège</b><p>Un nombre plus long n’est pas un nombre plus grand : <span class="n">0,9 &gt; 0,89</span>. Compare les chiffres un par un, de gauche à droite.</p></div>
<div class="tool" id="w-cmp"><h3>Comparateur pas à pas</h3><p class="sub">Entre deux nombres, l’outil explique comment les comparer.</p>
  <div class="row"><label>Premier nombre<input class="field" id="ca" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="14,53"></label>
  <label>Deuxième nombre<input class="field" id="cb" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="14,57"></label></div>
  <div class="out" id="cout" aria-live="polite"></div></div>`,

'num-d': () => `
<h2>Encadrer un nombre</h2>
<p class="max">Encadrer un nombre, c’est trouver deux nombres consécutifs, un plus petit et un plus grand, entre lesquels il se trouve. On dit qu’il est « compris entre » ces deux nombres.</p>
<h2>À l’unité près</h2>
<div class="rule"><b>Nombre entier</b><p>On enlève 1, puis on ajoute 1. <span class="n">37 &lt; 38 &lt; 39</span></p></div>
<div class="rule"><b>Nombre décimal</b><p>On garde la partie entière : c’est le premier nombre. On ajoute 1 : c’est le deuxième. <span class="n">16 &lt; 16,5 &lt; 17</span></p></div>
<h2>Au dixième près</h2>
<div class="rule"><b>Règle</b><p>On garde seulement le premier chiffre après la virgule : c’est le premier nombre. On ajoute 1 à ce chiffre : c’est le deuxième.</p></div>
<div class="eg">5,369 → <span class="n">5,3 &lt; 5,369 &lt; 5,4</span></div>
<h2>Au centième près</h2>
<div class="rule"><b>Règle</b><p>On garde les deux premiers chiffres après la virgule. On ajoute 1 au deuxième.</p></div>
<div class="eg">7,865 → <span class="n">7,86 &lt; 7,865 &lt; 7,87</span></div>
<p class="max">Même idée pour la dizaine : les deux multiples de 10 qui entourent le nombre. <span class="n">5230 &lt; 5233 &lt; 5240</span></p>
<div class="tool" id="w-enc"><h3>Encadreur</h3><p class="sub">Choisis un nombre et une précision.</p>
  <div class="row"><label>Nombre<input class="field" id="en" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="48,896"></label>
  <label>Précision<select class="field" id="ep"><option value="0">à l’unité près</option><option value="-1" selected>au dixième près</option><option value="-2">au centième près</option><option value="1">à la dizaine près</option></select></label></div>
  <div class="out" id="eout" aria-live="polite"></div></div>`
};
const MOUNT = {};
/* ---------- cours des autres modules ---------- */
const fr = (n, d) => `<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const R = (t, b) => `<div class="rule"><b>${t}</b><p>${b}</p></div>`;
Object.assign(COURS, {
'num-e': () => `
<h2>Arrondir un nombre</h2>
<p class="max">Arrondir, c’est remplacer un nombre par un nombre plus simple, proche du premier. On choisit d’abord le <b>rang</b> : l’unité, le dixième, le centième…</p>
${R('Règle', 'On regarde le chiffre juste <b>après</b> le rang demandé. S’il est <b>5, 6, 7, 8 ou 9</b>, on ajoute 1 au chiffre du rang. S’il est <b>0, 1, 2, 3 ou 4</b>, on ne change rien. On supprime ensuite tous les chiffres suivants.')}
<div class="eg">346,85 à l’unité : le chiffre des dixièmes est 8, donc on arrondit à 347.</div>
<div class="eg">15,869 au dixième : le chiffre des centièmes est 6, donc 15,9.</div>
<div class="eg">421,253 au centième : le chiffre des millièmes est 3, donc 421,25.</div>
<h2>Les montants en euros</h2>
<p class="max">Un montant en euros s’arrondit au <b>centime</b>, c’est-à-dire au centième : deux chiffres après la virgule.</p>
<div class="eg">2 034,7183 € ≈ 2 034,72 €</div>`,
'num-g': () => `
<h2>Poser une addition</h2>
<p class="max">On écrit les nombres les uns sous les autres en alignant les <b>unités</b> (ou les <b>virgules</b>). On additionne colonne par colonne en partant de la droite. Si le total d’une colonne dépasse 9, on écrit le chiffre des unités et on <b>retient</b> les dizaines pour la colonne suivante.</p>
<div class="eg">27 + 33 = 60</div>
${R('Décimaux', 'Aligne les virgules, et complète avec des zéros les nombres qui ont moins de décimales : 12,5 + 3,25 → 12,50 + 3,25 = 15,75.')}
<h2>Ordre de grandeur</h2>
<p class="max">Avant de calculer, on peut arrondir pour vérifier que le résultat est vraisemblable : 978 + 568 + 134 est proche de 1 000 + 600 + 100 = 1 700.</p>`,
'num-h': () => `
<h2>Poser une soustraction</h2>
<p class="max">Le plus grand nombre est en haut. On aligne les unités ou les virgules. On soustrait colonne par colonne, en partant de la droite. Si le chiffre du haut est plus petit que celui du bas, on <b>emprunte</b> une dizaine à la colonne de gauche : on ajoute 10 en haut, et on ajoute 1 en bas à gauche.</p>
<div class="eg">2 000 – 1 275 = 725</div>
${R('Vérifier', 'On vérifie par l’addition : résultat + nombre soustrait = nombre de départ.')}`,
'num-i': () => `
<h2>Les tables de multiplication</h2>
<p class="max">Il faut connaître les tables de 2 à 9. En cas de doute, on s’aide de la table de Pythagore, ou d’un calcul : 7 × 8 = 7 × 4 × 2 = 28 × 2 = 56.</p>
<h2>Multiplier des nombres entiers</h2>
<p class="max">On multiplie le nombre du haut par chaque chiffre du nombre du bas, en décalant d’un rang à chaque ligne (on ajoute un zéro, puis deux zéros…). Puis on additionne les lignes.</p>
<h2>Multiplier des décimaux</h2>
${R('Règle', 'On multiplie comme si les nombres étaient entiers, sans les virgules. Dans le résultat, on place la virgule pour avoir autant de décimales qu’il y en a <b>au total</b> dans les deux facteurs.')}
<div class="eg">4,9 × 7,7 : 49 × 77 = 3 773 ; 1 + 1 = 2 décimales → 37,73</div>
<h2>Par 10, 100, 1 000</h2>
<p class="max">Multiplier par 10, 100, 1 000 : on décale la virgule de 1, 2, 3 rangs vers la <b>droite</b> (on ajoute des zéros si besoin).</p>
<div class="eg">52,3 × 100 = 5 230 &nbsp;·&nbsp; 0,012 × 100 = 1,2</div>`,
'num-j': () => `
<h2>Les mots de la division</h2>
<p class="max">Dans 257 : 8 = 32 reste 1 : <b>257</b> est le dividende, <b>8</b> le diviseur, <b>32</b> le quotient et <b>1</b> le reste.</p>
${R('Division euclidienne', 'dividende = diviseur × quotient + reste, avec reste &lt; diviseur. 257 = 8 × 32 + 1.')}
<h2>Continuer avec des décimales</h2>
<p class="max">Quand il reste quelque chose, on peut continuer : on met une virgule au quotient, on abaisse un zéro, et on poursuit. On arrondit au centième quand la division ne s’arrête pas.</p>
<h2>Diviseur décimal</h2>
<p class="max">On ne divise pas par un nombre à virgule : on multiplie le dividende <b>et</b> le diviseur par 10, 100… pour obtenir un diviseur entier. 730,7 : 5,8 devient 7 307 : 58.</p>
<h2>Par 10, 100, 1 000</h2>
<p class="max">On décale la virgule de 1, 2, 3 rangs vers la <b>gauche</b>. 352 : 10 = 35,2.</p>`,
'num-k': () => `
<h2>Dans quel ordre calculer ?</h2>
${R('Les priorités', '1) Les calculs entre <b>parenthèses</b> (de l’intérieur vers l’extérieur). 2) Les <b>multiplications et divisions</b>, de gauche à droite. 3) Les <b>additions et soustractions</b>, de gauche à droite.')}
<div class="eg">12 – 6 : 3 = 12 – 2 = 10 &nbsp;·&nbsp; (12 – 6) : 3 = 6 : 3 = 2</div>
<p class="max">Les parenthèses changent le résultat. 7 × 7 – 7 : 7 = 49 – 1 = 48.</p>
<h2>Traduire une phrase</h2>
<ul class="max"><li>« la somme de 6 et 3 » → (6 + 3)</li><li>« la différence entre 20 et 5 » → (20 – 5)</li><li>« le produit de… » → ×</li><li>« le double » → 2 ×, « le triple » → 3 ×</li></ul>
<div class="eg">Le double de la somme de six et trois : 2 × (6 + 3) = 18</div>`,
'num-m': () => `
<h2>Choisir l’opération</h2>
<ul class="max"><li><b>Addition</b> : on réunit, on ajoute, on cherche un total.</li><li><b>Soustraction</b> : on enlève, on compare, on cherche une différence ou ce qui reste.</li><li><b>Multiplication</b> : on répète la même quantité plusieurs fois.</li><li><b>Division</b> : on partage en parts égales, ou on cherche combien de fois une quantité tient dans une autre.</li></ul>
<h2>Méthode</h2>
<ul class="max"><li>Lis l’énoncé en entier. Que cherche-t-on ?</li><li>Repère les données utiles.</li><li>Écris le calcul, puis calcule.</li><li>Vérifie que la réponse est vraisemblable, et écris la phrase réponse avec l’unité.</li></ul>
${R('Attention', 'Quand on partage des objets entiers (des bottes, des DVD, des cars), on <b>arrondit au nombre supérieur</b> si le reste n’est pas nul : 10,5 DVD → 11 DVD.')}`,
'prop-a': () => `
<h2>Une situation proportionnelle</h2>
<p class="max">Deux grandeurs sont <b>proportionnelles</b> quand on passe de l’une à l’autre en multipliant toujours par le même nombre : le <b>coefficient de proportionnalité</b>.</p>
<div class="scroll"><table class="t cv"><tbody>
<tr><th>Masse de pommes (kg)</th><td>1</td><td>2</td><td>3</td><td>5</td></tr>
<tr><th>Prix (€)</th><td>2,40</td><td>4,80</td><td>7,20</td><td>12,00</td></tr></tbody></table></div>
<p class="max">On passe de la première ligne à la deuxième en multipliant toujours par <b>2,4</b> : c’est le prix d’un kilo.</p>
${R('Reconnaître', 'On divise chaque nombre de la ligne 2 par le nombre de la ligne 1 au-dessus. Si on trouve toujours le même résultat, le tableau est proportionnel. Sinon, il ne l’est pas.')}
${R('Piège', 'Tout n’est pas proportionnel. Un taxi prend 4 € de prise en charge, puis 1,50 € par km : 10 km coûtent 19 €, mais 20 km coûtent 34 €, et non le double. La taille d’un enfant n’est pas non plus proportionnelle à son âge.')}
<h2>Le coefficient</h2>
<p class="max">Coefficient = nombre de la ligne 2 : nombre de la ligne 1. Pour revenir de la ligne 2 à la ligne 1, on <b>divise</b> par ce coefficient.</p>
<div class="eg">Une voiture consomme 6 litres pour 100 km. Coefficient : 6 : 100 = 0,06 litre par km. Pour 350 km : 350 × 0,06 = 21 litres.</div>
<h2>Trouver une valeur manquante</h2>
<p class="max">Des cerises coûtent 4,25 € les 2 kg. Combien coûtent 2,3 kg ? Trois méthodes donnent le même résultat :</p>
<ol class="max" style="padding-left:1.3rem">
<li><b>Le retour à l’unité</b> : 1 kg coûte 4,25 : 2 = 2,125 €. Donc 2,3 kg coûtent 2,3 × 2,125 = 4,8875 € ≈ 4,89 €.</li>
<li><b>Le coefficient</b> : on multiplie la masse par 2,125 (le prix d’un kilo).</li>
<li><b>Le produit en croix</b> : 2,3 × 4,25 : 2 = 4,8875 € ≈ 4,89 €.</li></ol>
<div class="scroll"><table class="t cv"><tbody>
<tr><th>Masse (kg)</th><td class="on">2</td><td class="on">2,3</td></tr>
<tr><th>Prix (€)</th><td class="on">4,25</td><td>?</td></tr></tbody></table></div>
${R('Produit en croix', 'On multiplie les deux nombres qui se font face en diagonale (2,3 et 4,25), puis on divise par le troisième nombre (2).')}
<div class="tool" id="w-prop"></div>
<h2>Recettes et mélanges</h2>
<p class="max">Une recette de crêpes pour 4 personnes : 4 œufs, 50 g de sucre, 40 g de beurre, 3 dl de lait, 130 g de farine. Pour 6 personnes, on multiplie <b>toutes</b> les quantités par 6 : 4 = 1,5.</p>
<div class="eg">6 œufs · 75 g de sucre · 60 g de beurre · 4,5 dl de lait · 195 g de farine</div>
<h2>Au quotidien : comparer des prix</h2>
<p class="max">Une lessive est vendue en baril de 6 kg à 12 €, ou en paquet de 750 g à 2,10 €. Pour comparer, on calcule le <b>prix au kilo</b> (le prix pour 1 kg).</p>
<div class="eg">Baril : 12 : 6 = 2 € le kg. Paquet : 2,10 : 0,75 = 2,80 € le kg. Le baril est moins cher.</div>
<p class="max">C’est le « prix au kg » ou « prix au litre » écrit en petit sur les étiquettes des magasins.</p>`,

'pct-a': () => `
<h2>Ce que veut dire « pour cent »</h2>
<p class="max">Un pourcentage est une fraction de dénominateur 100. 25 % = ${fr(25, 100)} = 0,25 : c’est un quart.</p>
<div class="scroll"><table class="t cv"><thead><tr><th>Pourcentage</th><th>10 %</th><th>25 %</th><th>50 %</th><th>75 %</th><th>100 %</th></tr></thead><tbody>
<tr><th>Décimal</th><td>0,1</td><td>0,25</td><td>0,5</td><td>0,75</td><td>1</td></tr>
<tr><th>De tête</th><td>diviser par 10</td><td>un quart</td><td>la moitié</td><td>trois quarts</td><td>le tout</td></tr></tbody></table></div>
<div class="eg">10 % de 80 = 8 · 5 % de 80 = 4 (la moitié de 10 %) · 15 % de 80 = 8 + 4 = 12</div>
<h2>Prendre un pourcentage</h2>
${R('Prendre p % de N', 'N × p : 100. Par exemple, 60 % de 590 = 590 × 60 : 100 = 354.')}
<div class="eg">Dans un collège de 590 élèves, 60 % mangent à la cantine : 354 élèves.</div>
<h2>Augmenter, diminuer : le coefficient multiplicateur</h2>
${R('Augmenter de p %', 'On multiplie par <b>1 + p/100</b>. Hausse de 23 % : × 1,23.')}
${R('Diminuer de p %', 'On multiplie par <b>1 − p/100</b>. Baisse de 20 % : × 0,80.')}
<div class="scroll"><table class="t cv"><thead><tr><th>Variation</th><th>+ 2 %</th><th>+ 5 %</th><th>+ 20 %</th><th>− 4 %</th><th>− 15 %</th><th>− 50 %</th></tr></thead><tbody>
<tr><th>Coefficient</th><td>1,02</td><td>1,05</td><td>1,2</td><td>0,96</td><td>0,85</td><td>0,5</td></tr></tbody></table></div>
<div class="eg">Une imprimante achetée 60 €, revendue avec 23 % de bénéfice : 60 × 1,23 = 73,80 €.<br>Un costume à 250 € avec une remise de 4 % : 250 × 0,96 = 240 €.</div>
<div class="tool" id="w-pct"></div>
<h2>Calculer un taux</h2>
${R('Taux', 'taux = partie : total × 100.')}
<div class="eg">Une classe de 31 élèves compte 14 garçons : 14 : 31 × 100 ≈ 45,16 % de garçons.</div>
<h2>Retrouver la valeur de départ</h2>
<p class="max">Une voiture coûte 12 800 € après une hausse de 2,4 %. Avant la hausse, elle coûtait 12 800 : 1,024 = 12 500 €.</p>
${R('Piège', 'On <b>divise</b> par le coefficient. On ne retire pas 2,4 % de 12 800 € : on trouverait 12 492,80 €, ce qui est faux.')}
<h2>Plusieurs évolutions de suite</h2>
<p class="max">Les coefficients se multiplient. Une hausse de 10 % suivie d’une baisse de 10 % ne ramène <b>pas</b> au prix de départ :</p>
<div class="eg">100 € × 1,10 = 110 €, puis 110 € × 0,90 = 99 €. Au total : × 0,99, soit une baisse de 1 %.</div>
<h2>Au quotidien</h2>
<ul class="max"><li>Des soldes à − 30 % sur un manteau à 120 € : 120 × 0,70 = 84 €.</li><li>Un salaire de 1 800 € augmente de 3 % : 1 800 × 1,03 = 1 854 €.</li><li>Un livret d’épargne à 3 % par an sur 2 000 € : 2 000 × 0,03 = 60 € d’intérêts.</li></ul>`,

'pct-b': () => `
<h2>Les mots de la facture</h2>
<ul class="max"><li><b>HT</b> : hors taxe, le prix sans la TVA.</li><li><b>TVA</b> : la taxe sur la valeur ajoutée, que le vendeur reverse à l’État.</li><li><b>TTC</b> : toutes taxes comprises, le prix que paie le client. TTC = HT + TVA.</li></ul>
<div class="scroll"><table class="t cv"><thead><tr><th>Taux de TVA</th><th>Pour quoi ?</th><th>Coefficient</th></tr></thead><tbody>
<tr><td>20 %</td><td>la plupart des produits et services</td><td>1,20</td></tr>
<tr><td>10 %</td><td>restaurant, transports, travaux dans un logement</td><td>1,10</td></tr>
<tr><td>5,5 %</td><td>la plupart des aliments, livres, énergie</td><td>1,055</td></tr>
<tr><td>2,1 %</td><td>médicaments remboursés, presse</td><td>1,021</td></tr></tbody></table></div>
<h2>De HT à TTC</h2>
${R('Calcul', 'TVA = HT × taux. TTC = HT × (1 + taux).')}
<div class="eg">1 200 € HT à 20 % : TVA = 1 200 × 0,20 = 240 €. TTC = 1 200 × 1,20 = 1 440 €.</div>
<h2>De TTC à HT</h2>
${R('Calcul', 'HT = TTC : (1 + taux).')}
<div class="eg">1 440 € TTC à 20 % : HT = 1 440 : 1,20 = 1 200 €.</div>
${R('Piège', 'On ne retire pas 20 % du prix TTC : 1 440 − 20 % = 1 152 €, ce qui est faux. La TVA a été calculée sur le HT, pas sur le TTC.')}
<div class="tool" id="w-tva"></div>
<h2>Remise, rabais, ristourne, escompte</h2>
<ul class="max"><li><b>Remise</b> : réduction pour une grosse quantité ou un bon client.</li><li><b>Rabais</b> : réduction pour un défaut ou un retard de livraison.</li><li><b>Ristourne</b> : réduction calculée sur tout ce qu’un client a acheté dans l’année.</li><li><b>Escompte</b> : réduction pour un paiement comptant ou en avance.</li></ul>
${R('Réductions successives', 'Les coefficients se multiplient. 200 € avec une remise de 10 %, puis de 5 % : 200 × 0,90 × 0,95 = 171 €. La baisse totale est de 14,5 %, et non de 15 %.')}
<h2>Au travail : une facture complète</h2>
<p class="max">On calcule toujours dans cet ordre : le total HT, les réductions, le net HT, la TVA, puis le TTC.</p>
<div class="scroll"><table class="t"><tbody>
<tr><td>3 articles à 15 € HT</td><td style="text-align:right">45,00 €</td></tr>
<tr><td>Main-d’œuvre : 4 h à 40 € HT</td><td style="text-align:right">160,00 €</td></tr>
<tr><th>Total HT</th><th style="text-align:right">205,00 €</th></tr>
<tr><td>Remise 5 % (205 × 0,05)</td><td style="text-align:right">− 10,25 €</td></tr>
<tr><th>Net HT</th><th style="text-align:right">194,75 €</th></tr>
<tr><td>TVA 20 % (194,75 × 0,20)</td><td style="text-align:right">38,95 €</td></tr>
<tr><th>Net à payer TTC</th><th style="text-align:right">233,70 €</th></tr></tbody></table></div>`,

'tps-a': () => `
<h2>Les unités de temps</h2>
<div class="scroll"><table class="t"><tbody>
<tr><td>1 minute</td><td>60 secondes</td></tr><tr><td>1 heure</td><td>60 minutes = 3 600 secondes</td></tr>
<tr><td>1 jour</td><td>24 heures</td></tr><tr><td>1 semaine</td><td>7 jours</td></tr>
<tr><td>1 année</td><td>365 jours (366 les années bissextiles), 12 mois, 52 semaines</td></tr><tr><td>1 siècle</td><td>100 ans</td></tr></tbody></table></div>
${R('Attention', 'Le temps ne se compte pas par 10 mais par <b>60</b>. 1 h 50 min n’est pas 1,50 h : c’est presque 2 heures.')}
<h2>Convertir</h2>
<div class="eg">4 h 15 min = 4 × 60 + 15 = 255 min<br>2 h 15 min 30 s = 2 × 3 600 + 15 × 60 + 30 = 8 130 s</div>
<p class="max">Dans l’autre sens, on divise par 3 600 pour les heures, puis le reste par 60 pour les minutes ; le dernier reste donne les secondes.</p>
<div class="eg">7 322 s : 3 600 = 2 h, reste 122 s. 122 : 60 = 2 min, reste 2 s. Donc 7 322 s = 2 h 2 min 2 s.</div>
<h2>Additionner et soustraire des durées</h2>
<p class="max">On calcule unité par unité. Quand on dépasse 60, on convertit ; quand il en manque, on emprunte.</p>
<div class="eg">1 h 45 min + 2 h 30 min = 3 h 75 min = 4 h 15 min (car 75 min = 1 h 15 min)</div>
<div class="eg">5 h 10 min − 2 h 40 min : on ne peut pas enlever 40 de 10. On emprunte 1 h = 60 min : 4 h 70 min − 2 h 40 min = 2 h 30 min.</div>
<h2>Multiplier et diviser une durée</h2>
<div class="eg">1 h 15 min × 3 = 3 h 45 min</div>
<div class="eg">7 h 30 min : 4 → 7 h : 4 = 1 h, reste 3 h. 3 h 30 min = 210 min, et 210 : 4 = 52,5 min = 52 min 30 s. Résultat : 1 h 52 min 30 s.</div>
<h2>La durée entre deux horaires</h2>
<p class="max">On avance par étapes jusqu’aux heures rondes. De 8 h 45 à 17 h 20 :</p>
<div class="eg">8 h 45 → 9 h 00 : 15 min · 9 h 00 → 17 h 00 : 8 h · 17 h 00 → 17 h 20 : 20 min. Total : 8 h 35 min.</div>
<div class="tool" id="w-duree"></div>
<h2>Heures décimales</h2>
<p class="max">Les fiches de paie et les tableurs comptent souvent les heures en nombres décimaux.</p>
${R('Minutes → décimal', 'On divise les minutes par 60. 45 min = 45 : 60 = 0,75 h, donc 9 h 45 min = 9,75 h.')}
${R('Décimal → minutes', 'On multiplie la partie décimale par 60. 0,7 h = 0,7 × 60 = 42 min, donc 7,7 h = 7 h 42 min.')}
<div class="scroll"><table class="t cv"><thead><tr><th>Minutes</th><th>6</th><th>12</th><th>15</th><th>20</th><th>30</th><th>45</th></tr></thead><tbody>
<tr><th>Heure décimale</th><td>0,1</td><td>0,2</td><td>0,25</td><td>≈ 0,33</td><td>0,5</td><td>0,75</td></tr></tbody></table></div>
<div class="tool" id="w-hdec"></div>
<h2>Au travail</h2>
<ul class="max"><li>Payé 12 € de l’heure pour 7 h 30 min : 7,5 × 12 = 90 €. Avec 7,30 h, on trouverait 87,60 € : c’est faux.</li><li>Un temps plein à 35 h par semaine représente environ 151,67 h par mois sur la fiche de paie.</li></ul>`,

'conv-a': () => `
<h2>Les unités de longueur</h2>
<p class="max">Le mètre est l’unité de base. Chaque unité est <b>10 fois</b> plus grande que la suivante : <span class="n">km · hm · dam · m · dm · cm · mm</span>.</p>
${R('Les préfixes', '<b>kilo</b> = 1 000 · <b>hecto</b> = 100 · <b>déca</b> = 10 · <b>déci</b> = un dixième · <b>centi</b> = un centième · <b>milli</b> = un millième. Ils servent aussi pour les grammes et les litres.')}
<h2>Le tableau de conversion</h2>
<p class="max">On écrit le chiffre des unités dans la colonne de l’unité de départ, puis on déplace la virgule jusqu’à la colonne de l’unité voulue, en complétant avec des zéros.</p>
<div class="scroll"><table class="t cv"><thead><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr></thead><tbody>
<tr><td></td><td></td><td></td><td class="on">3,</td><td class="on">5</td><td>0</td><td></td></tr></tbody></table></div>
<div class="eg">3,5 m = 35 dm = 350 cm · 18 km = 18 000 m · 250 cm = 2,5 m · 0,8 km = 800 m</div>
<p><button type="button" class="btn ghost small ouvrir-tableau">📏 Ouvrir le tableau de conversion</button></p>
<div class="tool" id="w-conv"></div>
<h2>Calculer avec des longueurs</h2>
${R('Méthode', 'On convertit tout dans la <b>même unité</b> avant de calculer.')}
<div class="eg">3 km + 2 hm, en hm : 30 hm + 2 hm = 32 hm.</div>
<h2>Les périmètres</h2>
<p class="max">Le périmètre est la longueur du tour d’une figure.</p>
<ul class="max"><li>Rectangle : 2 × (longueur + largeur). Un rectangle de 12 m sur 4 m : 2 × (12 + 4) = 32 m.</li><li>Carré : 4 × côté. Un carré de 5 cm : 20 cm.</li><li>Cercle : 2 × π × rayon, avec π ≈ 3,14. Un cercle de 3 m de rayon : 2 × 3,14 × 3 = 18,84 m.</li></ul>
<div class="tool" id="w-per"></div>
<h2>Au quotidien</h2>
<p class="max">Pour clôturer un jardin rectangulaire de 15 m sur 8 m, il faut 2 × (15 + 8) = 46 m de grillage, moins la largeur du portail.</p>`,

'conv-b': () => `
<h2>Les unités de masse</h2>
<p class="max">Le gramme est l’unité de base : <span class="n">kg · hg · dag · g · dg · cg · mg</span>. Chaque unité est 10 fois plus grande que la suivante. Pour les grosses masses, on utilise aussi le quintal et la tonne.</p>
<ul class="max"><li>1 quintal (q) = 100 kg</li><li>1 tonne (t) = 1 000 kg = 10 q</li></ul>
<p class="max">Dans la vie courante, on dit « poids », mais on mesure une <b>masse</b>.</p>
<h2>Le tableau de conversion</h2>
<div class="scroll"><table class="t cv"><thead><tr><th>t</th><th>q</th><th>10 kg</th><th>kg</th><th>hg</th><th>dag</th><th>g</th><th>dg</th><th>cg</th><th>mg</th></tr></thead><tbody>
<tr><td></td><td></td><td></td><td class="on">8,</td><td class="on">3</td><td>0</td><td>0</td><td></td><td></td><td></td></tr></tbody></table></div>
<div class="eg">8,3 kg = 8 300 g · 2 500 mg = 2,5 g · 3,2 t = 3 200 kg · 450 g = 0,45 kg</div>
<p><button type="button" class="btn ghost small ouvrir-tableau">📏 Ouvrir le tableau de conversion</button></p>
<div class="tool" id="w-conv"></div>
<h2>Calculer avec des masses</h2>
${R('Méthode', 'On convertit tout dans la même unité avant de calculer.')}
<div class="eg">0,75 t − 4,2 q, en kg : 750 kg − 420 kg = 330 kg.</div>
<h2>Au quotidien</h2>
<ul class="max"><li>Un litre d’eau pèse 1 kg.</li><li>Une recette demande 250 g de farine : c’est un quart de kilo, 0,25 kg.</li><li>Un colis de 1 200 g pèse 1,2 kg : il entre dans la tranche « 1 à 2 kg » des tarifs postaux.</li></ul>`,

'conv-c': () => `
<h2>Les unités de capacité</h2>
<p class="max">La capacité, c’est ce qu’un récipient peut contenir. Le litre est l’unité de base : <span class="n">hl · dal · l · dl · cl · ml</span>. Chaque unité est 10 fois plus grande que la suivante.</p>
<ul class="max"><li>1 l = 10 dl = 100 cl = 1 000 ml</li><li>1 hl = 100 l</li></ul>
<h2>Le tableau de conversion</h2>
<div class="scroll"><table class="t cv"><thead><tr><th>hl</th><th>dal</th><th>l</th><th>dl</th><th>cl</th><th>ml</th></tr></thead><tbody>
<tr><td></td><td></td><td class="on">3,</td><td class="on">5</td><td class="on">4</td><td class="on">0</td></tr></tbody></table></div>
<div class="eg">3 540 ml = 3,54 l · 1,5 l = 150 cl · 75 cl = 0,75 l · 2 hl = 200 l</div>
<p><button type="button" class="btn ghost small ouvrir-tableau">📏 Ouvrir le tableau de conversion</button></p>
<div class="tool" id="w-conv"></div>
<h2>Calculer avec des capacités</h2>
${R('Méthode', 'On convertit tout dans la même unité avant de calculer.')}
<div class="eg">25 cl + 2 dl + 10 ml, en cl : 25 cl + 20 cl + 1 cl = 46 cl.</div>
<h2>Au quotidien</h2>
<ul class="max"><li>Une canette contient 33 cl, une bouteille d’eau 1,5 l, une bouteille de vin 75 cl.</li><li>Une cuillère à café de sirop : 5 ml.</li><li>Une baignoire contient environ 150 l, une douche de 5 minutes environ 60 l.</li><li>Un litre, c’est aussi un cube de 10 cm de côté : 1 l = 1 dm³ (voir les volumes).</li></ul>`,

'conv-d': () => `
<h2>Les unités d’aire</h2>
<p class="max">L’aire mesure une surface. On l’exprime en unités carrées : 1 m², c’est un carré de 1 m de côté. Chaque unité est <b>100 fois</b> plus grande que la suivante : <span class="n">km² · hm² · dam² · m² · dm² · cm² · mm²</span>.</p>
${R('Pourquoi 100 ?', 'Un carré de 1 m de côté contient 10 rangées de 10 carrés de 1 dm : 10 × 10 = 100 dm². Donc 1 m² = 100 dm² = 10 000 cm².')}
<h2>Le tableau de conversion</h2>
<p class="max">Il faut <b>deux colonnes par unité</b>. On place le chiffre des unités dans la colonne de <b>droite</b> de l’unité de départ.</p>
<div class="scroll"><table class="t cv"><thead><tr><th colspan="2">km²</th><th colspan="2">hm² (ha)</th><th colspan="2">dam² (a)</th><th colspan="2">m² (ca)</th><th colspan="2">dm²</th><th colspan="2">cm²</th></tr></thead><tbody>
<tr><td></td><td></td><td></td><td class="on">6</td><td>0</td><td>0</td><td>0</td><td>0</td><td></td><td></td><td></td><td></td></tr></tbody></table></div>
<div class="eg">6 hm² = 600 dam² = 60 000 m² · 1 m² = 10 000 cm² · 250 dm² = 2,5 m²</div>
<p><button type="button" class="btn ghost small ouvrir-tableau">📏 Ouvrir le tableau de conversion</button></p>
<div class="tool" id="w-conv"></div>
<h2>Les mesures agraires</h2>
<p class="max">Pour les terrains et les champs :</p>
<ul class="max"><li>1 ca (centiare) = 1 m²</li><li>1 a (are) = 100 m² = 1 dam²</li><li>1 ha (hectare) = 100 a = 10 000 m² = 1 hm²</li></ul>
<div class="eg">3,5 ha = 350 a = 35 000 m². Un terrain de football mesure environ 0,7 ha.</div>
<h2>Calculer une aire</h2>
<ul class="max"><li>Rectangle : longueur × largeur. Un bassin de 27 m sur 15 m : 405 m².</li><li>Carré : côté × côté.</li><li>Triangle : base × hauteur : 2.</li><li>Disque : π × rayon × rayon. Un disque de 2 m de rayon : 3,14 × 2 × 2 = 12,56 m².</li></ul>
${R('Attention', 'Les deux longueurs doivent être dans la <b>même unité</b> : 3 m × 50 cm = 3 m × 0,5 m = 1,5 m².')}
<div class="tool" id="w-aire"></div>
<h2>Au quotidien</h2>
<p class="max">Pour peindre un mur de 4 m sur 2,5 m, il faut couvrir 10 m². Si un litre de peinture couvre 10 m² par couche, deux couches demandent 2 litres.</p>`,

'conv-e': () => `
<h2>Les unités de volume</h2>
<p class="max">Le volume mesure la place occupée par un objet. On l’exprime en unités cubes : 1 m³, c’est un cube de 1 m de côté. Chaque unité est <b>1 000 fois</b> plus grande que la suivante.</p>
${R('Pourquoi 1 000 ?', 'Un cube de 1 m de côté contient 10 × 10 × 10 = 1 000 petits cubes de 1 dm de côté. Donc 1 m³ = 1 000 dm³.')}
<h2>Le tableau de conversion</h2>
<p class="max">Il faut <b>trois colonnes par unité</b>. On place le chiffre des unités dans la colonne de droite de l’unité de départ.</p>
<div class="scroll"><table class="t cv"><thead><tr><th colspan="3">m³</th><th colspan="3">dm³ (l)</th><th colspan="3">cm³ (ml)</th></tr></thead><tbody>
<tr><td></td><td></td><td class="on">1</td><td>0</td><td>0</td><td>0</td><td></td><td></td><td></td></tr></tbody></table></div>
<div class="eg">1 m³ = 1 000 dm³ = 1 000 000 cm³ · 841 000 dm³ = 841 m³</div>
${R('Volume et capacité', '1 dm³ = 1 litre · 1 cm³ = 1 millilitre · 1 m³ = 1 000 litres.')}
<div class="eg">728 ml = 728 cm³ · 2,5 m³ = 2 500 l</div>
<p><button type="button" class="btn ghost small ouvrir-tableau">📏 Ouvrir le tableau de conversion</button></p>
<div class="tool" id="w-conv"></div>
<h2>Calculer un volume</h2>
<ul class="max"><li>Pavé (une boîte) : longueur × largeur × hauteur. Une salle de 8 m sur 6 m, haute de 3 m : 144 m³.</li><li>Cube : côté × côté × côté.</li><li>Cylindre : π × rayon × rayon × hauteur. Une cuve de 1 m de rayon et 2 m de haut : 3,14 × 1 × 1 × 2 = 6,28 m³.</li></ul>
${R('Attention', 'Les trois longueurs doivent être dans la même unité.')}
<div class="tool" id="w-vol"></div>
<h2>Au quotidien</h2>
<p class="max">Un aquarium de 60 cm sur 30 cm, haut de 40 cm : 60 × 30 × 40 = 72 000 cm³ = 72 dm³, soit 72 litres d’eau.</p>`,

'fra-a': () => `
<h2>Les mots des fractions</h2>
<p class="max">Dans ${fr(3, 4)}, <b>3</b> est le <b>numérateur</b> (en haut) et <b>4</b> le <b>dénominateur</b> (en bas). Le dénominateur dit en combien de parts on coupe, le numérateur combien de parts on prend.</p>
<div class="illu">${Parts.dessin(3, 4, 'pizza', 100)}<span>${fr(3, 4)} : 4 parts, on en prend 3</span></div>
<h2>Critères de divisibilité</h2>
<ul class="max"><li>Par <b>2</b> : le nombre est pair (il finit par 0, 2, 4, 6 ou 8).</li><li>Par <b>3</b> : la somme de ses chiffres est dans la table de 3.</li><li>Par <b>4</b> : ses deux derniers chiffres forment un nombre de la table de 4.</li><li>Par <b>5</b> : il finit par 0 ou 5.</li><li>Par <b>9</b> : la somme de ses chiffres est dans la table de 9.</li><li>Par <b>10</b> : il finit par 0.</li></ul>
<div class="eg">126 est pair : divisible par 2. 1 + 2 + 6 = 9 : divisible par 3 et par 9. Il ne finit ni par 0 ni par 5 : pas divisible par 5.</div>
<h2>Nombres premiers et facteurs premiers</h2>
<p class="max">Un nombre premier a exactement deux diviseurs : 1 et lui-même. Les nombres premiers jusqu’à 50 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. Le nombre 1 n’est pas premier.</p>
${R('Décomposer', 'On divise par 2 tant que c’est possible, puis par 3, 5, 7, 11… jusqu’à obtenir 1. Les diviseurs utilisés sont les facteurs premiers.')}
<div class="eg">60 : 2 = 30 · 30 : 2 = 15 · 15 : 3 = 5 · 5 : 5 = 1. Donc 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.</div>
<div class="eg">840 = 2 × 2 × 2 × 3 × 5 × 7 = 2³ × 3 × 5 × 7</div>
<h2>Le PGCD</h2>
<p class="max">Le PGCD (plus grand commun diviseur) de plusieurs nombres est le plus grand nombre qui les divise tous. On garde les facteurs premiers <b>communs</b>, avec le <b>plus petit</b> exposant.</p>
<div class="eg">504 = 2³ × 3² × 7 · 210 = 2 × 3 × 5 × 7 · 168 = 2³ × 3 × 7. Facteurs communs : 2, 3 et 7. PGCD = 2 × 3 × 7 = 42.</div>
<h2>Simplifier une fraction</h2>
<p class="max">On divise le numérateur et le dénominateur par le même nombre. Avec leur PGCD, on obtient directement la fraction <b>irréductible</b> (qu’on ne peut plus simplifier) : ${fr(108, 156)} = ${fr('108 : 12', '156 : 12')} = ${fr(9, 13)}.</p>
<div class="tool" id="w-pgcd"><h3>Simplificateur</h3><p class="sub">Écris deux nombres : on te montre leurs facteurs premiers, leur PGCD et la fraction simplifiée.</p>
  <div class="row"><label>Numérateur<input class="field" id="pn" type="text" inputmode="numeric" value="108"></label><label>Dénominateur<input class="field" id="pd" type="text" inputmode="numeric" value="156"></label></div>
  <div class="out" id="pout" aria-live="polite"></div></div>
<h2>Même dénominateur</h2>
<p class="max">Pour comparer ou additionner deux fractions, on les écrit avec le <b>même dénominateur</b> : un multiple commun, le plus petit possible. On multiplie le numérateur et le dénominateur par le même nombre.</p>
<div class="eg">${fr(3, 4)} et ${fr(5, 6)} → dénominateur 12 → ${fr(9, 12)} et ${fr(10, 12)} · ${fr(1, 10)} et ${fr(13, 20)} → ${fr(2, 20)} et ${fr(13, 20)}</div>`,

'fra-b': () => `
<h2>Additionner et soustraire</h2>
${R('Règle', 'Avec le même dénominateur, on additionne (ou on soustrait) les numérateurs et on garde le dénominateur. Sinon, on met d’abord les fractions au même dénominateur.')}
<div class="eg">${fr(2, 4)} + ${fr(1, 8)} = ${fr(4, 8)} + ${fr(1, 8)} = ${fr(5, 8)}</div>
<div class="illu">${Parts.dessin(4, 8, 'pizza', 90)}<span>+</span>${Parts.dessin(1, 8, 'pizza', 90)}<span>=</span>${Parts.dessin(5, 8, 'pizza', 90)}<span>On coupe tout en 8 parts, puis on compte les parts.</span></div>
<div class="eg">${fr(4, 5)} − ${fr(3, 4)} = ${fr(16, 20)} − ${fr(15, 20)} = ${fr(1, 20)}</div>
${R('Piège', `On n’additionne <b>jamais</b> les dénominateurs : ${fr(1, 2)} + ${fr(1, 2)} = ${fr(2, 2)} = 1, et non ${fr(2, 4)}.`)}
<h2>Multiplier</h2>
<p class="max">On multiplie les numérateurs entre eux et les dénominateurs entre eux. On peut simplifier avant de multiplier, c’est plus facile.</p>
<div class="eg">${fr(7, 5)} × ${fr(3, 7)} = ${fr(21, 35)} = ${fr(3, 5)} (on simplifie par 7) · 3 × ${fr(2, 5)} = ${fr(6, 5)}</div>
<h2>Diviser</h2>
<p class="max">Diviser par une fraction, c’est multiplier par son <b>inverse</b> (on retourne la fraction : l’inverse de ${fr(4, 9)} est ${fr(9, 4)}).</p>
<div class="eg">${fr(2, 3)} : ${fr(4, 9)} = ${fr(2, 3)} × ${fr(9, 4)} = ${fr(18, 12)} = ${fr(3, 2)} · ${fr(9, 7)} : ${fr(3, 7)} = ${fr(9, 7)} × ${fr(7, 3)} = 3</div>
<div class="tool" id="w-frac"></div>
<h2>Fraction d’une quantité</h2>
<p class="max">Les ${fr(3, 7)} de 28 : on divise par le dénominateur (28 : 7 = 4), puis on multiplie par le numérateur (4 × 3 = 12).</p>
<h2>Au quotidien : un budget</h2>
<p class="max">Une famille dépense ${fr(2, 5)} de son budget en hébergement, ${fr(2, 7)} en nourriture et ${fr(1, 7)} en loisirs. Quelle part reste-t-il ?</p>
<div class="eg">Dépenses : ${fr(14, 35)} + ${fr(10, 35)} + ${fr(5, 35)} = ${fr(29, 35)}. Il reste ${fr(35, 35)} − ${fr(29, 35)} = ${fr(6, 35)} du budget.</div>
${R('Toujours', 'Simplifie ta réponse finale.')}`,

'fra-c': () => `
<h2>Une fraction, des parts</h2>
<p class="max">Une pizza coupée en 8 parts égales : si on en mange 3, on a mangé ${fr(3, 8)} de la pizza. Le dénominateur (8) dit en combien de parts on coupe, le numérateur (3) combien on en prend.</p>
<div class="illu">${Parts.dessin(3, 8, 'pizza', 120)}<span>${fr(3, 8)} de la pizza</span></div>
<p class="max">Même idée avec une brochette de kebab de 5 morceaux : si on en mange 2, on a mangé ${fr(2, 5)} de la brochette.</p>
<div class="illu">${Parts.dessin(2, 5, 'brochette', 120)}<span>${fr(2, 5)} de la brochette</span></div>
<div class="tool" id="w-fvis"></div>
<h2>Des fractions égales</h2>
<div class="illu">${Parts.dessin(1, 2, 'pizza', 96)}<span>${fr(1, 2)}</span>${Parts.dessin(2, 4, 'pizza', 96)}<span>${fr(2, 4)}</span>${Parts.dessin(4, 8, 'pizza', 96)}<span>${fr(4, 8)}</span></div>
<p class="max">${fr(1, 2)} = ${fr(2, 4)} = ${fr(4, 8)} : c’est toujours la moitié. On obtient une fraction égale en multipliant (ou en divisant) le haut et le bas par le même nombre.</p>
<div class="eg">${fr(6, 8)} : 6 et 8 sont dans la table de 2. ${fr(6, 8)} = ${fr('6 : 2', '8 : 2')} = ${fr(3, 4)}.</div>
<h2>Comparer</h2>
<ul class="max"><li>Même dénominateur : la plus grande est celle qui a le plus grand numérateur. ${fr(5, 8)} &gt; ${fr(3, 8)}.</li><li>Même numérateur : plus on coupe en parts, plus les parts sont petites. ${fr(1, 3)} &gt; ${fr(1, 4)}.</li></ul>
<div class="illu">${Parts.dessin(1, 3, 'pizza', 96)}<span>${fr(1, 3)} : une grosse part</span>${Parts.dessin(1, 4, 'pizza', 96)}<span>${fr(1, 4)} : une part plus petite</span></div>
<h2>Additionner et soustraire</h2>
<p class="max">Avec de petits dénominateurs, on trouve vite un multiple commun :</p>
<div class="eg">${fr(1, 2)} + ${fr(1, 3)} = ${fr(3, 6)} + ${fr(2, 6)} = ${fr(5, 6)} · ${fr(1, 2)} − ${fr(1, 3)} = ${fr(3, 6)} − ${fr(2, 6)} = ${fr(1, 6)} · ${fr(1, 4)} + ${fr(1, 6)} = ${fr(3, 12)} + ${fr(2, 12)} = ${fr(5, 12)}</div>
<h2>Fraction, décimal, pourcentage</h2>
<p class="max">Une fraction est une division : ${fr(3, 4)} = 3 : 4 = 0,75 = 75 %.</p>
<div class="scroll"><table class="t cv"><thead><tr><th>Fraction</th><th>${fr(1, 2)}</th><th>${fr(1, 4)}</th><th>${fr(3, 4)}</th><th>${fr(1, 5)}</th><th>${fr(1, 10)}</th><th>${fr(1, 3)}</th></tr></thead><tbody>
<tr><th>Décimal</th><td>0,5</td><td>0,25</td><td>0,75</td><td>0,2</td><td>0,1</td><td>≈ 0,33</td></tr>
<tr><th>Pourcentage</th><td>50 %</td><td>25 %</td><td>75 %</td><td>20 %</td><td>10 %</td><td>≈ 33 %</td></tr></tbody></table></div>
<h2>Au quotidien</h2>
<ul class="max"><li>Le loyer prend un tiers d’un salaire de 1 500 € : 1 500 : 3 = 500 €.</li><li>Un réservoir de 60 litres est rempli aux trois quarts : 60 : 4 × 3 = 45 litres.</li><li>« Moitié prix » sur un article à 38 € : 19 €.</li></ul>`,
'prop-b': () => `
<h2>Qu’est-ce qu’une échelle ?</h2>
<p class="max">Un plan ou une carte est une <b>réduction</b> de la réalité. L’échelle dit combien de fois c’est plus petit. Une échelle de <b>1/100</b> veut dire : 1 cm sur le plan représente 100 cm, c’est-à-dire 1 m, dans la réalité.</p>
<div class="scroll"><table class="t cv"><thead><tr><th>Échelle</th><th>1 cm sur le plan =</th><th>Utilisée pour</th></tr></thead><tbody>
<tr><td>1/20</td><td>20 cm</td><td>un meuble, une cuisine</td></tr>
<tr><td>1/50</td><td>50 cm</td><td>un plan d’appartement</td></tr>
<tr><td>1/100</td><td>1 m</td><td>un plan de maison</td></tr>
<tr><td>1/25 000</td><td>250 m</td><td>une carte de randonnée</td></tr>
<tr><td>1/100 000</td><td>1 km</td><td>une carte routière</td></tr></tbody></table></div>
${R('À retenir', 'Une échelle est un tableau de proportionnalité : le coefficient est le nombre écrit sous la barre.')}
<h2>Du plan à la réalité</h2>
${R('Calcul', 'Longueur réelle = longueur sur le plan × le nombre de l’échelle. Puis on convertit dans une unité pratique.')}
<div class="eg">Au 1/100, un mur mesure 4,5 cm sur le plan : 4,5 × 100 = 450 cm = 4,5 m.</div>
<div class="eg">Au 1/25 000, un chemin mesure 18 cm : 18 × 25 000 = 450 000 cm = 4,5 km.</div>
<h2>De la réalité au plan</h2>
${R('Calcul', 'On convertit d’abord la longueur réelle en <b>cm</b>, puis on divise par le nombre de l’échelle.')}
<div class="eg">Une pièce de 3,5 m au 1/50 : 3,5 m = 350 cm ; 350 : 50 = 7 cm sur le plan.</div>
<div class="tool" id="w-echelle"></div>
<h2>Trouver l’échelle</h2>
<p class="max">On met les deux longueurs dans la même unité, puis on divise la longueur réelle par la longueur sur le plan.</p>
<div class="eg">2 cm sur la carte pour 1 km en vrai : 1 km = 100 000 cm ; 100 000 : 2 = 50 000. L’échelle est 1/50 000.</div>
${R('Piège', 'Les deux longueurs doivent être dans la même unité. 5 cm pour 5 m, ce n’est pas 1/1 : 5 m = 500 cm, donc 1/100.')}
<h2>Agrandir et réduire</h2>
<p class="max">Sur une photocopieuse, 150 % agrandit (× 1,5) et 50 % réduit de moitié (× 0,5). Un dessin de 8 cm agrandi à 150 % mesure 12 cm.</p>
<h2>Au quotidien et au travail</h2>
<ul class="max"><li>Sur un plan d’appartement, vérifier qu’un canapé de 2,2 m tient le long d’un mur.</li><li>Sur une carte, estimer la longueur d’une randonnée.</li><li>Lire le plan d’une cuisine ou d’un atelier avant de commander des meubles.</li></ul>`,

'prop-c': () => `
<h2>La vitesse moyenne</h2>
<p class="max">La vitesse moyenne dit quelle distance on parcourt en une heure. Elle s’écrit en <b>km/h</b> (kilomètres par heure).</p>
${R('Les trois formules', 'Vitesse = distance : durée · Distance = vitesse × durée · Durée = distance : vitesse')}
<div class="eg">120 km en 2 h : 120 : 2 = 60 km/h. · À 80 km/h pendant 3 h : 80 × 3 = 240 km. · 300 km à 100 km/h : 300 : 100 = 3 h.</div>
<h2>Attention aux minutes</h2>
<p class="max">Dans les formules, la durée doit être en <b>heures décimales</b>. On convertit les minutes en divisant par 60.</p>
<div class="scroll"><table class="t cv"><thead><tr><th>Minutes</th><th>15</th><th>20</th><th>30</th><th>40</th><th>45</th></tr></thead><tbody>
<tr><th>Heure</th><td>0,25</td><td>≈ 0,33</td><td>0,5</td><td>≈ 0,67</td><td>0,75</td></tr></tbody></table></div>
<div class="eg">45 km en 30 min : 30 min = 0,5 h ; 45 : 0,5 = 90 km/h.</div>
${R('Piège', '1 h 30 n’est pas 1,30 h : c’est 1,5 h. 200 km en 2 h 30 → 200 : 2,5 = 80 km/h.')}
<div class="tool" id="w-vitesse"></div>
<h2>Retrouver une durée en minutes</h2>
<p class="max">Quand la durée tombe à virgule, on multiplie la partie décimale par 60.</p>
<div class="eg">12 km à vélo à 16 km/h : 12 : 16 = 0,75 h = 45 min.</div>
<h2>Heure d’arrivée, heure de départ</h2>
<ul class="max"><li>Heure d’arrivée = heure de départ + durée du trajet.</li><li>Heure de départ = heure d’arrivée − durée du trajet.</li></ul>
<div class="eg">Départ 14 h, 150 km à 100 km/h : 1,5 h = 1 h 30, arrivée à 15 h 30.</div>
<h2>Ordres de grandeur</h2>
<ul class="max"><li>À pied : environ 5 km/h. À vélo : 15 à 20 km/h.</li><li>En ville : 30 à 50 km/h. Sur autoroute : 110 à 130 km/h.</li><li>Pour passer des km/h aux m/s, on divise par 3,6 : 36 km/h = 10 m/s.</li></ul>
<h2>Au travail</h2>
<p class="max">Un livreur, un chauffeur ou un technicien planifie ses tournées avec ces calculs : temps de route, heure de départ pour arriver à l’heure, distance possible dans la journée.</p>`,

'prop-d': () => `
<h2>Le prix unitaire</h2>
<p class="max">Le prix unitaire, c’est le prix pour <b>une</b> unité : un kilo, un litre, une pièce. C’est le « prix au kg » ou « prix au litre » écrit en petit sur les étiquettes.</p>
${R('Calcul', 'Prix unitaire = prix : quantité. La quantité doit être dans l’unité voulue : 750 g = 0,75 kg ; 33 cl = 0,33 l.')}
<div class="eg">750 g à 4,50 € : 4,50 : 0,75 = 6 € le kg. · Une canette de 33 cl à 0,99 € : 0,99 : 0,33 = 3 € le litre.</div>
<h2>Comparer des offres</h2>
<p class="max">Pour savoir quelle offre est la moins chère, on ramène tout au <b>même</b> prix unitaire.</p>
<div class="eg">Pâtes : 1 kg à 1,90 € ou 500 g à 1,05 €. 500 g à 1,05 €, c’est 2,10 € le kg : le grand paquet est moins cher.</div>
<h2>Les promotions</h2>
<ul class="max"><li><b>« 3 pour le prix de 2 »</b> sur une boîte à 4,50 € : on paie 9 € pour 3 boîtes, soit 3 € la boîte (− 33 %).</li><li><b>« Le 2e à − 50 % »</b> sur un article à 8 € : 8 + 4 = 12 € les deux, soit 6 € l’article (− 25 %).</li></ul>
${R('Piège', 'Une promotion n’est intéressante que si on a besoin de la quantité achetée.')}
<h2>Calculer un prix à partir du prix au kg</h2>
<div class="eg">Du jambon à 24 € le kg, on en prend 150 g : 0,15 × 24 = 3,60 €.</div>
<h2>Les taux de change</h2>
<p class="max">Le taux de change dit combien vaut 1 € dans une autre monnaie (il change chaque jour). Avec <b>1 € = 1,08 $</b> :</p>
${R('Euros → autre monnaie', 'On <b>multiplie</b> par le taux : 200 € × 1,08 = 216 $.')}
${R('Autre monnaie → euros', 'On <b>divise</b> par le taux : 540 $ : 1,08 = 500 €.')}
<div class="tool" id="w-change"></div>
<h2>Au travail : devis et commandes</h2>
<ul class="max"><li>Un devis au mètre : 45 m de clôture à 32 € le mètre = 1 440 €.</li><li>Une facture d’un fournisseur étranger : 1 250 $ avec 1 € = 1,25 $ → 1 000 €.</li><li>Comparer deux fournisseurs : on calcule le prix à l’unité de chacun.</li></ul>`,

'pct-c': () => `
<h2>Brut et net</h2>
<p class="max">Le <b>salaire brut</b> est le salaire écrit dans le contrat. On en retire des <b>cotisations salariales</b> (santé, retraite, chômage) pour obtenir le <b>salaire net</b>, versé sur le compte.</p>
${R('Calcul', 'Net = brut × (1 − taux des cotisations). Avec environ 22 % de cotisations : net = brut × 0,78. Le taux exact dépend du contrat.')}
<div class="eg">2 000 € brut : 2 000 × 0,78 = 1 560 € net. · Dans l’autre sens : 1 404 € net : 0,78 = 1 800 € brut.</div>
<h2>Le salaire mensuel</h2>
<p class="max">Un temps plein de 35 heures par semaine correspond à <b>151,67 heures</b> par mois (35 × 52 : 12).</p>
<div class="eg">Taux horaire brut 12 € : 12 × 151,67 = 1 820,04 € brut par mois.</div>
<h2>Les heures supplémentaires</h2>
<p class="max">Au-delà de 35 heures par semaine, les heures sont <b>majorées</b> (payées plus cher). En général : + 25 % pour les 8 premières (de la 36e à la 43e heure), puis + 50 %.</p>
${R('Calcul', 'Heure majorée de 25 % : taux × 1,25. Majorée de 50 % : taux × 1,5.')}
<div class="eg">Taux 12 €, semaine de 45 h : 8 h × 15 € = 120 € et 2 h × 18 € = 36 €. Total des heures supplémentaires : 156 €.</div>
<div class="tool" id="w-salaire"></div>
<h2>Les congés payés</h2>
<p class="max">Un salarié acquiert <b>2,5 jours ouvrables</b> de congés par mois travaillé, soit 30 jours (5 semaines) pour une année complète.</p>
<h2>Augmentations et primes</h2>
<ul class="max"><li>Une augmentation de 3 % sur 1 750 € : 1 750 × 1,03 = 1 802,50 €.</li><li>Un 13e mois : un salaire de plus dans l’année. Pour comparer deux offres, on calcule le total sur l’année.</li></ul>
<h2>Au travail : ce que coûte un salarié</h2>
<p class="max">L’employeur paie aussi des <b>cotisations patronales</b>, environ 40 à 45 % du brut. Un salarié à 2 000 € brut coûte donc environ 2 840 € par mois à l’entreprise.</p>`,

'pct-d': () => `
<h2>Épargner : les intérêts</h2>
<p class="max">Quand on place de l’argent (le <b>capital</b>), la banque verse des <b>intérêts</b>, calculés avec un taux annuel.</p>
<h2>Les intérêts simples</h2>
${R('Calcul', 'Intérêts = capital × taux : 100 × durée en années. Pour 6 mois, la durée vaut 0,5 an ; pour 9 mois, 0,75 an.')}
<div class="eg">1 000 € à 3 % pendant un an : 1 000 × 3 : 100 = 30 €. · 4 000 € à 1,5 % pendant 2 ans : 120 €.</div>
<h2>Les intérêts composés</h2>
<p class="max">Chaque année, les intérêts s’ajoutent au capital et rapportent à leur tour des intérêts. On multiplie par (1 + taux) chaque année.</p>
<div class="eg">1 000 € à 5 % : après 1 an, 1 050 € ; après 2 ans, 1 050 × 1,05 = 1 102,50 €.</div>
<div class="tool" id="w-interets"></div>
<h2>Emprunter : le coût d’un crédit</h2>
${R('Calcul', 'Coût du crédit = total remboursé − somme empruntée. Total remboursé = mensualité × nombre de mensualités.')}
<div class="eg">5 000 € remboursés en 24 mensualités de 225 € : 24 × 225 = 5 400 €. Le crédit coûte 400 €.</div>
<p class="max">Le <b>TAEG</b> (taux annuel effectif global) permet de comparer les crédits : il comprend les intérêts et tous les frais.</p>
<h2>Payer en plusieurs fois</h2>
<ul class="max"><li>« 4 fois sans frais » sur 360 € : 4 versements de 90 €.</li><li>« 3 fois avec 1,5 % de frais » sur 600 € : 609 € en tout, soit 203 € par versement.</li></ul>
${R('Piège', 'Un crédit doit être remboursé : vérifie que la mensualité entre dans ton budget avant de t’engager.')}
<h2>Au travail</h2>
<ul class="max"><li>Une entreprise compare l’achat d’une machine et sa location : 48 loyers de 85 € = 4 080 €, contre 3 500 € à l’achat.</li><li>Un découvert bancaire coûte des <b>agios</b> : 300 € pendant 10 jours à 18 % par an, c’est 300 × 0,18 × 10 : 365 ≈ 1,48 €.</li></ul>`,

'tps-b': () => `
<h2>Lire une fiche horaire</h2>
<p class="max">Une fiche horaire de bus ou de train est un tableau : une ligne par arrêt, une colonne par passage.</p>
<div class="scroll"><table class="t cv"><thead><tr><th>Arrêt</th><th>Bus 1</th><th>Bus 2</th><th>Bus 3</th></tr></thead><tbody>
<tr><th>Gare</th><td>7 h 05</td><td>7 h 35</td><td>8 h 05</td></tr>
<tr><th>Hôpital</th><td>7 h 14</td><td>7 h 44</td><td>8 h 14</td></tr>
<tr><th>Mairie</th><td>7 h 28</td><td>7 h 58</td><td>8 h 28</td></tr></tbody></table></div>
<ul class="max"><li>Durée du trajet Gare → Mairie : 7 h 05 → 7 h 28 = 23 minutes.</li><li>Fréquence : un bus toutes les 30 minutes.</li><li>Pour arriver avant 8 h 15 à la Mairie, on prend le bus de 7 h 35 (arrivée 7 h 58).</li></ul>
${R('Méthode', 'Pour choisir un bus, on part de l’heure où l’on doit <b>arriver</b>, et on remonte la colonne.')}
<h2>Heures sur 24 heures</h2>
<p class="max">En France, on compte de 0 h à 24 h. L’après-midi, on ajoute 12 : 3 heures de l’après-midi (3 p.m. en anglais) = 15 h. Après minuit, on repart de 0 h : 22 h 40 + 3 h 35 = 2 h 15 le lendemain.</p>
<h2>Un planning de travail</h2>
<p class="max">On additionne les plages de travail de chaque jour ; les pauses non payées ne comptent pas.</p>
<div class="scroll"><table class="t"><thead><tr><th>Jour</th><th>Matin</th><th>Après-midi</th><th>Total</th></tr></thead><tbody>
<tr><td>Lundi</td><td>8 h 00 – 12 h 00</td><td>13 h 00 – 17 h 00</td><td>8 h</td></tr>
<tr><td>Mardi</td><td>9 h 30 – 12 h 30</td><td>13 h 15 – 18 h 00</td><td>7 h 45</td></tr></tbody></table></div>
<div class="eg">Semaine de 38 h 30 pour un contrat de 35 h : 3 h 30 d’heures supplémentaires.</div>
<div class="tool" id="w-duree"></div>
<h2>Les postes de nuit et les équipes</h2>
<ul class="max"><li>Un poste de 21 h à 5 h 30 dure 8 h 30, moins la pause.</li><li>Trois équipes qui se relaient sur 24 h travaillent 8 h chacune (les « 3 × 8 »).</li></ul>
<h2>Au quotidien</h2>
<p class="max">Pour un rendez-vous à 14 h 30 avec 40 minutes de trajet et 10 minutes d’avance, on part à 14 h 30 − 50 min = 13 h 40.</p>`,

'tps-c': () => `
<h2>Les mois et les années</h2>
<ul class="max"><li>31 jours : janvier, mars, mai, juillet, août, octobre, décembre.</li><li>30 jours : avril, juin, septembre, novembre.</li><li>Février : 28 jours, ou 29 les années <b>bissextiles</b>.</li></ul>
${R('Astuce', 'Sur les bosses des poings fermés, on récite les mois : une bosse = 31 jours, un creux = 30 jours (ou février).')}
${R('Année bissextile', 'Une année est bissextile si elle se divise par 4 : 2028, 2032… Exception : les siècles, sauf s’ils se divisent par 400 (2000 l’était, 2100 ne le sera pas).')}
<h2>Compter les jours entre deux dates</h2>
<p class="max">On compte jusqu’à la fin du premier mois, puis on ajoute les jours des mois suivants.</p>
<div class="eg">Du 10 mars au 15 avril : du 10 au 31 mars, 21 jours ; plus 15 jours en avril : 36 jours.</div>
${R('Attention', 'Un séjour du 12 au 26 juillet compte 14 <b>nuits</b> mais 15 <b>jours</b> si on compte le premier et le dernier jour. Lis bien ce qui est demandé.')}
<div class="tool" id="w-dates"></div>
<h2>Calculer un âge</h2>
<p class="max">On fait la différence des années, puis on enlève 1 si l’anniversaire n’est pas encore passé cette année.</p>
<div class="eg">Né le 20 décembre 1985, le 13 novembre 2026 : 2026 − 1985 = 41, mais l’anniversaire n’est pas passé : 40 ans.</div>
<h2>Jours ouvrés, jours ouvrables</h2>
<ul class="max"><li><b>Jours ouvrés</b> : les jours travaillés dans l’entreprise, en général du lundi au vendredi (5 par semaine).</li><li><b>Jours ouvrables</b> : du lundi au samedi (6 par semaine), sauf jours fériés. Les congés payés se comptent souvent ainsi.</li></ul>
<div class="eg">Du lundi 2 au vendredi 13 août 2027 : 2 semaines de 5 jours = 10 jours ouvrés.</div>
<h2>Au travail : échéances et délais</h2>
<ul class="max"><li>Une facture du 20 janvier « à 30 jours » doit être payée au plus tard le 19 février.</li><li>Une période d’essai de 2 mois qui commence le 1er février se termine le 31 mars.</li><li>Une livraison « sous 10 jours ouvrés » : on ne compte pas les samedis et dimanches.</li></ul>`
});
/* outils : convertisseur d'unités et simplificateur */
const UNITS = {
  'Longueur': [['km', 3], ['hm', 2], ['dam', 1], ['m', 0], ['dm', -1], ['cm', -2], ['mm', -3]],
  'Poids': [['t', 6], ['q', 5], ['kg', 3], ['hg', 2], ['dag', 1], ['g', 0], ['dg', -1], ['cg', -2], ['mg', -3]],
  'Capacité': [['hl', 2], ['dal', 1], ['l', 0], ['dl', -1], ['cl', -2], ['ml', -3]],
  'Aire': [['km²', 6], ['ha', 4], ['hm²', 4], ['a', 2], ['dam²', 2], ['m²', 0], ['dm²', -2], ['cm²', -4], ['mm²', -6]],
  'Volume': [['m³', 3], ['hl', 2], ['dal', 1], ['l', 0], ['dm³', 0], ['cl', -2], ['ml', -3], ['cm³', -3], ['mm³', -6]]
};
function shiftDec(k, e){ /* décale la virgule de e rangs, sans erreur d'arrondi */
  let [i, d = ''] = k.split(','); const neg = i[0] === '-'; i = i.replace('-', '');
  if(e > 0){ d = d.padEnd(e, '0'); i += d.slice(0, e); d = d.slice(e); }
  else if(e < 0){ i = i.padStart(-e + 1, '0'); d = i.slice(i.length + e) + d; i = i.slice(0, i.length + e); }
  i = i.replace(/^0+(?=\d)/, ''); d = d.replace(/0+$/, '');
  return (neg ? '-' : '') + i + (d ? ',' + d : '');
}
function mountConv(modId){
  const host = document.getElementById('w-conv'); if(!host) return;
  const fam = {'conv-a': 'Longueur', 'conv-b': 'Poids', 'conv-c': 'Capacité', 'conv-d': 'Aire', 'conv-e': 'Volume'}[modId];
  const list = UNITS[fam];
  const opts = (sel) => list.map(u => `<option ${u[0] === sel ? 'selected' : ''}>${u[0]}</option>`).join('');
  const def = {'Longueur': ['m', 'cm'], 'Poids': ['kg', 'g'], 'Capacité': ['l', 'cl'], 'Aire': ['m²', 'cm²'], 'Volume': ['m³', 'dm³']}[fam];
  host.innerHTML = `<h3>Convertisseur</h3><p class="sub">Écris une mesure : on te donne le résultat.</p>
    <div class="row"><label>Valeur<input class="field" id="cv" type="text" inputmode="decimal" value="3,5"></label>
    <label>De<select class="field" id="cf">${opts(def[0])}</select></label><label>En<select class="field" id="ct">${opts(def[1])}</select></label></div>
    <div class="out" id="co" aria-live="polite"></div>`;
  const f = () => {
    const k = numKey(host.querySelector('#cv').value), a = host.querySelector('#cf').value, b = host.querySelector('#ct').value;
    const o = host.querySelector('#co'); if(k === null){ o.textContent = 'Écris un nombre avec des chiffres et une virgule.'; return; }
    const ea = list.find(u => u[0] === a)[1], eb = list.find(u => u[0] === b)[1];
    const r = shiftDec(k, ea - eb);
    o.innerHTML = `<span class="big n">${fmtNum(k)} ${a} = ${fmtNum(r)} ${b}</span>`;
  };
  host.querySelectorAll('input,select').forEach(x => x.addEventListener('input', f)); f();
}
function primeFactors(n){ const o = []; for(let p = 2; n > 1 && p * p <= n; p++) while(n % p === 0){ o.push(p); n /= p; } if(n > 1) o.push(n); return o; }
function gcdN(a, b){ return b ? gcdN(b, a % b) : a; }
function mountPgcd(){
  const a = document.getElementById('pn'), b = document.getElementById('pd'), o = document.getElementById('pout');
  const show = n => primeFactors(n).join(' × ') || '1';
  const f = () => {
    const x = parseInt(a.value, 10), y = parseInt(b.value, 10);
    if(!(x > 0 && y > 0) || x > 1e9 || y > 1e9){ o.textContent = 'Écris deux nombres entiers positifs.'; return; }
    const g = gcdN(x, y);
    o.innerHTML = `<span class="n">${x} = ${show(x)}</span><br><span class="n">${y} = ${show(y)}</span><br>PGCD = <span class="n">${g}</span><br>${fracHtml(x, y)} = ${fracHtml(x / g, y / g)}${g === 1 ? ' (déjà irréductible)' : ''}`;
  };
  a.addEventListener('input', f); b.addEventListener('input', f); f();
}
Object.assign(MOUNT, {'conv-a': [() => mountConv('conv-a')], 'conv-b': [() => mountConv('conv-b')], 'conv-c': [() => mountConv('conv-c')], 'conv-d': [() => mountConv('conv-d')], 'conv-e': [() => mountConv('conv-e')], 'fra-a': [mountPgcd]});

/* outils du cours */
function mountTable(){
  const inp = document.getElementById('tin'), out = document.getElementById('tout'), msg = document.getElementById('tmsg');
  const draw = () => {
    const k = numKey(inp.value);
    if(k === null){ msg.textContent = 'Écris seulement des chiffres et une virgule.'; return; }
    let [ip, dp = ''] = k.split(',');
    if(ip.length > 12 || dp.length > 3){ msg.textContent = 'Le tableau accepte 12 chiffres avant la virgule et 3 après.'; return; }
    msg.textContent = '';
    ip = ip.padStart(12, ' '); dp = dp.padEnd(3, ' ');
    const cls = ['milliards', 'millions', 'mille', 'unités simples'];
    const ipArr = [...ip], dpArr = [...dp];
    out.innerHTML = `<table class="pv" aria-label="Tableau de numération"><thead>
      <tr>${cls.map((c, i) => `<th colspan="3" class="${i ? 'cl' : ''}">${c}</th>`).join('')}<th></th><th colspan="3" class="cl">décimales</th></tr>
      <tr>${[0,1,2,3].map(i => ['c','d','u'].map((l, j) => `<th class="${!j && i ? 'cl' : ''}">${l}</th>`).join('')).join('')}<th></th><th class="cl">dix.</th><th>cent.</th><th>mill.</th></tr></thead>
      <tbody><tr>${ipArr.map((ch, i) => `<td class="${i % 3 === 0 && i ? 'cl' : ''} ${ch.trim() ? 'on' : ''}">${ch.trim()}</td>`).join('')}<td class="sep">${dp.trim() ? ',' : ''}</td>${dpArr.map((ch, i) => `<td class="${i === 0 ? 'cl' : ''} ${ch.trim() ? 'on' : ''}">${ch.trim()}</td>`).join('')}</tr></tbody></table>`;
    out.scrollLeft = out.scrollWidth;
  };
  inp.addEventListener('input', draw); draw();
}
function explainCmp(a, b){
  const A = parseDec(a), B = parseDec(b);
  if(!A || !B) return 'Écris deux nombres avec des chiffres et une virgule.';
  const fa = fmtNum(numKey(a)), fb = fmtNum(numKey(b));
  const c = cmpDec(a, b), sg = c < 0 ? '&lt;' : c > 0 ? '&gt;' : '=';
  const final = `<span class="big n">${fa} ${sg} ${fb}</span>`;
  if(c === 0) return final + 'Ces deux écritures représentent le même nombre. Les zéros à la fin de la partie décimale ne changent pas la valeur.';
  if(A.i !== B.i){
    const bigI = cmpDec(A.i, B.i) > 0 ? A.i : B.i;
    return final + `On compare d’abord les parties entières : <span class="n">${fmtNum(A.i)}</span> et <span class="n">${fmtNum(B.i)}</span>. ${fmtNum(bigI)} est plus grand, donc le nombre qui a cette partie entière est le plus grand.`;
  }
  const n = Math.max(A.d.length, B.d.length), x = A.d.padEnd(n, '0'), y = B.d.padEnd(n, '0');
  let k = 0; while(x[k] === y[k]) k++;
  const names = ['dixièmes', 'centièmes', 'millièmes', 'dix-millièmes', 'cent-millièmes'];
  return final + `Les parties entières sont identiques (<span class="n">${fmtNum(A.i)}</span>). ${k ? `Les ${names.slice(0, k).join(' et les ')} sont identiques aussi. ` : ''}On compare les ${names[k] || 'chiffres suivants'} : <span class="n">${x[k]}</span> et <span class="n">${y[k]}</span>. Comme ${x[k]} ${x[k] < y[k] ? '&lt;' : '&gt;'} ${y[k]}, on conclut.`;
}
function mountCmp(){
  const a = document.getElementById('ca'), b = document.getElementById('cb'), o = document.getElementById('cout');
  const f = () => { o.innerHTML = explainCmp(a.value, b.value); };
  a.addEventListener('input', f); b.addEventListener('input', f); f();
}
function encadre(str, e){
  const k = numKey(str); if(k === null) return null;
  const [ip, dp = ''] = k.split(',');
  const K = Math.max(dp.length, -e, 0);
  const V = BigInt(ip + dp.padEnd(K, '0'));
  const step = 10n ** BigInt(K + e);
  let lo = V - (V % step), hi = lo + step;
  const grid = V % step === 0n;
  if(grid){ lo = V - step; hi = V + step; }
  const dec = Math.max(-e, 0);
  const show = v => { let s = v.toString().padStart(K + 1, '0'); const i = s.slice(0, s.length - K), d = s.slice(s.length - K); return fmtNum(i + (dec ? ',' + d.slice(0, dec) : '')); };
  return {lo: show(lo), hi: show(hi), n: fmtNum(k), grid};
}
function mountEnc(){
  const n = document.getElementById('en'), p = document.getElementById('ep'), o = document.getElementById('eout');
  const names = {'0': 'à l’unité près', '-1': 'au dixième près', '-2': 'au centième près', '1': 'à la dizaine près'};
  const f = () => {
    const r = encadre(n.value, +p.value);
    if(!r){ o.textContent = 'Écris un nombre avec des chiffres et une virgule.'; return; }
    o.innerHTML = `<span class="big n">${r.lo} &lt; ${r.n} &lt; ${r.hi}</span>${r.grid ? 'Le nombre tombe pile sur la précision demandée : on enlève 1 rang et on ajoute 1 rang.' : `On garde les chiffres jusqu’au rang demandé : <span class="n">${r.lo}</span>. On ajoute 1 à ce rang : <span class="n">${r.hi}</span>.`} (${names[p.value]})`;
  };
  n.addEventListener('input', f); p.addEventListener('change', f); f();
}
/* met en forme les nombres du cours (espace insécable fine, chasse fixe) */
function decorate(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(t){
    const p = t.parentElement; if(!p || p.closest('.n,input,select,textarea,table.pv,script,style,.words')) return NodeFilter.FILTER_REJECT;
    return /\d/.test(t.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }});
  const nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(t => {
    const s = t.nodeValue; NUM_RE.lastIndex = 0;
    if(!NUM_RE.test(s)) return; NUM_RE.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, m;
    while((m = NUM_RE.exec(s))){
      frag.append(s.slice(last, m.index));
      const sp = document.createElement('span'); sp.className = 'n'; sp.textContent = m[0].replace(/ /g, NNBSP); frag.append(sp);
      last = m.index + m[0].length;
    }
    frag.append(s.slice(last)); t.replaceWith(frag);
  });
}

/* ---------- outils des cours : proportionnalité, pourcentages, TVA, temps, formes, fractions ---------- */
// Lire un nombre tapé (virgule ou point, espaces) ; null si ce n'est pas un nombre.
const lireNb = v => { const s = String(v).replace(/[\s  ]/g, '').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(s) ? +s : null; };
// Écrire un nombre à la française, arrondi à d décimales, sans zéros inutiles.
const ecrireNb = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); return fmtNum(s.replace('.', ',')).replace('-', '−'); };
const euros = x => fmtNum((Math.round(x * 100) / 100).toFixed(2).replace('.', ',')) + ' €';
const champ = (id, label, val, mode = 'decimal') => `<label>${label}<input class="field" id="${id}" type="text" inputmode="${mode}" autocomplete="off" spellcheck="false" value="${val}"></label>`;
function outil(id, titre, sous, corps, calcul){
  const host = document.getElementById(id); if(!host) return;
  host.innerHTML = `<h3>${titre}</h3><p class="sub">${sous}</p>${corps}<div class="out" aria-live="polite"></div>`;
  const out = host.querySelector('.out');
  const f = () => { out.innerHTML = calcul(sel => host.querySelector(sel)); };
  host.querySelectorAll('input,select').forEach(x => x.addEventListener('input', f)); f();
}
function mountProp(){
  outil('w-prop', 'Produit en croix', 'Écris trois nombres d’un tableau de proportionnalité : on trouve le quatrième.',
    `<div class="row">${champ('pa', 'Ligne 1, colonne 1', '2')}${champ('pb', 'Ligne 2, colonne 1', '4,25')}${champ('pc', 'Ligne 1, colonne 2', '2,3')}</div>`,
    q => {
      const a = lireNb(q('#pa').value), b = lireNb(q('#pb').value), c = lireNb(q('#pc').value);
      if(a === null || b === null || c === null) return 'Écris trois nombres.';
      if(a === 0) return 'Le premier nombre ne peut pas être 0 : on ne divise pas par 0.';
      const x = b * c / a;
      return `<div class="scroll"><table class="t cv"><tbody><tr><td>${ecrireNb(a, 4)}</td><td>${ecrireNb(c, 4)}</td></tr><tr><td>${ecrireNb(b, 4)}</td><td class="on">${ecrireNb(x, 4)}</td></tr></tbody></table></div>
        <span class="big n">${ecrireNb(c, 4)} × ${ecrireNb(b, 4)} : ${ecrireNb(a, 4)} = ${ecrireNb(x, 4)}</span>
        On multiplie en diagonale (${ecrireNb(c, 4)} × ${ecrireNb(b, 4)} = ${ecrireNb(b * c, 4)}), puis on divise par ${ecrireNb(a, 4)}. Le coefficient vaut ${ecrireNb(b, 4)} : ${ecrireNb(a, 4)} = ${ecrireNb(b / a, 4)}.${x !== Math.round(x * 100) / 100 ? ` Arrondi au centième : <span class="n">${ecrireNb(x, 2)}</span>.` : ''}`;
    });
}
function mountPct(){
  outil('w-pct', 'Calculateur de pourcentage', 'Choisis une opération : on te montre le calcul.',
    `<div class="row">${champ('qn', 'Nombre de départ', '250')}${champ('qp', 'Pourcentage (%)', '4')}
     <label>Opération<select class="field" id="qm"><option value="prendre">prendre ce %</option><option value="plus">augmenter de ce %</option><option value="moins" selected>diminuer de ce %</option></select></label></div>`,
    q => {
      const n = lireNb(q('#qn').value), p = lireNb(q('#qp').value), m = q('#qm').value;
      if(n === null || p === null) return 'Écris deux nombres.';
      if(m === 'prendre') return `<span class="big n">${ecrireNb(p)} % de ${ecrireNb(n)} = ${ecrireNb(n * p / 100)}</span>Calcul : ${ecrireNb(n)} × ${ecrireNb(p)} : 100.`;
      const k = m === 'plus' ? 1 + p / 100 : 1 - p / 100;
      if(k < 0) return 'On ne peut pas diminuer de plus de 100 %.';
      return `<span class="big n">${ecrireNb(n)} × ${ecrireNb(k, 4)} = ${ecrireNb(n * k)}</span>${m === 'plus' ? 'Augmenter' : 'Diminuer'} de ${ecrireNb(p)} %, c’est multiplier par 1 ${m === 'plus' ? '+' : '−'} ${ecrireNb(p / 100, 4)} = ${ecrireNb(k, 4)}. ${m === 'plus' ? 'Hausse' : 'Baisse'} : ${ecrireNb(n * p / 100)}.`;
    });
}
function mountTva(){
  outil('w-tva', 'HT, TVA et TTC', 'Écris un montant, choisis le taux et le sens du calcul.',
    `<div class="row">${champ('tm', 'Montant (€)', '1200')}
     <label>Taux<select class="field" id="tt"><option value="20">20 %</option><option value="10">10 %</option><option value="5.5">5,5 %</option><option value="2.1">2,1 %</option></select></label>
     <label>Le montant est<select class="field" id="ts"><option value="ht">hors taxe (HT)</option><option value="ttc">toutes taxes (TTC)</option></select></label></div>`,
    q => {
      const m = lireNb(q('#tm').value), t = +q('#tt').value / 100, k = 1 + t, ht0 = q('#ts').value === 'ht';
      if(m === null) return 'Écris un montant.';
      const ht = ht0 ? m : m / k, ttc = ht0 ? m * k : m;
      const kS = ecrireNb(k, 4);
      return `<div class="scroll"><table class="t"><tbody><tr><td>HT</td><td style="text-align:right">${euros(ht)}</td></tr><tr><td>TVA ${ecrireNb(t * 100, 1)} %</td><td style="text-align:right">${euros(ttc - ht)}</td></tr><tr><th>TTC</th><th style="text-align:right">${euros(ttc)}</th></tr></tbody></table></div>`
        + (ht0 ? `TTC = ${euros(m)} × ${kS}.` : `HT = ${euros(m)} : ${kS}. On divise par le coefficient, on ne retire pas ${ecrireNb(t * 100, 1)} %.`);
    });
}
const hhmm = min => `${Math.floor(min / 60) % 24} h ${String(min % 60).padStart(2, '0')}`;
const hm = min => { min = Math.round(min); const h = Math.floor(min / 60), m = min % 60; return h ? `${h} h${m ? ' ' + String(m).padStart(2, '0') + ' min' : ''}` : `${m} min`; };
function mountDuree(){
  outil('w-duree', 'Durée entre deux horaires', 'Choisis l’heure de début et l’heure de fin.',
    `<div class="row"><label>Début<input class="field" id="d1" type="time" value="08:45"></label><label>Fin<input class="field" id="d2" type="time" value="17:20"></label></div>`,
    q => {
      const [a, b] = [q('#d1').value, q('#d2').value].map(v => /^\d\d:\d\d/.test(v) ? +v.slice(0, 2) * 60 + +v.slice(3, 5) : null);
      if(a === null || b === null) return 'Choisis deux horaires.';
      let d = b - a; const nuit = d < 0; if(nuit) d += 24 * 60;
      const etapes = [];
      let t = a;
      if(t % 60 && d >= 60 - t % 60){ etapes.push(`${hhmm(t)} → ${hhmm(t + 60 - t % 60)} : ${60 - t % 60} min`); t += 60 - t % 60; }
      const fin = a + d, heures = Math.floor((fin - t) / 60);
      if(heures){ etapes.push(`${hhmm(t)} → ${hhmm(t + heures * 60)} : ${heures} h`); t += heures * 60; }
      if(fin - t) etapes.push(`${hhmm(t)} → ${hhmm(fin)} : ${fin - t} min`);
      return `<span class="big n">${hm(d)}</span>${nuit ? 'La fin est le lendemain : on passe minuit. ' : ''}${etapes.join(' · ')}<br>En heures décimales : <span class="n">${ecrireNb(d / 60)}</span> h.`;
    });
}
function mountHdec(){
  outil('w-hdec', 'Heures décimales', 'Écris des heures et des minutes, ou une heure décimale.',
    `<div class="row">${champ('hh', 'Heures', '9', 'numeric')}${champ('hmn', 'Minutes', '45', 'numeric')}${champ('hd', 'ou heure décimale', '7,7')}</div>`,
    q => {
      const h = lireNb(q('#hh').value), m = lireNb(q('#hmn').value), x = lireNb(q('#hd').value);
      let r = '';
      if(h !== null && m !== null) r += `<span class="big n">${h} h ${m} min = ${ecrireNb(h + m / 60)} h</span>${m} : 60 = ${ecrireNb(m / 60, 4)}${(m * 100) % 60 ? ' (arrondi au centième)' : ''}.<br>`;
      if(x !== null){ const ent = Math.floor(x), mn = (x - ent) * 60; r += `<span class="big n">${ecrireNb(x)} h = ${ent} h ${ecrireNb(mn, 1)} min</span>${ecrireNb(x - ent, 4)} × 60 = ${ecrireNb(mn, 2)} min.`; }
      return r || 'Écris des nombres.';
    });
}
const FORMES = {
  per: {titre: 'Calculer un périmètre', exp: '', formes: {
    'Rectangle': {d: ['Longueur', 'Largeur'], f: ([L, l]) => [`2 × (${ecrireNb(L)} + ${ecrireNb(l)})`, 2 * (L + l)]},
    'Carré': {d: ['Côté'], f: ([c]) => [`4 × ${ecrireNb(c)}`, 4 * c]},
    'Cercle': {d: ['Rayon'], f: ([r]) => [`2 × 3,14 × ${ecrireNb(r)}`, 2 * 3.14 * r]}}},
  aire: {titre: 'Calculer une aire', exp: '²', formes: {
    'Rectangle': {d: ['Longueur', 'Largeur'], f: ([L, l]) => [`${ecrireNb(L)} × ${ecrireNb(l)}`, L * l]},
    'Carré': {d: ['Côté'], f: ([c]) => [`${ecrireNb(c)} × ${ecrireNb(c)}`, c * c]},
    'Triangle': {d: ['Base', 'Hauteur'], f: ([b, h]) => [`${ecrireNb(b)} × ${ecrireNb(h)} : 2`, b * h / 2]},
    'Disque': {d: ['Rayon'], f: ([r]) => [`3,14 × ${ecrireNb(r)} × ${ecrireNb(r)}`, 3.14 * r * r]}}},
  vol: {titre: 'Calculer un volume', exp: '³', formes: {
    'Pavé': {d: ['Longueur', 'Largeur', 'Hauteur'], f: ([L, l, h]) => [`${ecrireNb(L)} × ${ecrireNb(l)} × ${ecrireNb(h)}`, L * l * h]},
    'Cube': {d: ['Côté'], f: ([c]) => [`${ecrireNb(c)} × ${ecrireNb(c)} × ${ecrireNb(c)}`, c ** 3]},
    'Cylindre': {d: ['Rayon', 'Hauteur'], f: ([r, h]) => [`3,14 × ${ecrireNb(r)} × ${ecrireNb(r)} × ${ecrireNb(h)}`, 3.14 * r * r * h]}}}
};
function mountForme(type){
  const T = FORMES[type], id = {per: 'w-per', aire: 'w-aire', vol: 'w-vol'}[type];
  const host = document.getElementById(id); if(!host) return;
  host.innerHTML = `<h3>${T.titre}</h3><p class="sub">Choisis la forme et l’unité, puis écris les mesures (toutes dans la même unité).</p>
    <div class="row"><label>Forme<select class="field" id="${id}-f">${Object.keys(T.formes).map(f => `<option>${f}</option>`).join('')}</select></label>
    <label>Unité<select class="field" id="${id}-u">${['mm', 'cm', 'dm', 'm', 'km'].map(u => `<option ${u === 'm' ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div>
    <div class="row" id="${id}-d" style="margin-top:.6rem"></div><div class="out" aria-live="polite"></div>`;
  const sel = host.querySelector(`#${id}-f`), uni = host.querySelector(`#${id}-u`), dims = host.querySelector(`#${id}-d`), out = host.querySelector('.out');
  const calc = () => {
    const F = T.formes[sel.value], v = [...dims.querySelectorAll('input')].map(i => lireNb(i.value));
    if(v.some(x => x === null)) { out.textContent = 'Écris toutes les mesures.'; return; }
    const [txt, r] = F.f(v), u = uni.value + T.exp;
    const litres = type === 'vol' && uni.value === 'dm' ? ` = ${ecrireNb(r)} litres` : type === 'vol' && uni.value === 'cm' ? ` = ${ecrireNb(r)} ml` : type === 'vol' && uni.value === 'm' ? ` = ${ecrireNb(r * 1000)} litres` : '';
    out.innerHTML = `<span class="big n">${txt} = ${ecrireNb(r)} ${u}${litres}</span>${/3,14/.test(txt) ? 'Avec π ≈ 3,14, le résultat est une valeur approchée.' : ''}`;
  };
  const champs = () => { const F = T.formes[sel.value]; dims.innerHTML = F.d.map((l, i) => champ(`${id}-v${i}`, l, [5, 3, 2][i])).join(''); dims.querySelectorAll('input').forEach(i => i.addEventListener('input', calc)); calc(); };
  sel.addEventListener('change', champs); uni.addEventListener('change', calc); champs();
}
function mountFrac(){
  const r = outil('w-frac', 'Calculatrice de fractions', 'Écris deux fractions et choisis l’opération : on te montre chaque étape.',
    `<div class="row" style="align-items:center"><span class="fracin">${champ('fa', '', '2', 'numeric').replace(/<\/?label>/g, '')}<span class="bar2"></span>${champ('fb', '', '3', 'numeric').replace(/<\/?label>/g, '')}</span>
     <select class="field" id="fo" aria-label="Opération"><option>+</option><option>−</option><option>×</option><option value=":">:</option></select>
     <span class="fracin">${champ('fc', '', '4', 'numeric').replace(/<\/?label>/g, '')}<span class="bar2"></span>${champ('fd', '', '5', 'numeric').replace(/<\/?label>/g, '')}</span></div>`,
    q => {
      const [a, b, c, d] = ['#fa', '#fb', '#fc', '#fd'].map(s => lireNb(q(s).value));
      const o = q('#fo').value;
      if([a, b, c, d].some(x => x === null || x < 0 || x !== Math.round(x))) return 'Écris quatre nombres entiers positifs.';
      if(!b || !d) return 'Un dénominateur ne peut pas être 0.';
      if(o === ':' && !c) return 'On ne peut pas diviser par 0.';
      const F = (n, m) => fracHtml(n, m), etapes = [];
      let n, m;
      if(o === '+' || o === '−'){
        const p = b * d / gcdN(b, d);
        etapes.push(b === d ? 'Même dénominateur.' : `Même dénominateur ${p} : ${F(a, b)} = ${F(a * p / b, p)} et ${F(c, d)} = ${F(c * p / d, p)}.`);
        n = o === '+' ? a * p / b + c * p / d : a * p / b - c * p / d; m = p;
        etapes.push(`On ${o === '+' ? 'additionne' : 'soustrait'} les numérateurs : ${F(Math.abs(n) === n ? n : '−' + -n, m)}.`);
      } else if(o === '×'){ n = a * c; m = b * d; etapes.push(`Numérateurs : ${a} × ${c} = ${n}. Dénominateurs : ${b} × ${d} = ${m}.`); }
      else { n = a * d; m = b * c; etapes.push(`On multiplie par l’inverse : ${F(a, b)} × ${F(d, c)} = ${F(n, m)}.`); }
      const g = gcdN(Math.abs(n), m) || 1, ns = n / g, ms = m / g;
      const fin = ms === 1 ? `${ns}` : (ns < 0 ? '−' : '') + F(Math.abs(ns), ms);
      if(g > 1) etapes.push(`On simplifie par ${g}.`);
      return `<span class="big">${F(a, b)} ${o} ${F(c, d)} = ${fin}</span>${etapes.join('<br>')}<br>Valeur décimale : <span class="n">${ecrireNb(n / m, 3)}</span>`;
    });
  [['fa', 'Numérateur de la première fraction'], ['fb', 'Dénominateur de la première fraction'], ['fc', 'Numérateur de la deuxième fraction'], ['fd', 'Dénominateur de la deuxième fraction']].forEach(([i, l]) => { const x = document.getElementById(i); if(x) x.setAttribute('aria-label', l); });
}
function mountFvis(){
  outil('w-fvis', 'Voir une fraction', 'Écris une fraction : on la dessine, avec sa valeur décimale.',
    `<div class="row">${champ('vn', 'Numérateur', '3', 'numeric')}${champ('vd', 'Dénominateur', '8', 'numeric')}
     <label>Dessin<select class="field" id="vm"><option value="pizza">🍕 pizza</option><option value="brochette">🍢 brochette (kebab)</option><option value="barre">▭ barre</option></select></label></div>`,
    q => {
      const n = lireNb(q('#vn').value), d = lireNb(q('#vd').value), mode = q('#vm').value;
      if(n === null || d === null || n < 0 || d < 1 || n !== Math.round(n) || d !== Math.round(d)) return 'Écris deux nombres entiers, le dénominateur au moins 1.';
      if(d > 24 || n > 3 * d) return 'Pour le dessin : un dénominateur jusqu’à 24, et pas plus de 3 unités.';
      const g = gcdN(n, d) || 1;
      const plus = n > d, k = Math.ceil(n / d);
      const quoi = {pizza: plus ? `${k} pizzas coupées chacune en ${d} parts : on prend ${n} parts, plus d’une pizza.` : `Une pizza coupée en ${d} part${d > 1 ? 's' : ''} : on en prend ${n}.`,
        brochette: plus ? `${k} brochettes de ${d} morceaux : on en mange ${n} morceaux, plus d’une brochette.` : `Une brochette de ${d} morceau${d > 1 ? 'x' : ''} : on en mange ${n}.`,
        barre: plus ? `${k} barres partagées chacune en ${d} : on colorie ${n} parts.` : `Une barre partagée en ${d} : on en colorie ${n}.`}[mode];
      return `<div class="parts-zone">${Parts.dessin(n, d, mode, 120)}</div><p class="hint" style="margin:.2rem 0 .6rem">${quoi}</p>
        <span class="big">${fracHtml(n, d)} = <span class="n">${ecrireNb(n / d, 3)}</span>${(n / d * 1000) % 1 ? ' environ' : ''} = <span class="n">${ecrireNb(n / d * 100, 1)} %</span></span>${g > 1 && n ? `Fraction simplifiée : ${fracHtml(n / g, d / g)} (on divise par ${g}).` : n ? 'Cette fraction est déjà irréductible.' : ''}${n > d ? ` C’est plus que 1 : ${Math.floor(n / d)} unité${n >= 2 * d ? 's' : ''} entière${n >= 2 * d ? 's' : ''}${n % d ? ` et ${fracHtml(n % d, d)}` : ''}.` : ''}`;
    });
}
MOUNT['prop-a'] = [mountProp]; MOUNT['pct-a'] = [mountPct]; MOUNT['pct-b'] = [mountTva]; MOUNT['tps-a'] = [mountDuree, mountHdec];
MOUNT['conv-a'].push(() => mountForme('per')); MOUNT['conv-d'].push(() => mountForme('aire')); MOUNT['conv-e'].push(() => mountForme('vol'));
MOUNT['fra-b'] = [mountFrac]; MOUNT['fra-c'] = [mountFvis];

/* ---------- outils des nouveaux modules : échelle, vitesse, change, salaire, intérêts, dates ---------- */
function mountEchelle(){
  outil('w-echelle', 'Calculateur d’échelle', 'Choisis l’échelle et écris une longueur.',
    `<div class="row">${champ('ee', 'Échelle 1/…', '100', 'numeric')}${champ('ev', 'Longueur', '4,5')}
     <label>Cette longueur est<select class="field" id="es"><option value="p">sur le plan (cm)</option><option value="r">réelle (m)</option></select></label></div>`,
    q => {
      const e = lireNb(q('#ee').value), v = lireNb(q('#ev').value), plan = q('#es').value === 'p';
      if(!e || v === null) return 'Écris l’échelle et une longueur.';
      if(plan){ const cm = v * e; return `<span class="big n">${ecrireNb(v)} cm × ${fmtNum(String(e))} = ${ecrireNb(cm)} cm</span>soit ${ecrireNb(cm / 100)} m${cm >= 100000 ? ` ou ${ecrireNb(cm / 100000)} km` : ''} dans la réalité.`; }
      const cm = v * 100; return `<span class="big n">${ecrireNb(cm)} cm : ${fmtNum(String(e))} = ${ecrireNb(cm / e)} cm</span>${ecrireNb(v)} m = ${ecrireNb(cm)} cm dans la réalité ; on divise par ${fmtNum(String(e))} pour le plan.`;
    });
}
function mountVitesse(){
  outil('w-vitesse', 'Vitesse, distance, durée', 'Choisis ce que tu cherches, puis écris les deux autres valeurs.',
    `<div class="row"><label>Je cherche<select class="field" id="vc"><option value="v">la vitesse</option><option value="d">la distance</option><option value="t">la durée</option></select></label>
     ${champ('vd', 'Distance (km)', '150')}${champ('vv', 'Vitesse (km/h)', '100')}${champ('vh', 'Durée : heures', '1', 'numeric')}${champ('vm', 'et minutes', '30', 'numeric')}</div>`,
    q => {
      const c = q('#vc').value, d = lireNb(q('#vd').value), v = lireNb(q('#vv').value), h = lireNb(q('#vh').value) || 0, m = lireNb(q('#vm').value) || 0, t = h + m / 60;
      q('#vd').closest('label').hidden = c === 'd'; q('#vv').closest('label').hidden = c === 'v';
      q('#vh').closest('label').hidden = q('#vm').closest('label').hidden = c === 't';
      if(c === 'v'){ if(d === null || !t) return 'Écris la distance et la durée.'; return `<span class="big n">${ecrireNb(d)} : ${ecrireNb(t, 4)} = ${ecrireNb(d / t)} km/h</span>${h} h ${m} min = ${ecrireNb(t, 4)} h.`; }
      if(c === 'd'){ if(v === null || !t) return 'Écris la vitesse et la durée.'; return `<span class="big n">${ecrireNb(v)} × ${ecrireNb(t, 4)} = ${ecrireNb(v * t)} km</span>${h} h ${m} min = ${ecrireNb(t, 4)} h.`; }
      if(d === null || !v) return 'Écris la distance et la vitesse.';
      const dt = d / v, min = Math.round(dt * 60);
      return `<span class="big n">${ecrireNb(d)} : ${ecrireNb(v)} = ${ecrireNb(dt, 4)} h</span>soit ${hm(min)}.`;
    });
}
function mountChange(){
  outil('w-change', 'Convertisseur de monnaie', 'Écris le taux du jour (combien vaut 1 €) et un montant.',
    `<div class="row">${champ('ct', '1 € =', '1,08')}${champ('cm', 'Montant', '200')}
     <label>Le montant est en<select class="field" id="cs"><option value="e">euros</option><option value="a">autre monnaie</option></select></label></div>`,
    q => {
      const t = lireNb(q('#ct').value), m = lireNb(q('#cm').value), e = q('#cs').value === 'e';
      if(!t || m === null) return 'Écris le taux et un montant.';
      return e ? `<span class="big n">${ecrireNb(m)} € × ${ecrireNb(t, 4)} = ${ecrireNb(m * t)}</span>dans l’autre monnaie : on multiplie par le taux.`
               : `<span class="big n">${ecrireNb(m)} : ${ecrireNb(t, 4)} = ${euros(m / t)}</span>On divise par le taux pour revenir en euros.`;
    });
}
function mountSalaire(){
  outil('w-salaire', 'Heures supplémentaires', 'Écris le taux horaire et le nombre d’heures travaillées dans la semaine.',
    `<div class="row">${champ('st', 'Taux horaire (€)', '12')}${champ('sh', 'Heures dans la semaine', '45')}</div>`,
    q => {
      const t = lireNb(q('#st').value), h = lireNb(q('#sh').value);
      if(t === null || h === null) return 'Écris le taux horaire et les heures.';
      const n = Math.min(h, 35), h25 = Math.max(0, Math.min(h, 43) - 35), h50 = Math.max(0, h - 43);
      const total = n * t + h25 * t * 1.25 + h50 * t * 1.5;
      return `<div class="scroll"><table class="t"><tbody>
        <tr><td>${ecrireNb(n)} h normales × ${euros(t)}</td><td style="text-align:right">${euros(n * t)}</td></tr>
        ${h25 ? `<tr><td>${ecrireNb(h25)} h à + 25 % × ${euros(t * 1.25)}</td><td style="text-align:right">${euros(h25 * t * 1.25)}</td></tr>` : ''}
        ${h50 ? `<tr><td>${ecrireNb(h50)} h à + 50 % × ${euros(t * 1.5)}</td><td style="text-align:right">${euros(h50 * t * 1.5)}</td></tr>` : ''}
        <tr><th>Brut de la semaine</th><th style="text-align:right">${euros(total)}</th></tr></tbody></table></div>
        Net estimé, avec environ 22 % de cotisations : <span class="n">${euros(total * 0.78)}</span>.`;
    });
}
function mountInterets(){
  outil('w-interets', 'Calculateur d’intérêts', 'Écris le capital, le taux et la durée.',
    `<div class="row">${champ('ic', 'Capital (€)', '1000')}${champ('it', 'Taux annuel (%)', '5')}${champ('ia', 'Durée (années)', '2')}
     <label>Intérêts<select class="field" id="im"><option value="s">simples</option><option value="c" selected>composés</option></select></label></div>`,
    q => {
      const c = lireNb(q('#ic').value), t = lireNb(q('#it').value), a = lireNb(q('#ia').value), comp = q('#im').value === 'c';
      if(c === null || t === null || a === null) return 'Écris les trois nombres.';
      if(!comp){ const i = c * t / 100 * a; return `<span class="big n">${ecrireNb(c)} × ${ecrireNb(t)} : 100 × ${ecrireNb(a)} = ${euros(i)}</span>Capital final : <span class="n">${euros(c + i)}</span>.`; }
      if(a !== Math.round(a) || a > 40) return 'Pour les intérêts composés, écris un nombre entier d’années (40 au plus).';
      let x = c, lignes = '';
      for(let k = 1; k <= a; k++){ x *= 1 + t / 100; if(k <= 10) lignes += `<tr><td>Après ${k} an${k > 1 ? 's' : ''}</td><td style="text-align:right">${euros(x)}</td></tr>`; }
      return `<div class="scroll"><table class="t"><tbody>${lignes}</tbody></table></div><span class="big n">Capital final : ${euros(x)}</span>Intérêts gagnés : <span class="n">${euros(x - c)}</span> (en intérêts simples : ${euros(c * t / 100 * a)}).`;
    });
}
function mountDates(){
  outil('w-dates', 'Entre deux dates', 'Choisis deux dates : nombre de jours, de semaines et de jours ouvrés.',
    `<div class="row"><label>Du<input class="field" id="da" type="date" value="2027-03-10"></label><label>au<input class="field" id="db" type="date" value="2027-04-15"></label></div>`,
    q => {
      const a = q('#da').value, b = q('#db').value; if(!a || !b) return 'Choisis deux dates.';
      const A = new Date(a + 'T12:00'), B = new Date(b + 'T12:00'), j = Math.round((B - A) / 864e5);
      if(j < 0) return 'La deuxième date doit être après la première.';
      let ouvres = 0; for(let d = new Date(A); d <= B; d.setDate(d.getDate() + 1)) if(d.getDay() % 6) ouvres++;
      const nom = d => d.toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'});
      return `<span class="big n">${j} jour${j > 1 ? 's' : ''}</span>Du ${nom(A)} au ${nom(B)} : ${Math.floor(j / 7)} semaine${j >= 14 ? 's' : ''} et ${j % 7} jour${j % 7 > 1 ? 's' : ''} (sans compter le premier jour).<br>En comptant les deux dates : ${j + 1} jours, dont <span class="n">${ouvres}</span> jours ouvrés (du lundi au vendredi, jours fériés non retirés).`;
    });
}
MOUNT['prop-b'] = [mountEchelle]; MOUNT['prop-c'] = [mountVitesse]; MOUNT['prop-d'] = [mountChange];
MOUNT['pct-c'] = [mountSalaire]; MOUNT['pct-d'] = [mountInterets]; MOUNT['tps-b'] = [mountDuree]; MOUNT['tps-c'] = [mountDates];

/* ---------- le tableau de conversion VIERGE (volet des pages de Conversion) ----------
   Un outil de travail, comme sur papier : le stagiaire tape les chiffres, un par case, et pose la virgule.
   Rien n'est calculé : l'outil colore seulement l'unité dans laquelle le nombre est écrit
   (la colonne du chiffre placé juste avant la virgule, ou du dernier chiffre s'il n'y a pas de virgule). */
const TABLEAUX = {
  // Deux colonnes vides à gauche : pour écrire 18 km ou 250 hl, il faut de la place avant la plus grande unité.
  long: {titre: 'Longueurs', pref: ['', '', 'kilo', 'hecto', 'déca', 'unité', 'déci', 'centi', 'milli'], unites: ['', '', 'km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']},
  masse: {titre: 'Masses', pref: ['', '', '', '', '', 'kilo', 'hecto', 'déca', 'unité', 'déci', 'centi', 'milli'], unites: ['', '', 't', 'q', '10 kg', 'kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], pasUnite: ['10 kg']},
  cap: {titre: 'Capacités', pref: ['', '', 'hecto', 'déca', 'unité', 'déci', 'centi', 'milli'], unites: ['', '', 'hl', 'dal', 'l', 'dl', 'cl', 'ml']},
  aire: {titre: 'Aires', groupes: [['km²', ''], ['hm²', 'ha'], ['dam²', 'a'], ['m²', ''], ['dm²', ''], ['cm²', ''], ['mm²', '']], par: 2},
  vol: {titre: 'Volumes', groupes: [['m³', ['', '', '']], ['dm³', ['hl', 'dal', 'l']], ['cm³', ['dl', 'cl', 'ml']], ['mm³', ['', '', '']]], par: 3}
};
const FAMILLE_DU_MODULE = {'conv-a': 'long', 'conv-b': 'masse', 'conv-c': 'cap', 'conv-d': 'aire', 'conv-e': 'vol'};
const LIGNES_VIERGES = 3, COULEURS_LIGNES = ['#3b82f6', '#16a34a', '#f59e0b'];
// Les colonnes d'un tableau : l'unité qu'elles représentent (vide si ce n'est pas une unité) et les traits de séparation.
function colonnesTableau(T){
  if(T.unites) return T.unites.map((u, i) => ({u: (T.pasUnite || []).includes(u) ? '' : u, bord: false}));
  if(T.par === 2) return T.groupes.flatMap(([g, alias]) => [{u: '', court: '', bord: true}, {u: alias ? `${g} (${alias})` : g, court: alias || g, bord: false}]);
  return T.groupes.flatMap(([g, sous]) => sous.map((s, j) => ({u: j === 2 ? (s ? `${g} (${s})` : g) : s, court: s || (j === 2 ? g : ''), bord: j === 0})));
}
function mountTableauConv(hostId, fam){
  const host = document.getElementById(hostId); if(!host) return;
  host.innerHTML = `<h3>Tableau de conversion</h3>
    <p class="sub">Tape un chiffre par case (le curseur avance tout seul). Touche le petit rond sous une case pour y mettre la virgule. La case de l’unité se colore : c’est l’unité dans laquelle ton nombre est écrit.</p>
    <div class="row"><label>Grandeur<select class="field tv-choix-menu">${Object.entries(TABLEAUX).map(([k, T]) => `<option value="${k}" ${k === fam ? 'selected' : ''}>${T.titre}</option>`).join('')}</select></label></div>
    <div class="scroll tv-zone"></div>
    <div class="actions"><button type="button" class="btn ghost small tv-tout">Tout effacer</button></div>`;
  const zone = host.querySelector('.tv-zone'), menu = host.querySelector('.tv-choix-menu');
  let cols = [];
  const dessiner = k => {
    const T = TABLEAUX[k]; cols = colonnesTableau(T);
    const n = cols.length, cl = i => cols[i].bord && i > 0 || (!T.unites && i === 0) ? 'cl' : '';
    let tete;
    if(T.unites){
      tete = `<tr class="tv-pref"><th></th>${T.pref.map((p, i) => `<th class="${cl(i)}">${p}</th>`).join('')}<th></th></tr>`
        + `<tr class="tv-unites"><th></th>${T.unites.map((u, i) => `<td class="${cl(i)}" data-h="${i}">${u}</td>`).join('')}<td></td></tr>`;
    } else {
      tete = `<tr class="tv-pref"><th></th>${T.groupes.map(([g]) => `<th colspan="${T.par}" class="cl">${g}</th>`).join('')}<th></th></tr>`
        + `<tr class="tv-unites"><th></th>${cols.map((c, i) => `<td class="${cl(i)}" data-h="${i}">${c.court}</td>`).join('')}<td></td></tr>`;
    }
    const corps = Array.from({length: LIGNES_VIERGES}, (_, l) => `<tr class="tv-ligne" style="--c:${COULEURS_LIGNES[l]}"><th><span class="tv-pastille">${l + 1}</span></th>${Array.from({length: n}, (_, i) =>
      `<td class="${cl(i)}"><input class="tv-case" data-l="${l}" data-i="${i}" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="Ligne ${l + 1}, colonne ${i + 1}"><button type="button" class="tv-virg" data-l="${l}" data-i="${i}" aria-label="Virgule après la colonne ${i + 1}" aria-pressed="false"></button></td>`).join('')}
      <td class="tv-fin"><span class="tv-unite" data-l="${l}" aria-live="polite"></span><button type="button" class="tv-eff" data-l="${l}" aria-label="Effacer la ligne ${l + 1}">✕</button></td></tr>`).join('');
    zone.innerHTML = `<table class="pv cvt tv"><thead>${tete}</thead><tbody>${corps}</tbody></table>`;
    const caseDe = (l, i) => zone.querySelector(`.tv-case[data-l="${l}"][data-i="${i}"]`);
    zone.querySelectorAll('.tv-case').forEach(c => {
      c.addEventListener('input', () => { c.value = c.value.replace(/\D/g, '').slice(-1); colorer(); if(c.value){ const s = caseDe(+c.dataset.l, +c.dataset.i + 1); if(s) s.focus(); } });
      c.addEventListener('keydown', e => {
        const l = +c.dataset.l, i = +c.dataset.i;
        const d = {ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0]}[e.key];
        if(d){ const s = caseDe(l + d[0], i + d[1]); if(s){ e.preventDefault(); s.focus(); } }
        else if(e.key === 'Backspace' && !c.value){ const s = caseDe(l, i - 1); if(s){ e.preventDefault(); s.value = ''; s.focus(); colorer(); } }
        else if(e.key === ',' || e.key === '.'){ e.preventDefault(); virgule(l, c.value ? i : i - 1); }
      });
    });
    // Une seule virgule par ligne : en poser une ailleurs déplace la précédente.
    const virgule = (l, i) => {
      zone.querySelectorAll(`.tv-virg[data-l="${l}"]`).forEach(b => { const oui = +b.dataset.i === i && b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(oui)); b.textContent = oui ? ',' : ''; });
      colorer();
    };
    // L'unité de chaque ligne : la colonne avant la virgule, sinon celle du dernier chiffre.
    const colorer = () => {
      zone.querySelectorAll('.tv-u').forEach(x => { x.classList.remove('tv-u'); x.style.removeProperty('--c'); });
      zone.querySelectorAll('[data-h]').forEach(x => { x.classList.remove('tv-h'); x.style.removeProperty('--c'); });
      for(let l = 0; l < LIGNES_VIERGES; l++){
        const cases = [...zone.querySelectorAll(`.tv-case[data-l="${l}"]`)], v = zone.querySelector(`.tv-virg[data-l="${l}"][aria-pressed="true"]`);
        const derniers = cases.filter(c => c.value).map(c => +c.dataset.i);
        const i = v ? +v.dataset.i : derniers.length ? Math.max(...derniers) : -1, etiquette = zone.querySelector(`.tv-unite[data-l="${l}"]`);
        if(i < 0){ etiquette.textContent = ''; continue; }
        cases[i].parentElement.classList.add('tv-u');
        const h = zone.querySelector(`[data-h="${i}"]`); h.classList.add('tv-h'); h.style.setProperty('--c', COULEURS_LIGNES[l]);
        etiquette.textContent = cols[i].u ? `→ ${cols[i].u}` : '⚠ pas une unité';
        etiquette.classList.toggle('tv-alerte', !cols[i].u);
      }
    };
    zone.querySelectorAll('.tv-virg').forEach(b => b.addEventListener('click', () => virgule(+b.dataset.l, +b.dataset.i)));
    zone.querySelectorAll('.tv-eff').forEach(b => b.addEventListener('click', () => {
      const l = +b.dataset.l; zone.querySelectorAll(`.tv-case[data-l="${l}"]`).forEach(c => c.value = ''); virgule(l, -1); caseDe(l, 0).focus();
    }));
  };
  menu.addEventListener('change', () => dessiner(menu.value));
  host.querySelector('.tv-tout').addEventListener('click', () => dessiner(menu.value));
  dessiner(fam);
}
// Le tableau glisse depuis la droite, dans un volet, sur les pages de cours et d'exercices de Conversion.
// Dans les exercices, le volet ne cache pas la question : pas de voile, et on peut répondre à côté.
function installerVolet(fam, avecVoile){
  const voile = document.createElement('div'); voile.className = 'voile'; if(!avecVoile) voile.hidden = true;
  const volet = document.createElement('aside');
  volet.className = 'volet' + (avecVoile ? '' : ' a-cote'); volet.setAttribute('aria-label', 'Tableau de conversion'); volet.inert = true;
  volet.innerHTML = `<div class="volet-tete"><b>📏 Tableau de conversion</b><button type="button" class="volet-fermer" aria-label="Fermer le tableau">✕</button></div><div class="tool" id="w-tableau-volet"></div>`;
  const languette = document.createElement('button');
  languette.type = 'button'; languette.className = 'languette'; languette.innerHTML = '📏 Tableau'; languette.setAttribute('aria-label', 'Ouvrir le tableau de conversion');
  document.body.append(voile, volet, languette);
  mountTableauConv('w-tableau-volet', fam);
  const ouvrir = oui => {
    volet.classList.toggle('ouvert', oui); voile.classList.toggle('ouvert', oui); volet.inert = !oui; languette.hidden = oui;
    if(oui) volet.querySelector('.volet-fermer').focus(); else languette.focus({preventScroll: true});
  };
  languette.addEventListener('click', () => ouvrir(true));
  volet.querySelector('.volet-fermer').addEventListener('click', () => ouvrir(false));
  voile.addEventListener('click', () => ouvrir(false));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && volet.classList.contains('ouvert')) ouvrir(false); });
  // Les boutons « Ouvrir le tableau » écrits dans les cours.
  document.addEventListener('click', e => { if(e.target.closest('.ouvrir-tableau')) ouvrir(true); });
}

MOUNT['num-a'] = [mountTable]; MOUNT['num-c'] = [mountCmp]; MOUNT['num-d'] = [mountEnc];


/* ---------- les trois sortes de pages ---------- */
function enTete(){
  return `<div class="mhead"><span class="L" aria-hidden="true">${esc(MOD.letter)}</span><h1>${esc(MOD.title)}</h1></div>
    <nav class="tabs" aria-label="Sections du module"><a ${PAGE.type === 'cours' ? 'href="#" aria-current="page"' : vers(coursDe(MOD.id))}>Cours</a><a ${PAGE.type === 'exercices' ? 'href="#" aria-current="page"' : vers(exosDe(MOD.id))}>Exercices</a></nav>`;
}
function viewCours(){
  app.innerHTML = enTete() + `<article class="course">${COURS[MOD.id] ? COURS[MOD.id]() : '<p class="max">Le cours de ce module arrive bientôt. Tu peux déjà faire les exercices.</p>'}</article>
    <div class="actions"><a class="btn" ${vers(exosDe(MOD.id))}>Passer aux exercices</a></div>`;
  decorate(app.querySelector('.course'));
  (MOUNT[MOD.id] || []).forEach(f => f());
  // Le conseil du quiz de positionnement, en haut du cours.
  const pos = lirePosi()[MOD.id];
  if(pos){
    const v = verdict(pos.n, pos.t), bloc = document.createElement('div');
    bloc.className = 'rule'; bloc.innerHTML = `<b>Ton positionnement</b><p>${v.icone} ${v.texte} (${pos.n}/${pos.t} au quiz de positionnement).</p>`;
    app.querySelector('.tabs').after(bloc);
  }
}
function viewSeries(){
  etat = lireEtat();
  const ok = MOD.series.filter(s => { const r = resultat(s.id); return r && r.meilleur / r.total >= .8; }).length;
  app.innerHTML = enTete() + `<p class="hint" style="margin:0 0 1rem">Une série est réussie à 80 %. <span class="n">${ok}</span> réussie${ok > 1 ? 's' : ''} sur <span class="n">${MOD.series.length}</span>.</p>
    <div class="series">${MOD.series.map(s => { const st = seriesStatus(s.id); return `<a class="srow" href="#serie-${s.id}"><div><h3>${esc(s.title)}</h3><small><span class="n">${s.q.length}</span> questions${s.intro ? ' · ' + esc(s.intro) : ''}</small></div><span class="badge ${st.cls}">${st.label}</span></a>`; }).join('')}</div>`;
}
function viewTestIntro(){
  etat = lireEtat();
  const n = TST.sections.reduce((a, s) => a + s.q.length, 0);
  const r = resultat(TST.id);
  app.innerHTML = `<section class="qcard"><div class="kicker">${esc(THM.title)}</div><h1 style="font-size:1.7rem;margin-bottom:.6rem">${esc(TST.title)}</h1>
      <p><span class="n">${n}</span> questions. ${esc(TST.desc || '')}</p>
      <p>${TST.evaluation ? 'Deux parties : des situations de la vie courante, puis des situations de travail. Prends ton temps, et utilise un brouillon. ' : ''}La correction s’affiche à la fin, avec ton score par partie et les modules à revoir. ${TST.evaluation ? 'L’évaluation est réussie' : 'Le test est validé'} à <span class="n">80</span> %.</p>
      ${r ? `<p>Ton meilleur score : <span class="n">${r.meilleur}/${r.total}</span> (${pourcent(r.meilleur, r.total)} %${pourcent(r.meilleur, r.total) >= 80 ? ', validé 🏅' : ''}).</p>` : ''}
      <div class="actions"><button type="button" class="btn" id="go">Commencer ${TST.evaluation ? 'l’évaluation' : 'le test'}</button></div></section>`;
  app.querySelector('#go').addEventListener('click', () => go('test'));
}

/* ---------- le quiz de positionnement ----------
   2 questions par module, prises dans ses séries. 2/2 : acquis ; 1/2 : à survoler ; 0/2 : à travailler.
   Les conseils sont gardés sous « cours-maths:positionnement », pour l'accueil et le haut de chaque cours. */
const CLE_POSI = 'cours-maths:positionnement';
const lirePosi = () => { try{ return (JSON.parse(localStorage.getItem(CLE_POSI)) || {}).modules || {}; }catch(e){ return {}; } };
function verdict(n, t){
  const p = t ? n / t : 0;
  return p >= 1 ? {cls: 'ok', icone: '✅', court: 'Acquis', texte: 'Acquis : tu peux passer ce cours, ou seulement faire une série pour vérifier'}
       : p >= .5 ? {cls: 'mid', icone: '👀', court: 'À survoler', texte: 'À survoler : relis les règles « À retenir » et fais une série'}
       : {cls: '', icone: '📘', court: 'À travailler', texte: 'À travailler : suis le cours en entier, puis fais les séries'};
}
// Le positionnement garde l'utile au quotidien et au travail : pas de nombres premiers, pas de calcul de fractions.
const POSI_EXCLUS = ['fra-a', 'fra-b'];
const modulesPosi = t => t.modules.filter(m => !POSI_EXCLUS.includes(m.id));
// Une question par cours : dans une série « au quotidien », « au travail » ou de situations s'il y en a une.
// Une question qui renvoie à la précédente (« Même lessive… ») ne se comprend pas seule : on l'écarte.
const DEPEND = /^(Même|Mêmes|Avec ce|Avec cette|Avec ces|Toujours|Ce même|La même|Le même|Dans ce|Dans cette|Ensuite|Puis|Et )|précédent|ci-dessus/i;
// Les questions choisies à la main pour certains cours : [série, numéro de la question (0 = la première)].
const POSI_CHOIX = {'num-e': ['num-e-4', 3], 'num-g': ['num-g-4', 2], 'num-h': ['num-h-4', 1], 'num-i': ['num-i-4', 2], 'num-j': ['num-j-3', 12],
  'num-k': ['num-k-6', 0], 'pct-a': ['pct-a-3', 0], 'fra-c': ['fra-c-4', 2]};
function questionsPosi(m){
  const choix = POSI_CHOIX[m.id], serie = choix && m.series.find(s => s.id === choix[0]);
  if(serie && serie.q[choix[1]]) return [serie.q[choix[1]]];
  const concret = m.series.find(s => /quotidien|travail|situation|problème/i.test(s.title));
  const s = concret || m.series[0], seules = s.q.filter(q => !DEPEND.test(q.p || ''));
  return [seules[1] || seules[0] || s.q[0]];
}
// Les outils autorisés : calculatrice pour les opérations complexes, les pourcentages et la proportionnalité ;
// calculatrice et convertisseur pour les conversions.
const POSI_CALCUL = ['num-i', 'num-j', 'num-m'];
const outilsPosi = mod => ({calc: POSI_CALCUL.includes(mod) || /^(pct|prop|conv)-/.test(mod), conv: /^conv-/.test(mod)});
function startPosi(choix){
  const themes = choix === 'tout' ? THEMES : THEMES.filter(t => t.id === choix);
  if(!themes.length) return go('');
  const qs = themes.flatMap(t => modulesPosi(t).flatMap(m => questionsPosi(m).map(q => ({q, sec: `${t.title} · ${m.letter} ${m.title}`, secId: m.id, mod: m.id}))));
  startRun({id: 'positionnement-' + choix, title: 'Quiz de positionnement', mode: 'test', posi: true, choix}, qs);
}
function resultatPosi(revoir){
  VoletOutils.fermer();
  const posi = lirePosi();
  let titre = 'Tes conseils de travail';
  const fin = !revoir && run && run.posi;
  if(fin){
    const parMod = {};
    run.res.forEach(r => { const x = parMod[r.mod] = parMod[r.mod] || {n: 0, t: 0}; x.t++; if(r.ok) x.n++; });
    Object.entries(parMod).forEach(([id, x]) => { posi[id] = {...x, date: new Date().toISOString()}; });
    try{ localStorage.setItem(CLE_POSI, JSON.stringify({modules: posi})); }catch(e){}
    const good = run.res.filter(r => r.ok).length, lib = run.choix === 'tout' ? 'tous les thèmes' : THEMES.find(t => t.id === run.choix).title;
    noter('positionnement-' + run.choix, {type: 'Positionnement', titre: 'Positionnement : ' + lib, score: good, total: run.res.length, detail: detailDe(run.res), duree: Date.now() - run.debut});
    titre = `Résultat : ${good} / ${run.res.length}`;
  }
  const themes = THEMES.filter(t => modulesPosi(t).some(m => posi[m.id]));
  if(!themes.length) return viewPosiIntro();
  const compte = {Acquis: 0, 'À survoler': 0, 'À travailler': 0};
  themes.forEach(t => modulesPosi(t).forEach(m => { if(posi[m.id]) compte[verdict(posi[m.id].n, posi[m.id].t).court]++; }));
  app.innerHTML = `<a class="crumb" href="#">← Le positionnement</a>
    <section class="qcard"><div class="kicker">Quiz de positionnement</div><h1 style="font-size:1.6rem;margin-bottom:.6rem">${esc(titre)}</h1>
      <p>✅ <b>${compte.Acquis}</b> cours acquis${compte['À survoler'] ? ` · 👀 <b>${compte['À survoler']}</b> à survoler` : ''} · 📘 <b>${compte['À travailler']}</b> à travailler.</p>
      <p class="hint">Commence par les cours « à travailler ». Le conseil s’affiche aussi en haut de chaque cours.</p></section>
    ${themes.map(t => `<h2 class="sect">${esc(t.title)}</h2><div class="series">${modulesPosi(t).map(m => { const x = posi[m.id];
      if(!x) return `<div class="srow"><div><h3>${esc(m.letter)} · ${esc(m.title)}</h3><small>Pas encore positionné</small></div><span class="badge">—</span></div>`;
      const v = verdict(x.n, x.t);
      return `<a class="srow" ${vers(coursDe(m.id))}><div><h3>${esc(m.letter)} · ${esc(m.title)}</h3><small>${v.icone} ${esc(v.texte)}</small></div><span class="badge ${v.cls}">${v.court} ${x.n}/${x.t}</span></a>`; }).join('')}</div>`).join('')}
    ${fin ? `<details class="qcard" style="margin-top:1rem"><summary>Voir mes réponses</summary>${missedList(run.res) || '<p>Toutes les réponses sont justes.</p>'}</details>` : ''}`;
  app.focus();
}
/* ---------- la calculatrice (et le convertisseur) du positionnement ----------
   Un volet à droite, à côté de la question ; il ne propose que les outils autorisés pour la question en cours. */
// Calcul d'une expression tapée : + − × ÷, parenthèses, virgule et % (12 % = 0,12). Aucune évaluation de code.
function calculer(texte){
  const t = String(texte).replace(/\s/g, '').replace(/,/g, '.').replace(/[x×*]/g, '×').replace(/[/:÷]/g, '÷').replace(/[−–]/g, '-');
  let i = 0;
  const nombre = () => { const m = t.slice(i).match(/^\d+(\.\d*)?|^\.\d+/); if(!m) throw 0; i += m[0].length; let v = parseFloat(m[0]); if(t[i] === '%'){ i++; v /= 100; } return v; };
  const facteur = () => {
    if(t[i] === '-'){ i++; return -facteur(); }
    if(t[i] === '+'){ i++; return facteur(); }
    if(t[i] === '('){ i++; const v = somme(); if(t[i] !== ')') throw 0; i++; if(t[i] === '%'){ i++; return v / 100; } return v; }
    return nombre();
  };
  const produit = () => { let v = facteur(); while(t[i] === '×' || t[i] === '÷'){ const o = t[i++], w = facteur(); if(o === '÷' && w === 0) throw 'zéro'; v = o === '×' ? v * w : v / w; } return v; };
  const somme = () => { let v = produit(); while(t[i] === '+' || t[i] === '-'){ const o = t[i++], w = produit(); v = o === '+' ? v + w : v - w; } return v; };
  try{ if(!t) return null; const v = somme(); if(i !== t.length) return null; return v; }catch(e){ return e === 'zéro' ? 'zéro' : null; }
}
const VoletOutils = (() => {
  let volet, onglets, corps, mod = null, ouvert = false, onglet = 'calc', convDe = null;
  function creer(){
    volet = document.createElement('aside');
    volet.className = 'volet a-cote'; volet.inert = true; volet.setAttribute('aria-label', 'Outils autorisés');
    volet.innerHTML = `<div class="volet-tete"><b>Outils autorisés</b><button type="button" class="volet-fermer" aria-label="Fermer">✕</button></div>
      <div class="niveaux tv-choix outils-onglets" role="group" aria-label="Outil"></div>
      <div class="outil-calc"><div class="calc">
        <label class="sr" for="calc-e">Calcul</label><input id="calc-e" class="field calc-ecran" autocomplete="off" spellcheck="false" inputmode="none" placeholder="0">
        <div class="calc-res" aria-live="polite"></div>
        <div class="calc-touches">${['C', '⌫', '(', ')', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '%', '+'].map(k => `<button type="button" data-k="${k}" class="${/[÷×−+=]/.test(k) ? 'op' : /[C⌫()%]/.test(k) ? 'fn' : ''}">${k}</button>`).join('')}<button type="button" data-k="=" class="egal">=</button></div>
        <p class="hint">Tu peux aussi taper au clavier : 12,5 × 4 ou 250 × 20 %.</p></div></div>
      <div class="outil-conv tool" id="w-conv"></div>`;
    document.body.append(volet);
    onglets = volet.querySelector('.outils-onglets');
    const e = volet.querySelector('#calc-e'), res = volet.querySelector('.calc-res');
    const maj = () => { const v = calculer(e.value); res.textContent = v === null ? '' : v === 'zéro' ? 'On ne divise pas par 0.' : '= ' + ecrireNb(v, 6); };
    e.addEventListener('input', maj);
    e.addEventListener('keydown', ev => { if(ev.key === 'Enter'){ ev.preventDefault(); egal(); } });
    const egal = () => { const v = calculer(e.value); if(typeof v === 'number'){ e.value = ecrireNb(v, 6).replace(/\s/g, ''); maj(); } };
    volet.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      if(k === 'C') e.value = ''; else if(k === '⌫') e.value = e.value.slice(0, -1); else if(k === '=') return egal(); else e.value += k;
      maj();
    }));
    volet.querySelector('.volet-fermer').addEventListener('click', () => afficher(false));
    document.addEventListener('keydown', ev => { if(ev.key === 'Escape' && ouvert) afficher(false); });
  }
  function afficher(oui, quoi, curseur = true){
    if(!volet) creer();
    if(quoi) onglet = quoi;
    ouvert = oui; volet.classList.toggle('ouvert', oui); volet.inert = !oui;
    const o = outilsPosi(mod);
    if(onglet === 'conv' && !o.conv) onglet = 'calc';
    onglets.innerHTML = [o.calc ? ['calc', '🧮 Calculatrice'] : null, o.conv ? ['conv', '🔄 Convertisseur'] : null].filter(Boolean)
      .map(([k, n]) => `<button type="button" data-o="${k}" aria-pressed="${k === onglet}">${n}</button>`).join('');
    onglets.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => afficher(true, b.dataset.o)));
    volet.querySelector('.outil-calc').hidden = onglet !== 'calc';
    volet.querySelector('.outil-conv').hidden = onglet !== 'conv';
    // Le convertisseur se règle sur la grandeur de la question.
    if(o.conv && convDe !== mod){ convDe = mod; mountConv(mod); }
    if(oui && curseur) (onglet === 'calc' ? volet.querySelector('#calc-e') : volet.querySelector('.volet-fermer')).focus({preventScroll: true});
  }
  // À chaque question : les boutons ouvrent le volet ; une question sans outil autorisé le referme.
  function question(m){
    mod = m;
    const o = outilsPosi(m);
    app.querySelectorAll('[data-outil]').forEach(b => b.addEventListener('click', () => afficher(true, b.dataset.outil)));
    if(ouvert){ if(o.calc || o.conv) afficher(true, null, false); else afficher(false); }
  }
  return {question, fermer: () => volet && afficher(false)};
})();

function viewPosiIntro(){
  const posi = lirePosi(), fait = t => modulesPosi(t).filter(m => posi[m.id]).length, nb = t => modulesPosi(t).length;
  app.innerHTML = `<section class="qcard"><div class="kicker">Par où commencer ?</div><h1 style="font-size:1.7rem;margin-bottom:.6rem">Quiz de positionnement</h1>
      <p>Une question par cours, sur des situations de la vie courante et du travail, pour savoir ce que tu sais déjà. À la fin, chaque cours reçoit un conseil :</p>
      <ul class="max"><li>✅ <b>Acquis</b> : tu peux passer ce cours.</li><li>📘 <b>À travailler</b> : suis le cours, puis fais les séries.</li></ul>
      <p>Pas de correction pendant le quiz. Prends un brouillon. Pour les calculs longs, les pourcentages, la proportionnalité et les conversions, une <b>calculatrice</b> (et un <b>convertisseur</b> pour les conversions) s’ouvre à côté de la question. Tu peux tout faire d’un coup ou thème par thème.</p>
      <div class="actions"><a class="btn" href="#posi-tout">Tout le positionnement (${THEMES.reduce((a, t) => a + nb(t), 0)} questions)</a>
      ${Object.keys(posi).length ? '<a class="btn ghost" href="#resultats">Voir mes conseils</a>' : ''}</div></section>
    <h2 class="sect">Ou un thème à la fois</h2>
    <div class="series">${THEMES.map(t => `<a class="srow" href="#posi-${t.id}"><div><h3>${esc(t.title)}</h3><small><span class="n">${nb(t)}</span> question${nb(t) > 1 ? 's' : ''} · ${modulesPosi(t).length} cours</small></div><span class="badge ${fait(t) === modulesPosi(t).length ? 'ok' : ''}">${fait(t) ? (fait(t) === modulesPosi(t).length ? 'Fait' : `${fait(t)}/${modulesPosi(t).length}`) : 'À faire'}</span></a>`).join('')}</div>`;
}

/* ---------- routage par le hash ---------- */
function go(h){ if(location.hash.slice(1) === h) route(); else location.hash = h; }
function route(){
  const h = location.hash.slice(1);
  let m;
  if(PAGE.type === 'cours') viewCours();
  else if(POSI) (m = h.match(/^posi-(\w+)$/)) ? startPosi(m[1]) : h === 'resultats' ? resultatPosi(true) : viewPosiIntro();
  else if(PAGE.type === 'quiz') h === 'test' ? startTest() : viewTestIntro();
  else if((m = h.match(/^serie-([\w-]+)$/))) startSeries(m[1]);
  else viewSeries();
  window.scrollTo(0, 0);
  if(!/^(serie-|test$|posi-)/.test(h)) app.focus({preventScroll: true});
}
window.addEventListener('hashchange', route);
if(MOD && FAMILLE_DU_MODULE[MOD.id] && (PAGE.type === 'cours' || PAGE.type === 'exercices')) installerVolet(FAMILLE_DU_MODULE[MOD.id], PAGE.type === 'cours');
route();
