# 30 mots

Trente jours, trente mots tirés au hasard : un objet, un animal, un phénomène, un geste.
Chaque mot devient un site ou une petite app dont l'interface emprunte ses propriétés.

**À voir ici : https://beirdinh0s.github.io/30-mots/**

Le but : s'amuser, développer sa créativité, et en garder une vitrine.

## La règle

1. `node tirer.mjs` tire le mot du jour. On ne retire pas.
2. Chacun note ses idées avant de regarder ailleurs. On liste ce que la chose *fait* (plier, coller, rebondir, se cacher), pas seulement à quoi elle ressemble.
3. On choisit une propriété et on en fait une façon nouvelle d'utiliser une interface.
4. Le résultat va dans `jours/01-mot/index.html` : du HTML, du CSS et du JS, sans dépendance.
5. On ajoute `lien`, `titre` et `resume` à la ligne du jour dans `jours.json`, et l'accueil se met à jour.

## Voir en local

    python3 -m http.server 8030
