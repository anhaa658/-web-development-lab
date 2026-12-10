
// 1. sumTo
// 1-ээс n хүртэлх тооны нийлбэр

function sumTo(n) {
    if (n < 0 || n % 1 !== 0) {
        return null;
    }

    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}


// 2. factorial
// n тооны факториал

function factorial(n) {
    if (n < 0 || n % 1 !== 0) {
        return null;
    }

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}


// 3. isPrime
// Анхны тоо мөн эсэх

function isPrime(n) {
    if (n < 2 || n % 1 !== 0) {
        return false;
    }

    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}


// 4. fizzBuzz
// 3-т хуваагдвал Fizz
// 5-д хуваагдвал Buzz
// Хоёуланд хуваагдвал FizzBuzz

function fizzBuzz(n) {
    const result = [];

    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) {
            result[result.length] = "FizzBuzz";
        } else if (i % 3 === 0) {
            result[result.length] = "Fizz";
        } else if (i % 5 === 0) {
            result[result.length] = "Buzz";
        } else {
            result[result.length] = i;
        }
    }

    return result;
}


// 5. countVowels
// Эгшиг үсгийн тоог олох

function countVowels(text) {
    const vowels =
        "aeiouAEIOUаэиоуөүАЭИОУӨҮяеёюыЯЕЁЮЫ";

    let count = 0;

    for (let i = 0; i < text.length; i++) {

        for (let j = 0; j < vowels.length; j++) {

            if (text[i] === vowels[j]) {
                count++;
                break;
            }
        }
    }

    return count;
}


// 6. isPalindrome
// Урд болон хойноос ижил уншигдах эсэх

function isPalindrome(text) {
    const uppercase =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZАБВГДЕЁЖЗИЙКЛМНОӨПРСТУҮФХЦЧШЩЪЫЬЭЮЯ";

    const lowercase =
        "abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмноөпрстуүфхцчшщъыьэюя";

    let cleaned = "";

    for (let i = 0; i < text.length; i++) {
        let character = text[i];

        if (
            character === " " ||
            character === "\t" ||
            character === "\n"
        ) {
            continue;
        }

        for (let j = 0; j < uppercase.length; j++) {
            if (character === uppercase[j]) {
                character = lowercase[j];
                break;
            }
        }

        cleaned += character;
    }

    let left = 0;
    let right = cleaned.length - 1;

    while (left < right) {

        if (cleaned[left] !== cleaned[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}


// 7. maxOf
// Массивын хамгийн их утгыг олох

function maxOf(numbers) {
    if (numbers.length === 0) {
        return null;
    }

    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {

        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return max;
}


// 8. digitSum
// Тооны цифрүүдийн нийлбэр

function digitSum(n) {
    if (n % 1 !== 0) {
        return null;
    }

    if (n < 0) {
        n = -n;
    }

    let sum = 0;

    while (n > 0) {

        let digit = n % 10;

        sum += digit;

        n = (n - digit) / 10;
    }

    return sum;
}
