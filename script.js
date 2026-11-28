
const captions = [
    "a little piece of happiness ♡",
    "one of my favorite moments",
    "you look lovely here!",
    "a memory worth keeping",
    "just another happy day",
    "my favorite human",
    "little things, big feelings",
    "this one makes me smile",
    "a moment with you",
    "beautiful memories",
    "always worth remembering",
    "look at that smile!",
    "a day to remember",
    "one for the scrapbook",
    "you and your little world",
    "more memories to come",
    "happy birthday, bubub! ♡"
];

const gallery = document.getElementById("galleryGrid");

for (let i = 1; i <= 17; i++) {
    const card = document.createElement("div");
    card.className = "polaroid";

    const img = document.createElement("img");
    img.src = `assets/foto${i}.jpeg`;
    img.alt = `Memory ${i}`;
    img.loading = "lazy";

    const caption = document.createElement("p");
    caption.textContent = captions[i - 1];

    card.appendChild(img);
    card.appendChild(caption);

    card.onclick = () => openLightbox(img.src, captions[i - 1]);

    gallery.appendChild(card);
}

function goToGallery() {
    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });
}

function openLightbox(src, caption) {
    document.getElementById("lightboxImage").src = src;
    document.getElementById("lightboxCaption").textContent = caption;
    document.getElementById("lightbox").classList.remove("hidden");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
}

function openLetter() {
    document.getElementById("envelope").classList.add("hidden");

    const letter = document.getElementById("letterContent");
    letter.classList.remove("hidden");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


function celebrate() {
    const colors = ["#f4a6a6", "#f7ce91", "#b9d8c5", "#c7b5e8", "#f5d8a5"];
    const shapes = ["square", "circle"];

    for (let i = 0; i < 85; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        const size = Math.random() * 8 + 5;
        const duration = Math.random() * 1.5 + 2.5;

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.width = size + "px";
        piece.style.height = size * 1.4 + "px";
        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.borderRadius =
            shapes[Math.floor(Math.random() * shapes.length)] === "circle"
                ? "50%"
                : "2px";

        piece.style.setProperty("--drift", (Math.random() * 300 - 150) + "px");
        piece.style.setProperty("--rotation", (Math.random() * 1080) + "deg");
        piece.style.animationDuration = duration + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), duration * 1000);
    }
}

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play()
            .then(() => {
                musicBtn.textContent = "♫ pause music";
            })
            .catch(() => {
                alert("musik belum bisa diputar. cek file music.mp3 ya!");
            });
    } else {
        bgMusic.pause();
        musicBtn.textContent = "♫ play our song";
    }
}

const revealElements = document.querySelectorAll(
    ".gallery-section, .birthday-card, .letter-section, .ending-section"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(element => observer.observe(element));

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart-particle";
    heart.textContent = ["♡", "♥", "💕", "✦"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 20) + "px";
    heart.style.color = "#e89b9b";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}

setInterval(createHeart, 1800);
