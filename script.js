let clicks = 0;
const music = document.getElementById("music");

function start() {
  music.play();
  switchScreen("s1", "s2");
}

const heart = document.getElementById("heart");
const count = document.getElementById("count");

heart.addEventListener("click", () => {
  clicks++;
  count.textContent = clicks + " / 3";

  if (clicks >= 3) {
    switchScreen("s2", "s3");
  }
});

function switchScreen(a, b) {
  document.getElementById(a).classList.remove("active");
  document.getElementById(b).classList.add("active");
}

function finalYes() {
  document.getElementById("final").innerHTML =
    "You just made my heart very happy 🥹💖<br>Happy Valentine’s Day, Amira 🌹";
  explodeHearts();
}

function explodeHearts() {
  for (let i = 0; i < 30; i++) createHeart();
}

function createHeart() {
  const heart = document.createElement("span");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (2 + Math.random() * 3) + "s";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}
