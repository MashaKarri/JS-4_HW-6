import getMessage from "./messages.js";

let randomNum = Math.floor(Math.random() * 10) + 1;

export const checkNum = (guess) => {
  if (guess < randomNum) {
    return getMessage("low");
  } else if (guess > randomNum) {
    return getMessage("high");
  } else {
    return getMessage("correct");
  }
};

export const resetGame = () => {
  randomNum = Math.floor(Math.random() * 10) + 1;
};
