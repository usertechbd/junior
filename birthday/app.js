const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const confettiBtn = document.getElementById("confetti");

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "Pause the vibe";
  } else {
    audio.pause();
    playBtn.textContent = "Play the vibe";
  }
});

confettiBtn.addEventListener("click", () => {
  for (let i = 0; i < 110; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = ["#f7a64a", "#ff6b7a", "#65c3c8"][i % 3];
    piece.style.animationDelay = Math.random() * 0.3 + "s";
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 3000);
  }
});

const style = document.createElement("style");
style.textContent = `
  .confetti {
    position: fixed;
    top: -10px;
    width: 8px;
    height: 14px;
    opacity: 0.9;
    animation: fall 2.8s linear forwards;
    z-index: 10;
  }

  @keyframes fall {
    to { transform: translateY(110vh) rotate(360deg); }
  }
`;

document.head.appendChild(style);

const revealEls = document.querySelectorAll(".card");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${i * 80}ms`;
  observer.observe(el);
});
