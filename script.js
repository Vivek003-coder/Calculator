const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } else if (value === "=") {
      try {
        display.value = eval(currentInput);
        currentInput = display.value;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key === "Enter") {
    try {
      display.value = eval(currentInput);
      currentInput = display.value;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (key === "Escape") {
    currentInput = "";
    display.value = "";
  } else if ("0123456789+-*/.".includes(key)) {
    currentInput += key;
    display.value = currentInput;
  }
});
function highlightButton(key) {
  const btn = Array.from(buttons).find(b => b.textContent === key);
  if (btn) {
    btn.classList.add("active");
    setTimeout(() => btn.classList.remove("active"), 100);
  }
}
highlightButton(key);
