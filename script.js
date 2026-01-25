const baseUrl = "https://carambar-back-zvmd.onrender.com";

const btn = document.getElementById('btn-get-joke');
const questionEl = document.getElementById('joke-question');
const answerEl = document.getElementById('joke-answer');
const loader = document.getElementById('loader');
const jokeContainer = document.getElementById('joke-container');

btn.addEventListener('click', getRandomJoke);

async function getRandomJoke() {
    // Interface de chargement
    jokeContainer.style.display = 'none';
    loader.style.display = 'block';
    answerEl.classList.remove('visible'); // On cache la réponse précédente
    btn.disabled = true; // On désactive le bouton pendant le chargement

    try {
        // Appel à l'API
        const response = await fetch(`${baseUrl}/api/v1/blagues/random`);

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Mise à jour du DOM
        loader.style.display = 'none';
        jokeContainer.style.display = 'block';

        // Affichage de la question
        questionEl.textContent = data.question;
        answerEl.textContent = "🤔 ..."; // Petit suspense

        // Délai pour afficher la réponse (effet "chute")
        setTimeout(() => {
            answerEl.textContent = data.answer;
            answerEl.classList.add('visible'); // Apparition en douceur
            btn.disabled = false; // Réactivation du bouton
        }, 2000); // 2 secondes de délai

    } catch (error) {
        console.error("Erreur :", error);
        loader.style.display = 'none';
        jokeContainer.style.display = 'block';
        questionEl.textContent = "Oups, une erreur est survenue !";
        answerEl.textContent = "Le serveur fait peut-être la sieste...";
        answerEl.classList.add('visible');
        btn.disabled = false;
    }
}
