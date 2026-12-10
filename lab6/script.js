
const themeToggle = document.getElementById("themeToggle");

function updateTheme(isLight) {

    document.body.classList.toggle("light", isLight);

    themeToggle.textContent = isLight
        ? "🌙 Dark Mode"
        : "☀ Light Mode";

    themeToggle.setAttribute(
        "aria-pressed", String(isLight)
    );
}

updateTheme(localStorage.getItem("lab6-theme") === "light");

themeToggle.addEventListener("click", function () {

    const isLight =
        !document.body.classList.contains("light");

    updateTheme(isLight);

    localStorage.setItem(
        "lab6-theme",
        isLight ? "light" : "dark"
    );

});

/* 3D FLIP CARDS */

const cards = document.querySelectorAll(".flip-button");

cards.forEach(function (card) {

    const front = card.querySelector(".front");
    const back = card.querySelector(".back");

    back.setAttribute("aria-hidden", "true");

    card.addEventListener("click", function () {

        const flipped = card.classList.toggle("flipped");

        card.setAttribute(
            "aria-pressed", String(flipped)
        );

        front.setAttribute(
            "aria-hidden", String(flipped)
        );

        back.setAttribute(
            "aria-hidden", String(!flipped)
        );

    });

});
