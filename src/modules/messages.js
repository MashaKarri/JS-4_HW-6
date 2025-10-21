const getMessage = (type) => {
  if (type === "low") {
    return { text: "Загадане число більше!", type: "incorrect" };
  } else if (type === "high") {
    return { text: "Загадане число менше!", type: "incorrect" };
  } else {
    return { text: "Ти вгадав число!", type: "correct" };
  }
};

export default getMessage;
