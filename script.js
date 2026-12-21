const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("herName");
const surprise = document.getElementById("surprise");
const giftSection = document.getElementById("giftSection");
const footer = document.getElementById("footer");
const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    return;
  }

  document.getElementById("personalGreeting").textContent = `Merry Christmas, ${name}.`;
  document.getElementById("nameInLetter").textContent = name;
  [surprise, giftSection, footer].forEach((section) => {
    section.classList.remove("hidden");
    section.classList.add("show");
  });

  nameForm.innerHTML = `<p class="welcome-back">A little Christmas magic, just for ${escapeHTML(name)}. ♥</p>`;
  surprise.scrollIntoView({ behavior: "smooth", block: "start" });
});

giftButton.addEventListener("click", () => {
  giftButton.classList.add("open");
  giftButton.setAttribute("aria-expanded", "true");
  giftMessage.classList.remove("hidden");
  giftMessage.scrollIntoView({ behavior: "smooth", block: "center" });
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

// Gentle snowfall: decorative only, with a small number of flakes for mobile performance.
const snow = document.querySelector(".snow");
for (let i = 0; i < 34; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = Math.random() > 0.5 ? "·" : "❄";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 9}px`;
  flake.style.animationDuration = `${9 + Math.random() * 13}s`;
  flake.style.animationDelay = `${-Math.random() * 20}s`;
  snow.appendChild(flake);
}
