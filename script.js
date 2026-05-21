// =========================
// EXTREMOPHILE ARCADE GAME
// =========================

const questions = [
    {
        question: "Your protein shows high flexibility and reduced ionic interactions. What type of adaptation does it have?",
        options: [
            { text: "Acidic adaptation", correct: false },
            { text: "Thermophilic adaptation", correct: false },
            { text: "Radiation resistant adaptation", correct: false },
            { text: "Psychrophilic adaptation", correct: true }
        ],
        image: "images/psychrophile.png"
    },
    {
        question: "This protein contains many salt bridges, strong hydrophobic packing and high rigidity. Which environment is it adapted to?",
        options: [
            { text: "Cold oceans", correct: false },
            { text: "Hydrothermal vents", correct: true },
            { text: "Acidic lakes", correct: false },
            { text: "High-radiation deserts", correct: false }
        ],
        image: "images/thermophile.png"
    },
    {
        question: "Which microorganism is famous for extreme resistance to radiation and DNA damage?",
        options: [
            { text: "Thermotoga neapolitana", correct: false },
            { text: "Pyrococcus furiosus", correct: false },
            { text: "Halobacterium salinarum", correct: false },
            { text: "Deinococcus radiodurans", correct: true }
        ],
        image: "images/deinococcus.png"
    },
    {
        question: "A protein has a highly acidic surface, which helps the protein be surrounded by a layer of water. Which environment is it adapted to?",
        options: [
            { text: "Thermophilic environment", correct: false },
            { text: "Halophilic environment", correct: true },
            { text: "Psychrophilic environment", correct: false },
            { text: "Methanogenic environment", correct: false }
        ],
        image: "images/halophile.png"
    },
    {
        question: "Your microorganism has flexible enzymes, pressure-tolerant proteins and anaerobic metabolism. Which alien world is the BEST candidate?",
        options: [
            { text: "Venus atmosphere", correct: false },
            { text: "Mercury", correct: false },
            { text: "Europa - Saturn icy moon", correct: true },
            { text: "Earth desert", correct: false }
        ],
        image: "images/europa.png"
    },
    {
        question: "This organism thrives in acidic, sulfur-rich environments and resists oxidative stress. Where could it potentially survive?",
        options: [
            { text: "Titan methane lakes", correct: false },
            { text: "Mars polar caps", correct: false },
            { text: "Venus clouds", correct: true },
            { text: "Mercury", correct: false }
        ],
        image: "images/venus.png"
    },
    {
        question: "Your proteins are extremely rigid, compact and stabilized by multiple ionic interactions. What is the biggest advantage?",
        options: [
            { text: "High catalytic speed at low temperature", correct: false },
            { text: "Resistance to thermal denaturation", correct: true },
            { text: "Resistance to UV radiation", correct: false },
            { text: "Resistance to desiccation", correct: false }
        ],
        image: "images/protein.png"
    },
    {
        question: "Which adaptation would be MOST useful for surviving on the surface of Mars?",
        options: [
            { text: "Stress response to high metals concentration", correct: false },
            { text: "Photosynthesis", correct: false },
            { text: "Strong DNA repair systems", correct: true },
            { text: "Salt-dependent enzymes", correct: false }
        ],
        image: "images/mars.png"
    },
    {
        question: "Which microorganism would be MOST likely to survive in the methane-rich lakes of Titan?",
        options: [
            { text: "A psychrophilic methanogen tolerant to extreme cold", correct: true }, 
            { text: "A photosynthetic cyanobacterium requiring sunlight", correct: false }, 
            { text: "A thermophilic bacterium living in boiling springs", correct: false }, 
            { text: "A plant-associated nitrogen-fixing bacterium", correct: false }
        ],
        image: "images/vent.png"
    },
    {
        question: "FINAL MISSION: You must colonize an alien ocean world. Which combination gives you the highest chance of success?",
        options: [
            { text: "High UV sensitivity + rigid membranes + low salinity tolerance", correct: false },
            { text: "Psychrophilic enzymes + pressure tolerance + anaerobic metabolism", correct: true },
            { text: "Photosynthesis + oxygen respiration + thermal instability", correct: false },
            { text: "Weak DNA repair + heat-sensitive proteins + aerobic metabolism", correct: false }
        ],
        image: "images/finalplanet.png"
    }
];

let score = 0;
let currentQuestionIndex = 0;
let waitingForNextQuestion = false;
let startAnimationRunning = false;

const backgroundMusic = document.getElementById("background-music");
const startButton = document.getElementById("start-button");
const gameDiv = document.getElementById("game");
const insertCoin = document.getElementById("insert-coin");
const coin = document.getElementById("coin");
const coinEffects = document.getElementById("coin-effects");
const coinSlot = document.getElementById("coin-slot");
const progressContainer = document.getElementById("progress-container");
const progressBar = document.getElementById("progress-bar");
const pageBody = document.body;

function playCoinSound() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return;

    const audioContext = new AudioContext();
    const gain = audioContext.createGain();

    gain.connect(audioContext.destination);
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.34);

    [880, 1320, 1760].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const startTime = audioContext.currentTime + index * 0.07;

        oscillator.type = "square";
        oscillator.frequency.setValueAtTime(frequency, startTime);
        oscillator.connect(gain);
        oscillator.start(startTime);
        oscillator.stop(startTime + 0.08);
    });

    setTimeout(() => {
        audioContext.close();
    }, 500);
}

function startGame() {
    if (startAnimationRunning) return;

    score = 0;
    currentQuestionIndex = 0;
    waitingForNextQuestion = false;
    startAnimationRunning = true;

    if (backgroundMusic) {
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().catch(() => {});
    }

    playCoinSound();

    if (startButton) {
        startButton.disabled = true;
    }

    if (pageBody) {
        pageBody.classList.add("start-animation");
    }

    setTimeout(() => {
        if (pageBody) {
            pageBody.classList.remove("start-screen");
            pageBody.classList.remove("start-animation");
        }

        if (startButton) {
            startButton.style.display = "none";
            startButton.disabled = false;
        }

        if (insertCoin) {
            insertCoin.style.display = "none";
        }

        if (coin) {
            coin.style.display = "none";
        }

        if (coinEffects) {
            coinEffects.style.display = "none";
        }

        if (coinSlot) {
            coinSlot.style.display = "none";
        }

        if (progressContainer) {
            progressContainer.style.display = "block";
        }

        startAnimationRunning = false;
        showQuestion();
    }, 1400);
}

function showQuestion() {
    if (!gameDiv) return;

    const questionObj = questions[currentQuestionIndex];

    let html = `
        <img src="${questionObj.image}" alt="Question image" onerror="this.remove()">
        <p>${questionObj.question}</p>
    `;

    questionObj.options.forEach((option, index) => {
        html += `
            <button class="button" type="button" onclick="selectOption(${index})">
                ${option.text}
            </button>
        `;
    });

    gameDiv.innerHTML = html;
    updateProgressBar();
}

function selectOption(index) {
    if (waitingForNextQuestion || !gameDiv) return;

    waitingForNextQuestion = true;

    const questionObj = questions[currentQuestionIndex];
    const option = questionObj.options[index];

    if (option.correct) {
        score += 10;
        appendFeedback("Correct! Score: " + score, true);
    } else {
        appendFeedback("Incorrect. Score: " + score, false);
    }

    const buttons = gameDiv.querySelectorAll(".button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    currentQuestionIndex++;
    updateProgressBar();

    setTimeout(() => {
        waitingForNextQuestion = false;

        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function appendFeedback(message, isCorrect) {
    const feedbackClass = isCorrect ? "correct" : "incorrect";

    gameDiv.insertAdjacentHTML(
        "beforeend",
        `<p class="feedback ${feedbackClass}">${message}</p>`
    );
}

function updateProgressBar() {
    if (!progressBar) return;

    const progressPercentage = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = progressPercentage + "%";
}

function showResults() {
    if (!gameDiv) return;

    const percentage = (score / (questions.length * 10)) * 100;
    let message = "";

    if (percentage === 100) {
        message = `
            <h2>${percentage}% - PERFECT EXTREMOPHILE</h2>
            <p>NASA wants your microorganism immediately. Your organism successfully colonized Europa.</p>
        `;
    } else if (percentage >= 90) {
        message = `
            <h2>${percentage}% - INTERPLANETARY SURVIVOR</h2>
            <p>Your microbe survives radiation, pressure and thermal stress.</p>
        `;
    } else if (percentage >= 80) {
        message = `
            <h2>${percentage}% - EXTREMOPHILE ENGINEER</h2>
            <p>Your proteins are stable in several extreme environments.</p>
        `;
    } else if (percentage >= 70) {
        message = `
            <h2>${percentage}% - PROMISING MICROBIAL LIFE</h2>
            <p>Your organism survives some alien environments but struggles under severe stress.</p>
        `;
    } else if (percentage >= 60) {
        message = `
            <h2>${percentage}% - UNSTABLE BIOSPHERE</h2>
            <p>Your proteins function... sometimes.</p>
        `;
    } else if (percentage >= 50) {
        message = `
            <h2>${percentage}% - PARTIAL ADAPTATION</h2>
            <p>Your microorganism lacks key survival mechanisms.</p>
        `;
    } else if (percentage >= 40) {
        message = `
            <h2>${percentage}% - PROTEIN MISFOLDING DISASTER</h2>
            <p>The alien environment is winning.</p>
        `;
    } else if (percentage >= 30) {
        message = `
            <h2>${percentage}% - EXTINCTION EVENT</h2>
            <p>Radiation and stress destroyed your colony.</p>
        `;
    } else if (percentage >= 20) {
        message = `
            <h2>${percentage}% - VENUS SURFACE SPEEDRUN</h2>
            <p>Your microorganism survived approximately 3 seconds.</p>
        `;
    } else if (percentage >= 10) {
        message = `
            <h2>${percentage}% - COSMIC FAILURE</h2>
            <p>Your proteins unfolded immediately.</p>
        `;
    } else {
        message = `
            <h2>${percentage}% - BIOCHEMISTRY HAS LEFT THE CHAT</h2>
            <p>Even Deinococcus radiodurans is disappointed.</p>
        `;
    }

    gameDiv.innerHTML = `
        ${message}
        <p>Final Score: ${score} out of ${questions.length * 10}</p>
        <button class="button" type="button" onclick="restartGame()">Play Again</button>
    `;

    if (progressContainer) {
        progressContainer.style.display = "none";
    }

    if (backgroundMusic) {
        backgroundMusic.pause();
    }
}

function restartGame() {
    score = 0;
    currentQuestionIndex = 0;
    waitingForNextQuestion = false;
    startAnimationRunning = false;

    if (pageBody) {
        pageBody.classList.add("start-screen");
        pageBody.classList.remove("start-animation");
    }

    if (startButton) {
        startButton.style.display = "inline-block";
        startButton.disabled = false;
    }

    if (progressBar) {
        progressBar.style.width = "0%";
    }

    if (progressContainer) {
        progressContainer.style.display = "none";
    }

    if (insertCoin) {
        insertCoin.style.display = "block";
    }

    if (coin) {
        coin.style.display = "grid";
    }

    if (coinEffects) {
        coinEffects.style.display = "block";
    }

    if (coinSlot) {
        coinSlot.style.display = "block";
    }

    if (gameDiv) {
        gameDiv.innerHTML = "";
    }

    if (backgroundMusic) {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }
}
