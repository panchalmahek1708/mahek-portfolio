const screen = document.querySelector("#screen");
const history = document.querySelector("#history");
const keys = document.querySelector(".keys");

let currentValue = "0";
let storedValue = null;
let selectedOperator = null;
let shouldResetScreen = false;

function updateDisplay() {
  screen.textContent = currentValue;

  if (selectedOperator && storedValue !== null) {
    history.textContent = `${formatNumber(storedValue)} ${operatorSymbol(selectedOperator)}`;
  } else {
    history.textContent = "";
  }
}

function formatNumber(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "Error";
  }

  return Number.parseFloat(number.toFixed(10)).toString();
}

function operatorSymbol(operator) {
  const symbols = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷",
  };

  return symbols[operator];
}

function inputNumber(number) {
  if (number === "." && currentValue.includes(".") && !shouldResetScreen) {
    return;
  }

  if (currentValue === "0" || shouldResetScreen) {
    currentValue = number === "." ? "0." : number;
    shouldResetScreen = false;
  } else {
    currentValue += number;
  }

  updateDisplay();
}

function chooseOperator(operator) {
  if (selectedOperator && !shouldResetScreen) {
    calculate();
  }

  storedValue = currentValue;
  selectedOperator = operator;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  if (!selectedOperator || storedValue === null) {
    return;
  }

  const firstNumber = Number(storedValue);
  const secondNumber = Number(currentValue);
  let result;

  if (selectedOperator === "+") {
    result = firstNumber + secondNumber;
  }

  if (selectedOperator === "-") {
    result = firstNumber - secondNumber;
  }

  if (selectedOperator === "*") {
    result = firstNumber * secondNumber;
  }

  if (selectedOperator === "/") {
    result = secondNumber === 0 ? NaN : firstNumber / secondNumber;
  }

  history.textContent = `${formatNumber(storedValue)} ${operatorSymbol(selectedOperator)} ${formatNumber(currentValue)} =`;
  currentValue = Number.isFinite(result) ? formatNumber(result) : "Error";
  storedValue = null;
  selectedOperator = null;
  shouldResetScreen = true;
  screen.textContent = currentValue;
}

function clearCalculator() {
  currentValue = "0";
  storedValue = null;
  selectedOperator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteDigit() {
  if (shouldResetScreen || currentValue === "Error") {
    currentValue = "0";
    shouldResetScreen = false;
  } else {
    currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
  }

  updateDisplay();
}

function applyPercent() {
  currentValue = formatNumber(Number(currentValue) / 100);
  updateDisplay();
}

function handleAction(action) {
  if (action === "clear") {
    clearCalculator();
  }

  if (action === "delete") {
    deleteDigit();
  }

  if (action === "percent") {
    applyPercent();
  }

  if (action === "equals") {
    calculate();
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.number) {
    inputNumber(button.dataset.number);
  }

  if (button.dataset.operator) {
    chooseOperator(button.dataset.operator);
  }

  if (button.dataset.action) {
    handleAction(button.dataset.action);
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9.]$/.test(key)) {
    inputNumber(key);
  }

  if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key);
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  }

  if (key === "Backspace") {
    deleteDigit();
  }

  if (key === "Escape" || key.toLowerCase() === "c") {
    clearCalculator();
  }

  if (key === "%") {
    applyPercent();
  }
});

updateDisplay();
