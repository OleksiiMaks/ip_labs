/*
 * Лабораторна робота №10. Робота з циклами в JavaScript.
 * Варіант 1. Виконав: Олексій Максимович, ТК-41
 */

// Запитує у користувача ціле додатне число через prompt()
function askPositiveInt(message, max) {
    let n;
    do {
        const input = prompt(message);
        if (input === null) return null; // натиснуто «Скасувати»
        n = Number(input);
    } while (!Number.isInteger(n) || n < 1 || n > max);
    return n;
}

/* ===== Завдання 1: ромб із цифр ===== */
function buildDiamond(n) {
    const lines = [];

    // Рядок для «висоти» k: 1 2 ... k ... 2 1 з відступом (n - k) пробілів
    function makeLine(k) {
        let line = " ".repeat(n - k);
        for (let i = 1; i <= k; i++) {
            line += i % 10;             // % 10 — щоб для n > 9 лишалась одна цифра
        }
        for (let i = k - 1; i >= 1; i--) {
            line += i % 10;
        }
        return line;
    }

    for (let k = 1; k <= n; k++) {      // верхня половина
        lines.push(makeLine(k));
    }
    for (let k = n - 1; k >= 1; k--) {  // нижня половина
        lines.push(makeLine(k));
    }
    return lines.join("\n");
}

function task1() {
    const n = askPositiveInt("Завдання 1. Введіть розмір ромба n (1–20):", 20);
    if (n === null) return;
    const result = buildDiamond(n);
    console.log(`Ромб для n = ${n}:\n${result}`);
    document.getElementById("out1").textContent = `n = ${n}\n\n${result}`;
}

/* ===== Завдання 2: сума ряду 1 + 1/2 + ... + 1/n ===== */
function task2() {
    const n = askPositiveInt("Завдання 2. Введіть n (1–1000):", 1000);
    if (n === null) return;

    let sum = 0;
    const terms = [];
    let i = 1;
    while (i <= n) {
        sum += 1 / i;
        terms.push(i === 1 ? "1" : `1/${i}`);
        i++;
    }

    const series = n <= 20 ? terms.join(" + ") : `${terms.slice(0, 5).join(" + ")} + … + 1/${n}`;
    const text = `S = ${series}\nS = ${sum.toFixed(6)}`;
    console.log(`n = ${n}`);
    console.log(text);
    document.getElementById("out2").textContent = `n = ${n}\n${text}`;
    alert(`Сума ряду для n = ${n}: ${sum.toFixed(6)}`);
}

/* ===== Завдання 3: вгадай число ===== */
function task3() {
    const secret = Math.floor(Math.random() * 20) + 1; // випадкове ціле від 1 до 20
    let attempts = 0;
    let guess;
    const history = [];

    console.log("Гра почалась! Число загадано.");

    do {
        const input = prompt(`Вгадайте число від 1 до 20 (спроба ${attempts + 1}):`);
        if (input === null) {
            alert(`Гру перервано. Загадане число було ${secret}.`);
            history.push(`Гру перервано. Загадане число: ${secret}`);
            break;
        }
        guess = Number(input);
        if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
            alert("Введіть ціле число від 1 до 20!");
            continue;
        }
        attempts++;

        switch (true) {
            case guess < secret:
                alert("Більше!");
                history.push(`${guess} — більше`);
                break;
            case guess > secret:
                alert("Менше!");
                history.push(`${guess} — менше`);
                break;
            default:
                alert(`Вітаю! Ви вгадали число ${secret} за ${attempts} спроб(и).`);
                history.push(`${guess} — вгадано за ${attempts} спроб(и)!`);
        }
        console.log(history[history.length - 1]);
    } while (guess !== secret);

    document.getElementById("out3").textContent = history.join("\n");
}

document.getElementById("btn-task1").addEventListener("click", task1);
document.getElementById("btn-task2").addEventListener("click", task2);
document.getElementById("btn-task3").addEventListener("click", task3);

console.log("Lab10 завантажено. Натисніть кнопку, щоб запустити завдання.");
