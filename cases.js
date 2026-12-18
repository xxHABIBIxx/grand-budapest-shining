/* =====================================================================
   cases.js : la position de chaque case du plateau
   ---------------------------------------------------------------------
   Toutes les positions sont en PIXELS DE L'AFFICHE ORIGINALE (5400 x 7200,
   comme dans le PSD de l'affiche). Pour vérifier ou déplacer une case :
   ouvre l'affiche dans Photoshop, fenêtre Informations (F8), place la
   souris au centre de la case et recopie X et Y ici.

   [x, y, "pièce"] : "pièce" sert à choisir la phrase d'ambiance
   (voir histoire.js). Pièces possibles : depart, couloir, galerie, hall,
   ascenseur, lobby, jardin, labyrinthe, arrivee.
   ===================================================================== */

const CASES = {

  /* 1) Parcours de l'hôtel, dans l'ordre : Départ (devant la 237), couloir,
        galerie, hall est... jusqu'à la case Ascenseur (la dernière). */
  hotel: [
    [927, 4669, "depart"],
    [927, 4522, "couloir"],
    [927, 4375, "couloir"],
    [927, 4229, "couloir"],
    [927, 4082, "couloir"],
    [927, 3935, "couloir"],
    [927, 3789, "couloir"],
    [927, 3642, "couloir"],
    [927, 3495, "couloir"],
    [927, 3337, "galerie"],
    [1085, 3337, "galerie"],
    [1232, 3337, "galerie"],
    [1379, 3337, "galerie"],
    [1526, 3337, "galerie"],
    [1673, 3337, "galerie"],
    [1820, 3337, "galerie"],
    [1967, 3337, "galerie"],
    [2114, 3337, "galerie"],
    [2261, 3337, "galerie"],
    [2408, 3337, "galerie"],
    [2555, 3337, "galerie"],
    [2702, 3337, "galerie"],
    [2849, 3337, "galerie"],
    [2996, 3337, "galerie"],
    [3143, 3337, "galerie"],
    [3290, 3337, "galerie"],
    [3437, 3337, "galerie"],
    [3584, 3337, "galerie"],
    [3731, 3337, "galerie"],
    [3878, 3337, "galerie"],
    [4025, 3337, "galerie"],
    [4172, 3337, "galerie"],
    [4319, 3337, "galerie"],
    [4477, 3337, "galerie"],
    [4477, 3502, "hall"],
    [4477, 3660, "hall"],
    [4477, 3820, "hall"],
    [4477, 3978, "hall"],
    [4477, 4138, "ascenseur"]
  ],

  /* 2) Parcours du lobby : la 1re case est celle où l'ascenseur fait
        arriver le pion ; la dernière est la porte du jardin. */
  lobby: [
    [3402, 4144, "lobby"],
    [3402, 4317, "lobby"],
    [3402, 4490, "lobby"],
    [3402, 4662, "lobby"],
    [3251, 4662, "lobby"],
    [3118, 4662, "lobby"],
    [2986, 4662, "lobby"],
    [2853, 4662, "lobby"],
    [2702, 4662, "jardin"]
  ],

  /* 3) Labyrinthe : une grille de 33 colonnes x 15 rangées.
        origine = centre de la case en haut à gauche ; pas = distance entre
        deux cases (150 px). Chaque caractère d'une ligne est une case :
          D = passage vers la case de DROITE
          B = passage vers la case du BAS
          X = passage à droite ET en bas
          . = mur à droite et en bas
          # = salle de l'Arrivée (pas une case de passage)
        Les passages vers la gauche et vers le haut se déduisent tout seuls. */
  labyrinthe: {
    origine: [302, 4897],
    pas: 150,
    entree: [0, 16],            // [rangée, colonne] : la case sous la porte du jardin
    portesArrivee: [[7, 12], [7, 20]], // les deux cases qui touchent la salle de l'Arrivée
    lignes: [
      "XBDXBDDXBXDBXDBDX.XDBXDBXXD.XX.XB",
      "BDD.DDD.D.DBBDDBBXD.BX.D.DDD.DD.B",
      "BXDDDDBXDDBBDBBDX.BX.BXDDBXDDDDBB",
      "X.XDDBDDD.BDD.BXDBBDD.BDDD.XDDBDB",
      "BBBXBXDBXD.DXDDDDDDDX.DDBXDBXBBBB",
      "BBBBD.D.BXDB.#######.XDBBD.D.BBBB",
      "BX.DBXDBBBBDB#######X.BBBXDBX.DBB",
      "BBDBBBXBD.DB.#######.X.D.XBBBX.BB",
      "BDD.X.BBXBXBB#######BXBXBBBDBDD.B",
      "BXDBBBBD.D.BB#######BBD.D.BBBXDBB",
      "D.X.D.XBXBBBXBXXDXBXBBBXBXBD.DBD.",
      "XD.XDB.BBD.B.D.DX.D..BD.BB.XDBDDB",
      "BXD.BDBBBXD.XBXDXDBXBDDBBBX.BDDBB",
      "BDDBX.D.BBXBBD.XDBD.BXBBBD.DBXD.B",
      "DDD.DDDDDD.D.DDDDDD.D.DDDDDD.DDD."
    ]
  },

  /* 4) Centre de la salle de l'Arrivée (le cercle « Arrivée »). */
  arrivee: [2702, 5947]
};
