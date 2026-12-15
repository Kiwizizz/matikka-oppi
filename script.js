// Muistikortti-aineisto
const mathCards = [
    {
        category: "Geometria",
        question: "Pythagoraan lause: Mikä on suorakulmaisen kolmion sivujen välinen yhteys?",
        answer: "a² + b² = c²<br>(missä c on hypotenuusa)"
    },
    {
        category: "Geometria",
        question: "Ympyrän pinta-ala",
        answer: "A = π · r²"
    },
    {
        category: "Geometria",
        question: "Ympyrän kehän pituus (piiri)",
        answer: "p = 2 · π · r  tai  p = π · d"
    },
    {
        category: "Prosenttilaskenta",
        question: "Muutosprosentti: Miten lasketaan hinnanmuutoksen prosenttiosuus?",
        answer: "Muutos / Alkuperäinen arvo · 100 %"
    },
    {
        category: "Funktiot",
        question: "Lineaarisen funktion yhtälön yleinen muoto",
        answer: "y = kx + b<br>(k = kulmakerroin, b = vakiotermi)"
    },
    {
        category: "Geometria",
        question: "Lieriön tilavuus",
        answer: "V = pohjan pinta-ala · korkeus<br>(V = A_pohja · h)"
    },
    {
        category: "Tilastotiede",
        question: "Mikä on mediaani?",
        answer: "Suuruusjärjestykseen asetetun aineiston keskimmäinen arvo."
    },
    {
        category: "Trigonometria",
        question: "Suorakulmaisen kolmion sini (sin)",
        answer: "sin(α) = vastainen kateetti / hypotenuusa"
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

// Muistiinpanot-elementit
const tabWrite = document.getElementById('tab-write');
const tabDraw = document.getElementById('tab-draw');
const writeContainer = document.getElementById('write-container');
const drawContainer = document.getElementById('draw-container');
const notesTextarea = document.getElementById('notes-textarea');
const clearCanvasBtn = document.getElementById('clear-canvas');
const canvas = document.getElementById('draw-canvas');
const ctx = canvas.getContext('2d');

// --- MUISTIKORTTI-LOGIIKKA ---
function displayCard() {
    const card = mathCards[currentIndex];
    cardCategory.textContent = card.category;
    cardQuestion.innerHTML = card.question;
    cardAnswer.innerHTML = card.answer;
    currentIndexSpan.textContent = currentIndex + 1;
    totalCardsSpan.textContent = mathCards.length;
    flashcard.classList.remove('flipped');
}

flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % mathCards.length;
    displayCard();
});

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + mathCards.length) % mathCards.length;
    displayCard();
});

shuffleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    for (let i = mathCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mathCards[i], mathCards[j]] = [mathCards[j], mathCards[i]];
    }
    currentIndex = 0;
    displayCard();
});


// --- MUISTIINPANOT: VÄLILEHDET ---
tabWrite.addEventListener('click', () => {
    tabWrite.classList.add('active');
    tabDraw.classList.remove('active');
    writeContainer.classList.remove('hidden');
    drawContainer.classList.add('hidden');
});

tabDraw.addEventListener('click', () => {
    tabDraw.classList.add('active');
    tabWrite.classList.remove('active');
    drawContainer.classList.remove('hidden');
    writeContainer.classList.add('hidden');
    resizeCanvas();
});

// Kirjoituksen tallennus localStorageen
const savedNotes = localStorage.getItem('math_notes_text');
if (savedNotes) notesTextarea.value = savedNotes;

notesTextarea.addEventListener('input', () => {
    localStorage.setItem('math_notes_text', notesTextarea.value);
});


// --- PIIRTOALUSTA (Canvas) LOGIIKKA ---
function resizeCanvas() {
    // Asetetaan canvasin tarkkuus vastaamaan sen kokoa ruudulla
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== rect.width || canvas.height !== rect.height) {
        // Tallennetaan vanha piirros jos mahdollista tai alustetaan
        canvas.width = rect.width;
        canvas.height = rect.height;
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Ladataan tallennettu piirros jos sellainen on
        const savedDrawing = localStorage.getItem('math_drawing');
        if (savedDrawing) {
            const img = new Image();
            img.onload = () => ctx.drawImage(img, 0, 0);
            img.src = savedDrawing;
        }
    }
}

let isDrawing = false;
let lastX = 0;
let lastY = 0;

function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = (e.clientX || e.touches[0].clientX) - rect.left;
    lastY = (e.clientY || e.touches[0].clientY) - rect.top;
}

function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const currentX = (e.clientX || e.touches[0].clientX) - rect.left;
    const currentY = (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();

    lastX = currentX;
    lastY = currentY;
}

function stopDrawing() {
    if (!isDrawing) return;
    isDrawing = false;
    localStorage.setItem('math_drawing', canvas.toDataURL());
}

// Hiiri- ja kosketustapahtumat piirrolle
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);

canvas.addEventListener('touchstart', startDrawing);
canvas.addEventListener('touchmove', draw);
canvas.addEventListener('touchend', stopDrawing);

clearCanvasBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    localStorage.removeItem('math_drawing');
});


// Alustus
totalCardsSpan.textContent = mathCards.length;
displayCard();
window.addEventListener('resize', resizeCanvas);
resizeCanvas();