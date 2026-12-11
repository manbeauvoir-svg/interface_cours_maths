/*
  MODIFIER LE SITE EN LIGNE (back office).
  Tout passe par l'API de GitHub avec la clé personnelle de la formatrice : aucun serveur.
  Chaque enregistrement crée une version dans l'historique du dépôt.
  Sur le PC, METTRE_EN_LIGNE.bat récupère ces modifications avant chaque publication (SYNCHRONISER_EN_LIGNE.ps1).
*/
(() => {
  const DEPOT = "manbeauvoir-svg/interface_cours_maths";
  const SITE = "https://manbeauvoir-svg.github.io/interface_cours_maths/";
  const BRANCHE = "main";
  const API = "https://api.github.com/repos/" + DEPOT;
  const FICHIER_QUESTIONS = "activites/numeration/donnees.js";
  const CLE_STOCKAGE = "cours-maths-cle-github";

  const $ = id => document.getElementById(id);
  function el(tag, attrs = {}, ...enfants) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k in e && k !== "list") e[k] = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of enfants.flat()) if (c !== null && c !== undefined && c !== false) e.append(c);
    return e;
  }
  const etat = (texte, genre = "") => { const m = $("etat"); m.textContent = texte; m.className = "msg " + genre; };
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const echapRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const taille = n => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " Mo" : Math.max(1, Math.round(n / 1024)) + " Ko";

  /* ---------- GitHub ---------- */
  let cle = localStorage.getItem(CLE_STOCKAGE) || sessionStorage.getItem(CLE_STOCKAGE) || "";
  let arbre = new Map();          // chemin -> { sha, size }
  const textes = new Map();       // chemin -> texte lu (cache)

  async function gh(chemin, options = {}, brut = false) {
    const r = await fetch(chemin.startsWith("http") ? chemin : API + chemin, {
      ...options, cache: "no-store",
      headers: { Authorization: "Bearer " + cle, Accept: brut ? "application/vnd.github.raw" : "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(options.headers || {}) }
    });
    if (!r.ok) {
      let detail = ""; try { detail = (await r.json()).message || ""; } catch {}
      const err = new Error(
        r.status === 401 ? "La clé GitHub n'est pas valable (ou a expiré)." :
        r.status === 403 || r.status === 404 ? "Accès refusé : la clé doit avoir le droit « Contents : Read and write » sur le dépôt du site." :
        r.status === 409 ? "Ce fichier a été modifié entre-temps. Rechargez-le, puis recommencez." :
        r.status === 422 ? "GitHub a refusé l'enregistrement : " + detail :
        "Erreur GitHub " + r.status + " : " + detail);
      err.status = r.status;
      throw err;
    }
    if (r.status === 204) return null;
    return brut ? new Uint8Array(await r.arrayBuffer()) : r.json();
  }
  async function chargerArbre() {
    const t = await gh(`/git/trees/${BRANCHE}?recursive=1`);
    arbre = new Map(t.tree.filter(x => x.type === "blob").map(x => [x.path, { sha: x.sha, size: x.size }]));
  }
  const versB64 = octets => { let s = ""; for (let i = 0; i < octets.length; i += 0x8000) s += String.fromCharCode.apply(null, octets.subarray(i, i + 0x8000)); return btoa(s); };
  const depuisB64 = b64 => Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0));
  const cheminApi = p => p.split("/").map(encodeURIComponent).join("/");

  async function lireOctets(chemin) {
    const info = arbre.get(chemin);
    if (!info) throw new Error("Fichier introuvable : " + chemin);
    const b = await gh(`/git/blobs/${info.sha}`);
    return depuisB64(b.content);
  }
  async function lireTexte(chemin, frais = false) {
    if (!frais && textes.has(chemin)) return textes.get(chemin);
    const t = new TextDecoder().decode(await lireOctets(chemin));
    textes.set(chemin, t);
    return t;
  }
  async function ecrire(chemin, contenu, message) {
    const octets = typeof contenu === "string" ? new TextEncoder().encode(contenu) : contenu;
    const corps = { message, content: versB64(octets), branch: BRANCHE };
    if (arbre.has(chemin)) corps.sha = arbre.get(chemin).sha;
    const r = await gh(`/contents/${cheminApi(chemin)}`, { method: "PUT", body: JSON.stringify(corps) });
    arbre.set(chemin, { sha: r.content.sha, size: octets.length });
    if (typeof contenu === "string") textes.set(chemin, contenu); else textes.delete(chemin);
    return r;
  }
  async function supprimer(chemin, message) {
    await gh(`/contents/${cheminApi(chemin)}`, { method: "DELETE", body: JSON.stringify({ message, sha: arbre.get(chemin).sha, branch: BRANCHE }) });
    arbre.delete(chemin); textes.delete(chemin);
  }
  // Garde les fins de ligne d'origine (Windows ou non) : le champ de saisie les transforme toujours en \n.
  const memesFinsDeLigne = (nouveau, ancien) => /\r\n/.test(ancien) ? nouveau.replace(/\r?\n/g, "\r\n") : nouveau;

  /* ---------- Vérifier une page avant de l'enregistrer ---------- */
  const dossierDe = chemin => chemin.includes("/") ? chemin.slice(0, chemin.lastIndexOf("/") + 1) : "";
  function avecBase(html, chemin, espion) {
    const tete = `<base href="${SITE + dossierDe(chemin)}">` + (espion ? `<script>window.onerror=function(m,s,l){parent.postMessage({espion:"${espion}",m:String(m),s:String(s||""),l:l},"*")}<\/script>` : "");
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + tete) : tete + html;
  }
  function verifier(texte, chemin) {
    return new Promise(res => {
      const espion = "v" + Math.random().toString(36).slice(2);
      const erreurs = [];
      const ecoute = e => { if (e.data && e.data.espion === espion) erreurs.push(e.data); };
      window.addEventListener("message", ecoute);
      let doc;
      if (/\.html?$/i.test(chemin)) doc = avecBase(texte, chemin, espion);
      else if (/\.js$/i.test(chemin)) doc = avecBase(`<!doctype html><html><head></head><body><script>\n${texte.replace(/<\/script/gi, "<\\/script")}\n<\/script></body></html>`, chemin, espion);
      else { window.removeEventListener("message", ecoute); return res([]); }
      const f = el("iframe", { style: "position:absolute;left:-9999px;width:1200px;height:800px", "aria-hidden": "true" });
      f.srcdoc = doc;
      document.body.append(f);
      setTimeout(() => {
        window.removeEventListener("message", ecoute);
        f.remove();
        // Pour un .js, la ligne 1 du fichier est la ligne 2 du document de test.
        // Les erreurs venant d'un autre fichier du site n'ont pas de numéro de ligne utile dans le texte modifié.
        res(erreurs.filter(e => e.m !== "Script error.").map(e => {
          const ici = !e.s || e.s === "about:srcdoc";
          return { message: e.m + (ici ? "" : " (dans " + e.s.split("/").pop().split("?")[0] + ")"), ligne: ici ? (/\.js$/i.test(chemin) ? e.l - 1 : e.l) : 0 };
        }));
      }, 2500);
    });
  }
  const texteErreurs = er => er.map(e => `• ${e.message}${e.ligne ? " (ligne " + e.ligne + ")" : ""}`).join("\n");

  /* ---------- Navigation ---------- */
  let nonEnregistre = false;
  window.addEventListener("beforeunload", e => { if (nonEnregistre) { e.preventDefault(); e.returnValue = ""; } });
  const quitterOk = () => !nonEnregistre || confirm("Vos modifications ne sont pas enregistrées. Les abandonner ?");
  const VUES = { questions: vueQuestions, pages: vuePages, historique: vueHistorique };
  async function ouvrirVue(nom) {
    if (!quitterOk()) return;
    nonEnregistre = false;
    document.querySelectorAll(".onglet").forEach(o => o.setAttribute("aria-selected", String(o.dataset.vue === nom)));
    $("vue").replaceChildren(el("p", {}, "Chargement…"));
    etat("");
    try { await VUES[nom]($("vue")); } catch (e) { etat("⚠️ " + e.message, "ko"); $("vue").replaceChildren(); }
  }

  /* ---------- QUESTIONS (donnees.js) ---------- */
  // Une question par ligne dans donnees.js, écrite comme le fait Python (« , » et « : » suivis d'un espace) :
  // on retrouve donc chaque question par sa ligne exacte et on ne réécrit que les lignes de la série modifiée.
  const ecrireQ = v => Array.isArray(v) ? "[" + v.map(ecrireQ).join(", ") + "]"
    : v && typeof v === "object" ? "{" + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ": " + ecrireQ(x)).join(", ") + "}"
    : JSON.stringify(v);
  const lireDonnees = src => new Function(src + "\n;return DATA;")();
  const TYPES_Q = { text: "Réponse à taper", choice: "Choix", multi: "Plusieurs cases", sym: "Signe < = >", order: "Classer", pick: "Toucher un chiffre", brk: "Encadrer" };

  function seriesDe(donnees) {
    const res = [];
    for (const th of donnees.themes) {
      const g = th.title;
      for (const m of th.modules || []) for (const s of m.series || [])
        res.push({ groupe: g, titre: `${m.letter} · ${s.title}`, sous: m.title, lien: `activites/exercices-${m.id}.html`, q: s.q });
      for (const t of th.tests || []) for (const s of t.sections || [])
        res.push({ groupe: g, titre: `${t.title} · ${s.title}`, sous: "Test", lien: `activites/quiz-${t.id}.html`, q: s.q });
      for (const t of th.evaluations || []) for (const s of t.sections || [])
        res.push({ groupe: g, titre: `${t.title.replace(/^Évaluation – /, "Éval. ")} · ${s.title}`, sous: "Évaluation", lien: `activites/${t.id}.html`, q: s.q });
    }
    return res;
  }
  // Repère les lignes de la série : n lignes qui se suivent et qui sont exactement ses n questions.
  function blocDe(lignes, qs) {
    const cles = qs.map(ecrireQ);
    const nu = l => l.trim().replace(/,$/, "");
    for (let i = 0; i + cles.length <= lignes.length; i++) {
      if (nu(lignes[i]) !== cles[0]) continue;
      if (cles.every((c, j) => nu(lignes[i + j]) === c)) return i;
    }
    return -1;
  }

  async function vueQuestions(zone) {
    await chargerArbre();
    let original = await lireTexte(FICHIER_QUESTIONS, true);
    let series = seriesDe(lireDonnees(original));
    const recherche = el("input", { type: "search", placeholder: "🔎 Chercher une question ou une série" });
    const items = el("div");
    const liste = el("div", { class: "liste" }, recherche, items);
    const droite = el("div", {}, el("div", { class: "carte" }, el("h2", {}, "🧮 Les questions"),
      el("p", {}, "Choisissez une série à gauche : ses questions s'affichent, vous corrigez la consigne, les réponses acceptées ou l'explication, puis vous enregistrez."),
      el("p", {}, "💡 La recherche trouve aussi le texte des questions (ex. « chèque », « TVA »). Les cours eux-mêmes se modifient dans l'onglet « Pages et quiz », fichier numeration.js.")));
    zone.replaceChildren(el("div", { class: "deux" }, liste, droite));
    let actif = -1;
    function dessinerListe() {
      const f = recherche.value.trim().toLowerCase();
      items.replaceChildren();
      let groupe = "";
      series.forEach((s, i) => {
        if (f && !(s.titre + " " + s.sous + " " + JSON.stringify(s.q)).toLowerCase().includes(f)) return;
        if (s.groupe !== groupe) { groupe = s.groupe; items.append(el("h4", {}, groupe)); }
        items.append(el("button", { class: "item" + (i === actif ? " actif" : ""), type: "button", onclick: () => { if (quitterOk()) ouvrir(i); } },
          el("span", {}, s.titre), el("small", {}, s.sous + " · " + s.q.length + " question" + (s.q.length > 1 ? "s" : ""))));
      });
    }
    recherche.addEventListener("input", dessinerListe);
    dessinerListe();

    function ouvrir(i) {
      actif = i; dessinerListe(); nonEnregistre = false; etat("");
      const s = series[i];
      const cartes = [];
      const change = () => { nonEnregistre = true; };
      const lignesDe = v => v.split("\n").map(x => x.trim()).filter(Boolean);
      function carte(q) {
        const c = { q: JSON.parse(JSON.stringify(q)), avance: false };
        const corps = el("div");
        const champ = (etiquette, valeur, surSaisie, lignes = 2) => {
          const t = el("textarea", { rows: lignes, spellcheck: true, oninput: e => { surSaisie(e.target.value); change(); } }, valeur || "");
          return el("label", { class: "champ" }, el("span", {}, etiquette), t);
        };
        const json = el("textarea", { class: "editeur", rows: 6, spellcheck: false, oninput: () => { c.avance = true; corps.classList.add("grise"); change(); } });
        c.lireJson = () => JSON.parse(json.value);
        if ("p" in c.q || ["text", "choice", "multi", "pick", "brk"].includes(c.q.t)) corps.append(champ("Consigne", c.q.p, v => { c.q.p = v; }));
        if (c.q.t === "text") corps.append(champ("Réponses acceptées (une par ligne)", (c.q.a || []).join("\n"), v => { c.q.a = lignesDe(v); }, Math.max(2, (c.q.a || []).length)));
        if (c.q.t === "choice") {
          const opts = el("div", { class: "options" });
          const dessinerOpts = () => opts.replaceChildren(...c.q.o.map((o, k) => el("div", { class: "ligne" },
            el("input", { type: "checkbox", title: "Bonne réponse", checked: c.q.c.includes(k), onchange: e => { c.q.c = e.target.checked ? [...c.q.c, k].sort((a, b) => a - b) : c.q.c.filter(x => x !== k); change(); } }),
            el("input", { type: "text", value: o, style: "flex:1", oninput: e => { c.q.o[k] = e.target.value; change(); } }))));
          dessinerOpts();
          corps.append(el("div", { class: "champ" }, el("span", {}, "Propositions (cochez la ou les bonnes réponses)"), opts));
        }
        if (!["text", "choice"].includes(c.q.t)) {
          const q = c.q, f = v => Array.isArray(v) ? v.join(" ; ") : v;
          const resume = q.t === "sym" ? `${q.l}  …  ${q.r}   →   bonne réponse : ${q.a}`
            : q.t === "order" ? `${f(q.items)}   →   ${f(q.a)}`
            : q.t === "pick" ? `${q.n}   →   chiffre n° ${q.a + 1} en partant de la gauche`
            : q.t === "brk" ? `${q.loS || q.lo}  <  ${q.n}  <  ${q.hiS || q.hi}`
            : q.t === "multi" ? (q.f || []).map(x => `${x.l || "case"} : ${x.a}`).join("   ·   ") : "";
          if (resume) corps.append(el("p", { class: "resume" }, resume));
          corps.append(el("p", { class: "aide" }, "Pour ce type de question, les réponses se modifient dans « Réglages avancés » ci-dessous."));
        }
        corps.append(champ("Explication après la réponse", c.q.why, v => { c.q.why = v; }));
        if ("hint" in c.q) corps.append(champ("Coup de pouce (facultatif)", c.q.hint, v => { c.q.hint = v; }, 1));
        const avance = el("details", { ontoggle: () => { if (avance.open && !c.avance) json.value = JSON.stringify(c.q, null, 1); } },
          el("summary", {}, "⚙️ Réglages avancés"), el("p", { class: "aide" }, "La question entière. Attention aux guillemets, virgules et crochets. Dès que vous modifiez ici, c'est ce texte qui compte."), json);
        const titre = el("strong");
        c.el = el("div", { class: "carte question" }, el("div", { class: "ligne" }, titre, el("span", { class: "pastille" }, TYPES_Q[c.q.t] || c.q.t),
          el("span", { style: "margin-left:auto" }),
          el("button", { class: "btn petit", type: "button", title: "Ajouter une copie juste après", onclick: () => { const k = cartes.indexOf(c); cartes.splice(k + 1, 0, carte(c.avance ? c.lireJson() : c.q)); change(); placer(); } }, "⧉ Dupliquer"),
          el("button", { class: "btn petit danger", type: "button", onclick: () => { if (cartes.length < 2) return etat("Une série garde au moins une question.", "ko"); if (!confirm("Supprimer cette question ?")) return; cartes.splice(cartes.indexOf(c), 1); change(); placer(); } }, "🗑")),
          corps, avance);
        c.titre = titre;
        return c;
      }
      s.q.forEach(q => cartes.push(carte(q)));
      const pile = el("div");
      function placer() { cartes.forEach((c, k) => { c.titre.textContent = "Question " + (k + 1); }); pile.replaceChildren(...cartes.map(c => c.el)); }
      placer();

      async function enregistrer() {
        if (!nonEnregistre) return etat("Rien n'a changé.", "");
        let nouvelles;
        try { nouvelles = cartes.map((c, k) => { try { return c.avance ? c.lireJson() : c.q; } catch { throw new Error(`Question ${k + 1} : les réglages avancés contiennent une erreur (guillemet, virgule ou crochet).`); } }); }
        catch (e) { return etat("⚠️ " + e.message, "ko"); }
        const vide = nouvelles.findIndex(q => !q || typeof q !== "object" || !q.t || (q.t === "text" && !(q.a || []).length) || (q.t === "choice" && !(q.c || []).length));
        if (vide >= 0) return etat(`⚠️ Question ${vide + 1} : il faut au moins une bonne réponse.`, "ko");
        b.disabled = true;
        try {
          etat("Enregistrement…");
          const frais = (await lireTexte(FICHIER_QUESTIONS, true)).replace(/\r\n/g, "\n");
          const lignes = frais.split("\n");
          const debut = blocDe(lignes, s.q);
          if (debut < 0) throw new Error("Cette série a été modifiée entre-temps (en ligne ou depuis le PC). Rechargez la page, puis recommencez.");
          const retrait = lignes[debut].match(/^\s*/)[0];
          const finVirgule = /,\s*$/.test(lignes[debut + s.q.length - 1]);
          const neuves = nouvelles.map((q, k) => retrait + ecrireQ(q) + (k < nouvelles.length - 1 || finVirgule ? "," : ""));
          lignes.splice(debut, s.q.length, ...neuves);
          const texte = lignes.join("\n");
          let ok; try { ok = seriesDe(lireDonnees(texte)); } catch (e) { throw new Error("Le fichier ne serait plus lisible (" + e.message + "). Rien n'a été enregistré."); }
          await ecrire(FICHIER_QUESTIONS, memesFinsDeLigne(texte, original), `En ligne : questions de « ${s.titre} »`);
          original = textes.get(FICHIER_QUESTIONS); series = ok;
          nonEnregistre = false;
          ouvrir(i);
          etat("✅ Enregistré en ligne. Visible par les stagiaires d'ici quelques minutes (Ctrl + F5 pour forcer).", "ok");
        } catch (e) { etat("⚠️ " + e.message, "ko"); }
        b.disabled = false;
      }
      const b = el("button", { class: "btn fort", type: "button", onclick: enregistrer }, "💾 Enregistrer en ligne");
      droite.replaceChildren(el("div", { class: "carte" },
          el("h2", {}, s.titre),
          el("p", { class: "aide" }, s.groupe + " · " + s.sous + " · ", el("a", { href: SITE + s.lien, target: "_blank" }, "ouvrir la page en ligne"))),
        pile,
        el("div", { class: "actions" }, b,
          el("button", { class: "btn", type: "button", onclick: () => { if (!nonEnregistre || confirm("Annuler toutes vos modifications non enregistrées ?")) { nonEnregistre = false; ouvrir(i); } } }, "↩ Annuler mes changements")));
    }
  }

  /* ---------- PAGES ET QUIZ ---------- */
  async function vuePages(zone) {
    await chargerArbre();
    const titres = new Map((typeof ACTIVITES !== "undefined" ? ACTIVITES : []).map(a => ["activites/" + a.fichier, a]));
    const rubriques = { cours: "📚 Cours", exercices: "✏️ Exercices", jeux: "🎲 Jeux et quiz", evaluations: "📋 Évaluations" };
    const pagesHtml = [...arbre.keys()].filter(p => /\.html$/.test(p)).sort();
    const reglages = [...arbre.keys()].filter(p => /\.js$/.test(p) && (/^[^/]+\.js$/.test(p) || /^activites\/(numeration|jeux)\//.test(p))).sort();
    const groupes = {};
    for (const p of pagesHtml) {
      const a = titres.get(p);
      const g = a ? (rubriques[a.rubrique] || "Autres") : (p.includes("/") ? "📄 Autres pages" : "🏠 Pages principales");
      (groupes[g] = groupes[g] || []).push([p, a ? a.titre : p.split("/").pop()]);
    }
    groupes["⚙️ Réglages et données (avancé)"] = reglages.map(p => [p, p.split("/").pop() + (p === "catalogue.js" ? " — la liste de l'accueil" : p === FICHIER_QUESTIONS ? " — toutes les questions (plus simple : onglet Questions)" : p === "activites/numeration/numeration.js" ? " — les cours et les outils" : "")]);

    const recherche = el("input", { type: "search", placeholder: "🔎 Chercher une page" });
    const items = el("div");
    const liste = el("div", { class: "liste" }, recherche, items);
    const droite = el("div", {}, el("div", { class: "carte" }, el("h2", {}, "📄 Pages et quiz"),
      el("p", {}, "Choisissez une page : son contenu s'affiche, vous pouvez corriger un texte, une question de quiz, une réponse… puis enregistrer."),
      el("p", {}, "💡 Le plus simple : utilisez la case « Chercher dans la page » pour retrouver la phrase à corriger. Modifiez seulement le texte entre guillemets, sans toucher aux guillemets, virgules ni accolades. Avant chaque enregistrement, la page est vérifiée : en cas d'erreur, rien n'est enregistré sans votre accord.")));
    zone.replaceChildren(el("div", { class: "deux" }, liste, droite));
    let actif = null;
    function dessinerListe() {
      const f = recherche.value.trim().toLowerCase();
      items.replaceChildren();
      for (const [g, ps] of Object.entries(groupes)) {
        const vis = ps.filter(([p, t]) => !f || (p + " " + t).toLowerCase().includes(f));
        if (!vis.length) continue;
        items.append(el("h4", {}, g), ...vis.map(([p, t]) => el("button", { class: "item" + (p === actif ? " actif" : ""), type: "button", onclick: () => { if (quitterOk()) ouvrir(p, t); } }, el("span", {}, t), el("small", {}, p))));
      }
    }
    recherche.addEventListener("input", dessinerListe);
    dessinerListe();

    async function ouvrir(chemin, titre) {
      actif = chemin; dessinerListe(); nonEnregistre = false;
      droite.replaceChildren(el("p", {}, "Chargement…"));
      const original = await lireTexte(chemin, true);
      const zoneTexte = el("textarea", { class: "editeur", spellcheck: true, oninput: () => { nonEnregistre = true; } }, original.replace(/\r\n/g, "\n"));
      const cherche = el("input", { type: "search", placeholder: "Chercher dans la page…", style: "flex:1;min-width:220px" });
      const compte = el("small");
      let depuis = 0;
      function chercher(suivant) {
        const q = cherche.value; if (!q) return;
        const t = zoneTexte.value, bas = t.toLowerCase(), qb = q.toLowerCase();
        let i = bas.indexOf(qb, suivant ? depuis : 0);
        if (i < 0) i = bas.indexOf(qb);
        const total = bas.split(qb).length - 1;
        if (i < 0) { compte.textContent = "Introuvable"; return; }
        depuis = i + 1;
        compte.textContent = `${bas.slice(0, i).split(qb).length} / ${total}`;
        zoneTexte.focus(); zoneTexte.setSelectionRange(i, i + q.length);
        // Fait défiler la zone jusqu'au texte trouvé.
        const avant = zoneTexte.value; zoneTexte.value = avant.slice(0, i); const h = zoneTexte.scrollHeight; zoneTexte.value = avant;
        zoneTexte.setSelectionRange(i, i + q.length);
        zoneTexte.scrollTop = Math.max(0, h - zoneTexte.clientHeight / 2);
      }
      cherche.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); chercher(true); } });
      const cadre = el("iframe", { class: "apercu", hidden: true, title: "Aperçu" });
      const estPage = /\.html$/.test(chemin);
      async function apercu() {
        cadre.hidden = false;
        cadre.srcdoc = avecBase(zoneTexte.value, chemin);
        cadre.scrollIntoView({ behavior: "smooth" });
      }
      async function enregistrer() {
        if (!nonEnregistre) return etat("Rien n'a changé.", "");
        b.disabled = true;
        etat("Vérification de la page…");
        const er = await verifier(zoneTexte.value, chemin);
        if (er.length && !confirm("⚠️ La page contient une erreur :\n\n" + texteErreurs(er) + "\n\nElle risque de ne plus fonctionner. Enregistrer quand même ?")) { b.disabled = false; return etat("⚠️ Non enregistré :\n" + texteErreurs(er), "ko"); }
        try {
          etat("Enregistrement…");
          await ecrire(chemin, memesFinsDeLigne(zoneTexte.value, original), `En ligne : modification de ${titre}`);
          nonEnregistre = false;
          etat("✅ Enregistré en ligne. Visible par les stagiaires d'ici quelques minutes (Ctrl + F5 pour forcer).", "ok");
        } catch (e) { etat("⚠️ " + e.message, "ko"); }
        b.disabled = false;
      }
      const b = el("button", { class: "btn fort", type: "button", onclick: enregistrer }, "💾 Enregistrer en ligne");
      droite.replaceChildren(el("div", { class: "carte" },
        el("h2", {}, titre),
        el("p", { class: "aide" }, chemin, " · ", estPage ? el("a", { href: SITE + chemin, target: "_blank" }, "ouvrir la page en ligne") : "fichier de réglages : modifiez avec précaution"),
        el("div", { class: "ligne", style: "margin-bottom:8px" }, cherche, el("button", { class: "btn petit", type: "button", onclick: () => chercher(true) }, "Suivant"), compte),
        zoneTexte,
        el("div", { class: "actions" }, b,
          estPage ? el("button", { class: "btn", type: "button", onclick: apercu }, "👀 Aperçu") : null,
          el("button", { class: "btn", type: "button", onclick: async () => { etat("Vérification…"); const er = await verifier(zoneTexte.value, chemin); etat(er.length ? "⚠️ Erreur :\n" + texteErreurs(er) : "✅ Aucune erreur détectée.", er.length ? "ko" : "ok"); } }, "🔍 Vérifier"),
          el("button", { class: "btn", type: "button", onclick: () => { if (confirm("Annuler toutes vos modifications non enregistrées ?")) { zoneTexte.value = original.replace(/\r\n/g, "\n"); nonEnregistre = false; } } }, "↩ Annuler mes changements"))),
        cadre);
    }
  }
  /* ---------- HISTORIQUE ---------- */
  async function vueHistorique(zone) {
    const versions = await gh(`/commits?sha=${BRANCHE}&per_page=40`);
    const corps = el("tbody");
    zone.replaceChildren(el("div", { class: "carte" },
      el("h2", {}, "🕓 Les dernières modifications"),
      el("p", {}, "« Publication depuis le PC » : une mise en ligne faite avec METTRE_EN_LIGNE. « En ligne » : une modification faite ici. Pour revenir en arrière, cliquez sur « Annuler cette modification » : les fichiers concernés reprennent leur version d'avant."),
      el("div", { style: "overflow-x:auto" }, el("table", { class: "histo" }, el("thead", {}, el("tr", {}, el("th", {}, "Date"), el("th", {}, "Modification"), el("th", {}, ""))), corps))));
    for (const v of versions) {
      const msg = v.commit.message.split("\n")[0];
      const date = new Date(v.commit.author.date).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
      const detail = el("ul");
      const cell = el("td", {}, /^Mise a jour du site|^Fusion avec/.test(msg) ? "📤 Publication depuis le PC" : msg, detail);
      const voir = el("button", { class: "btn petit", type: "button", onclick: async () => {
        voir.disabled = true;
        const c = await gh(`/commits/${v.sha}`);
        detail.replaceChildren(...c.files.slice(0, 30).map(f => el("li", {}, `${{ added: "ajouté", removed: "supprimé", modified: "modifié", renamed: "renommé" }[f.status] || f.status} : ${f.filename}`)),
          c.files.length > 30 ? el("li", {}, `… et ${c.files.length - 30} autres`) : null);
      } }, "Voir les fichiers");
      const annuler = /^En ligne/.test(msg) && v.parents.length === 1 ? el("button", { class: "btn petit danger", type: "button", onclick: () => annulerVersion(v, msg) }, "↩ Annuler cette modification") : null;
      corps.append(el("tr", {}, el("td", { style: "white-space:nowrap" }, date), cell, el("td", {}, el("div", { class: "ligne" }, voir, annuler))));
    }
  }
  async function annulerVersion(v, msg) {
    if (!confirm(`Annuler « ${msg} » ?\n\nLes fichiers concernés reprendront leur version d'avant. Si on les a modifiés depuis, ces modifications-là seront aussi perdues.`)) return;
    try {
      etat("Retour en arrière…");
      await chargerArbre();
      const c = await gh(`/commits/${v.sha}`);
      const parent = v.parents[0].sha;
      for (const f of c.files) {
        if (f.status === "added") { if (arbre.has(f.filename)) await supprimer(f.filename, `En ligne : annulation de « ${msg} »`); }
        else {
          const octets = await gh(`/contents/${cheminApi(f.filename)}?ref=${parent}`, {}, true);
          await ecrire(f.filename, octets, `En ligne : annulation de « ${msg} »`);
        }
      }
      etat("✅ Modification annulée.", "ok");
      ouvrirVue("historique");
    } catch (e) { etat("⚠️ " + e.message, "ko"); }
  }

  /* ---------- Connexion ---------- */
  async function connecter(cleEssai) {
    cle = cleEssai;
    const depot = await gh("");
    if (depot.permissions && depot.permissions.push === false) throw new Error("Ce compte n'a pas le droit de modifier le dépôt.");
    let qui = "";
    try { qui = (await gh("https://api.github.com/user")).login; } catch {}
    $("qui").textContent = qui ? "Connectée : " + qui : "";
  }
  async function demarrer() {
    $("nom-depot").textContent = DEPOT.split("/")[1];
    document.querySelectorAll(".onglet").forEach(o => o.addEventListener("click", () => ouvrirVue(o.dataset.vue)));
    $("sortir").addEventListener("click", () => {
      if (!quitterOk()) return;
      localStorage.removeItem(CLE_STOCKAGE); sessionStorage.removeItem(CLE_STOCKAGE); cle = ""; nonEnregistre = false;
      $("outil").hidden = true; $("connexion").hidden = false; $("cle").value = "";
    });
    $("entrer").addEventListener("click", async () => {
      const essai = $("cle").value.trim();
      if (!essai) return;
      const m = $("connexion-msg"); m.textContent = "Vérification…"; m.className = "msg";
      try {
        await connecter(essai);
        (($("memoriser").checked) ? localStorage : sessionStorage).setItem(CLE_STOCKAGE, essai);
        $("connexion").hidden = true; $("outil").hidden = false; ouvrirVue("questions");
      } catch (e) { m.textContent = "⚠️ " + e.message; m.className = "msg ko"; cle = ""; }
    });
    $("cle").addEventListener("keydown", e => { if (e.key === "Enter") $("entrer").click(); });
    if (cle) {
      try { await connecter(cle); $("outil").hidden = false; ouvrirVue("questions"); return; }
      catch (e) { $("connexion-msg").textContent = "⚠️ " + e.message; $("connexion-msg").className = "msg ko"; }
    }
    $("connexion").hidden = false;
  }
  demarrer();
})();
