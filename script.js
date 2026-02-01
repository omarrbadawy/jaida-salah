const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const main = document.getElementById("main");
const music = document.getElementById("bgMusic");
const emojiContainer = document.getElementById("emoji-container");

// Play music on first interaction
document.addEventListener("click", () => {
  music.play();
}, { once: true });

// YES button moves and shakes
function moveYes() {
  const maxX = window.innerWidth - yesBtn.offsetWidth;
  const maxY = window.innerHeight - yesBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  yesBtn.style.left = x + "px";
  yesBtn.style.top = y + "px";

  const rotate = (Math.random() * 30) - 15;
  const scale = 0.9 + Math.random() * 0.2;
  yesBtn.style.transform = `rotate(${rotate}deg) scale(${scale})`;
}

// Trigger move/shake on hover, click, touch
["mouseover", "mousedown", "touchstart", "click"].forEach(event => {
  yesBtn.addEventListener(event, moveYes);
});

// Pre-create floating laughing emojis on page load
function createEmojis(count = 50) {
  for (let i = 0; i < count; i++) {
    const emoji = document.createElement("div");
    emoji.classList.add("laughing-emoji");
    emoji.innerText = "😂";

    emoji.style.left = Math.random() * window.innerWidth + "px";
    emoji.style.top = Math.random() * window.innerHeight + "px";
    emoji.style.fontSize = `${16 + Math.random() * 24}px`;
    emoji.style.animationDuration = `${2 + Math.random() * 3}s`;

    emojiContainer.appendChild(emoji);
    // emojis stay forever
  }
}

// Initialize emojis at start
createEmojis(50);

// NO button click → instantly show victory page
noBtn.addEventListener("click", () => {
  main.innerHTML = `
    <h1>YES I KNOW 😂😂😂</h1>
    <img src="victory.gif" width="300">
  `;
});
