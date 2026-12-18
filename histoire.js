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
    journal: "Registre des passages",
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

  /* ---------- JOURNAL DE NUIT ----------
     Notes fictives de Yassine. Chaque groupe se lit dans l’ordre, sans boucle.
     {nom} et {chambre} suivent le pion. {autre} désigne l’autre personne.
     {nom1} et {nom2} correspondent aux clés 237 et 238. */
  carnet: {
    titre: "Journal de nuit",
    signature: "Yassine",
    relire: "Relire le journal de nuit",
    signatureFin: "Yassine, réception de nuit",
    cle: "la {chambre}",
    homonyme: "{nom} ({chambre})",
    remise: "Clés remises à {nom1} et à {nom2}.",
    remiseSansNoms: "Clés des chambres 237 et 238 remises.",
    lancer: "{nom} · {de} au dé · {piece}",
    bloque: "{nom} · {de} au dé · Sur place, il faut le chiffre exact.",
    departPrevu: "{nom} · chambre {chambre}",
    departSansNom: "Chambre {chambre}",
    date: "Départ demain matin",
    notes: {
      debut: [
        "J’ai dit « bonne nuit » à {nom1} et à {nom2}. Moi, je viens de commencer mon quart."
      ],
      sansNoms: [
        "J’ai remis les deux clés et j’ai dit « bonne nuit ». Moi, je viens de commencer mon quart."
      ],
      couloir: [
        "En prenant sa clé, {nom} m’a répondu « vous aussi ». Ça me fait toujours sourire, le « vous aussi ».",
        "Je reconnais {nom} au bruit de sa valise. Une roue accroche à chaque tour, même sur la moquette."
      ],
      depart: [
        "Tiens, revoilà {nom} devant la 237. J’ai déjà la main sur le tiroir des doubles. Déformation professionnelle."
      ],
      galerie: [
        "Je sors mes rapports. Le téléphone sonne. Je laisse le doigt sur la ligne où j’ai inscrit {nom}.",
        "J’ai répondu en anglais, puis en français. Au bout du fil, quelqu’un tapotait avec un stylo. Quand j’ai posé le mien, le bruit a cessé."
      ],
      milieuGalerie: [
        "« {phrase} » Ce soir, c’est le mot « anything » qui me reste dans la tête.",
        "Le café a refroidi. J’en ai quand même pris une gorgée. Je fais ça toutes les nuits."
      ],
      hall: [
        "Un chariot à bagages roule dans le hall. Je viens de compter les nôtres. Ils sont tous les deux à côté de moi."
      ],
      ascenseur: [
        "Au premier « ding » de l’ascenseur, je me redresse et je souris. Avant même de savoir si quelqu’un va sortir."
      ],
      lobby: [
        "Je vérifie les départs de demain. Quelqu’un a rayé une date dans le registre. J’ai passé le pouce dessus. L’encre est fraîche.",
        "J’allais demander à {nom} si tout s’était bien passé. J’ai fini par demander « Vous avez encore votre clé ? »"
      ],
      jardin: [
        "{nom} a laissé la porte du jardin entrouverte. Ça sent la neige, même ici, derrière le comptoir."
      ],
      labyrinthe: [
        "D’habitude, je tourne le plan vers le client pour lui montrer le chemin. Là, je viens de le tourner vers la fenêtre.",
        "Le téléphone affiche le numéro de la {chambre}. Je vois pourtant {nom} dehors, entre les haies."
      ],
      detour: [
        "Sur le plan, mon pouce couvre tout le jardin. Je le soulève de temps en temps pour voir où est {nom}.",
        "J’ai écrit « Rien à signaler » dans le cahier de relève. J’ai laissé le stylo ouvert.",
        "J’ai rapproché le téléphone du bord du comptoir. Ça ne le fera pas sonner plus vite.",
        "Le matin, on me demande toujours si la nuit a été tranquille. Je me demande ce que je vais répondre."
      ],
      impasse: [
        "Demi-tour pour {nom}. Je reconnais le coin. C’est là que j’ai plié le plan pour le faire tenir dans ma poche.",
        "Encore une impasse. J’ai soulevé ma tasse. Il y avait tout un bout du jardin en dessous."
      ],
      duel: [
        "Les deux clés au même endroit. J’espère que je n’ai pas donné deux fois la même chambre. Je vérifie. 237 et 238. C’est bon.",
        "Chaque fois que ces deux-là se croisent, je recompte les clés. Je sais pourtant que je les ai déjà données."
      ],
      bloque: [
        "Je vois {nom} devant la sortie. J’ai dit « allez » tout bas, comme si ça pouvait aider."
      ],
      arrivee: [
        "J’ai vu {nom} partir. J’ai tendu la main pour reprendre la clé. Entre nous, il y avait la vitre."
      ],
      fin: [
        "Il reste {autre}. D’habitude, je décroche à la première sonnerie. Ce soir, je laisse sonner une fois de plus."
      ]
    }
  },

  /* ---------- MESSAGES PENDANT LA PARTIE ---------- */
  messages: {
    aToiDeJouer: "À {nom} de lancer le dé.",
    boutonLancer: "Lancer le dé",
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
