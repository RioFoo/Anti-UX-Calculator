const display = document.getElementById("display");
const oledStatus = document.getElementById("oled-status");
const clearBtn = document.getElementById("btn-clear");
const equalsBtn = document.getElementById("btn-equals");
const opButtons = Array.from(document.querySelectorAll(".key-op"));
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("btn-start-challenge");
const mainConsole = document.getElementById("main-console");

const OP_SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

let expression = "";
let justSolved = false;
const clickCounts = {};

function updateDisplay(text) {
  if (!text) {
    display.textContent = "0";
    return;
  }
  display.textContent = text
    .replace(/\*/g, "×")
    .replace(/\//g, "÷");
}

// Require clicking digit N exactly N times (0 requires 10 clicks) without showing count
function handleNumberClick(btn) {
  const num = Number(btn.dataset.num);
  const required = num === 0 ? 10 : num;
  const current = (clickCounts[num] || 0) + 1;

  if (current < required) {
    clickCounts[num] = current;
    return;
  }

  clickCounts[num] = 0;
  if (justSolved) {
    expression = "";
    justSolved = false;
  }

  expression += String(num);
  oledStatus.textContent = "INPUT";
  updateDisplay(expression);
}

function handleOperatorClick(btn) {
  const op = btn.dataset.op;

  if (!expression) {
    if (op === "-") {
      expression = "-";
      justSolved = false;
      oledStatus.textContent = "NEGATIVE";
      updateDisplay(expression);
    } else {
      oledStatus.textContent = "ENTER DIGIT";
    }
    return;
  }

  justSolved = false;
  if (expression === "-" && op !== "-") return;

  const last = expression.slice(-1);
  expression = "+-*/".includes(last) ? expression.slice(0, -1) + op : expression + op;
  oledStatus.textContent = `OP: ${OP_SYMBOLS[op]}`;
  updateDisplay(expression);
}

function handleDotClick() {
  if (justSolved) {
    expression = "";
    justSolved = false;
  }

  const currentNum = expression.split(/[+\-*/]/).pop();
  if (currentNum.includes(".")) return;

  expression += currentNum === "" ? "0." : ".";
  updateDisplay(expression);
}

function solveExpression() {
  if (!expression || expression === "-") return;

  const cleanExpr = "+-*/".includes(expression.slice(-1))
    ? expression.slice(0, -1)
    : expression;

  if (!/^-?[0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?([+\-*/][0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?)*$/.test(cleanExpr)) {
    expression = "";
    justSolved = false;
    oledStatus.textContent = "ERROR";
    updateDisplay("ERROR");
    return;
  }

  try {
    const result = Function('"use strict"; return (' + cleanExpr + ")")();
    if (!Number.isFinite(result)) {
      expression = "";
      justSolved = false;
      oledStatus.textContent = "DIV BY 0";
      updateDisplay("UNDEFINED");
      return;
    }

    expression = String(Number(result.toFixed(8)));
    justSolved = true;
    oledStatus.textContent = "SOLVED";
    updateDisplay(expression);
  } catch {
    expression = "";
    justSolved = false;
    oledStatus.textContent = "SYNTAX ERR";
    updateDisplay("ERROR");
  }
}

function clearExpression() {
  expression = "";
  justSolved = false;
  Object.keys(clickCounts).forEach((k) => {
    clickCounts[k] = 0;
  });
  oledStatus.textContent = "CLEARED";
  updateDisplay("0");
}

// Dodge cursor for a random 5s..12s window while cursor tries to point/click AC or =
function makeEvasive(btn, onConfirmClick) {
  const state = {
    phase: "armed", // "armed" -> "evading" -> "unlocked"
    lastX: 0,
    lastY: 0
  };

  function resetPosition() {
    if (state.lastX === 0 && state.lastY === 0) return;
    state.lastX = 0;
    state.lastY = 0;
    btn.classList.remove("is-evading");
    btn.style.transform = "";
  }

  function isPointInRect(x, y, rect, pad = 6) {
    return (
      x >= rect.left - pad &&
      x <= rect.right + pad &&
      y >= rect.top - pad &&
      y <= rect.bottom + pad
    );
  }

  function jumpAway() {
    let nextX, nextY, dist;
    do {
      nextX = Math.round((Math.random() * 2 - 1) * 110);
      nextY = Math.round(Math.random() * 160 - 125);
      dist = Math.hypot(nextX - state.lastX, nextY - state.lastY);
    } while (dist < 75);

    state.lastX = nextX;
    state.lastY = nextY;
    btn.classList.add("is-evading");
    btn.style.transform = `translate(${nextX}px, ${nextY}px)`;
  }

  function triggerEvasion(e) {
    if (state.phase === "unlocked") return;

    if (e) e.preventDefault();

    if (state.phase === "armed") {
      state.phase = "evading";

      // Random 5 to 12 seconds before allowing the click
      const duration = 5000 + Math.random() * 7000;
      setTimeout(() => {
        state.phase = "unlocked";
        resetPosition();
      }, duration);
    }

    jumpAway();
  }

  // Return button to normal position as soon as cursor leaves both button & resting spot
  document.addEventListener("pointermove", (e) => {
    if (state.phase !== "evading" || (state.lastX === 0 && state.lastY === 0)) return;

    const currentRect = btn.getBoundingClientRect();
    const restingRect = {
      left: currentRect.left - state.lastX,
      right: currentRect.right - state.lastX,
      top: currentRect.top - state.lastY,
      bottom: currentRect.bottom - state.lastY
    };

    const chasingButton = isPointInRect(e.clientX, e.clientY, currentRect);
    const overRestingSlot = isPointInRect(e.clientX, e.clientY, restingRect);

    if (!chasingButton && !overRestingSlot) {
      resetPosition();
    }
  });

  document.addEventListener("mouseleave", resetPosition);
  document.addEventListener("pointerdown", (e) => {
    if (e.target !== btn) resetPosition();
  });

  btn.addEventListener("pointerenter", triggerEvasion);
  btn.addEventListener("pointerdown", (e) => {
    if (state.phase !== "unlocked") triggerEvasion(e);
  });

  btn.addEventListener("click", (e) => {
    if (state.phase !== "unlocked") {
      triggerEvasion(e);
      return;
    }

    onConfirmClick();
    state.phase = "armed";
  });
}

// Swap operator signs every 2 seconds without dropping events
function swapOperators() {
  const ops = opButtons.map((btn) => btn.dataset.op);
  const before = ops.join("");

  do {
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ops[i], ops[j]] = [ops[j], ops[i]];
    }
  } while (ops.join("") === before);

  opButtons.forEach((btn, idx) => {
    const op = ops[idx];
    btn.dataset.op = op;
    btn.textContent = OP_SYMBOLS[op];
  });
}

let swapTimerId = null;

function launchChallenge() {
  if (startScreen.classList.contains("is-launching")) return;

  startBtn.disabled = true;
  startScreen.classList.add("is-launching");

  // Wait for launch ripple & card exit animation, then reveal calculator
  setTimeout(() => {
    startScreen.hidden = true;
    mainConsole.hidden = false;
    mainConsole.classList.add("is-entering");

    if (!swapTimerId) {
      swapTimerId = setInterval(swapOperators, 2000);
    }
  }, 460);
}

// Event bindings
document.querySelectorAll(".num").forEach((btn) => {
  btn.addEventListener("click", () => handleNumberClick(btn));
});

opButtons.forEach((btn) => {
  btn.addEventListener("click", () => handleOperatorClick(btn));
});

document.getElementById("btn-dot").addEventListener("click", handleDotClick);

makeEvasive(clearBtn, clearExpression);
makeEvasive(equalsBtn, solveExpression);

startBtn.addEventListener("click", launchChallenge);
