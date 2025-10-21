const updateMessage = ({ text, type }) => {
  const display = document.querySelector(".message");
  display.textContent = text;

  display.classList.remove("correct", "incorrect");

  if (type) {
    display.classList.add(type);
  }
};

export default updateMessage;
