const display = document.getElementById("display");
const oledStatus = document.getElementById("oled-status");
const clearBtn = document.getElementById("btn-clear");
const equalsBtn = document.getElementById("btn-equals");
const opButtons = Array.from(document.querySelectorAll(".key-op"));
const introModal = document.getElementById("intro-modal");

const OP_SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

let expression = "";
let justSolved = false;
const clickCounts = {};
let actionsSwapped = false;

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

// Dodge cursor for a random 5s..12s window when user tries to click AC or =
function makeEvasive(btn, onConfirmClick) {
  const state = {
    phase: "armed", // "armed" -> "evading" -> "unlocked"
    lastX: 0,
    lastY: 0
  };

  function jumpAway() {
    let nextX, nextY, dist;
    do {
      nextX = Math.round((Math.random() * 2 - 1) * 110);
      nextY = Math.round(Math.random() * 160 - 125);
      dist = Math.hypot(nextX - state.lastX, nextY - state.lastY);
    } while (dist < 75);

    state.lastX = nextX;
    state.lastY = nextY;
    btn.style.transform = `translate(${nextX}px, ${nextY}px)`;
  }

  function triggerEvasion(e) {
    if (state.phase === "unlocked") return;

    if (e) e.preventDefault();

    if (state.phase === "armed") {
      state.phase = "evading";
      btn.classList.add("is-evading");

      // Random 5 to 12 seconds before allowing the click
      const duration = 5000 + Math.random() * 7000;
      setTimeout(() => {
        state.phase = "unlocked";
        state.lastX = 0;
        state.lastY = 0;
        btn.classList.remove("is-evading");
        btn.style.transform = "";
      }, duration);
    }

    jumpAway();
  }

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

// Swap operators and swap AC / = positions every 2 seconds without dropping events
function swapControls() {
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

  actionsSwapped = !actionsSwapped;
  clearBtn.style.order = actionsSwapped ? "2" : "1";
  equalsBtn.style.order = actionsSwapped ? "1" : "2";
}

function closeIntroModal() {
  introModal.hidden = true;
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

setInterval(swapControls, 2000);

document.getElementById("modal-close").addEventListener("click", closeIntroModal);
document.getElementById("modal-start").addEventListener("click", closeIntroModal);
introModal.addEventListener("click", (e) => {
  if (e.target === introModal) closeIntroModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !introModal.hidden) closeIntroModal();
});
