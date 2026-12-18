/* =====================================================================
   histoire.js : TOUS LES TEXTES DU JEU, en français
   ---------------------------------------------------------------------
   Tu peux changer n'importe quelle phrase ici sans toucher au reste du
   code. Garde seulement les guillemets "..." autour de chaque texte et
   la virgule à la fin de la ligne.

   Les mots entre accolades sont remplacés pendant la partie :
     {nom}      le nom du joueur concerné
     {gagnant}  le nom du gagnant          {perdant}  le nom du perdant
     {de}       le chiffre du dé           {piece}    le nom de la pièce
     {carte}    le nom d'une carte         {cases}    un nombre de cases
   ===================================================================== */

const HISTOIRE = {

  // Étiquettes fixes, descriptions des images et raccourcis de démonstration.
  interface: {
    titre: "The Grand Budapest Shining",
    description: "Jeu de plateau web pour deux joueurs sur le même écran : on lance un dé, on traverse un hôtel rose puis un labyrinthe de haies jusqu'à l'Arrivée. Quand deux pions se croisent, un duel de cartes se retourne en 3D. Plateau tiré d'une affiche illustrée, style jeu de société type Parchís ou Cluedo.",
    plateau: "Plan de l’hôtel et labyrinthe du jardin",
    pion237: "Pion de la chambre 237",
    pion238: "Pion de la chambre 238",
    dos: "Dos de carte",
    journal: "Journal",
    contre: "contre",
    regles: "Règles du jeu",
    fermer: "Fermer",
    choix: "Labyrinthe, rangée {rangee}, colonne {colonne}",
    demoDe: "Démo · Le prochain lancer donnera {de}.",
    demoFin: "Démo · {nom} se trouve devant l’Arrivée. Il faut faire 1."
  },
  nomsCartes: {
    concierge: "Le Concierge",
    jumelles: "Les Jumelles",
    lobbyboy: "Le Lobby Boy"
  },

  /* ---------- ÉCRAN D'ACCUEIL ---------- */
  accueil: {
    // L'introduction : une phrase par ligne (4 à 6 phrases).
    introduction: [
      "Au sommet de la montagne, le Grand Budapest Shining vous attend, rose comme une pâtisserie et silencieux comme la neige.",
      "Vous venez d'y déposer vos valises : la clé 237 pour l'un, la clé 238 pour l'autre.",
      "Le personnel vous accueille avec un sourire impeccable, peut-être un peu trop impeccable.",
      "On raconte qu'aucun client n'est jamais reparti par la grande porte.",
      "Il n'existe qu'une sortie, le labyrinthe du jardin, et seul le premier à le traverser pourra partir.",
      "Bon séjour."
    ],
    etiquetteJoueur1: "Client de la chambre 237",
    etiquetteJoueur2: "Client de la chambre 238",
    nomParDefaut1: "Client 237",
    nomParDefaut2: "Client 238",
    devise: "Bienvenue. Le personnel est à votre service… pour toujours.",
    // Phrase affichée à la place quand on arrive en scannant le code QR
    // (l'adresse se termine par #cle)
    deviseCle: "Vous avez trouvé la clé. Le personnel vous attendait.",
    bouton: "Entrer dans l'hôtel"
  },

  /* ---------- NOMS DES PIÈCES (affichés dans le jeu) ---------- */
  pieces: {
    depart: "Départ, chambre 237",
    couloir: "Couloir",
    galerie: "Galerie",
    hall: "Hall est",
    ascenseur: "Ascenseur",
    lobby: "Lobby",
    jardin: "Porte du jardin",
    labyrinthe: "Labyrinthe",
    arrivee: "Arrivée"
  },

  /* ---------- PHRASES D'AMBIANCE ----------
     Une phrase s’affiche quand le pion termine un déplacement dans une autre pièce.
     Les phrases alternent au fil des passages, tous joueurs confondus. */
  ambiance: {
    depart: [
      "Devant la chambre 237, la moquette dessine des motifs qui donnent le vertige. Les deux portes se referment en même temps."
    ],
    couloir: [
      "Le couloir s'étire plus loin que tout à l'heure. Les portraits aux murs vous suivent des yeux.",
      "Une porte se referme doucement derrière vous. Personne n'est sorti."
    ],
    galerie: [
      "Dans la galerie, une odeur de gâteau aux amandes flotte entre les miroirs.",
      "Un orchestre joue une valse dans la salle de bal. La salle est vide."
    ],
    hall: [
      "Dans le hall est, une odeur de cire se mêle à la poussière. Un chariot à bagages attend un client qui ne viendra plus.",
      "Deux petites filles en robe bleue vous regardent passer. Quand vous vous retournez, il n'y a plus personne."
    ],
    ascenseur: [
      "Les portes s'ouvrent. L'ascenseur descend sans que personne ait appuyé sur un bouton.",
      "« Lobby », annonce une voix polie. Vous n'aviez rien demandé."
    ],
    lobby: [
      "Au lobby, le concierge vous salue par votre nom. Vous ne le lui avez jamais dit.",
      "Le registre de la réception porte déjà la date de votre départ. Elle a été raturée."
    ],
    jardin: [
      "La porte du jardin grince. Dehors, la neige a effacé toutes les traces de pas.",
      "L'air froid vous saisit. Derrière vous, l'hôtel garde toutes ses fenêtres allumées."
    ],
    labyrinthe: [
      "Les haies sont plus hautes qu'elles ne semblaient depuis la fenêtre. Choisissez bien vos chemins.",
      "Le vent apporte un rire d'enfant à travers les haies. À moins que ce soit le vôtre."
    ],
    arrivee: [
      "Le centre du labyrinthe. Le portail s'ouvre sur la route enneigée."
    ]
  },

  /* ---------- MESSAGES PENDANT LA PARTIE ---------- */
  messages: {
    aToiDeJouer: "À {nom} de lancer le dé.",
    boutonLancer: "Lancer le dé",
    lance: "{nom} lance le dé : {de}.",
    avance: "{nom} avance de {de} et atteint la zone « {piece} ».",
    choisirRoute: "Croisement ! {nom}, choisis une case dorée.",
    culDeSac: "Cul-de-sac : {nom} fait demi-tour.",
    resteSurPlace: "Il faut le chiffre exact pour entrer à l'Arrivée. {nom} reste sur place.",
    ascenseur: "Case Ascenseur : {nom} descend directement au Lobby.",
    passeSonTour: "Les Jumelles retiennent {nom} dans le couloir : {nom} passe son tour.",
    badgePasseTour: "passe son prochain tour",
    // Le bouton de vue affiche le nom de la vue SUIVANTE
    vueSuivi: "Suivre le pion",
    vuePlateau: "Zoom sur le jeu",
    vueAffiche: "Affiche entière",
    regles: "Règles"
  },

  /* ---------- LE DUEL ---------- */
  duel: {
    titre: "Duel",
    sousTitre: "{nom1} et {nom2} se croisent : {piece}.",
    attente: "Le personnel tire une carte pour chacun…",
    egalite: "Égalité : deux fois {carte}. Le personnel se salue poliment, rien ne se passe.",
    // La phrase qui explique la victoire, selon la carte gagnante (règle 7)
    victoire: {
      concierge: "Le Concierge bat le Lobby Boy.",
      jumelles: "Les Jumelles battent le Concierge.",
      lobbyboy: "Le Lobby Boy bat les Jumelles."
    },
    // Sous la carte gagnante, dans sa couleur :
    bandeau: "{gagnant} gagne le duel !",
    // Le texte de chaque capacité (les capacités elles-mêmes se règlent en haut de jeu.js)
    retourDepart: "Le Concierge raccompagne {perdant} au Départ.",
    sortieBloquee: "Le Lobby Boy ouvre une porte, mais il faut le chiffre exact. {gagnant} reste sur place.",
    capacite: {
      concierge: "Le Concierge raccompagne {perdant} : {perdant} recule de {cases} cases.",
      jumelles: "Les Jumelles invitent {perdant} à jouer avec elles : {perdant} passera son prochain tour.",
      lobbyboy: "Le Lobby Boy ouvre une porte de service : {gagnant} avance de {cases} cases."
    },
    choisirLobbyBoy: "{gagnant}, choisis une case dorée pour avancer de {cases} cases.",
    bouton: "Continuer"
  },

  /* ---------- ÉCRAN DE FIN ---------- */
  fin: {
    titre: "{gagnant} quitte l'hôtel",
    // La conclusion : une phrase par ligne.
    conclusion: [
      "Le portail du jardin s'ouvre et {gagnant} disparaît dans la neige, sa valise à la main.",
      "Au Grand Budapest Shining, {perdant} entend des pas feutrés dans son dos.",
      "« Votre chambre est prête », murmure le concierge. « Nous vous la gardons… pour toujours. »"
    ],
    // La phrase en anglais vient du travail de nuit de Yassine. Le dialogue est fictif.
    reception: {
      titre: "Réception de nuit",
      touche: "1",
      phrase: "If you need anything, please press 1.",
      traduction: "Si vous avez besoin de quoi que ce soit, appuyez sur le 1.",
      dialogue: [
        "— Réception, bonsoir. Yassine à l’appareil.",
        "— Je voudrais rendre ma clé.",
        "— Un instant… Quelqu’un a rayé votre date de départ."
      ]
    },
    boutonRejouer: "Rejouer",
    boutonNouveauxJoueurs: "Changer de joueurs"
  },

  /* ---------- RÈGLES (fenêtre « Règles ») ---------- */
  regles: [
    "À ton tour, lance le dé. Ton pion avance d’autant de cases.",
    "Les pions partent du Départ, devant la chambre 237 : couloir, galerie, hall est, ascenseur, lobby, porte du jardin, labyrinthe, Arrivée.",
    "Si tu t’arrêtes sur la case Ascenseur, même en reculant, tu descends aussitôt au Lobby.",
    "Dans le labyrinthe, choisis une destination dorée quand plusieurs trajets sont possibles. Dans une impasse, ton pion fait demi-tour.",
    "Il faut le chiffre exact pour entrer à l’Arrivée. Si aucun trajet n’est possible, ton pion reste sur place.",
    "Si ton lancer te mène sur la case de l’autre joueur, il y a duel. Sur le Web, l’hôtel tire une carte par personne au hasard. Les cartes se retournent ensemble. Sur papier, chacun choisit parmi trois cartes.",
    "Le Concierge bat le Lobby Boy, qui bat les Jumelles, qui battent le Concierge. Deux cartes identiques donnent une égalité sans effet. Les scores de politesse et de folie sont décoratifs.",
    "Avec le Concierge, le perdant recule de 3 cases au maximum, sans dépasser le Départ. Avec les Jumelles, il passe son prochain tour. Avec le Lobby Boy, le gagnant avance de 3 cases si le trajet est possible. Ces effets ne déclenchent aucun autre duel.",
    "Le premier qui atteint l'Arrivée quitte l'hôtel et gagne la partie."
  ]
};
