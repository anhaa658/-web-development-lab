
// 1. Тоог өгөгдсөн хязгаарт барих

const clamp = (n, min, max) =>
    Math.min(Math.max(n, min), max);


// 2. Тоонуудын дундаж

const average = (...nums) =>
    nums.length === 0
        ? 0
        : nums.reduce((sum, n) => sum + n, 0) / nums.length;


// 3. Default parameter ашиглах

const greet = (name = "Зочин") =>
    `Сайн байна уу, ${name}!`;


// 4. Closure ашигласан тоолуур

const makeCounter = (start = 0) => {
    let count = start;

    return () => ++count;
};


// 5. Функцийг n удаа ажиллуулах

const applyN = (fn, n, x) => {

    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError("n нь сөрөг биш бүхэл тоо байна.");
    }

    return Array.from({ length: n })
        .reduce(value => fn(value), x);
};


// 6. Хоёр функцийг нэгтгэх

const compose = (f, g) =>
    x => f(g(x));
