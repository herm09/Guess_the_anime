// Animes à deviner : titre (bonne réponse) + image affichée
const animes = [
    { titre: "Noragami", image: "Images/yato_noragami.png" },
    { titre: "Tokyo Revengers", image: "Images/tokyo_revengers.png" },
    { titre: "Black Clover", image: "Images/black_clover.png" },
    { titre: "One Punch Man", image: "Images/one_punch_man.png" },
    { titre: "Horimiya", image: "Images/horimiya.png" },
    { titre: "Hataraku Saibo", image: "Images/hataraku_saibo.jpg" },
    { titre: "Mahoutsukai no Yome", image: "Images/mahoutsukai_no_yome.png" },
    { titre: "Orange", image: "Images/orange.png" },
    { titre: "Tsukiuta", image: "Images/tsukiuta.png" },
    { titre: "Shokugeki no Soma", image: "Images/shokugeki_no_soma.png" }
]

// Titres utilisés comme mauvaises réponses (en plus des autres animes de la liste)
const mauvaisAnime = ["Blood Lad", "Bleach", "Ao no Exorcist", "Tokyo Ghoul", "Black Lagoon", "Darker Than Black", "Boku no Hero Academia", "Fairy Tail", "Hunter x Hunter", "Gurren Lagann", "Kill la Kill", "Mob Psycho 100", "Ao Haru Ride", "Wotakoi", "Koe no Katachi", "D.Gray-man", "Devil's Line", "Erased", "Akagami no Shirayuki-hime", "Mahouka Koukou no Rettousei", "Durarara!!", "Nisekoi", "Fruits Basket", "Toradora!", "IDOLiSH7", "B-Project", "Uta no Prince-sama", "La voie du tablier", "Chocolat no Mahou", "Bartender"]

const DELAI_QUESTION_SUIVANTE = 2500 // en ms

// Éléments de la page
const ecran = document.querySelector(".animes")
const boutonsChoix = document.querySelectorAll(".choix .answer")
const zoneReponse = document.querySelector(".reponse")
const container = document.querySelector(".container")
const boutonRegles = document.querySelector(".button")
const texteRegles = document.querySelector(".regles")
const scoreEl = document.getElementById("score")
const totalEl = document.getElementById("total")

let animeActuel = null
let dernierIndex = -1
let enAttente = false // bloque les clics pendant l'affichage de la réponse
let score = 0
let total = 0

// Nombre aléatoire entre 0 (inclus) et max (exclu)
function getRandomInt(max) {
    return Math.floor(Math.random() * max)
}

// Mélange un tableau (Fisher-Yates) et renvoie une copie
function melanger(tableau) {
    const copie = [...tableau]
    for (let i = copie.length - 1; i > 0; i--) {
        const j = getRandomInt(i + 1)
        ;[copie[i], copie[j]] = [copie[j], copie[i]]
    }
    return copie
}

// Précharge les images pour que l'affichage soit instantané
animes.forEach(a => { new Image().src = a.image })

// Prépare une nouvelle question : une image + 4 choix différents dont la bonne réponse
function nouvelleQuestion() {
    let index
    do {
        index = getRandomInt(animes.length)
    } while (animes.length > 1 && index === dernierIndex) // évite deux fois le même anime d'affilée
    dernierIndex = index
    animeActuel = animes[index]

    ecran.style.backgroundImage = `url("${animeActuel.image}")`

    const autresTitres = [
        ...animes.filter(a => a !== animeActuel).map(a => a.titre),
        ...mauvaisAnime
    ]
    const mauvaises = melanger(autresTitres).slice(0, boutonsChoix.length - 1)
    const propositions = melanger([animeActuel.titre, ...mauvaises])

    boutonsChoix.forEach((bouton, i) => {
        bouton.textContent = propositions[i]
        bouton.classList.remove("bonne", "mauvaise")
        bouton.disabled = false
    })

    container.classList.remove("gagne", "perdu")
    zoneReponse.textContent = ""
    enAttente = false
}

// Vérifie la réponse choisie
function choisir(bouton) {
    if (enAttente) return
    enAttente = true

    const gagne = bouton.textContent === animeActuel.titre
    total++
    if (gagne) score++
    scoreEl.textContent = score
    totalEl.textContent = total

    boutonsChoix.forEach(b => {
        b.disabled = true
        if (b.textContent === animeActuel.titre) b.classList.add("bonne")
        else if (b === bouton) b.classList.add("mauvaise")
    })

    container.classList.add(gagne ? "gagne" : "perdu")
    zoneReponse.textContent = `${gagne ? "Bravo !" : "Raté…"} La réponse est : ${animeActuel.titre}`

    setTimeout(nouvelleQuestion, DELAI_QUESTION_SUIVANTE)
}

boutonsChoix.forEach(bouton => {
    bouton.addEventListener("click", () => choisir(bouton))
})

// Affiche / cache les règles
boutonRegles.addEventListener("click", () => {
    const ouvert = texteRegles.hidden
    texteRegles.hidden = !ouvert
    boutonRegles.setAttribute("aria-expanded", String(ouvert))
})

nouvelleQuestion()
