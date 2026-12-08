// Варіант 1
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

const multiply = function (a, b) {
  return a * b;
};

const power = (a, b) => a ** b;

function harmonicSeries(n) {
  if (n <= 1) return 1;
  return 1 / n + harmonicSeries(n - 1);
}

function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

function applyFunction(value, fn) {
  return fn(value);
}

function processSet(set, callback) {
  const result = [];
  for (const item of set) result.push(callback(item));
  return result;
}

// Варіант 2
function findMax(a, b) {
  return a > b ? a : b;
}

const subtract = function (a, b) {
  return a - b;
};

const sqrt = (n) => Math.sqrt(n);

function geometricProgression(n, a, r) {
  if (n <= 1) return a;
  return a * (r ** (n - 1)) + geometricProgression(n - 1, a, r);
}

function createDivider(divisor) {
  return function (number) {
    return number / divisor;
  };
}

function applyOperation(a, b, fn) {
  return fn(a, b);
}

const x2 = createMultiplier(2);
const x5 = createMultiplier(5);
const set1 = new Set([1, 3, 5, 7, 9]);

const by3 = createDivider(3);
const by9 = createDivider(9);
const set2 = new Set([3, 6, 9, 15]);

console.log("=== Варіант 1 (Олександр Звізло, КН-310, #9) ===");
console.log("calculateSum(9):", calculateSum(9));
console.log("multiply(9, 6):", multiply(9, 6));
console.log("power(2, 6):", power(2, 6));
console.log("harmonicSeries(6):", harmonicSeries(6).toFixed(4));
console.log("createMultiplier(2)(9) / (5)(9):", x2(9), "/", x5(9));
console.log("applyFunction(9, x => x * 3):", applyFunction(9, (x) => x * 3));
console.log("processSet(set1, x => x * 2):", processSet(set1, (x) => x * 2));

console.log("\n=== Варіант 2 ===");
console.log("findMax(27, 9):", findMax(27, 9));
console.log("subtract(36, 9):", subtract(36, 9));
console.log("sqrt(121):", sqrt(121));
console.log("geometricProgression(4, 3, 2):", geometricProgression(4, 3, 2));
console.log("createDivider(3)(27) / (9)(27):", by3(27), "/", by9(27));
console.log("applyOperation(18, 9, (a,b) => a + b):", applyOperation(18, 9, (a, b) => a + b));
console.log("processSet(set2, x => x / 3):", processSet(set2, (x) => x / 3));

if (typeof document !== "undefined") {
  const renderCards = (elId, items) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = items
      .map(
        ([label, call, out]) => `
      <div class="fn-tile">
        <div class="fn-tile__label">${label}</div>
        <div class="fn-tile__call">${call}</div>
        <div class="fn-tile__out">${out}</div>
      </div>`
      )
      .join("");
  };

  renderCards("v1-grid", [
    ["1. Сума 1..n", "calculateSum(9)", calculateSum(9)],
    ["2. Множення", "multiply(9, 6)", multiply(9, 6)],
    ["3. Степінь (Arrow)", "power(2, 6)", power(2, 6)],
    ["4. Гармонічний ряд", "harmonicSeries(6)", harmonicSeries(6).toFixed(4)],
    ["5. Замикання-множник", "x2(9) / x5(9)", `${x2(9)} / ${x5(9)}`],
    ["6. Callback applyFunction", "applyFunction(9, x => x * 3)", applyFunction(9, (x) => x * 3)],
    ["7*. Обробка Set", "processSet({1,3,5,7,9}, x => x*2)", `[${processSet(set1, (x) => x * 2).join(", ")}]`]
  ]);

  renderCards("v2-grid", [
    ["1. Максимум", "findMax(27, 9)", findMax(27, 9)],
    ["2. Віднімання", "subtract(36, 9)", subtract(36, 9)],
    ["3. Корінь (Arrow)", "sqrt(121)", sqrt(121)],
    ["4. Геом. прогресія", "geometricProgression(4, 3, 2)", geometricProgression(4, 3, 2)],
    ["5. Замикання-дільник", "by3(27) / by9(27)", `${by3(27)} / ${by9(27)}`],
    ["6. Callback applyOperation", "applyOperation(18, 9, a + b)", applyOperation(18, 9, (a, b) => a + b)],
    ["7*. Обробка Set", "processSet({3,6,9,15}, x => x/3)", `[${processSet(set2, (x) => x / 3).join(", ")}]`]
  ]);

  const btn = document.getElementById("calcBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      const n = Math.max(1, Math.min(25, Number(document.getElementById("valN").value) || 5));
      const a = Number(document.getElementById("valA").value) || 3;
      const b = Number(document.getElementById("valB").value) || 2;
      document.getElementById("calcOutput").textContent = [
        `calculateSum(${n})                = ${calculateSum(n)}`,
        `harmonicSeries(${n})              = ${harmonicSeries(n).toFixed(5)}`,
        `multiply(${a}, ${b})               = ${multiply(a, b)}`,
        `power(${a}, ${b})                  = ${power(a, b)}`,
        `findMax(${a}, ${b})                = ${findMax(a, b)}`,
        `geometricProgression(${n}, ${a}, ${b}) = ${geometricProgression(n, a, b)}`
      ].join("\n");
    });
  }
}
