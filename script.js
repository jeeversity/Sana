// ===================================
// SHAFQUAT BIRTHDAY SURPRISE
// COMPLETE JAVASCRIPT
// ===================================


// PERSONAL MESSAGE

const FRIEND_NAME = "Shafquat";

const SECRET_MESSAGE =
"Dear Shafquat, You are truly special! Keep smiling and shining forever. Happy Birthday! ❤️";


// SCREEN MANAGEMENT

const screens = document.querySelectorAll(".screen");

function showScreen(id) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// TOAST MESSAGE

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 1800);

}


// WELCOME

document.getElementById("startBtn").addEventListener("click", () => {

    showScreen("task1");

});


// ===================================
// TASK 1: HIDDEN STARS
// ===================================

let starsFound = 0;

const starMessages = [

    "Wish 1: May your smile never fade! ❤️",

    "Wish 2: May all your dreams come true! ✨",

    "Wish 3: Stay happy forever! 🌸"

];

document.querySelectorAll(".hidden-star").forEach((star, index) => {

    star.addEventListener("click", () => {

        if (star.classList.contains("found")) return;

        star.classList.add("found");

        starsFound++;

        document.getElementById("starProgress").textContent =
        starsFound + " / 3 Stars Found";

        showToast(starMessages[index]);

        if (starsFound === 3) {

            setTimeout(() => {
                showScreen("task2");
            }, 1200);

        }

    });

});


// ===================================
// TASK 2: QUIZ
// ===================================

document.querySelectorAll(".quiz-btn").forEach(button => {

    button.addEventListener("click", () => {

        if (button.classList.contains("correct")) {

            document.getElementById("quizMessage").textContent =
            "Correct Answer! Shafquat is the Birthday Star! 👑";

            setTimeout(() => {
                showScreen("gallery");
            }, 1300);

        } else {

            document.getElementById("quizMessage").textContent =
            "Oops! Try again! 😜";

        }

    });

});


// ===================================
// PHOTO GALLERY
// ===================================

document.getElementById("galleryNext").addEventListener("click", () => {

    showScreen("cakeScreen");

});


// ===================================
// TASK 3: BIRTHDAY CANDLES
// ===================================

let candlesLeft = 3;

document.querySelectorAll(".candle").forEach(candle => {

    candle.addEventListener("click", () => {

        if (candle.classList.contains("off")) return;

        candle.classList.add("off");

        candlesLeft--;

        document.getElementById("candleProgress").textContent =
        candlesLeft + " Candles Remaining";

        if (candlesLeft === 0) {

            document.getElementById("candleProgress").textContent =
            "Your Birthday Wish Is On Its Way! ✨";

            showToast("Get ready for your celebration! 🎉");

            setTimeout(() => {

                showScreen("finale");

                startFireworks();

            }, 1200);

        }

    });

});


// ===================================
// GIFT BOX AND SECRET LETTER
// ===================================

document.getElementById("giftBox").addEventListener("click", () => {

    const letter = document.getElementById("birthdayLetter");

    letter.classList.add("show");

    document.querySelector(".gift-hint").textContent =
    "Your special letter has been unlocked! ❤️";

    startFireworks();

});


// ===================================
// BACKGROUND MUSIC
// Generated birthday melody
// ===================================

let audioContext = null;

let musicTimer = null;

let musicPlaying = false;

let noteIndex = 0;

const melody = [

    523.25, 523.25, 587.33, 523.25,
    698.46, 659.25,

    523.25, 523.25, 587.33, 523.25,
    783.99, 698.46,

    523.25, 523.25, 1046.50, 880,
    698.46, 659.25, 587.33,

    932.33, 932.33, 880, 698.46,
    783.99, 698.46

];

function playNote(frequency) {

    if (!audioContext || !musicPlaying) return;

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
        0.07,
        audioContext.currentTime + 0.05
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.38
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(audioContext.currentTime + 0.4);

}

function startMusic() {

    if (!audioContext) {

        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

    }

    audioContext.resume();

    musicPlaying = true;

    noteIndex = 0;

    playNextNote();

    musicTimer = setInterval(playNextNote, 450);

    document.getElementById("musicBtn").textContent =
    "🎵 Music ON";

}

function playNextNote() {

    if (!musicPlaying) return;

    playNote(melody[noteIndex]);

    noteIndex++;

    if (noteIndex >= melody.length) {
        noteIndex = 0;
    }

}

function stopMusic() {

    musicPlaying = false;

    clearInterval(musicTimer);

    document.getElementById("musicBtn").textContent =
    "🎵 Music OFF";

}

document.getElementById("musicBtn").addEventListener("click", () => {

    if (musicPlaying) {

        stopMusic();

    } else {

        startMusic();

    }

});


// ===================================
// FIREWORKS AND CONFETTI
// ===================================

const canvas = document.getElementById("celebrationCanvas");

const ctx = canvas.getContext("2d");

let particles = [];

let animationRunning = false;

function resizeCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework(x, y) {

    const colors = [
        "#FFD700",
        "#FF69B4",
        "#00FFFF",
        "#FFFFFF",
        "#FFA500",
        "#B388FF"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.PI * 2 * Math.random();

        const speed = 1 + Math.random() * 5;

        particles.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 1,

            color: color,

            size: 2 + Math.random() * 3

        });

    }

}


function startFireworks() {

    if (!animationRunning) {

        animationRunning = true;

        animateFireworks();

    }

    // Several fireworks at different positions

    for (let i = 0; i < 5; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.65
            );

        }, i * 350);

    }

    // Additional celebration bursts

    for (let i = 0; i < 3; i++) {

        setTimeout(() => {

            createConfetti();

        }, i * 500);

    }

}


function createConfetti() {

    for (let i = 0; i < 45; i++) {

        particles.push({

            x: Math.random() * canvas.width,

            y: -10,

            vx: (Math.random() - 0.5) * 4,

            vy: 2 + Math.random() * 4,

            life: 1.5,

            color: `hsl(${Math.random() * 360}, 90%, 65%)`,

            size: 3 + Math.random() * 5

        });

    }

}


function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.035;

        p.life -= 0.012;

        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fill();

        if (p.life <= 0) {

            particles.splice(index, 1);

        }

    });

    ctx.globalAlpha = 1;

    if (particles.length > 0 || animationRunning) {

        requestAnimationFrame(animateFireworks);

    }

}


// ===================================
// REPLAY SURPRISE
// ===================================

document.getElementById("replayBtn").addEventListener("click", () => {

    // Reset stars

    starsFound = 0;

    document.querySelectorAll(".hidden-star").forEach(star => {

        star.classList.remove("found");

    });

    document.getElementById("starProgress").textContent =
    "0 / 3 Stars Found";


    // Reset quiz

    document.getElementById("quizMessage").textContent = "";


    // Reset candles

    candlesLeft = 3;

    document.querySelectorAll(".candle").forEach(candle => {

        candle.classList.remove("off");

    });

    document.getElementById("candleProgress").textContent =
    "3 Candles Remaining";


    // Reset letter

    document.getElementById("birthdayLetter").classList.remove("show");

    document.querySelector(".gift-hint").textContent =
    "Tap the gift to unlock your special letter 💌";


    // Stop old effects

    particles = [];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    animationRunning = false;


    // Return to welcome

    showScreen("welcome");

});


// ===================================
// END OF BIRTHDAY SURPRISE
// ===================================
