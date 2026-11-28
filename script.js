const currentDisplay = document.getElementById("current-display");
const previousDisplay = document.getElementById("previous-display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;
let hasError = false;

function updateDisplay() {
  currentDisplay.textContent = currentInput;

  if (hasError) {
    currentDisplay.classList.add("error-text");
  } else {
    currentDisplay.classList.remove("error-text");
  }

  if (operator !== null && previousInput !== "") {
    previousDisplay.textContent = `${previousInput} ${operator}`;
  } else if (!shouldResetDisplay) {
    previousDisplay.textContent = "";
  }
}

function appendNumber(number) {
  if (hasError) {
    clearAll();
  }

  if (currentInput === "0" || shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
  } else if (currentInput.length < 14) {
    currentInput += number;
  }
  updateDisplay();
}

function appendDecimal() {
  if (hasError) {
    clearAll();
  }

  if (shouldResetDisplay) {
    currentInput = "0.";
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function deleteLast() {
  if (hasError || shouldResetDisplay) {
    clearAll();
    return;
  }

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay();
}

function chooseOperator(selectedOperator) {
  if (hasError) {
    clearAll();
  }

  if (operator !== null && !shouldResetDisplay) {
    calculate();
    if (hasError) return;
  }

  previousInput = currentInput;
  operator = selectedOperator;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || shouldResetDisplay || hasError) return;

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (operator === "÷" && current === 0) {
    previousDisplay.textContent = `${previousInput} ÷ 0`;
    currentInput = "Cannot divide by 0";
    operator = null;
    shouldResetDisplay = true;
    hasError = true;
    updateDisplay();
    return;
  }

  let result;
  if (operator === "+") {
    result = prev + current;
  } else if (operator === "-") {
    result = prev - current;
  } else if (operator === "×") {
    result = prev * current;
  } else if (operator === "÷") {
    result = prev / current;
  }

  previousDisplay.textContent = `${previousInput} ${operator} ${currentInput} =`;
  currentInput = String(Math.round(result * 100000000) / 100000000);
  operator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function clearAll() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  shouldResetDisplay = false;
  hasError = false;
  previousDisplay.textContent = "";
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.number !== undefined) {
      appendNumber(button.dataset.number);
    } else if (button.dataset.decimal !== undefined) {
      appendDecimal();
    } else if (button.dataset.operator !== undefined) {
      chooseOperator(button.dataset.operator);
    } else if (button.dataset.action === "equals") {
      calculate();
    } else if (button.dataset.action === "clear") {
      clearAll();
    } else if (button.dataset.action === "delete") {
      deleteLast();
    }
  });
});
