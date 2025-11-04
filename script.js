const coin = document.getElementById("coin");
const flipButton = document.getElementById("flipButton");
const resultText = document.getElementById("resultText");

flipButton.addEventListener("click", () => {
  const userChoice = document.querySelector('input[name="choice"]:checked').value;
  const random = Math.random();
  let flipResult;

  // Reset animation
  coin.style.animation = "none";
  void coin.offsetWidth;

  // Randomly decide
  if (random < 0.5) {
    coin.style.animation = "flipHeads 2s forwards";
    flipResult = "HEADS";
  } else {
    coin.style.animation = "flipTails 2s forwards";
    flipResult = "TAILS";
  }

  resultText.textContent = "Flipping...";

  setTimeout(() => {
    if (userChoice === flipResult) {
      resultText.textContent = `It’s ${flipResult}! 🎉 You Win!`;
      resultText.style.color = "#00ff90";
    } else {
      resultText.textContent = `It’s ${flipResult}! 😢 You Lose.`;
      resultText.style.color = "#ff4444";
    }
  }, 2000);
});

