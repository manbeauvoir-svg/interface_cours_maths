/*
  LES OUTILS COMMUNS AUX JEUX DE MATHS.
  Chaque jeu charge, dans l'ordre : livret/export-resultat.js, livret/resultat-activite.js, jeux/jeux.js, puis son propre script.
  Le style vient de numeration/numeration.css (couleurs, boutons, cartes) et de jeux/jeux.css (grilles).
*/
const Jeu = (() => {
  const CLE_TAILLE = 'cours-maths:livret:grand';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const hasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const choisir = l => l[Math.floor(Math.random() * l.length)];
  function melanger(l){ l = l.slice(); for(let i = l.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }
  // Un nombre à la française : 12 345,5
  const nb = n => String(n).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  function taille(n){
    document.documentElement.dataset.size = String(n);
    try{ localStorage.setItem(CLE_TAILLE, String(n)); }catch(e){}
    document.querySelectorAll('.sizes button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.size === n)));
  }

  // La barre du haut, le titre et la consigne. Renvoie la zone de jeu.
  function page({lettre, titre, consigne}){
    const wrap = $('wrap');
    wrap.innerHTML = `<header class="top">
        <span class="brand"><span class="mark" aria-hidden="true">${esc(lettre)}</span><span class="t">Jeux · ${esc(titre)}</span></span>
        <div class="sizes" role="group" aria-label="Taille du texte">
          <button type="button" data-size="0" aria-label="Texte normal">A</button>
          <button type="button" data-size="1" aria-label="Texte grand">A</button>
          <button type="button" data-size="2" aria-label="Texte très grand">A</button>
        </div>
      </header>
      <main id="app">
        <div class="mhead"><span class="L" aria-hidden="true">${esc(lettre)}</span><h1>${esc(titre)}</h1></div>
        <p class="theme-sub">${consigne}</p>
        <div id="jeu"></div>
        <div id="score-zone"></div>
      </main>`;
    document.querySelectorAll('.sizes button').forEach(b => b.addEventListener('click', () => taille(+b.dataset.size)));
    taille((() => { try{ return +localStorage.getItem(CLE_TAILLE) || 0; }catch(e){ return 0; } })());
    return $('jeu');
  }

  // Des boutons de niveau ; `choix` est appelé avec l'identifiant choisi.
  function niveaux(zone, liste, actuel, choix){
    zone.innerHTML = `<div class="niveaux" role="group" aria-label="Niveau">${liste.map(n =>
      `<button type="button" data-n="${n.id}" aria-pressed="${n.id === actuel}">${esc(n.titre)}</button>`).join('')}</div>`;
    zone.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      zone.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      choix(b.dataset.n);
    }));
  }

  // Le score de la séance, enregistré pour « Mon bilan » après chaque partie.
  function compteur(titre, unite){
    let score = 0, total = 0;
    const detail = [];
    return {
      partie(ok, q, donne, bonne){
        total++; if(ok) score++;
        detail.push({q, donne: donne == null ? '' : String(donne), bonne: bonne == null ? '' : String(bonne), ok});
        if(typeof ResultatActivite !== 'undefined') ResultatActivite.terminer({zone: $('score-zone'), titre, type: 'Jeu', score, total, detail: detail.slice(-40), unite});
      }
    };
  }

  // Un message sous le jeu : ok, bad ou neutre.
  function message(el, genre, titre, texte){
    el.innerHTML = genre
      ? `<div class="fb ${genre}" role="status"><strong>${esc(titre)}</strong>${texte ? `<p class="why">${texte}</p>` : ''}</div>`
      : (texte ? `<p class="hint" role="status">${texte}</p>` : '');
  }

  return {$, esc, hasard, choisir, melanger, nb, page, niveaux, compteur, message};
})();
