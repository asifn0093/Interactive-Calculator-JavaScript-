const display = document.getElementById("display");

let firstValue = null;
let operator = null;
let waitingForSecond = false;

// ---------- Core Functions ----------

function updateDisplay(value) {
  display.value = value;
}

function inputNumber(number) {
  if (waitingForSecond) {
    updateDisplay(number);
    waitingForSecond = false;
  } else {
    updateDisplay(display.value === "0" ? number : display.value + number);
  }
}

function inputDecimal() {
  if (!display.value.includes(".")) {
    updateDisplay(display.value + ".");
  }
}

function handleOperator(nextOperator) {
  const currentValue = parseFloat(display.value);

  if (operator && waitingForSecond) {
    operator = nextOperator;
    return;
  }

  if (firstValue === null) {
    firstValue = currentValue;
  } else if (operator) {
    const result = calculate(firstValue, currentValue, operator);
    updateDisplay(result);
    firstValue = result;
  }

  operator = nextOperator;
  waitingForSecond = true;
}

function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Error" : a / b;
    default: return b;
  }
}

function equals() {
  if (!operator || waitingForSecond) return;

  const secondValue = parseFloat(display.value);
  const result = calculate(firstValue, secondValue, operator);

  updateDisplay(result);
  firstValue = null;
  operator = null;
}

function clearAll() {
  updateDisplay("0");
  firstValue = null;
  operator = null;
  waitingForSecond = false;
}

function clearEntry() {
  updateDisplay("0");
}

function toggleSign() {
  updateDisplay((parseFloat(display.value) * -1).toString());
}

// ---------- Button Click Handling ----------

document.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.number) inputNumber(button.dataset.number);
    if (button.dataset.operator) handleOperator(button.dataset.operator);
    if (button.dataset.action === "decimal") inputDecimal();
    if (button.dataset.action === "equals") equals();
    if (button.dataset.action === "c") clearAll();
    if (button.dataset.action === "ce") clearEntry();
    if (button.dataset.action === "sign") toggleSign();
  });
});

// ---------- Keyboard Support ----------

document.addEventListener("keydown", event => {
  if (!isNaN(event.key)) inputNumber(event.key);
  if (["+", "-", "*", "/"].includes(event.key)) handleOperator(event.key);
  if (event.key === ".") inputDecimal();
  if (event.key === "Enter" || event.key === "=") equals();
  if (event.key === "Backspace") clearEntry();
  if (event.key === "Escape") clearAll();
});