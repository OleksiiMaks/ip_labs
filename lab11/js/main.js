/*
 * Лабораторна робота №11
 * Робота з функціями та функціональними виразами у JavaScript.
 * Варіант 1. Виконав: Олексій Максимович, ТК-41
 */

const output = document.getElementById("output");

// Виводить результат і в консоль, і на сторінку.
// ...args — залишкові параметри (rest): збирають усі аргументи в масив.
function log(...args) {
    console.log(...args); // spread: розгортає масив назад в окремі аргументи
    output.textContent += args.map(String).join(" ") + "\n";
}

/* ===== Завдання 1: іменована функція (Function Declaration) ===== */
// Можна викликати ще до оголошення завдяки hoisting.
log("--- Завдання 1: calculateSum(n) ---");
log("calculateSum(10) =", calculateSum(10)); // 55 — виклик ДО оголошення

function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

log("calculateSum(100) =", calculateSum(100)); // 5050

/* ===== Завдання 2: функціональний вираз (Function Expression) ===== */
// Функція зберігається у змінній і доступна лише після цього рядка.
const multiply = function (a, b) {
    return a * b;
};

log("--- Завдання 2: multiply(a, b) ---");
log("multiply(6, 7) =", multiply(6, 7));       // 42
log("multiply(2.5, 4) =", multiply(2.5, 4));   // 10

/* ===== Завдання 3: стрілкова функція (Arrow Function) ===== */
const power = (a, b = 2) => a ** b; // b = 2 — параметр за замовчуванням

log("--- Завдання 3: power(a, b) ---");
log("power(2, 10) =", power(2, 10)); // 1024
log("power(5) =", power(5));         // 25 (b за замовчуванням = 2)
log("power(9, 0.5) =", power(9, 0.5)); // 3

/* ===== Завдання 4: рекурсивна функція ===== */
// H(n) = 1 + 1/2 + 1/3 + ... + 1/n
function harmonicSeries(n) {
    if (n <= 0) return 0;          // захист від некоректного n
    if (n === 1) return 1;         // базовий випадок
    return 1 / n + harmonicSeries(n - 1); // рекурсивний виклик
}

log("--- Завдання 4: harmonicSeries(n) ---");
log("harmonicSeries(1) =", harmonicSeries(1));              // 1
log("harmonicSeries(5) =", harmonicSeries(5).toFixed(6));   // 2.283333
log("harmonicSeries(10) =", harmonicSeries(10).toFixed(6)); // 2.928968

/* ===== Завдання 5: замикання (Closure) ===== */
// Повернена функція «пам'ятає» значення multiplier
// навіть після завершення createMultiplier.
function createMultiplier(multiplier) {
    return function (number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const byTen = createMultiplier(10);

log("--- Завдання 5: createMultiplier(multiplier) ---");
log("double(7) =", double(7));   // 14
log("triple(7) =", triple(7));   // 21
log("byTen(7) =", byTen(7));     // 70

/* ===== Завдання 6*: функція вищого порядку з колбеком ===== */
// Застосовує callback до кожного елемента множини і повертає нову множину.
function processSet(set, callback) {
    const result = new Set();
    for (const item of set) {
        result.add(callback(item));
    }
    return result;
}

const numbers = new Set([1, 2, 3, 4, 5]);

log("--- Завдання 6*: processSet(set, callback) ---");
log("Початкова множина:", [...numbers].join(", "));
log("Квадрати:", [...processSet(numbers, (x) => power(x))].join(", "));        // 1, 4, 9, 16, 25
log("Помножені на 3:", [...processSet(numbers, triple)].join(", "));           // 3, 6, 9, 12, 15
log("Парність:", [...processSet(numbers, (x) => (x % 2 === 0 ? "парне" : "непарне"))].join(", ")); // Set прибирає дублікати

/* ===== Додатково: rest і spread ===== */
function sumAll(...values) {           // rest збирає аргументи в масив
    return values.reduce((acc, v) => acc + v, 0);
}
const arr = [10, 20, 30];
log("--- Додатково: rest / spread ---");
log("sumAll(...arr) =", sumAll(...arr)); // spread розгортає масив: 60
