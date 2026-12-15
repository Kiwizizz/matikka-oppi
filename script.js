// 9. luokan matikan kaavat ja käsitteet valtakunnallista koetta varten
const mathCards = [
    {
        category: "Geometria",
        question: "Pythagoraan lause: Mikä on suorakulmaisen kolmion sivujen välinen yhteys?",
        answer: "a² + b² = c²<br>(missä c on hypotenuusa)"
    },
    {
        category: "Geometria",
        question: "Ympyran pinta-ala",
        answer: "A = π · r²<br>(pii kertaa säde toiseen)"
    },
    {
        category: "Geometria",
        question: "Ympyrän kehän pituus (piiri)",
        answer: "p = 2 · π · r  tai  p = π · d<br>(kaksi pii säde tai pii halkaisija)"
    },
    {
        category: "Prosenttilaskenta",
        question: "Muutosprosentti: Miten lasketaan hinnanmuutoksen prosenttiosuus?",
        answer: "Muutos / Alkuperäinen arvo · 100 %"
    },
    {
        category: "Funktiot",
        question: "Lineaarisen funktion yhtälön yleinen muoto",
        answer: "y = kx + b<br>(k = kulmakermo, b = vakiotermi)"
    },
    {
        category: "Geometria",
        question: "Lieriön tilavuus (esim. lieriömäinen tölkki)",
        answer: "V = pohjan pinta-ala · korkeus<br>(V = A_pohja · h)"
    },
    {
        category: "Tilastotiede",
        question: "Keskiarvo vs. Mediaani: Miten mediaani määritellään?",
        answer: "Suuruusjärjestykseen asetetun aineiston keskimmäinen arvo (tai kahden keskimmäisen keskiarvo)."
    },
    {
        category: "Trigonometria",
        question: "Suorakulmaisen kolmion sini (sin)",
        answer: "sin(α) = vastainen kateetti / hypotenuusa"
    },
    {
        category: "Trigonometria",
        question: "Suorakulmaisen kolmion kosini (cos)",
        answer: "cos(α) = viereinen kateetti / hypotenuusa"
    },
    {
        category: "Trigonometria",
        question: "Suorakulmaisen kolmion tangentti (tan)",
        answer: "tan(α) = vastainen kateetti / viereinen kateetti"
    }
];

let currentIndex = 0;

// DOM-elementit
const flashcard = document.getElementById('flashcard');
const cardCategory = document.getElementById('card-category');
const cardQuestion = document.getElementById('card-question');
const cardAnswer = document.getElementById('card-answer');
const currentIndexSpan = document.getElementById('current-index');
const totalCardsSpan = document.getElementById('total-cards');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');

// Näytetään kortin tiedot
function displayCard() {
    const card = mathCards[currentIndex];
    cardCategory.textContent = card.category;
    cardQuestion.innerHTML = card.question;
    cardAnswer.innerHTML = card.answer;
    currentIndexSpan.textContent = currentIndex + 1;
    totalCardsSpan.textContent = mathCards.length;
    
    // Varmistetaan että kortti näytetään etupuolelta
    flashcard.classList.remove('flipped');
}

// Käännä kortti klikkaamalla
flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

// Seuraava kortti
nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % mathCards.length;
    displayCard();
});

// Edellinen kortti
prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + mathCards.length) % mathCards.length;
    displayCard();
});

// Sekoita pakka
shuffleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    for (let i = mathCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mathCards[i], mathCards[j]] = [mathCards[j], mathCards[i]];
    }
    currentIndex = 0;
    displayCard();
});

// Alustus
totalCardsSpan.textContent = mathCards.length;
displayCard();