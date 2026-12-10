
// XSS хамгаалалт

const escapeHtml = value => {

    const characters = {

        "&": "&amp;",

        "<": "&lt;",

        ">": "&gt;",

        '"': "&quot;",

        "'": "&#39;"
    };

    return String(value).replace(

        /[&<>"']/g,

        character => characters[character]
    );
};


// Debounce функц

const debounce = (fn, delay = 300) => {

    let timer;

    return function (...args) {

        clearTimeout(timer);

        timer = setTimeout(() => {

            fn.apply(this, args);

        }, delay);
    };
};


// Аюулгүй хайлт

const initEcho = (onSearch) => {

    const input = document.getElementById("searchInput");

    const echo = document.getElementById("searchEcho");


    const handleSearch = debounce(value => {

        const query = value.trim();

        // innerHTML ашиглахгүй.
        // textContent нь HTML код ажиллуулахгүй.

        echo.textContent = query

            ? `Хайлтын утга: ${query}`

            : "Бүх зураг";

        onSearch(query);

    }, 300);


    input.addEventListener("input", event => {

        handleSearch(event.target.value);
    });
};
