
// DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

function updateTheme() {

    const light = document.body.classList.contains("light");

    themeToggle.textContent = light
        ? "🌙 Dark Mode"
        : "☀ Light Mode";

    themeToggle.setAttribute("aria-pressed", String(light));
}

if (localStorage.getItem("lab9-theme") === "light") {
    document.body.classList.add("light");
}

updateTheme();

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light");

    const light = document.body.classList.contains("light");

    localStorage.setItem(
        "lab9-theme",
        light ? "light" : "dark"
    );

    updateTheme();
});


// FORM ELEMENTS

const form = document.getElementById("feedbackForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const messageInput = document.getElementById("message");
const formResult = document.getElementById("formResult");

const fields = [
    { input: nameInput, validator: validateName },
    { input: emailInput, validator: validateEmail },
    { input: passwordInput, validator: validatePassword },
    { input: messageInput, validator: validateMessage }
];


// VALIDATION ҮР ДҮН ХАРУУЛАХ

function showValidation(input, result) {

    const error = document.getElementById(input.id + "Error");

    input.classList.remove("valid", "invalid");

    if (result.valid) {
        input.classList.add("valid");
        input.setAttribute("aria-invalid", "false");
        error.textContent = "";
    } else {
        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");
        error.textContent = result.message;
    }

    return result.valid;
}


// БИЧИХ ҮЕД ШАЛГАХ

fields.forEach(function (field) {

    field.input.addEventListener("input", function () {

        const result = field.validator(field.input.value);

        showValidation(field.input, result);

        formResult.textContent = "";
    });

    field.input.addEventListener("blur", function () {

        const result = field.validator(field.input.value);

        showValidation(field.input, result);
    });
});


// FORM SUBMIT

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let allValid = true;
    let firstInvalid = null;

    fields.forEach(function (field) {

        const result = field.validator(field.input.value);

        if (!showValidation(field.input, result)) {

            allValid = false;

            if (firstInvalid === null) {
                firstInvalid = field.input;
            }
        }
    });

    if (!allValid) {

        formResult.className = "error-text";

        formResult.textContent =
            "Мэдээллээ зөв бөглөнө үү.";

        firstInvalid.focus();

        return;
    }

    formResult.className = "success-text";

    formResult.textContent =
        "Санал хүсэлтийн мэдээлэл амжилттай шалгагдлаа!";

    console.log("=== FORM VALIDATION SUCCESS ===");

    console.log({
        name: nameInput.value.trim(),
        email: emailInput.value,
        message: messageInput.value.trim()
    });

    // Нууц үгийг console болон localStorage-д хадгалахгүй.

    form.reset();

    fields.forEach(function (field) {

        field.input.classList.remove("valid", "invalid");

        field.input.removeAttribute("aria-invalid");

        document.getElementById(
            field.input.id + "Error"
        ).textContent = "";
    });

    updateMessageCount();
});


// PASSWORD SHOW / HIDE

const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        showPassword.textContent = "Нуух";

    } else {

        passwordInput.type = "password";
        showPassword.textContent = "Харах";
    }
});


// MESSAGE CHARACTER COUNTER

const messageCount = document.getElementById("messageCount");

function updateMessageCount() {

    const length = messageInput.value.trim().length;

    messageCount.textContent = length + " / 500";

    messageCount.style.color =
        length > 500 ? "var(--error)" : "var(--muted)";
}

messageInput.addEventListener("input", updateMessageCount);


// ALGORITHM TESTS

function runAlgorithmTests() {

    const tests = [
        {
            function: "sumTo",
            input: "10",
            result: sumTo(10)
        },
        {
            function: "factorial",
            input: "5",
            result: factorial(5)
        },
        {
            function: "isPrime",
            input: "17",
            result: isPrime(17)
        },
        {
            function: "fizzBuzz",
            input: "15",
            result: fizzBuzz(15)
        },
        {
            function: "countVowels",
            input: "Hello World",
            result: countVowels("Hello World")
        },
        {
            function: "isPalindrome",
            input: "Level",
            result: isPalindrome("Level")
        },
        {
            function: "maxOf",
            input: "[12, 45, 7, 89, 23]",
            result: maxOf([12, 45, 7, 89, 23])
        },
        {
            function: "digitSum",
            input: "4821",
            result: digitSum(4821)
        }
    ];

    console.log("=== ALGORITHM TESTS ===");

    console.table(tests);

    const tbody = document.getElementById("algorithmResults");

    tbody.textContent = "";

    tests.forEach(function (test) {

        const row = document.createElement("tr");

        const functionCell = document.createElement("td");
        const inputCell = document.createElement("td");
        const resultCell = document.createElement("td");

        functionCell.textContent = test.function;
        inputCell.textContent = test.input;
        resultCell.textContent = String(test.result);

        row.appendChild(functionCell);
        row.appendChild(inputCell);
        row.appendChild(resultCell);

        tbody.appendChild(row);
    });

    // Validation функцүүдийн нэмэлт туршилт

    console.log("=== VALIDATOR TESTS ===");

    console.table([
        { test: "Зөв нэр", result: validateName("  Anhaa  ").valid },
        { test: "Буруу нэр", result: validateName("Anhaa123").valid },
        { test: "Зөв email", result: validateEmail("test@gmail.com").valid },
        { test: "Буруу email", result: validateEmail("testgmail.com").valid },
        { test: "Зөв password", result: validatePassword("Test1234").valid },
        { test: "Кирилл password", result: validatePassword("Монгол123").valid },
        { test: "Буруу password", result: validatePassword("12345678").valid },
        { test: "Зөв message", result: validateMessage("Маш гоё веб байна.").valid },
        { test: "Буруу message", result: validateMessage("Hi").valid }
    ]);
}

document.getElementById("runTests")
    .addEventListener("click", runAlgorithmTests);

runAlgorithmTests();
