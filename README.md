# The Grand Budapest Shining

**Projet final — ARVI2102 (art numérique) — Université de Moncton, automne 2026**

Par Yassine Elanaoui

### [▶ Jouer en ligne](https://xxhabibixx.github.io/grand-budapest-shining/)

<p align="center">
  <img src="images/plateau.png" alt="Affiche-plateau du jeu The Grand Budapest Shining" width="420">
</p>

<p align="center">
  <img src="images/carte-concierge.png" alt="Carte Le Concierge" width="160">
  <img src="images/carte-jumelles.png" alt="Carte Les Jumelles" width="160">
  <img src="images/carte-lobbyboy.png" alt="Carte Le Lobby Boy" width="160">
  <img src="images/carte-verso.png" alt="Dos de carte" width="160">
</p>

---

## Le concept

*The Grand Budapest Shining* croise deux hôtels de cinéma : le palace rose et impeccable de *The Grand Budapest Hotel* (Wes Anderson) et l'Overlook de *Shining* (Stanley Kubrick), avec sa chambre 237, ses jumelles et son labyrinthe de haies.

Deux clients reçoivent les clés des chambres 237 et 238. Le personnel est souriant, peut-être un peu trop. La seule sortie est le labyrinthe du jardin, et seul le premier à le traverser pourra quitter l'hôtel.

Pendant la partie, Yassine, réceptionniste de nuit, tient un **journal de nuit** qui commente discrètement les déplacements des joueurs. La phrase « *If you need anything, please press 1.* » vient de mon propre travail de nuit ; le dialogue qui l'entoure est fictif.

## Les pièces du projet

Le projet réunit le **Projet 3** (affiche et cartes) et le **projet final** (pions, invitation et jeu web).

| Pièce | Étape | Fichier source (`PSD/`) | Rendu |
|---|---|---|---|
| Affiche-plateau, 5400 × 7200 px | Projet 3 | `…_v01_affiche.psd` | `images/plateau.png`, `images/titre.png` |
| Carte *Le Concierge* | Projet 3 | `…_v02_carte-concierge.psd` | `images/carte-concierge.png` |
| Carte *Les Jumelles* | Projet 3 | `…_v03_carte-jumelles.psd` | `images/carte-jumelles.png` |
| Carte *Le Lobby Boy* | Projet 3 | `…_v04_carte-lobbyboy.psd` | `images/carte-lobbyboy.png` |
| Dos de carte | Projet 3 | `…_v05_carte-verso.psd` | `images/carte-verso.png` |
| Pion, chambre 237 | Projet final | `…_v06_pion-237.psd` | `images/pion-237.png` |
| Pion, chambre 238 | Projet final | `…_v07_pion-238.psd` | `images/pion-238.png` |
| Invitation, recto | Projet final | `…_v09_invitation-recto.psd` | impression |
| Invitation, verso (code QR) | Projet final | `…_v10_invitation-verso.psd` | impression |
| Jeu web | Projet final | `index.html`, `style.css`, `jeu.js`, `cases.js`, `histoire.js` | [site en ligne](https://xxhabibixx.github.io/grand-budapest-shining/) |

**L'invitation** annonce : « Félicitations ! Vous avez gagné une nuit à l'hôtel ». Son code QR ouvre le jeu à l'adresse `…/grand-budapest-shining/#cle`. Le jeu accueille alors le joueur avec une phrase spéciale : « Vous avez trouvé la clé. Le personnel vous attendait. »

## Comment jouer

- **En ligne** : [xxhabibixx.github.io/grand-budapest-shining](https://xxhabibixx.github.io/grand-budapest-shining/)
- **Sur l'ordinateur** : ouvrir `index.html` dans un navigateur. Aucune installation n'est nécessaire.

Deux joueurs jouent à tour de rôle sur le même écran.

1. Lance le dé : ton pion avance d'autant de cases depuis le Départ, devant la chambre 237.
2. Le parcours passe par le couloir, la galerie, le hall est, l'ascenseur, le lobby et la porte du jardin, puis entre dans le labyrinthe.
3. Une case Ascenseur fait descendre directement au Lobby.
4. Dans le labyrinthe, choisis une case dorée quand plusieurs chemins sont possibles. Dans un cul-de-sac, tu fais demi-tour.
5. Il faut le chiffre exact pour entrer à l'Arrivée.
6. Si tu t'arrêtes sur la case de l'autre joueur, c'est le **duel** : une carte est tirée pour chacun et les deux cartes se retournent en même temps.
   - Le Concierge bat le Lobby Boy : le perdant recule de 3 cases.
   - Le Lobby Boy bat les Jumelles : le gagnant avance de 3 cases.
   - Les Jumelles battent le Concierge : le perdant passe son prochain tour.
7. Le premier joueur qui atteint l'Arrivée quitte l'hôtel et gagne.

**Version papier** : l'affiche sert aussi de plateau. Chaque joueur pioche 3 cartes et choisit celle qu'il pose en duel (règles imprimées sur l'affiche).

**Mode démonstration** (pour la critique) : dans `jeu.js`, mettre `modeDemo: true`. Les touches 1 à 6 fixent le prochain lancer et la touche F place le pion près de l'Arrivée.

Le jeu s'adapte au téléphone : la vue suit le pion pour que les cases restent assez grandes. Il respecte aussi le réglage « réduire les animations » du système.

## Organisation des fichiers

```
grand-budapest-shining/
├── index.html      structure des écrans (accueil, jeu, duel, fin)
├── style.css       apparence (couleurs de l'affiche, police Lora)
├── histoire.js     tous les textes du jeu, en français
├── cases.js        position de chaque case, en pixels de l'affiche
├── jeu.js          règles et déroulement de la partie
├── images/         rendus PNG exportés des PSD
├── polices/        police Lora et sa licence (OFL.txt)
└── PSD/            fichiers sources Photoshop (voir plus bas)
```

## Fichiers sources Photoshop

Les fichiers suivent le format `nom-prenom_projet_date_version_description.psd`.

| Fichier | Taille |
|---|---|
| `elanaoui-yassine_projet3_16-11-2026_v01_affiche.psd` | 532 Mo |
| `elanaoui-yassine_projet3_16-11-2026_v02_carte-concierge.psd` | 20 Mo |
| `elanaoui-yassine_projet3_16-11-2026_v03_carte-jumelles.psd` | 16 Mo |
| `elanaoui-yassine_projet3_16-11-2026_v04_carte-lobbyboy.psd` | 20 Mo |
| `elanaoui-yassine_projet3_16-11-2026_v05_carte-verso.psd` | 9 Mo |
| `elanaoui-yassine_projet-final_19-12-2026_v06_pion-237.psd` | 0,4 Mo |
| `elanaoui-yassine_projet-final_19-12-2026_v07_pion-238.psd` | 0,4 Mo |
| `elanaoui-yassine_projet-final_19-12-2026_v09_invitation-recto.psd` | 70 Mo |
| `elanaoui-yassine_projet-final_19-12-2026_v10_invitation-verso.psd` | 128 Mo |

GitHub refuse les fichiers de plus de 100 Mo. Ces PSD ne sont donc pas dans le dépôt en ligne et sont remis séparément.

## Outils

- Adobe Photoshop : affiche, cartes, pions, invitation
- HTML, CSS et JavaScript, sans bibliothèque externe : jeu web
- GitHub Pages : mise en ligne

## Crédits

**Conception, direction artistique et montages** : Yassine Elanaoui.

### Films

Le projet est une parodie. Il utilise des images de deux films comme matériau de photomontage.

**The Shining** (*Shining*) — réalisation Stanley Kubrick, 1980, Warner Bros. D'après le roman de Stephen King.
- Jack Torrance (Jack Nicholson) : carte *Le Concierge* et médaillon du Bar sur l'affiche
- Les jumelles Grady (Lisa et Louise Burns) dans le couloir de l'hôtel Overlook : carte *Les Jumelles* et médaillon de la Galerie
- Références : la chambre 237, le labyrinthe de haies, le lettrage du titre

**The Grand Budapest Hotel** — réalisation Wes Anderson, 2014, Fox Searchlight Pictures.
- Zero Moustafa, le lobby boy (Tony Revolori), devant l'ascenseur de l'hôtel : carte *Le Lobby Boy* et médaillon de l'Ascenseur A
- La réception de l'hôtel et l'uniforme violet du personnel : carte *Le Concierge*
- Références : l'hôtel rose dans la montagne, la palette rose et violette

Les images des films appartiennent à leurs ayants droit respectifs. Elles sont utilisées ici dans un travail scolaire, sans but commercial. Ce projet n'est affilié à aucun des studios ni des réalisateurs.

### Polices

| Police | Auteur | Licence | Utilisation |
|---|---|---|---|
| Lora | The Lora Project Authors (Cyreal) | SIL Open Font License 1.1 (`polices/OFL.txt`) | jeu web, cartes, pions, invitation |
| Inter | Rasmus Andersson | SIL Open Font License 1.1 | textes des cartes |
| Grand Hotel | Astigmatic (Brian J. Bonislawsky et Jim Lyles) | SIL Open Font License 1.1 | « The Grand Budapest », devise de l'affiche |
| Shining NFI (version démo) | Norfok Incredible Font Design | version démo, usage personnel et non commercial | « SHiNiNG » |

### Autres images — à compléter

- Illustration de l'hôtel et de la sonnette (recto de l'invitation) : *source à indiquer*
- Photos vues de dessus du plateau (cuisine, salle de bal, chambres, lobby, escalier, conciergerie, bagagerie, lingerie) : *source à indiquer, ou « photos de l'auteur »*

---

*Travail réalisé dans le cadre du cours ARVI2102, Université de Moncton, 2026.*
