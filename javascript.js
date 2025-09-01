const emojiSets = [
  ["🍎", "🍎", "🍎", "🍌"],
  ["🐶", "🐶", "🐶", "🐱"],
  ["🚗", "🚗", "🚗", "🚲"],
  ["⚽", "⚽", "⚽", "🏀"],
  ["🌞", "🌞", "🌞", "🌜"],
];

let score = 0;

const emojiContainer = document.getElementById("emoji-container");
const scoreDisplay = document.getElementById("score");
const resetBtn = document.getElementById("reset-btn");

function loadRound() {
  emojiContainer.innerHTML = "";
  
  // Pick a random set
  const set = emojiSets[Math.floor(Math.random() * emojiSets.length)];
  
  // Shuffle emojis
  const shuffled = set.sort(() => Math.random() - 0.5);
  
  shuffled.forEach((emoji, index) => {
    const span = document.createElement("span");
    span.textContent = emoji;
    span.classList.add("emoji");
    span.addEventListener("click", () => {
      if (isOddEmoji(set, emoji)) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
        loadRound();
      } else {
        alert("❌ Wrong! Try again.");
        loadRound();
      }
    });
    emojiContainer.appendChild(span);
  });
}

// Helper to check odd emoji
function isOddEmoji(set, clicked) {
  // Count occurrences
  const counts = {};
  set.forEach(e => counts[e] = (counts[e] || 0) + 1);
  
  // Find odd one
  let oddEmoji = null;
  for (let e in counts) {
    if (counts[e] === 1) oddEmoji = e;
  }
  return clicked === oddEmoji;
}

// Reset game
resetBtn.addEventListener("click", () => {
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  loadRound();
});

// Start first round
loadRound();