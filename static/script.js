const display = document.getElementById("display");
const expression = document.getElementById("expression");
const message = document.getElementById("message");
const historyList = document.getElementById("history");

let current = "0";
let stored = null;
let pendingOperation = null;
let resetOnNextDigit = false;
let history = [];

const symbols = {add:"+", subtract:"−", multiply:"×", divide:"÷", power:"^", percent:"%"};

function render() {
  display.textContent = current;
  expression.textContent = stored === null ? " " : `${stored} ${symbols[pendingOperation] || ""}`;
}
function showMessage(text, isError=false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}
function inputDigit(digit) {
  if (resetOnNextDigit) { current = digit; resetOnNextDigit = false; }
  else if (current === "0") current = digit;
  else if (current.length < 16) current += digit;
  render();
}
function inputDecimal() {
  if (resetOnNextDigit) { current = "0"; resetOnNextDigit = false; }
  if (!current.includes(".")) current += ".";
  render();
}
function clearAll() {
  current = "0"; stored = null; pendingOperation = null; resetOnNextDigit = false;
  showMessage("Layar kalkulator dibersihkan."); render();
}
function backspace() {
    if (resetOnNextDigit) {
        current = "0";
        resetOnNextDigit = false;
    } else {
        current = current.length > 1
            ? current.slice(0, -1)
            : "0";

        if (current === "-") {
            current = "0";
        }
    }

    render();
}
async function callApi(operation, a, b=null) {
  const response = await fetch("/api/calculate", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({operation, a, b})
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);
  return data.result;
}
function formatNumber(value) {
  if (!Number.isFinite(value)) return String(value);
  return String(Number.parseFloat(value.toPrecision(12)));
}
async function unary(operation) {
  try {
    const before = current;
    const result = await callApi(operation, Number(current));
    current = formatNumber(result); expression.textContent = `${operation === "sqrt" ? "√" : "%"}(${before})`;
    resetOnNextDigit = true; showMessage("Perhitungan berhasil."); addHistory(`${operation}(${before})`, current); display.textContent=current;
  } catch(error) { showMessage(error.message, true); }
}
function chooseOperation(operation) {
  if (operation === "percent") { unary("percent"); return; }
  if (stored !== null && pendingOperation && !resetOnNextDigit) equals();
  stored = Number(current); pendingOperation = operation; resetOnNextDigit = true;
  showMessage("Masukkan angka berikutnya."); render();
}
async function equals() {
  if (stored === null || !pendingOperation) return;
  const a = stored, b = Number(current), operation = pendingOperation;
  try {
    const result = await callApi(operation, a, b);
    const formatted = formatNumber(result);
    expression.textContent = `${a} ${symbols[operation]} ${b} =`;
    current = formatted; addHistory(`${a} ${symbols[operation]} ${b}`, formatted);
    stored = null; pendingOperation = null; resetOnNextDigit = true;
    showMessage("Perhitungan berhasil."); display.textContent = current;
  } catch(error) { showMessage(error.message, true); }
}
function addHistory(label, result) {
  history.unshift({label,result}); history = history.slice(0,6);
  historyList.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    const left = document.createElement("span"); left.textContent = item.label;
    const right = document.createElement("strong"); right.textContent = `= ${item.result}`;
    li.append(left,right); historyList.append(li);
  });
}
document.querySelector(".keypad").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) inputDigit(button.dataset.number);
  else if (button.dataset.operation) chooseOperation(button.dataset.operation);
  else {
    const action = button.dataset.action;
    if (action === "clear") clearAll();
    if (action === "backspace") backspace();
    if (action === "decimal") inputDecimal();
    if (action === "equals") equals();
    if (action === "sqrt") unary("sqrt");
    if (action === "power") chooseOperation("power");
  }
});
document.getElementById("clear-history").addEventListener("click", () => {
  history = []; historyList.innerHTML = '<li class="empty-history">Belum ada perhitungan.</li>';
});
document.addEventListener("keydown", event => {
  if (/^[0-9]$/.test(event.key)) inputDigit(event.key);
  else if (event.key === ".") inputDecimal();
  else if (event.key === "Enter" || event.key === "=") equals();
  else if (event.key === "Backspace") backspace();
  else if (event.key === "Escape") clearAll();
  else if (event.key === "+") chooseOperation("add");
  else if (event.key === "-") chooseOperation("subtract");
  else if (event.key === "*") chooseOperation("multiply");
  else if (event.key === "/") { event.preventDefault(); chooseOperation("divide"); }
});
