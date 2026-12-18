/* =====================================================================
   jeu.js : les règles et le déroulement de la partie
   ---------------------------------------------------------------------
   Plan du fichier :
     1. RÉGLAGES ............ tout ce que tu risques de vouloir changer
     2. Petits outils
     3. Le graphe des cases . (quelle case mène à quelle case)
     4. L'état de la partie
     5. Affichage ............ plateau, pions, panneau, journal
     6. Un tour de jeu ...... dé, déplacement, ascenseur, Arrivée
     7. Le duel ............. cartes, effet visuel, capacités
     8. Les écrans .......... accueil, fin, règles
   Les textes sont dans histoire.js, les positions des cases dans cases.js.
   ===================================================================== */


/* =====================================================================
   1. RÉGLAGES
   ===================================================================== */

// Les trois cartes du duel. Pour chaque carte :
//   bat    : la carte qu'elle bat
//   effet  : ce qui arrive si elle gagne, au choix :
//            "reculePerdant"    le perdant recule de `cases` cases
//            "perdantPasseTour" le perdant passe son prochain tour
//            "avanceGagnant"    le gagnant avance de `cases` cases
//   couleur: couleur de la lueur quand la carte gagne
const CARTES = {
  concierge: { nom: HISTOIRE.nomsCartes.concierge, image: "images/carte-concierge.png", couleur: "#5A2160", bat: "lobbyboy",  effet: "reculePerdant",    cases: 3 },
  jumelles:  { nom: HISTOIRE.nomsCartes.jumelles, image: "images/carte-jumelles.png",  couleur: "#6E1A2C", bat: "concierge", effet: "perdantPasseTour" },
  lobbyboy:  { nom: HISTOIRE.nomsCartes.lobbyboy, image: "images/carte-lobbyboy.png",  couleur: "#A3271F", bat: "jumelles",  effet: "avanceGagnant",    cases: 3 }
};

const REGLAGES = {
  facesDuDe: 6,                 // le dé va de 1 à 6
  vitessePionMs: 220,           // temps pour franchir une case (animation)
  dureeLancerMs: 650,           // le dé « roule » pendant ce temps
  attenteAvantRetournementMs: 1100, // les deux dos de cartes restent visibles
  dureeRetournementMs: 900,     // doit suivre la transition .carte-interieur du CSS
  couleursJoueurs: ["#5A2160", "#A3271F"], // pion 237 violet, pion 238 rouge
  // Les deux vues du plateau, en pixels de l'affiche :
  vueAffiche: { x: 0,   y: 0,    l: 5400, h: 7200 },   // l'affiche entière
  vuePlateau: { x: 110, y: 1830, l: 5180, h: 5310 },   // le plan + le labyrinthe
  vueAuDepart: "plateau",       // sur ordinateur : "plateau" (zoom), "affiche" ou "suivi"
  // Sur téléphone (écran étroit), la vue de départ est « suivi » : la caméra
  // suit le pion qui bouge, pour que les cases soient assez grandes à toucher.
  largeurPetitEcran: 820,       // moins large que ça (ou moins de 560 px de haut) = téléphone
  largeurSuivi: 1500,           // largeur montrée autour du pion, en pixels d'affiche
  decalagePions: 55,            // quand les deux pions sont sur la même case
  // MODE DÉMONSTRATION (pour la critique) : mets true pour pouvoir
  //   - appuyer sur 1 à 6 : le prochain lancer donnera ce chiffre ;
  //   - appuyer sur F : le pion du joueur courant saute près de l'Arrivée.
  modeDemo: false
};


/* =====================================================================
   2. PETITS OUTILS
   ===================================================================== */

const $ = (id) => document.getElementById(id);

// Remplace {nom}, {de}, etc. dans un texte de histoire.js
function texte(modele, valeurs = {}) {
  return modele.replace(/\{(\w+)\}/g, (tout, cle) => (cle in valeurs ? valeurs[cle] : tout));
}

// Le réglage « réduire les animations » de l'ordinateur est-il activé ?
const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");
const duree = (ms) => (mouvementReduit.matches ? 0 : ms);
const attendre = (ms) => new Promise((ok) => setTimeout(ok, duree(ms)));   // animation : 0 si mouvement réduit
const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));              // simple attente (suspense)

const hasard = (n) => Math.floor(Math.random() * n);


/* =====================================================================
   3. LE GRAPHE DES CASES
   Chaque case est un « nœud » : { id, x, y, piece, suivants, voisins }.
   - À l'hôtel et au lobby, on n'avance que dans un sens : `suivants`.
   - Dans le labyrinthe, on peut aller dans toutes les directions
     ouvertes : `voisins` (sauf revenir en arrière, voir plus bas).
   ===================================================================== */

const NOEUDS = {};
let ID_DEPART, ID_ASCENSEUR, ID_SORTIE_ASCENSEUR;

function ajouterNoeud(id, x, y, piece, dansLabyrinthe) {
  NOEUDS[id] = { id, x, y, piece, suivants: [], voisins: [], laby: dansLabyrinthe };
}
const idLaby = (rangee, colonne) => "m" + rangee + "_" + colonne;
function relierLaby(a, b) { NOEUDS[a].voisins.push(b); NOEUDS[b].voisins.push(a); }

function construireGraphe() {
  // Hôtel : h0 (Départ) → h1 → ... → dernière case (Ascenseur)
  CASES.hotel.forEach(([x, y, piece], i) => ajouterNoeud("h" + i, x, y, piece, false));
  // Lobby : l0 (arrivée de l'ascenseur) → ... → porte du jardin
  CASES.lobby.forEach(([x, y, piece], i) => ajouterNoeud("l" + i, x, y, piece, false));
  const ids = [...CASES.hotel.map((c, i) => "h" + i), ...CASES.lobby.map((c, i) => "l" + i)];
  for (let i = 0; i < ids.length - 1; i++) NOEUDS[ids[i]].suivants.push(ids[i + 1]);
  ID_DEPART = "h0";
  ID_ASCENSEUR = "h" + (CASES.hotel.length - 1);
  ID_SORTIE_ASCENSEUR = "l0";

  // Labyrinthe : on lit les lignes de cases.js (D = ouvert à droite, B = en bas, X = les deux)
  const L = CASES.labyrinthe;
  L.lignes.forEach((ligne, r) => {
    [...ligne].forEach((car, c) => {
      if (car !== "#") ajouterNoeud(idLaby(r, c), L.origine[0] + c * L.pas, L.origine[1] + r * L.pas, "labyrinthe", true);
    });
  });
  L.lignes.forEach((ligne, r) => {
    [...ligne].forEach((car, c) => {
      if (car === "D" || car === "X") relierLaby(idLaby(r, c), idLaby(r, c + 1));
      if (car === "B" || car === "X") relierLaby(idLaby(r, c), idLaby(r + 1, c));
    });
  });
  // La porte du jardin mène à l'entrée du labyrinthe
  NOEUDS["l" + (CASES.lobby.length - 1)].suivants.push(idLaby(...L.entree));

  // L'Arrivée : un seul nœud, relié aux deux cases qui touchent la salle
  ajouterNoeud("arrivee", CASES.arrivee[0], CASES.arrivee[1], "arrivee", false);
  L.portesArrivee.forEach(([r, c]) => NOEUDS[idLaby(r, c)].voisins.push("arrivee"));
}

// Où peut-on aller depuis `id` quand on vient de `precedent` ?
// Dans le labyrinthe : partout sauf en arrière ; cul-de-sac = demi-tour.
function prochainesCases(id, precedent) {
  const n = NOEUDS[id];
  if (!n.laby) return { ids: n.suivants, demiTour: false };
  const devant = n.voisins.filter((v) => v !== precedent);
  if (devant.length > 0) return { ids: devant, demiTour: false };
  return { ids: precedent ? [precedent] : [], demiTour: true };
}

// Tous les trajets de EXACTEMENT `pas` cases à partir d'une case.
// Un trajet qui entrerait dans l'Arrivée trop tôt est refusé (chiffre exact).
// Résultat : une liste de { fin, chemin, demiTours }.
function trajetsPossibles(depart, precedent, pas) {
  const meilleurs = new Map();
  function explorer(id, prec, reste, chemin, demiTours) {
    if (reste === 0) {
      const deja = meilleurs.get(id);
      if (!deja || deja.demiTours > demiTours) meilleurs.set(id, { fin: id, chemin: [...chemin], demiTours });
      return;
    }
    const { ids, demiTour } = prochainesCases(id, prec);
    for (const suivant of ids) {
      if (suivant === "arrivee" && reste > 1) continue;
      chemin.push(suivant);
      explorer(suivant, id, reste - 1, chemin, demiTours + (demiTour ? 1 : 0));
      chemin.pop();
    }
  }
  explorer(depart, precedent, pas, [], 0);
  return [...meilleurs.values()];
}


/* =====================================================================
   4. L'ÉTAT DE LA PARTIE
   ===================================================================== */

// joueurs[i] = { nom, case, precedent, trace, passeTour }
//   case      : id de la case où est le pion
//   precedent : la case d'où il vient (pour ne pas revenir en arrière)
//   trace     : le chemin depuis le Départ (sert à reculer)
const partie = { joueurs: [], courant: 0, phase: "accueil", vue: null, notesLues: {}, toursParPiece: {},
                 focus: 0,          // le joueur que la caméra suit (vue « suivi »)
                 pointsChoix: [] }; // les cases dorées à garder dans le cadre

function nouveauJoueur(nom) {
  return { nom, case: ID_DEPART, precedent: null, trace: [ID_DEPART], passeTour: false };
}

// Fait avancer le pion d'une case et met à jour sa trace
function poserSur(joueur, id) {
  const t = joueur.trace;
  if (t.length >= 2 && t[t.length - 2] === id) t.pop(); else t.push(id);
  joueur.precedent = joueur.case;
  joueur.case = id;
}


/* =====================================================================
   5. AFFICHAGE
   ===================================================================== */

// Réduit le plateau (5400 x 7200) pour qu'il tienne dans son cadre
const VUES = ["suivi", "plateau", "affiche"];   // l'ordre du bouton de vue
const NOM_VUE = { suivi: "vueSuivi", plateau: "vuePlateau", affiche: "vueAffiche" };
const petitEcran = () => window.innerWidth < REGLAGES.largeurPetitEcran || window.innerHeight < 560;

// Quelle partie de l'affiche montrer ? (rectangle en pixels d'affiche)
function cadrage(cadre) {
  if (partie.vue === "affiche") return REGLAGES.vueAffiche;
  if (partie.vue === "plateau" || partie.joueurs.length === 0) return REGLAGES.vuePlateau;
  // Vue « suivi » : un rectangle autour du pion qui bouge et des cases dorées
  const P = REGLAGES.vuePlateau;
  const pts = [NOEUDS[partie.joueurs[partie.focus].case], ...partie.pointsChoix];
  const marge = 300;
  const x0 = Math.min(...pts.map((p) => p.x)) - marge, x1 = Math.max(...pts.map((p) => p.x)) + marge;
  const y0 = Math.min(...pts.map((p) => p.y)) - marge, y1 = Math.max(...pts.map((p) => p.y)) + marge;
  let l = Math.max(REGLAGES.largeurSuivi, x1 - x0), h = y1 - y0;
  const ratio = cadre.width / cadre.height;          // même forme que le cadre
  if (l / h < ratio) l = h * ratio; else h = l / ratio;
  // On reste à l'intérieur du plateau (ou on centre s'il est plus petit que la vue)
  const placer = (centre, taille, debut, longueur) =>
    taille >= longueur ? debut + (longueur - taille) / 2 : Math.min(Math.max(centre - taille / 2, debut), debut + longueur - taille);
  return { x: placer((x0 + x1) / 2, l, P.x, P.l), y: placer((y0 + y1) / 2, h, P.y, P.h), l, h };
}

// Réduit le plateau (5400 x 7200) pour que la vue choisie tienne dans son cadre
function ajusterPlateau() {
  const cadre = $("plateau-cadre").getBoundingClientRect();
  if (cadre.width === 0) return;
  const v = cadrage(cadre);
  const s = Math.min(cadre.width / v.l, cadre.height / v.h);
  const tx = (cadre.width - v.l * s) / 2 - v.x * s;
  const ty = (cadre.height - v.h * s) / 2 - v.y * s;
  $("plateau").style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
  const suivante = VUES[(VUES.indexOf(partie.vue) + 1) % VUES.length];
  $("bouton-vue").textContent = HISTOIRE.messages[NOM_VUE[suivante]];
}

function placerPions() {
  const [a, b] = partie.joueurs;
  partie.joueurs.forEach((j, i) => {
    const n = NOEUDS[j.case];
    let dx = 0, dy = 0;
    if (a.case === b.case) { dx = dy = (i === 0 ? -1 : 1) * REGLAGES.decalagePions; }
    const pion = $("pion-" + i);
    pion.style.left = n.x + dx + "px";
    pion.style.top = n.y + dy + "px";
    pion.classList.toggle("actif", i === partie.courant && partie.phase !== "fin");
  });
  if (partie.vue === "suivi") ajusterPlateau();   // la caméra suit le pion
}

function majFiches() {
  partie.joueurs.forEach((j, i) => {
    const fiche = $("fiche-" + i);
    fiche.querySelector(".fiche-nom").textContent = j.nom;
    fiche.querySelector(".fiche-piece").textContent = HISTOIRE.pieces[NOEUDS[j.case].piece];
    const badge = fiche.querySelector(".fiche-badge");
    badge.hidden = !j.passeTour;
    badge.textContent = HISTOIRE.messages.badgePasseTour;
    fiche.classList.toggle("actif", i === partie.courant);
  });
}

function consigne(t) { $("consigne").textContent = t; }

// Ajoute une ligne au journal (la plus récente en haut)
function journal(t, joueurIndex = null, genre = "") {
  const li = document.createElement("li");
  li.textContent = t;
  if (genre) li.className = genre;
  if (joueurIndex !== null) li.style.setProperty("--couleur", REGLAGES.couleursJoueurs[joueurIndex]);
  $("journal").prepend(li);
  while ($("journal").children.length > 120) $("journal").lastChild.remove();
}

// Dans les notes, la réception désigne une chambre par son numéro
// si le joueur a laissé le champ vide. Deux prénoms identiques restent distincts.
function nomAuComptoir(i) {
  const nom = partie.joueurs[i].nom;
  const C = HISTOIRE.carnet;
  const chambre = 237 + i;
  if (nom === HISTOIRE.accueil["nomParDefaut" + (i + 1)]) return texte(C.cle, { chambre });
  if (nom === partie.joueurs[1 - i].nom) return texte(C.homonyme, { nom, chambre });
  return nom;
}

// Chaque note est utilisée au plus une fois. Le dé ne dépend jamais du journal.
function ecrireNote(cle, i = 0) {
  const choix = HISTOIRE.carnet.notes[cle];
  const k = partie.notesLues[cle] || 0;
  if (!choix || k >= choix.length) return;
  partie.notesLues[cle] = k + 1;
  const phrase = texte(choix[k], {
    phrase: HISTOIRE.fin.reception.phrase,
    nom: nomAuComptoir(i), autre: nomAuComptoir(1 - i), chambre: 237 + i,
    nom1: nomAuComptoir(0), nom2: nomAuComptoir(1)
  });

  // La note précédente rejoint le bon lancer dans le registre.
  const avant = $("journal").querySelector(".note-en-cours");
  if (avant) {
    const extrait = document.createElement("span");
    extrait.className = "extrait";
    extrait.textContent = $("ambiance-texte").textContent;
    avant.appendChild(extrait);
    avant.classList.remove("note-en-cours");
  }
  $("journal").firstElementChild.classList.add("note-en-cours");
  $("ambiance-texte").textContent = phrase;
  const boite = $("ambiance");
  boite.classList.remove("nouvelle");
  void boite.offsetWidth;
  boite.classList.add("nouvelle");

  // À la fin, on peut relire seulement le récit, dans l’ordre des événements.
  const ligne = document.createElement("li");
  ligne.textContent = phrase;
  $("notes-nuit").appendChild(ligne);
}

// Le passage d’une pièce à l’autre, les impasses et les longs trajets
// déclenchent des notes. On laisse aussi des tours de silence.
function noterPassage(i, pieceAvant, demiTours = 0) {
  const piece = NOEUDS[partie.joueurs[i].case].piece;
  if (piece === "arrivee") return; // la dernière note est écrite dans victoire()
  if (demiTours > 0) return ecrireNote("impasse", i);
  if (piece !== pieceAvant) return ecrireNote(piece, i);
  const passages = (partie.toursParPiece[piece] || 0) + 1;
  partie.toursParPiece[piece] = passages;
  if (piece === "galerie" && passages % 4 === 0) ecrireNote("milieuGalerie", i);
  if (piece === "labyrinthe" && passages % 4 === 0) ecrireNote("detour", i);
}

// Cases dorées à cliquer : renvoie le trajet choisi (une « promesse »)
function demanderChoix(trajets) {
  partie.pointsChoix = trajets.map((t) => NOEUDS[t.fin]);   // la caméra les garde dans le cadre
  if (partie.vue === "suivi") ajusterPlateau();
  return new Promise((choisi) => {
    const calque = $("calque-choix");
    calque.innerHTML = "";
    for (const t of trajets) {
      const n = NOEUDS[t.fin];
      const d = document.createElement("button");
      d.type = "button";
      // Un bouton reçoit le focus avec Tab et s’active avec Entrée ou Espace.
      const grille = CASES.labyrinthe;
      const label = t.fin === "arrivee" ? HISTOIRE.pieces.arrivee : texte(HISTOIRE.interface.choix, {
        rangee: 1 + (n.y - grille.origine[1]) / grille.pas,
        colonne: 1 + (n.x - grille.origine[0]) / grille.pas
      });
      d.setAttribute("aria-label", label);
      d.className = "case-choix" + (t.fin === "arrivee" ? " arrivee" : "");
      d.style.left = n.x + "px";
      d.style.top = n.y + "px";
      d.title = label;
      // Le survol et le clavier montrent le même chemin.
      const effacer = () => calque.querySelectorAll(".trace").forEach((p) => p.remove());
      function montrerChemin() {
        effacer();
        t.chemin.slice(0, -1).forEach((id) => {
          const p = document.createElement("div");
          p.className = "trace";
          p.style.left = NOEUDS[id].x + "px";
          p.style.top = NOEUDS[id].y + "px";
          calque.appendChild(p);
        });
      }
      d.addEventListener("mouseenter", montrerChemin);
      d.addEventListener("focus", montrerChemin);
      d.addEventListener("mouseleave", effacer);
      d.addEventListener("blur", effacer);
      d.addEventListener("click", () => { calque.innerHTML = ""; partie.pointsChoix = []; choisi(t); });
      calque.appendChild(d);
    }
  });
}


/* =====================================================================
   6. UN TOUR DE JEU
   ===================================================================== */

function debutDuTour() {
  partie.phase = "lancer";
  partie.focus = partie.courant;
  const j = partie.joueurs[partie.courant];
  consigne(texte(HISTOIRE.messages.aToiDeJouer, { nom: j.nom }));
  $("bouton-lancer").disabled = false;
  majFiches();
  placerPions();
}

async function lancerLeDe() {
  if (partie.phase !== "lancer") return;
  partie.phase = "mouvement";
  $("bouton-lancer").disabled = true;
  const i = partie.courant, j = partie.joueurs[i];

  // Le dé roule (on montre des faces au hasard), puis s'arrête
  const de = $("de");
  const valeur = partie.deImpose || 1 + hasard(REGLAGES.facesDuDe);
  partie.deImpose = null;
  if (!mouvementReduit.matches) {
    de.classList.add("roule");
    const fin = Date.now() + REGLAGES.dureeLancerMs;
    while (Date.now() < fin) { de.dataset.valeur = 1 + hasard(6); await attendre(70); }
    de.classList.remove("roule");
  }
  de.dataset.valeur = Math.min(valeur, 6);

  // Quels trajets sont possibles avec ce chiffre ?
  const trajets = trajetsPossibles(j.case, j.precedent, valeur);
  if (trajets.length === 0) {
    const msg = texte(HISTOIRE.messages.resteSurPlace, { nom: j.nom });
    consigne(msg);
    journal(texte(HISTOIRE.carnet.bloque, { nom: j.nom, de: valeur }), i);
    ecrireNote("bloque", i);
    await attendre(900);
    return finDuTour();
  }
  let trajet = trajets[0];
  if (trajets.length > 1) {
    partie.phase = "choix";
    consigne(texte(HISTOIRE.messages.choisirRoute, { nom: j.nom }));
    trajet = await demanderChoix(trajets);
    partie.phase = "mouvement";
  }

  const mouvement = { nom: j.nom, de: valeur, piece: HISTOIRE.pieces[NOEUDS[trajet.fin].piece] };
  consigne(texte(HISTOIRE.messages.avance, mouvement));
  journal(texte(HISTOIRE.carnet.lancer, mouvement), i);
  await deplacer(i, trajet);

  if (j.case === "arrivee") return victoire(i);
  if (duelPossible()) return duel(i);
  finDuTour();
}

// Fait avancer le pion case par case le long d'un trajet, puis gère
// l’ascenseur et les notes de nuit. Sert au dé ET au Lobby Boy.
async function deplacer(i, trajet) {
  const j = partie.joueurs[i];
  partie.focus = i;
  const pieceAvant = NOEUDS[j.case].piece;
  if (trajet.demiTours > 0) journal(texte(HISTOIRE.messages.culDeSac, { nom: j.nom }), i);
  for (const id of trajet.chemin) {
    poserSur(j, id);
    placerPions();
    await attendre(REGLAGES.vitessePionMs);
  }
  noterPassage(i, pieceAvant, trajet.demiTours);
  await descendreSiAscenseur(i);
  majFiches();
}

// Même règle pour un lancer, une avance et un recul. Traverser la case ne suffit pas.
async function descendreSiAscenseur(i) {
  const j = partie.joueurs[i];
  if (j.case === ID_ASCENSEUR) {
    const msg = texte(HISTOIRE.messages.ascenseur, { nom: j.nom });
    consigne(msg); journal(msg, i);
    await attendre(700);
    poserSur(j, ID_SORTIE_ASCENSEUR);
    placerPions();
    await attendre(500);
    ecrireNote("lobby", i);
  }
}

// Fait reculer un pion de `n` cases sur le chemin qu'il a parcouru
async function reculer(i, n) {
  const j = partie.joueurs[i];
  partie.focus = i;
  const pieceAvant = NOEUDS[j.case].piece;
  for (let k = 0; k < n && j.trace.length > 1; k++) {
    j.trace.pop();
    j.case = j.trace[j.trace.length - 1];
    placerPions();
    await attendre(REGLAGES.vitessePionMs);
  }
  // Après un recul, le pion regarde de nouveau vers l'avant
  j.precedent = j.trace.length > 1 ? j.trace[j.trace.length - 2] : null;
  noterPassage(i, pieceAvant);
  await descendreSiAscenseur(i);
  majFiches();
}

function finDuTour() {
  partie.courant = 1 - partie.courant;
  // Les Jumelles : le joueur retenu saute son tour
  while (partie.joueurs[partie.courant].passeTour) {
    const j = partie.joueurs[partie.courant];
    j.passeTour = false;
    journal(texte(HISTOIRE.messages.passeSonTour, { nom: j.nom }), partie.courant);
    partie.courant = 1 - partie.courant;
  }
  debutDuTour();
}


/* =====================================================================
   7. LE DUEL
   ===================================================================== */

// Règle 6 : deux pions sur la même case (sauf au Départ et à l'Arrivée)
function duelPossible() {
  const [a, b] = partie.joueurs;
  return a.case === b.case && a.case !== ID_DEPART && a.case !== "arrivee";
}

async function duel(attaquant) {
  partie.phase = "duel";
  const noms = partie.joueurs.map((j) => j.nom);
  const cles = Object.keys(CARTES);
  const tirage = [cles[hasard(cles.length)], cles[hasard(cles.length)]]; // une carte au hasard pour chacun
  const piece = HISTOIRE.pieces[NOEUDS[partie.joueurs[0].case].piece];

  // Prépare la fenêtre : deux dos de cartes
  $("duel-titre").textContent = HISTOIRE.duel.titre;
  $("duel-sous-titre").textContent = texte(HISTOIRE.duel.sousTitre, { nom1: noms[attaquant], nom2: noms[1 - attaquant], piece });
  $("duel-resultat").textContent = HISTOIRE.duel.attente;
  $("duel-capacite").textContent = "";
  $("duel-bouton").hidden = true;
  [0, 1].forEach((k) => {
    const fig = $("duel-j" + k), carte = fig.querySelector(".carte");
    fig.querySelector(".duel-nom").textContent = noms[k];
    fig.querySelector(".duel-bandeau").textContent = "";
    fig.querySelector(".face.avant").src = CARTES[tirage[k]].image;
    fig.querySelector(".face.avant").alt = CARTES[tirage[k]].nom;
    carte.className = "carte";
    carte.style.removeProperty("--couleur-carte");
    fig.querySelector(".duel-bandeau").style.removeProperty("--couleur-carte");
  });
  $("ecran-jeu").inert = true;
  $("fenetre-duel").hidden = false;
  $("fenetre-duel").querySelector(".boite").scrollTop = 0;
  journal(texte(HISTOIRE.duel.sousTitre, { nom1: noms[attaquant], nom2: noms[1 - attaquant], piece }), null, "duel-journal");

  // Les deux cartes se retournent EN MÊME TEMPS
  await pause(mouvementReduit.matches ? 600 : REGLAGES.attenteAvantRetournementMs);
  [0, 1].forEach((k) => $("duel-j" + k).querySelector(".carte").classList.add("retournee"));
  await attendre(REGLAGES.dureeRetournementMs);

  // Qui gagne ? (règle 7)
  let gagnant = null;
  if (tirage[0] !== tirage[1]) gagnant = CARTES[tirage[0]].bat === tirage[1] ? 0 : 1;

  if (gagnant === null) {
    const msg = texte(HISTOIRE.duel.egalite, { carte: CARTES[tirage[0]].nom });
    $("duel-resultat").textContent = msg;
    journal(msg, null, "duel-journal");
  } else {
    const perdant = 1 - gagnant;
    const carte = CARTES[tirage[gagnant]];
    const v = { gagnant: noms[gagnant], perdant: noms[perdant], cases: carte.cases };
    // Effet visuel : la gagnante s'agrandit et s'illumine, la perdante pâlit en gris
    const figG = $("duel-j" + gagnant), figP = $("duel-j" + perdant);
    figG.querySelector(".carte").style.setProperty("--couleur-carte", carte.couleur);
    figG.querySelector(".carte").classList.add("gagnante");
    figG.querySelector(".duel-bandeau").style.setProperty("--couleur-carte", carte.couleur);
    figG.querySelector(".duel-bandeau").textContent = texte(HISTOIRE.duel.bandeau, v);
    figP.querySelector(".carte").classList.add("perdante");
    $("duel-resultat").textContent = HISTOIRE.duel.victoire[tirage[gagnant]];
    // Les limites du plateau peuvent empêcher l’effet annoncé sur la carte.
    let message = HISTOIRE.duel.capacite[tirage[gagnant]];
    if (carte.effet === "reculePerdant" && partie.joueurs[perdant].trace.length <= carte.cases) {
      message = HISTOIRE.duel.retourDepart;
    }
    const j = partie.joueurs[gagnant];
    if (carte.effet === "avanceGagnant" && !trajetsPossibles(j.case, j.precedent, carte.cases).length) {
      message = HISTOIRE.duel.sortieBloquee;
    }
    $("duel-capacite").textContent = texte(message, v);
    journal(texte(message, v), gagnant, "duel-journal");
  }

  ecrireNote("duel", attaquant);

  // Le bouton « Continuer » ferme la fenêtre et applique la capacité
  $("duel-bouton").textContent = HISTOIRE.duel.bouton;
  $("duel-bouton").hidden = false;
  $("duel-bouton").focus();
  await new Promise((ok) => ($("duel-bouton").onclick = ok));
  $("fenetre-duel").hidden = true;
  $("ecran-jeu").inert = false;

  if (gagnant !== null) {
    const fini = await appliquerCapacite(tirage[gagnant], gagnant, 1 - gagnant);
    if (fini) return;
  }
  finDuTour();
}

// Règle 8 : la carte gagnante applique sa capacité.
// Renvoie true si la partie est terminée (le Lobby Boy peut mener à l'Arrivée).
async function appliquerCapacite(cle, gagnant, perdant) {
  const carte = CARTES[cle];
  partie.phase = "mouvement";

  if (carte.effet === "reculePerdant") {
    await reculer(perdant, carte.cases);
  }

  if (carte.effet === "perdantPasseTour") {
    partie.joueurs[perdant].passeTour = true;
    majFiches();
  }

  if (carte.effet === "avanceGagnant") {
    const j = partie.joueurs[gagnant];
    const trajets = trajetsPossibles(j.case, j.precedent, carte.cases);
    if (trajets.length > 0) {
      let trajet = trajets[0];
      if (trajets.length > 1) {
        partie.phase = "choix";
        consigne(texte(HISTOIRE.duel.choisirLobbyBoy, { gagnant: j.nom, cases: carte.cases }));
        trajet = await demanderChoix(trajets);
        partie.phase = "mouvement";
      }
      await deplacer(gagnant, trajet);
      if (j.case === "arrivee") { victoire(gagnant); return true; }
    }
  }
  return false;
}


/* =====================================================================
   8. LES ÉCRANS
   ===================================================================== */

function montrerEcran(id) {
  document.querySelectorAll(".ecran").forEach((e) => e.classList.toggle("actif", e.id === id));
}

// --- Écran d'accueil ---
function preparerAccueil() {
  const A = HISTOIRE.accueil;
  // Arrivé par le code QR (adresse terminée par #cle) : une autre phrase d'accueil
  function afficherDevise() {
    $("accueil-devise").textContent = location.hash === "#cle" ? A.deviseCle : A.devise;
  }
  afficherDevise();
  window.addEventListener("hashchange", afficherDevise);
  $("accueil-introduction").innerHTML = "";
  A.introduction.forEach((phrase) => {
    const p = document.createElement("p");
    p.textContent = phrase;
    $("accueil-introduction").appendChild(p);
  });
  $("etiquette-j1").textContent = A.etiquetteJoueur1;
  $("etiquette-j2").textContent = A.etiquetteJoueur2;
  $("nom-j1").placeholder = A.nomParDefaut1;
  $("nom-j2").placeholder = A.nomParDefaut2;
  $("bouton-entrer").textContent = A.bouton;
}

// --- Début d'une partie ---
function nouvellePartie(noms) {
  partie.joueurs = noms.map(nouveauJoueur);
  partie.courant = 0;
  partie.deImpose = null;
  partie.notesLues = {};
  partie.toursParPiece = {};
  $("notes-nuit").replaceChildren();
  $("relecture").open = false;
  partie.pointsChoix = [];
  // Vue de départ : « suivi » sur téléphone, sinon celle des RÉGLAGES (si le joueur n'en a pas choisi une)
  if (!partie.vue) partie.vue = petitEcran() ? "suivi" : REGLAGES.vueAuDepart;
  $("journal").innerHTML = "";
  $("calque-choix").innerHTML = "";
  $("de").dataset.valeur = 1;
  montrerEcran("ecran-jeu");
  // Première mise à l'échelle sans animation (sinon le plateau « tomberait » de très haut)
  $("plateau").style.transition = "none";
  ajusterPlateau();
  void $("plateau").offsetWidth;
  $("plateau").style.transition = "";
  const sansNoms = noms[0] === HISTOIRE.accueil.nomParDefaut1 && noms[1] === HISTOIRE.accueil.nomParDefaut2;
  const C = HISTOIRE.carnet;
  journal(sansNoms ? C.remiseSansNoms : texte(C.remise, { nom1: nomAuComptoir(0), nom2: nomAuComptoir(1) }));
  ecrireNote(sansNoms ? "sansNoms" : "debut");
  $("journal").scrollTop = 0;
  $("panneau").scrollTop = 0;
  debutDuTour();
}

// --- Écran de fin (règle 9) ---
function victoire(i) {
  partie.phase = "fin";
  placerPions();
  const v = { gagnant: partie.joueurs[i].nom, perdant: partie.joueurs[1 - i].nom };
  $("fin-pion").src = i === 0 ? "images/pion-237.png" : "images/pion-238.png";
  $("fin-titre").textContent = texte(HISTOIRE.fin.titre, v);
  $("fin-conclusion").innerHTML = "";
  HISTOIRE.fin.conclusion.forEach((phrase) => {
    const p = document.createElement("p");
    p.textContent = texte(phrase, v);
    $("fin-conclusion").appendChild(p);
  });
  // Le registre garde la date rayée de la seule personne encore à l’hôtel.
  const C = HISTOIRE.carnet;
  const perdant = 1 - i;
  const sansNom = v.perdant === HISTOIRE.accueil["nomParDefaut" + (perdant + 1)];
  $("depart-prevu").textContent = texte(sansNom ? C.departSansNom : C.departPrevu, {
    nom: v.perdant, chambre: 237 + perdant
  });
  ecrireNote("arrivee", i);
  ecrireNote("fin", i);
  // Remettre le téléphone au repos avant chaque nouvelle fin de partie.
  $("appel-touche").hidden = false;
  $("appel-reponse").hidden = true;
  $("bouton-rejouer").textContent = HISTOIRE.fin.boutonRejouer;
  $("bouton-nouveaux").textContent = HISTOIRE.fin.boutonNouveauxJoueurs;
  setTimeout(() => {
    montrerEcran("ecran-fin");
    $("ecran-fin").scrollTop = 0;
  }, 1400);
}

// La touche 1 simule un appel à la réception. Aucun appel ni envoi de données.
function brancherReception() {
  const R = HISTOIRE.fin.reception;
  const touche = $("appel-touche");
  const reponse = $("appel-reponse");
  $("appel-titre").textContent = R.titre;
  $("appel-phrase").textContent = R.phrase;
  $("appel-traduction").textContent = R.traduction;
  $("appel-chiffre").textContent = R.touche;
  $("appel-ligne").textContent = R.titre;
  R.dialogue.forEach((ligne) => {
    const p = document.createElement("p");
    p.textContent = ligne;
    $("appel-dialogue").appendChild(p);
  });

  function decrocher() {
    if (!$("ecran-fin").classList.contains("actif") || touche.hidden) return;
    touche.hidden = true;
    reponse.hidden = false;
    reponse.focus({ preventScroll: true });
    reponse.scrollIntoView({ block: "nearest" });
  }
  touche.addEventListener("click", decrocher);
  document.addEventListener("keydown", (e) => {
    // Réserver le raccourci à la fin pour laisser la saisie des noms et le dé intacts.
    if (e.key === R.touche && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) decrocher();
  });
}

// --- Branchement des boutons ---
function brancherBoutons() {
  brancherReception();
  const I = HISTOIRE.interface;
  document.title = I.titre;
  document.querySelector('meta[name="claude:search"]').content = I.description;
  document.querySelectorAll("[data-description]").forEach((img) => {
    img.alt = I[img.dataset.description];
  });
  $("titre-journal").textContent = I.journal;
  const C = HISTOIRE.carnet;
  $("titre-nuit").textContent = C.titre;
  $("signature").textContent = C.signature;
  $("relire").textContent = C.relire;
  $("titre-page").textContent = C.titre;
  $("signature-fin").textContent = C.signatureFin;
  $("date-rayee").textContent = C.date;
  $("duel-contre").textContent = I.contre;
  $("titre-regles").textContent = I.regles;
  $("bouton-fermer-regles").textContent = I.fermer;
  $("formulaire-noms").addEventListener("submit", (e) => {
    e.preventDefault();
    const n1 = $("nom-j1").value.trim() || HISTOIRE.accueil.nomParDefaut1;
    const n2 = $("nom-j2").value.trim() || HISTOIRE.accueil.nomParDefaut2;
    nouvellePartie([n1, n2]);
  });
  $("bouton-lancer").textContent = HISTOIRE.messages.boutonLancer;
  $("bouton-lancer").addEventListener("click", lancerLeDe);
  $("bouton-vue").addEventListener("click", () => {
    partie.vue = VUES[(VUES.indexOf(partie.vue) + 1) % VUES.length];
    ajusterPlateau();
  });
  $("bouton-regles").textContent = HISTOIRE.messages.regles;
  // Laisser le focus dans les règles tant qu’elles sont ouvertes.
  $("bouton-regles").addEventListener("click", () => {
    if (!["lancer", "choix"].includes(partie.phase)) return;
    $("ecran-jeu").inert = true;
    $("fenetre-regles").hidden = false;
    $("fenetre-regles").querySelector(".boite").scrollTop = 0;
    $("bouton-fermer-regles").focus({ preventScroll: true });
  });
  function fermerRegles() {
    $("fenetre-regles").hidden = true;
    $("ecran-jeu").inert = false;
    $("bouton-regles").focus({ preventScroll: true });
  }
  $("bouton-fermer-regles").addEventListener("click", fermerRegles);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("fenetre-regles").hidden) fermerRegles();
  });
  $("bouton-rejouer").addEventListener("click", () => nouvellePartie(partie.joueurs.map((j) => j.nom)));
  $("bouton-nouveaux").addEventListener("click", () => { partie.phase = "accueil"; montrerEcran("ecran-accueil"); });
  // Barre d'espace = lancer le dé
  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && e.target === document.body && partie.phase === "lancer" && $("fenetre-regles").hidden) {
      e.preventDefault();
      lancerLeDe();
    }
  });
  // Touches du mode démonstration
  document.addEventListener("keydown", (e) => {
    if (!REGLAGES.modeDemo || partie.phase !== "lancer" || !$("fenetre-regles").hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (/^[1-6]$/.test(e.key)) {
      partie.deImpose = Number(e.key);
      consigne(texte(I.demoDe, { de: e.key }));
    }
    if (e.key === "f" || e.key === "F") {
      const j = partie.joueurs[partie.courant];
      const porte = idLaby(...CASES.labyrinthe.portesArrivee[0]);
      // On reconstruit le vrai chemin depuis le Départ (parcours en largeur)
      const parent = { [ID_DEPART]: null }, file = [ID_DEPART];
      while (file.length) {
        const id = file.shift();
        for (const v of [...NOEUDS[id].suivants, ...NOEUDS[id].voisins]) if (!(v in parent)) { parent[v] = id; file.push(v); }
      }
      j.trace = [];
      for (let id = porte; id; id = parent[id]) j.trace.unshift(id);
      j.case = porte;
      j.precedent = j.trace[j.trace.length - 2];
      placerPions(); majFiches();
      consigne(texte(I.demoFin, { nom: j.nom }));
    }
  });
  window.addEventListener("resize", ajusterPlateau);
  HISTOIRE.regles.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r;
    $("liste-regles").appendChild(li);
  });
}

// --- Démarrage ---
construireGraphe();
preparerAccueil();
brancherBoutons();
