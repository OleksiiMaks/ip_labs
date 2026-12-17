/*
 * Практична робота №4
 * Робота з об'єктами в JavaScript. Прототипне наслідування.
 * Варіант 1 — «Система управління курсами».
 * Виконав: Олексій Максимович, ТК-41
 */

const output = document.getElementById("output");

function log(...args) {
    console.log(...args);
    output.textContent += args.map(String).join(" ") + "\n";
}

/* =========================================================
   1. Course — курс: назва, кількість годин, викладач, студенти
   ========================================================= */
function Course(title, hours) {
    this.title = title;
    this.hours = hours;
    this.teacher = null;
    this.students = [];
}

// Методи зберігаються у прототипі — одна копія на всі курси
Course.prototype.addStudent = function (student) {
    if (this.students.includes(student)) {
        return false;                       // студент уже записаний
    }
    this.students.push(student);
    student.courses.push(this);             // двосторонній зв'язок
    return true;
};

Course.prototype.getInfo = function () {
    const teacher = this.teacher ? this.teacher.name : "не призначено";
    const names = this.students.map((s) => s.name).join(", ") || "немає";
    return `«${this.title}» (${this.hours} год), викладач: ${teacher}, студенти (${this.students.length}): ${names}`;
};

/* =========================================================
   2. Person — базовий «клас» для Teacher і Student.
      Спільні методи винесено в Person.prototype.
   ========================================================= */
function Person(name) {
    this.name = name;
    this.courses = [];
}

Person.prototype.introduce = function () {
    return `Привіт, я ${this.name} (${this.role})`;
};

Person.prototype.getCourseTitles = function () {
    return this.courses.map((c) => c.title);
};

Person.prototype.role = "особа";

/* =========================================================
   3. Teacher — викладач: успадковує Person + додає курси
   ========================================================= */
function Teacher(name, subject) {
    Person.call(this, name);                // виклик «батьківського» конструктора
    this.subject = subject;
}

Teacher.prototype = Object.create(Person.prototype); // прототипне наслідування
Teacher.prototype.constructor = Teacher;
Teacher.prototype.role = "викладач";

Teacher.prototype.addCourse = function (course) {
    if (!this.courses.includes(course)) {
        this.courses.push(course);
        course.teacher = this;
    }
    return this;                            // дозволяє ланцюжок викликів
};

/* =========================================================
   4. Student — студент: успадковує Person + перегляд курсів
   ========================================================= */
function Student(name, group) {
    Person.call(this, name);
    this.group = group;
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.role = "студент";

Student.prototype.enroll = function (course) {
    return course.addStudent(this);
};

Student.prototype.viewCourses = function () {
    if (this.courses.length === 0) {
        return `${this.name} ще не записаний на жоден курс`;
    }
    const list = this.courses.map((c, i) => `  ${i + 1}. ${c.title} — ${c.teacher ? c.teacher.name : "без викладача"}`);
    return `Курси студента ${this.name} (${this.group}):\n${list.join("\n")}`;
};

/* =========================================================
   5. Object.create() — наслідування від звичайного об'єкта
   ========================================================= */
const onlineCourseProto = Object.create(Course.prototype);
onlineCourseProto.getLink = function () {
    return `https://example.com/courses/${encodeURIComponent(this.title)}`;
};

function createOnlineCourse(title, hours) {
    const course = Object.create(onlineCourseProto); // прототип — onlineCourseProto
    Course.call(course, title, hours);
    return course;
}

/* =========================================================
   Демонстрація роботи
   ========================================================= */
log("=== Створення об'єктів ===");
const webCourse = new Course("Програмування в Internet", 90);
const netCourse = new Course("Комп'ютерні мережі", 72);
const jsCourse = createOnlineCourse("JavaScript Basics", 30);

const tupychak = new Teacher("Ігор Тупичак", "Веб-технології");
const kovalenko = new Teacher("Марія Коваленко", "Мережі");

const oleksii = new Student("Олексій Максимович", "ТК-41");
const anna = new Student("Анна Петренко", "ТК-41");
const ivan = new Student("Іван Савчук", "ТК-42");

log(tupychak.introduce());
log(oleksii.introduce());

log("\n=== Teacher.addCourse() ===");
tupychak.addCourse(webCourse).addCourse(jsCourse); // ланцюжок викликів
kovalenko.addCourse(netCourse);
log(`${tupychak.name} веде:`, tupychak.getCourseTitles().join(", "));
log(`${kovalenko.name} веде:`, kovalenko.getCourseTitles().join(", "));

log("\n=== Course.addStudent() / Student.enroll() ===");
webCourse.addStudent(oleksii);
webCourse.addStudent(anna);
oleksii.enroll(netCourse);
ivan.enroll(netCourse);
oleksii.enroll(jsCourse);
log("Повторний запис Олексія на webCourse:", webCourse.addStudent(oleksii)); // false

log("\n=== Course.getInfo() ===");
[webCourse, netCourse, jsCourse].forEach((c) => log(c.getInfo()));

log("\n=== Student.viewCourses() ===");
log(oleksii.viewCourses());
log(anna.viewCourses());
log(new Student("Новий студент", "ТК-43").viewCourses());

log("\n=== Object.create(): онлайн-курс ===");
log("jsCourse.getLink():", jsCourse.getLink());
log("jsCourse має метод addStudent з Course.prototype:", typeof jsCourse.addStudent === "function");

log("\n=== Перевірка прототипного ланцюжка ===");
log("oleksii instanceof Student:", oleksii instanceof Student);   // true
log("oleksii instanceof Person:", oleksii instanceof Person);     // true
log("tupychak instanceof Student:", tupychak instanceof Student); // false
log("Object.getPrototypeOf(oleksii) === Student.prototype:", Object.getPrototypeOf(oleksii) === Student.prototype);
log("Student.prototype.__proto__ === Person.prototype:", Object.getPrototypeOf(Student.prototype) === Person.prototype);
log("oleksii.hasOwnProperty('name'):", oleksii.hasOwnProperty("name"));           // true — власна властивість
log("oleksii.hasOwnProperty('introduce'):", oleksii.hasOwnProperty("introduce")); // false — з прототипу
log("Метод спільний для всіх студентів:", oleksii.viewCourses === anna.viewCourses); // true
