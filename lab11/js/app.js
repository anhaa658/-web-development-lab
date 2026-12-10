
// Зургийн өгөгдөл

const photos = [

    {
        id: 1,
        name: "Байгаль",
        place: "Монгол",
        category: "nature",
        src: "../lab6/img/photo1.jpg"
    },

    {
        id: 2,
        name: "Хот",
        place: "Улаанбаатар",
        category: "city",
        src: "../lab6/img/photo2.jpg"
    },

    {
        id: 3,
        name: "Технологи",
        place: "Япон",
        category: "tech",
        src: "../lab6/img/photo3.jpg"
    },

    {
        id: 4,
        name: "Далай",
        place: "Вьетнам",
        category: "nature",
        src: "../lab6/img/photo4.jpg"
    },

    {
        id: 5,
        name: "Сансар",
        place: "АНУ",
        category: "tech",
        src: "../lab6/img/photo5.jpg"
    },

    {
        id: 6,
        name: "Ой мод",
        place: "Монгол",
        category: "nature",
        src: "../lab6/img/photo6.jpg"
    }

];


// State

let activeTab = "all";

let searchQuery = "";

let likedPhotos = new Set();

const clickCounter = createCounter(0);


// Хадгалсан Like сэргээх

try {

    const saved = JSON.parse(
        localStorage.getItem("lab11-likes") || "[]"
    );

    if (Array.isArray(saved)) {

        likedPhotos = new Set(
            saved.filter(id =>
                photos.some(photo => photo.id === id)
            )
        );
    }

} catch (error) {

    console.error(error);
}


// HTML элементүүд

const photoGrid = document.getElementById("photoGrid");

const lightbox = initLightbox();


// Шүүсэн жагсаалт

const currentList = () => {

    const keyword = searchQuery.trim().toLowerCase();

    return filterByTab(photos, activeTab)

        .filter(photo =>

            photo.name.toLowerCase().includes(keyword) ||

            photo.place.toLowerCase().includes(keyword)

        );
};


// Card үүсгэх

const makeCard = photo => {

    const card = document.createElement("article");

    card.className = "card";


    const photoButton = document.createElement("button");

    photoButton.className = "photo-button";

    photoButton.type = "button";

    photoButton.dataset.id = photo.id;

    photoButton.setAttribute(
        "aria-label",
        `${photo.name} зургийг томруулах`
    );


    const image = document.createElement("img");

    image.src = photo.src;

    image.alt = photo.name;

    image.loading = "lazy";

    image.width = 400;

    image.height = 230;

    photoButton.append(image);


    const body = document.createElement("div");

    body.className = "card-body";


    const title = document.createElement("h3");

    title.textContent = photo.name;


    const place = document.createElement("p");

    place.textContent = "📍 " + photo.place;


    const likeButton = document.createElement("button");

    likeButton.className = "like-btn";

    likeButton.type = "button";

    likeButton.dataset.id = photo.id;

    const liked = likedPhotos.has(photo.id);

    likeButton.setAttribute(
        "aria-pressed",
        String(liked)
    );

    likeButton.setAttribute(
        "aria-label",
        `${photo.name} зурагт Like`
    );

    likeButton.textContent = liked

        ? "♥ Liked"

        : "♡ Like";


    body.append(title, place, likeButton);

    card.append(photoButton, body);

    return card;
};


// Статистик шинэчлэх

const updateStats = () => {

    document.getElementById("totalPhotos")

        .textContent = photos.length;

    document.getElementById("totalLikes")

        .textContent = likedPhotos.size;

    document.getElementById("clickCount")

        .textContent = clickCounter.getValue();
};


// Render

const renderCards = () => {

    const list = currentList();

    photoGrid.replaceChildren();

    if (list.length === 0) {

        const empty = document.createElement("p");

        empty.textContent = "Зураг олдсонгүй.";

        photoGrid.append(empty);

    } else {

        list.forEach(photo => {

            photoGrid.append(makeCard(photo));
        });
    }

    document.getElementById("resultCount")

        .textContent = `${list.length} зураг олдлоо.`;

    updateStats();
};


// Like event

initLikes(photoGrid, id => {

    likedPhotos = toggleInSet(likedPhotos, id);

    clickCounter.increment();

    try {

        localStorage.setItem(

            "lab11-likes",

            JSON.stringify([...likedPhotos])
        );

    } catch (error) {

        console.error(error);
    }

    renderCards();
});


// Tab event

initTabs(tab => {

    activeTab = tab;

    renderCards();
});


// Search event

initEcho(query => {

    searchQuery = query;

    renderCards();
});


// Lightbox event delegation

photoGrid.addEventListener("click", event => {

    const button = event.target.closest(".photo-button");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    lightbox.open(
        currentList(),
        id,
        button
    );
});


// Dark / Light Mode

const themeToggle = document.getElementById("themeToggle");

const updateTheme = () => {

    const light = document.body.classList.contains("light");

    themeToggle.textContent = light

        ? "🌙 Dark Mode"

        : "☀ Light Mode";
};

try {

    if (localStorage.getItem("lab11-theme") === "light") {

        document.body.classList.add("light");
    }

} catch (error) {

    console.error(error);
}


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    try {

        localStorage.setItem(

            "lab11-theme",

            document.body.classList.contains("light")

                ? "light"

                : "dark"
        );

    } catch (error) {

        console.error(error);
    }

    updateTheme();
});

updateTheme();

renderCards();
