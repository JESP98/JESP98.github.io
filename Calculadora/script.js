const display = document.getElementById("display");

function appendValue(value) {
  if (display.innerText === "0" && value !== ".") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function calculate() {
  try {
    // Evalúa la expresión matemática
    const result = eval(display.innerText);
    display.innerText = result;
  } catch {
    display.innerText = "Error";
    setTimeout(() => {
      clearDisplay();
    }, 1500);
  }
}
