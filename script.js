/* =================================
   SHAFQUAT LUXURY EXPERIENCE
================================= */

const $ = id => document.getElementById(id);


// PAGE NAVIGATION

function go(id) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    $(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// INTRO

$("begin").onclick = () => {
    go("musicPage");
};


// MUSIC BUTTON

$("soundBtn").onclick = () => {
    go("musicPage");
};


// NAVIGATION BUTTONS

document.querySelectorAll("[data-next]").forEach(button => {

    button.onclick = () => {
        go(button.dataset.next);
    };

});


// =================================
// FIVE HARD PUZZLES
// =================================

const puzzles = [

{
    name: "CRYPTIC CODE",
    icon: "⌘",
    title: "The Caesar Cipher",

    description:
    "A secret message was encrypted by shifting every English letter forward by 3 places. Decode the message to discover the hidden name.",

    clue: "VKDI",

    extra:
    "Example: A becomes D, B becomes E, C becomes F. Reverse the process to decode the message.",

    answer: "SHAF",

    hint:
    "Move every letter 3 places BACKWARD in the alphabet."
},

{
    name: "NUMBER SEQUENCE",
    icon: "∑",
    title: "The Missing Number",

    description:
    "A mathematician left a mysterious number sequence. Find the next number. Identify the pattern before answering.",

    clue: "2, 6, 12, 20, 30, 42, ?",

    extra:
    "Look at the difference between consecutive numbers. The difference itself follows a pattern.",

    answer: "56",

    hint:
    "The differences are 4, 6, 8, 10, 12. What comes next?"
},

{
    name: "LOGIC MYSTERY",
    icon: "♟",
    title: "The Three Boxes",

    description:
    "There are three boxes: Red, Blue and Green. Exactly one contains a golden key. All three statements are shown below. Exactly ONE statement is true.",

    clue: "FIND THE GOLDEN KEY",

    extra:
    '<span class="rule">RED BOX: "The key is not in the Red box."</span>' +
    '<span class="rule">BLUE BOX: "The key is in the Red box."</span>' +
    '<span class="rule">GREEN BOX: "The key is not in the Blue box."</span>' +
    "Which box contains the key? Enter RED, BLUE or GREEN.",

    answer: "BLUE",

    hint:
    "Test each possible box. If the key is in BLUE, check all three statements."
},

{
    name: "BINARY DECODER",
    icon: "01",
    title: "Decode The Digital Secret",

    description:
    "The secret message is written in 8-bit binary ASCII. Convert each group into a letter to reveal the word.",

    clue:
    "01001000 01000001 01010000 01010000 01011001",

    extra:
    "Each 8-bit group represents one English character. Decode all five groups.",

    answer: "HAPPY",

    hint:
    "Convert binary into decimal first. Then use the ASCII character table."
},

{
    name: "FINAL PASSWORD",
    icon: "♛",
    title: "The Ultimate Password",

    description:
    "You have completed four missions. Now combine your discoveries to unlock the final birthday celebration.",

    clue: "MISSION 1 + MISSION 2 + MISSION 4",

    extra:
    "Combine the first decoded name, the second mission's number and the fourth mission's word. Format: NAME-NUMBER-WORD.",

    answer: "SHAF-56-HAPPY",

    hint:
    "Join your previous answers using hyphens. Example: SHAF-56-HAPPY."
}

];


let current = 0;
let solved = [];
let hintUsed = false;
let checking = false;


// START MISSIONS

$("startMissions").onclick = () => {

    current = 0;
    solved = [];

    loadPuzzle();

    go("puzzle");

};


// LOAD PUZZLE

function loadPuzzle() {

    const p = puzzles[current];

    $("missionNumber").textContent =
    `MISSION 0${current + 1} / 05`;

    $("progressBar").style.width =
    `${current * 20}%`;

    $("puzzleIcon").textContent = p.icon;

    $("puzzleType").textContent = p.name;

    $("puzzleTitle").textContent = p.title;

    $("puzzleDescription").textContent = p.description;

    $("clueBox").textContent = p.clue;

    $("puzzleExtra").innerHTML = p.extra;

    $("answerInput").value = "";

    $("feedback").textContent = "";

    $("hintText").textContent = "";

    $("hintButton").textContent = "UNLOCK A HINT";

    hintUsed = false;

    checking = false;

    $("submitAnswer").disabled = false;

    $("submitAnswer").textContent = "SUBMIT ANSWER →";

}


// CHECK ANSWER

function checkAnswer() {

    if (checking) return;

    const input = $("answerInput").value
        .trim()
        .toUpperCase()
        .replace(/\s+/g, "");

    const correct = puzzles[current].answer
        .toUpperCase()
        .replace(/\s+/g, "");

    if (!input) {

        $("feedback").textContent =
        "Please enter an answer first.";

        return;

    }

    if (input === correct) {

        checking = true;

        solved.push(current);

        $("feedback").style.color = "#d7b56d";

        $("feedback").textContent =
        "ACCESS GRANTED ✓ — MISSION COMPLETED";

        $("progressBar").style.width =
        `${(current + 1) * 20}%`;

        $("submitAnswer").disabled = true;

        $("submitAnswer").textContent =
        "MISSION UNLOCKED ✓";

        setTimeout(() => {

            current++;

            if (current < puzzles.length) {

                loadPuzzle();

            } else {

                $("progressBar").style.width = "100%";

                go("memories");

                celebrate();

            }

        }, 1500);

    } else {

        $("feedback").style.color = "#ff998c";

        $("feedback").textContent =
        "ACCESS DENIED. Think again. Try another approach.";

    }

}


// SUBMIT BUTTON

$("submitAnswer").onclick = checkAnswer;


// ENTER KEY

$("answerInput").addEventListener("keydown", event => {

    if (event.key === "Enter") {
        checkAnswer();
    }

});


// HINT SYSTEM

$("hintButton").onclick = () => {

    if (!hintUsed) {

        $("hintText").textContent =
        "HINT: " + puzzles[current].hint;

        $("hintButton").textContent =
        "HINT UNLOCKED";

        hintUsed = true;

    } else {

        $("hintText").textContent =
        "Keep thinking. You can solve this!";

    }

};


// =================================
// PHOTO GALLERY TO CAKE
// =================================

$("toCake").onclick = () => {

    go("cake");

};


// =================================
// BIRTHDAY CAKE
// =================================

let candlesLeft = 5;

document.querySelectorAll(".flame").forEach(flame => {

    flame.onclick = () => {

        if (flame.classList.contains("off")) return;

        flame.classList.add("off");

        candlesLeft--;

        $("candleStatus").textContent =
        `${candlesLeft} candles are still glowing.`;

        if (candlesLeft === 0) {

            $("candleStatus").textContent =
            "All candles are out! Your wish is released.";

            $("wishText").textContent =
            "✨ May all your wishes come true! ❤️";

            celebrate();

            setTimeout(() => {

                go("final");

                celebrate();

            }, 1800);

        }

    };

});


// =================================
// FINAL LETTER
// =================================

$("openLetter").onclick = () => {

    $("letter").classList.add("show");

    $("openLetter").textContent =
    "YOUR LETTER IS UNLOCKED ❤️";

    celebrate();

};


// =================================
// FIREWORKS & CELEBRATION
// =================================

function celebrate() {

    const container = $("celebration");

    const emojis = [
        "✨",
        "🎉",
        "🎊",
        "💛",
        "⭐",
        "🥳",
        "🎂",
        "💖"
    ];

    for (let i = 0; i < 55; i++) {

        const item = document.createElement("div");

        item.className = "burst";

        item.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

        item.style.left =
        Math.random() * 100 + "vw";

        item.style.top =
        Math.random() * 100 + "vh";

        item.style.animationDelay =
        Math.random() * 1.2 + "s";

        container.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 4000);

    }

}


// =================================
// GOLDEN PARTICLES
// =================================

function createParticles() {

    const container = $("particles");

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("span");

        particle.className = "spark";

        particle.style.left =
        Math.random() * 100 + "%";

        particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";

        particle.style.animationDelay =
        Math.random() * 10 + "s";

        container.appendChild(particle);

    }

}

createParticles();


// =================================
// RESTART EXPERIENCE
// =================================

$("restart").onclick = () => {

    current = 0;

    solved = [];

    candlesLeft = 5;

    document.querySelectorAll(".flame").forEach(flame => {

        flame.classList.remove("off");

    });

    $("candleStatus").textContent =
    "5 candles are still glowing.";

    $("wishText").textContent =
    "✨ Make your biggest wish! ✨";

    $("letter").classList.remove("show");

    $("openLetter").textContent =
    "OPEN YOUR SPECIAL LETTER 💌";

    $("progressBar").style.width = "0%";

    $("celebration").innerHTML = "";

    go("intro");

};
