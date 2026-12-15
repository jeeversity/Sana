// PERSONAL DETAILS

const FRIEND_NAME = "Shafquat";

const SECRET_MESSAGE =
"You are one of a kind. Stay awesome, keep smiling! 🥳";

document.getElementById("friendName").textContent = FRIEND_NAME;

document.getElementById("finalName").textContent = FRIEND_NAME;

document.getElementById("hiddenMessage").textContent = SECRET_MESSAGE;


// SCREEN MANAGEMENT

const screens = [...document.querySelectorAll(".screen")];

function show(id) {

    screens.forEach(screen => {
        screen.classList.toggle("active", screen.id === id);
    });

    window.scrollTo(0, 0);
}


// TOAST MESSAGE

function toast(message) {

    const t = document.getElementById("toast");

    t.textContent = message;

    t.classList.add("show");

    setTimeout(() => {
        t.classList.remove("show");
    }, 1700);

}


// START BUTTON

document.getElementById("startBtn").onclick = () => {

    show("task1");

};


// FIRST TASK: FIND STARS

let found = 0;

document.querySelectorAll(".wish-star").forEach((star, i) => {

    star.onclick = () => {

        if (star.classList.contains("found")) return;

        star.classList.add("found");

        found++;

        document.getElementById("wishProgress").textContent =
        `${found} / 3 wishes found`;

        const messages = [

            "Wish 1: Hamesha haste rehna! 💖",

            "Wish 2: Dreams poore hote rahein! 🌈",

            "Wish 3: Dosti Forever! 🫶"

        ];

        toast(messages[i]);

        if (found === 3) {

            setTimeout(() => {
                show("task2");
            }, 1100);

        }

    };

});


// SECOND TASK: QUIZ

document.querySelectorAll(".answer").forEach(button => {

    button.onclick = () => {

        if (button.classList.contains("correct")) {

            document.getElementById("quizFeedback").textContent =
            "Bilkul Sahi! Birthday Star! 🌟";

            setTimeout(() => {
                show("task3");
            }, 1000);

        } else {

            document.getElementById("quizFeedback").textContent =
            "Oops! Ek baar aur try karo 😄";

        }

    };

});


// THIRD TASK: BLOW CANDLES

let candles = 3;

document.querySelectorAll(".flame").forEach(flame => {

    flame.onclick = () => {

        if (flame.classList.contains("off")) return;

        flame.classList.add("off");

        candles--;

        document.getElementById("candleProgress").textContent =
        candles === 0
        ? "Wish sent to the universe! ✨"
        : `${candles} candles glowing`;

        if (candles === 0) {

            setTimeout(() => {

                show("finale");

                launchConfetti();

            }, 900);

        }

    };

});


// FINAL GIFT

document.getElementById("gift").onclick = () => {

    document.getElementById("hiddenMessage")
    .classList.add("show");

    document.querySelector(".gift-hint").textContent =
    "Surprise Unlocked! 💝";

    launchConfetti();

};


// CONFETTI ANIMATION

function launchConfetti() {

    const canvas = document.getElementById("confetti");

    const ctx = canvas.getContext("2d");

    canvas.width = innerWidth;

    canvas.height = innerHeight;

    const bits = Array.from({length: 170}, () => ({

        x: Math.random() * canvas.width,

        y: -20 - Math.random() * canvas.height,

        size: 4 + Math.random() * 7,

        speed: 2 + Math.random() * 4,

        drift: (Math.random() - .5) * 2,

        hue: Math.random() * 360,

        spin: Math.random() * 6

    }));

    let frame = 0;

    function draw() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        bits.forEach(b => {

            b.y += b.speed;

            b.x += b.drift;

            b.spin += .08;

            ctx.save();

            ctx.translate(b.x, b.y);

            ctx.rotate(b.spin);

            ctx.fillStyle = `hsl(${b.hue},90%,70%)`;

            ctx.fillRect(
                -b.size/2,
                -b.size/2,
                b.size,
                b.size*1.6
            );

            ctx.restore();

        });

        frame++;

        if (frame < 190) {

            requestAnimationFrame(draw);

        } else {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

        }

    }

    draw();

}


// REPLAY BUTTON

document.getElementById("replayBtn").onclick = () => {

    found = 0;

    candles = 3;

    document.querySelectorAll(".wish-star").forEach(star => {
        star.classList.remove("found");
    });

    document.getElementById("wishProgress").textContent =
    "0 / 3 wishes found";

    document.querySelectorAll(".flame").forEach(flame => {
        flame.classList.remove("off");
    });

    document.getElementById("candleProgress").textContent =
    "3 candles glowing";

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("hiddenMessage").classList.remove("show");

    document.querySelector(".gift-hint").textContent =
    "Gift box par tap karo 👆";

    show("welcome");

};
