/**
 * Pytha-Cours : Logique de l'aventure interactive
 */

// Dessins des personnages en SVG (générés à la volée)
const CHARACTERS = {
    pytha: `
        <svg viewBox="0 0 100 100" class="w-32 h-32">
            <circle cx="50" cy="40" r="30" fill="#fecaca" stroke="#1a1a1a" stroke-width="3"/>
            <path d="M 35 35 Q 40 30 45 35" stroke="#1a1a1a" fill="none" stroke-width="2"/>
            <path d="M 55 35 Q 60 30 65 35" stroke="#1a1a1a" fill="none" stroke-width="2"/>
            <path d="M 30 70 Q 50 100 70 70" fill="#fecaca" stroke="#1a1a1a" stroke-width="3"/>
            <rect x="35" y="10" width="30" height="10" fill="#1a1a1a"/>
        </svg>
    `,
    student: `
        <svg viewBox="0 0 100 100" class="w-32 h-32">
            <circle cx="50" cy="45" r="35" fill="#bae6fd" stroke="#1a1a1a" stroke-width="3"/>
            <circle cx="35" cy="40" r="5" fill="#1a1a1a"/>
            <circle cx="65" cy="40" r="5" fill="#1a1a1a"/>
            <path d="M 40 65 Q 50 75 60 65" stroke="#1a1a1a" fill="none" stroke-width="3"/>
        </svg>
    `
};

// Base de données : Narration et Quiz alternés
const CONTENT = [
    {
        type: 'story',
        char: 'pytha',
        title: "SALUT JEUNE MATHÉMATICIEN !",
        text: "Je suis Pythagore. Ma cité est en danger, et seul ton savoir peut nous sauver. Es-tu prêt à relever le défi des triangles ?",
        btn: "C'est parti !",
    },
    {
        type: 'quiz',
        char: 'student',
        title: "L'ANGLE DROIT MYSTÈRE",
        text: "Regardons ce vieux temple. Pour consolider sa structure, on doit repérer le côté le plus long : l'hypoténuse.",
        question: "Où se cache précisément l'hypoténuse dans un triangle rectangle ?",
        options: ["C'est le côté situé juste en face de l'angle droit", "C'est le côté le plus court du triangle", "C'est le côté parfaitement vertical"],
        answer: 0,
        svg: `<svg viewBox="0 0 200 120" class="mx-auto h-32"><path d="M 20,100 L 180,100 L 20,20 Z" fill="#fff" stroke="#1a1a1a" stroke-width="4"/><path d="M 20,85 L 35,85 L 35,100" fill="none" stroke="#1a1a1a" stroke-width="2"/></svg>`
    },
    {
        type: 'quiz',
        char: 'pytha',
        title: "LA FORMULE SECRÈTE",
        text: "Retiens bien ma formule : le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés !",
        question: "Si les deux petits côtés mesurent 3 cm et 4 cm, combien vaut le carré de l'hypoténuse (3² + 4²) ?",
        options: ["7", "12", "25"],
        answer: 2,
        svg: `<div class="text-4xl font-bold text-center p-4">3² + 4² = ?</div>`
    },
    {
        type: 'story',
        char: 'pytha',
        title: "VICTOIRE !",
        text: "Tu as réussi ! La cité est sauvée grâce à ta maîtrise du théorème. Tu es désormais un Sage de la Géométrie.",
        btn: "Terminer",
    }
];

let state = { step: 0, score: 0 };

function render() {
    const current = CONTENT[state.step];
    const container = document.getElementById('app-container');
    document.getElementById('main-progress').style.width = `${(state.step / (CONTENT.length - 1)) * 100}%`;
    document.getElementById('score-text').innerText = `Score: ${state.score}`;

    if (current.type === 'story') {
        container.innerHTML = `
            <div class="text-center space-y-6">
                <div>${CHARACTERS[current.char]}</div>
                <div class="speech-bubble">
                    <h2 class="comic-title text-2xl mb-2">${current.title}</h2>
                    <p class="text-lg font-medium">${current.text}</p>
                </div>
                <button id="next" class="btn-comic px-8 py-3 text-xl">${current.btn}</button>
            </div>`;
        document.getElementById('next').onclick = nextStep;
    } else {
        container.innerHTML = `
            <div class="space-y-4">
                <div class="flex justify-center">${CHARACTERS[current.char]}</div>
                <h2 class="comic-title text-2xl text-center">${current.title}</h2>
                <div class="speech-bubble mb-4"><p>${current.text}</p></div>
                <p class="font-bold text-lg text-center mb-4">"${current.question}"</p>
                <div id="options" class="grid gap-2 max-w-md mx-auto">
                    ${current.options.map((o, i) => `<button onclick="check(${i})" class="btn-comic p-3 text-left">${i+1}. ${o}</button>`).join('')}
                </div>
                <div id="feedback" class="hidden p-4 rounded border-2 font-bold text-center max-w-md mx-auto mt-4"></div>
            </div>`;
    }
}

window.check = (i) => {
    const correct = i === CONTENT[state.step].answer;
    const feedback = document.getElementById('feedback');
    const buttons = document.querySelectorAll('#options button');
    
    buttons.forEach(b => b.disabled = true);
    if(correct) state.score += 10;
    
    feedback.innerText = correct ? "BOOM ! C'EST EXACT !" : "OUCH ! MAUVAISE PISTE...";
    feedback.className = `block p-4 border-4 border-black font-bold text-center max-w-md mx-auto mt-4 ${correct ? 'bg-green-400' : 'bg-red-400'}`;
    
    setTimeout(nextStep, 1500);
};

function nextStep() {
    if (state.step < CONTENT.length - 1) { 
        state.step++; 
        render(); 
    } else { 
        document.getElementById('app-container').innerHTML = `
            <div class="text-center space-y-6">
                <h2 class="comic-title text-5xl text-yellow-500">FIN DE L'ÉPISODE !</h2>
                <div class="text-3xl font-bold">SCORE FINAL : ${state.score}</div>
                <div class="p-6 bg-white border-4 border-black inline-block">
                    <p class="text-xl">Badge obtenu : <strong>ARCHITECTE DE SAMOS 🏛️</strong></p>
                </div>
                <br>
                <button onclick="location.reload()" class="btn-comic px-8 py-3 text-xl">REJOUER</button>
            </div>`; 
    }
}

window.onload = render;