
// Хувьсагч болон өгөгдлийн төрөл

let studentName = "Anhaa";
const age = 20;
let isStudent = true;
let emptyValue = null;
let unknownValue;
let numbers = [1, 2, 3];
let student = { name: "Anhaa", age: 20 };
let bigNumber = 123456789n;
let uniqueId = Symbol("id");

console.log("=== ӨГӨГДЛИЙН ТӨРӨЛ ===");

console.table([
    { variable: "studentName", value: studentName, type: typeof studentName },
    { variable: "age", value: age, type: typeof age },
    { variable: "isStudent", value: isStudent, type: typeof isStudent },
    { variable: "emptyValue", value: emptyValue, type: typeof emptyValue },
    { variable: "unknownValue", value: unknownValue, type: typeof unknownValue },
    { variable: "numbers", value: numbers, type: typeof numbers },
    { variable: "student", value: student, type: typeof student },
    { variable: "bigNumber", value: bigNumber, type: typeof bigNumber },
    { variable: "uniqueId", value: uniqueId, type: typeof uniqueId }
]);

// Төрөл хөрвүүлэлт

console.log("=== ТӨРӨЛ ХӨРВҮҮЛЭЛТ ===");

console.table([
    { expression: 'Number("25")', result: Number("25"), type: typeof Number("25") },
    { expression: "String(100)", result: String(100), type: typeof String(100) },
    { expression: "Boolean(1)", result: Boolean(1), type: typeof Boolean(1) },
    { expression: "Boolean(0)", result: Boolean(0), type: typeof Boolean(0) },
    { expression: 'Number("abc")', result: Number("abc"), type: typeof Number("abc") },
    { expression: '"5" + 2', result: "5" + 2, type: typeof ("5" + 2) },
    { expression: '"5" - 2', result: "5" - 2, type: typeof ("5" - 2) }
]);

// Floating-point туршилт

console.log("=== FLOATING POINT ===");

const result = 0.1 + 0.2;

console.log("0.1 + 0.2 =", result);
console.log("0.1 + 0.2 === 0.3:", result === 0.3);

const difference = result - 0.3;

console.log(
    "Ойролцоогоор тэнцүү:",
    difference < Number.EPSILON &&
    difference > -Number.EPSILON
);

// let болон const

let score = 10;
score = 20;

const university = "ШУТИС";

console.log("let:", score);
console.log("const:", university);
