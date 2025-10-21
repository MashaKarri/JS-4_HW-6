import { checkNum, resetGame } from "./modules/game.js";
import updateMessage from "./modules/view.js";

const guessInput = document.querySelector(".guess");
const checkBtn = document.querySelector(".checkBtn");
const resetBtn = document.querySelector(".newBtn");

checkBtn.addEventListener("click", () => {
  const guess = Number(guessInput.value);

  if (guessInput.value === "") {
    updateMessage({ text: "Введіть число!", type: "incorrect" });
    return;
  }

  if (guess < 1 || guess > 10) {
    updateMessage({ text: "Введіть число від 1 до 10!", type: "incorrect" });
    guessInput.value = "";
    return;
  }

  const result = checkNum(guess);
  updateMessage(result);

  guessInput.value = "";
});

resetBtn.addEventListener("click", () => {
  resetGame();
  updateMessage({ text: "Нова гра почалася!", type: "" });
  guessInput.value = "";
});
