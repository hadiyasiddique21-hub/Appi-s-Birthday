const surpriseButton = document.querySelector(".surprise-button");
const curtains = document.querySelector(".curtains");

surpriseButton.addEventListener("click", () => {
    curtains.classList.add("open");
});

const memories = document.querySelectorAll(".memory");
const finalSurprise = document.querySelector(".final-surprise");

memories.forEach((memory) => {
    const photo = memory.querySelector("img");

    photo.addEventListener("click", () => {
        memory.classList.toggle("show-message");

        const allOpened = [...memories].every((memory) =>
            memory.classList.contains("show-message")
        );

        if (allOpened) {
    finalSurprise.classList.add("show");
    startCelebration();
}
    });
});

const heartButton = document.querySelector(".heart-button");
const secretMessage = document.querySelector(".secret-message");

heartButton.addEventListener("click", () => {
    secretMessage.classList.add("show");
});

const floatingHearts = document.querySelector(".floating-hearts");

heartButton.addEventListener("click", () => {
    for (let i = 0; i < 6; i++) {
        const heart = document.createElement("span");

        heart.classList.add("floating-heart");
        heart.textContent = "💜";

        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 0.5}s`;

        floatingHearts.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2500);
    }
});

const replayButton = document.querySelector(".replay-button");

replayButton.addEventListener("click", () => {
    memories.forEach((memory) => {
        memory.classList.remove("show-message");
    });

    finalSurprise.classList.remove("show");

    secretMessage.classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const celebration = document.querySelector(".celebration");

function startCelebration() {
    const symbols = ["💜", "✨", "🎉", "🌸"];

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement("span");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = `${10 + Math.random() * 80}%`;
particle.style.top = `${20 + Math.random() * 60}%`;
particle.style.animationDelay = `${Math.random() * 0.5}s`;

        celebration.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 2500);
    }
}