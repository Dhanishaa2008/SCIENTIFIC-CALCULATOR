const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const statusEl = document.getElementById("status");
const angleButton = document.getElementById("angleMode");
const modeLabel = document.getElementById("modeLabel");
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("historyList");

let expression = "";
let angleMode = "DEG";
let justCalculated = false;
let history = JSON.parse(localStorage.getItem("neonCalcHistory") || "[]");

function updateDisplay() {
  expressionEl.textContent = expression;
  angleButton.textContent = angleMode;
  modeLabel.textContent = angleMode === "DEG" ? "DEGREES" : "RADIANS";
}
function insert(value) {
  if (justCalculated && /[0-9πe.(]/.test(value)) expression = "";
  justCalculated = false;
  expression += value;
  updateDisplay();
  statusEl.textContent = "INPUT";
}
function clearAll() {
  expression = ""; resultEl.textContent = "0"; statusEl.textContent = "READY";
  justCalculated = false; updateDisplay();
}
function deleteLast() {
  expression = expression.slice(0, -1); justCalculated = false; updateDisplay();
}
function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error("Factorial needs an integer from 0 to 170");
  let answer = 1;
  for (let i = 2; i <= n; i++) answer *= i;
  return answer;
}

// A small recursive-descent parser: it evaluates supported math tokens only (never eval()).
function evaluate(source) {
  const s = source.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-")
                  .replaceAll("√", "sqrt").replaceAll("π", "pi");
  const tokens = s.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[A-Za-z]+|[()+\-*/^%!]/gi) || [];
  const compact = s.replace(/\s+/g, "");
  if (tokens.join("") !== compact) throw new Error("Check the expression");
  let pos = 0;
  const peek = () => tokens[pos];
  const take = () => tokens[pos++];
  const is = (v) => peek() === v;

  function primary() {
    let value;
    if (is("+") || is("-")) {
      const sign = take();
      value = primary();
      if (sign === "-") value = -value;
    } else if (is("(")) {
      take(); value = addSub();
      if (!is(")")) throw new Error("Missing closing bracket");
      take();
    } else {
      const token = take();
      if (token === undefined) throw new Error("Incomplete expression");
      if (/^(pi|e)$/i.test(token)) value = token.toLowerCase() === "pi" ? Math.PI : Math.E;
      else if (/^\d/.test(token) || /^\./.test(token)) value = Number(token);
      else if (/^[a-z]+$/i.test(token)) {
        const name = token.toLowerCase();
        if (!is("(")) throw new Error("Function needs parentheses");
        take(); const arg = addSub();
        if (!is(")")) throw new Error("Missing function bracket");
        take(); value = applyFunction(name, arg);
      } else throw new Error("Unexpected token");
    }
    while (is("!") || is("%")) {
      const op = take();
      value = op === "!" ? factorial(value) : value / 100;
    }
    return value;
  }
  function power() {
    let left = primary();
    if (is("^")) { take(); left = Math.pow(left, unaryPower()); }
    return left;
  }
  function unaryPower() {
    if (is("+") || is("-")) { const op = take(); const n = unaryPower(); return op === "-" ? -n : n; }
    return power();
  }
  function multiplyDivide() {
    let value = power();
    while (is("*") || is("/")) {
      const op = take(); const right = power();
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }
  function addSub() {
    let value = multiplyDivide();
    while (is("+") || is("-")) {
      const op = take(); const right = multiplyDivide();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  const answer = addSub();
  if (pos !== tokens.length) throw new Error("Check the expression");
  if (!Number.isFinite(answer)) throw new Error("Result is undefined");
  return answer;
}
function applyFunction(name, x) {
  const radians = angleMode === "DEG" ? x * Math.PI / 180 : x;
  const fromRadians = (v) => angleMode === "DEG" ? v * 180 / Math.PI : v;
  const functions = {
    sin: () => Math.sin(radians), cos: () => Math.cos(radians), tan: () => Math.tan(radians),
    asin: () => fromRadians(Math.asin(x)), acos: () => fromRadians(Math.acos(x)),
    atan: () => fromRadians(Math.atan(x)), sqrt: () => Math.sqrt(x),
    log: () => Math.log10(x), ln: () => Math.log(x), abs: () => Math.abs(x),
    exp: () => Math.exp(x), floor: () => Math.floor(x), ceil: () => Math.ceil(x),
    round: () => Math.round(x)
  };
  if (!functions[name]) throw new Error("Unknown function: " + name);
  return functions[name]();
}
function formatNumber(n) {
  if (Object.is(n, -0)) n = 0;
  return Number(n.toPrecision(12)).toString();
}
function calculate() {
  if (!expression.trim()) return;
  try {
    const answer = evaluate(expression);
    const formatted = formatNumber(answer);
    resultEl.textContent = formatted;
    statusEl.textContent = "SUCCESS";
    history.unshift({ expression, answer: formatted });
    history = history.slice(0, 30);
    localStorage.setItem("neonCalcHistory", JSON.stringify(history));
    renderHistory();
    expression = formatted;
    justCalculated = true;
    updateDisplay();
  } catch (error) {
    resultEl.textContent = error.message;
    statusEl.textContent = "CHECK INPUT";
  }
}
function renderHistory() {
  if (!history.length) {
    historyList.innerHTML = '<p class="empty-history">No calculations yet.</p>';
    return;
  }
  historyList.replaceChildren();
  history.forEach((item) => {
    const button = document.createElement("button");
    button.className = "history-item";
    const exp = document.createElement("span"); exp.className = "history-expression"; exp.textContent = item.expression;
    const ans = document.createElement("span"); ans.className = "history-answer"; ans.textContent = "= " + item.answer;
    button.append(exp, ans);
    button.addEventListener("click", () => { expression = item.expression; justCalculated = false; updateDisplay(); historyPanel.hidden = true; });
    historyList.append(button);
  });
}

document.querySelectorAll("[data-insert]").forEach(button => button.addEventListener("click", () => insert(button.dataset.insert)));
document.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => {
  const action = button.dataset.action;
  if (action === "clear") clearAll();
  if (action === "delete") deleteLast();
  if (action === "calculate") calculate();
}));
angleButton.addEventListener("click", () => { angleMode = angleMode === "DEG" ? "RAD" : "DEG"; updateDisplay(); });
document.getElementById("historyToggle").addEventListener("click", () => { historyPanel.hidden = !historyPanel.hidden; });
document.getElementById("clearHistory").addEventListener("click", () => {
  history = []; localStorage.removeItem("neonCalcHistory"); renderHistory();
});
document.addEventListener("keydown", event => {
  if (/^[0-9.]$/.test(event.key)) insert(event.key);
  else if (event.key === "+") insert("+");
  else if (event.key === "-") insert("−");
  else if (event.key === "*") insert("×");
  else if (event.key === "/") { event.preventDefault(); insert("÷"); }
  else if (event.key === "^") insert("^");
  else if (event.key === "(" || event.key === ")") insert(event.key);
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); calculate(); }
  else if (event.key === "Backspace") deleteLast();
  else if (event.key === "Escape") clearAll();
});
renderHistory();
updateDisplay();
