/*
 * Лабораторна робота №9
 * Ініціалізація змінних. Робота з JavaScript в консолі браузера.
 * Виконав: Олексій Максимович, ТК-41
 *
 * Кожне завдання обгорнуте у функцію з try/catch, щоб помилка в одному
 * завданні (ReferenceError, TypeError) не зупиняла виконання наступних.
 */

const output = document.getElementById("output");

// Виводить повідомлення і в консоль, і на сторінку
function log(...args) {
    console.log(...args);
    const text = args
        .map((a) => (typeof a === "object" && a !== null ? JSON.stringify(a) : String(a)))
        .join(" ");
    output.textContent += text + "\n";
}

/* ===================== Завдання 1: hoisting ===================== */
function task1() {
    log("--- Завдання 1: hoisting ---");
    try {
        log(a); // undefined — оголошення var піднімається (hoisting) і ініціалізується значенням undefined
        var a = 10;
        log(b); // ReferenceError: Cannot access 'b' before initialization — let у «тимчасовій мертвій зоні» (TDZ)
        let b = 20;
        log(c); // сюди виконання не дійде; const так само, як let, недоступна до ініціалізації (ReferenceError)
        const c = 30;
    } catch (e) {
        log(e.name + ": " + e.message);
    }

    // Окрема перевірка для const
    try {
        log(c2); // ReferenceError: Cannot access 'c2' before initialization
        const c2 = 30;
    } catch (e) {
        log(e.name + ": " + e.message);
    }
}

/* ===================== Завдання 2: область видимості ===================== */
function testScope() {
    if (true) {
        var x = 5;    // функціональна область видимості — доступна в усій функції
        let y = 10;   // блокова — лише всередині if
        const z = 15; // блокова — лише всередині if
    }
    log(x); // 5
    try {
        log(y); // ReferenceError: y is not defined
    } catch (e) {
        log(e.name + ": " + e.message);
    }
    try {
        log(z); // ReferenceError: z is not defined
    } catch (e) {
        log(e.name + ": " + e.message);
    }
}

function task2() {
    log("--- Завдання 2: область видимості ---");
    testScope();
}

/* ===================== Завдання 3: приведення типів ===================== */
function task3() {
    log("--- Завдання 3: приведення типів ---");
    log(5 + "5");          // "55"  — оператор + з рядком виконує конкатенацію, число стає рядком
    log("5" - 2);          // 3     — оператор - працює лише з числами, "5" перетворюється на 5
    log(true + false);     // 1     — true -> 1, false -> 0
    log(null + 1);         // 1     — null -> 0
    log(undefined + 1);    // NaN   — undefined -> NaN
    log(0 == false);       // true  — нестроге порівняння: false -> 0, 0 == 0
    log(0 === false);      // false — строге порівняння: різні типи (number і boolean)
}

/* ===================== Завдання 4: const та Object.freeze ===================== */
function task4() {
    log("--- Завдання 4: const-об'єкт ---");
    const person = {
        name: "John",
        age: 30
    };

    person.age = 31;           // працює: const забороняє переприсвоєння змінної, а не зміну вмісту об'єкта
    person.city = "New York";  // працює: можна додавати нові властивості
    log(person);               // {"name":"John","age":31,"city":"New York"}

    try {
        person = { name: "Alice", age: 25 }; // НЕ спрацює: TypeError: Assignment to constant variable.
    } catch (e) {
        log(e.name + ": " + e.message);
    }

    // Робимо об'єкт незмінним
    const frozenPerson = Object.freeze({
        name: "John",
        age: 30
    });
    frozenPerson.age = 40;          // ігнорується (у строгому режимі — TypeError)
    frozenPerson.city = "Lviv";     // ігнорується
    delete frozenPerson.name;       // ігнорується
    log(frozenPerson);              // {"name":"John","age":30} — об'єкт не змінився
    log("Object.isFrozen:", Object.isFrozen(frozenPerson)); // true
}

/* ===================== Завдання 5: checkType ===================== */
function checkType(value) {
    return typeof value;
}

function task5() {
    log("--- Завдання 5: checkType ---");
    log(checkType(10));            // "number"
    log(checkType("Hello"));       // "string"
    log(checkType(null));          // "object" (історична особливість JavaScript)
    log(checkType(undefined));     // "undefined"
    log(checkType(true));          // "boolean"
    log(checkType(Symbol("id")));  // "symbol"
    log(checkType(10n));           // "bigint"
    log(checkType({}));            // "object"
    log(checkType([1, 2, 3]));     // "object"
    log(checkType(function () {})); // "function"
}

task1();
task2();
task3();
task4();
task5();
