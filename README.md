# 30 mots

Trente jours, trente mots tirés au hasard : un objet, un animal, un phénomène, un geste.
Chaque mot transforme un élément d'une page toute simple, et reçoit sa propre page.

**À voir ici : https://beirdinh0s.github.io/30-mots/**

Le but : s'amuser, développer sa créativité, et en garder une vitrine.

## La règle

L'accueil est une page commerciale toute simple, faite de 30 éléments classiques : titre, bouton, menu, tarif, avis…
C'est le mot du jour 0, « accueil ».

1. `node tirer.mjs` tire le mot du jour. On ne retire pas.
2. On note ce que la chose *fait* (plier, coller, rebondir, se cacher), pas seulement à quoi elle ressemble.
3. Le mot transforme un élément de l'accueil, sans qu'il devienne moins utile.
4. Il reçoit aussi sa page, dans `jours/01-sieste/index.html` : du HTML, du CSS et du JS, sans dépendance.
5. On ajoute `element` (son numéro) et `lien` à la ligne du jour dans `jours.json` : l'accueil relie alors l'élément à la page.

## Voir en local

    python3 -m http.server 8030
