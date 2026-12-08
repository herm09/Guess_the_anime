# Guess the anime – Quiz d'animes

Petit jeu web : une image d'anime s'affiche en plein écran et il faut deviner de quel anime il s'agit parmi 4 propositions.

## Fonctionnement

- Au chargement, `main2.js` tire au hasard une image parmi les 10 du dossier `Images/` et l'affiche en fond.
- Quatre réponses différentes sont tirées au hasard ; si la bonne réponse n'en fait pas partie, elle remplace l'une des quatre cases.
- Au clic sur une réponse :
  - bonne réponse : le fond devient vert ;
  - mauvaise réponse : le fond devient rouge et la bonne réponse est mise en évidence ;
  - dans les deux cas, « La réponse est : … » s'affiche, puis la page se recharge après 2,5 secondes pour une nouvelle question.
- Le bouton **Règles** affiche ou masque les règles du jeu.

Animes présents : Noragami, Tokyo Revengers, Black Clover, One Punch Man, Horimiya, Hataraku Saibo, Mahoutsukai no Yome, Orange, Tsukiuta, Shokugeki no Soma.

## Technologies

- HTML5 / CSS3 (`style2.css`)
- JavaScript natif (manipulation du DOM, `addEventListener`, `setTimeout`)

## Structure

```
Guess_the_anime/
├── index.html   # page du jeu (images et cases de réponse)
├── style2.css   # mise en forme
├── main2.js     # logique du quiz
└── Images/      # images des animes à deviner
```

## Lancer le jeu

Aucune installation n'est nécessaire.

```bash
git clone https://github.com/herm09/Guess_the_anime.git
cd Guess_the_anime
```

Puis ouvrir `index.html` dans un navigateur (ou via l'extension *Live Server* de VS Code).

## Ajouter un anime

1. Ajouter l'image dans `Images/`.
2. Ajouter une balise `<img class="hidden anime" src="Images/mon_image.png" alt="Nom de l'anime">` dans la `div.images` de `index.html`.
3. Dans `main2.js`, remplacer le `10` de `getRandomInt(10)` par le nouveau nombre d'images.
