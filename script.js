
const startBtn = document.getElementById("startBtn");
const chapterOne = document.getElementById("chapterOne");
const memories = document.getElementById("memories");
const proposal = document.getElementById("proposal");

const memoriesBtn = document.getElementById("memoriesBtn");
const proposalBtn = document.getElementById("proposalBtn");

const yesBtn = document.getElementById("yesBtn");
const answer = document.getElementById("answer");

function openSection(section) {
    section.style.display = "flex";

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

startBtn.addEventListener("click", () => {
    openSection(chapterOne);
});

memoriesBtn.addEventListener("click", () => {
    openSection(memories);
});

proposalBtn.addEventListener("click", () => {
    openSection(proposal);
});

yesBtn.addEventListener("click", () => {
    answer.classList.remove("hidden");
    yesBtn.textContent = "MY FAVOURITE YES ♡";

    answer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "♡";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

yesBtn.addEventListener("click", () => {
    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 120);
    }
});

