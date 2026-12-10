
// Зургийн анхны өгөгдөл

const initialPhotos = [

    {
        id: 1,
        name: "Байгаль",
        place: "Монгол",
        date: "2026-12-01",
        src: "../lab6/img/photo1.jpg",
        likes: 5,
        tags: ["nature"]
    },

    {
        id: 2,
        name: "Хот",
        place: "Улаанбаатар",
        date: "2026-12-02",
        src: "../lab6/img/photo2.jpg",
        likes: 8,
        tags: ["city"]
    },

    {
        id: 3,
        name: "Технологи",
        place: "Япон",
        date: "2026-12-03",
        src: "../lab6/img/photo3.jpg",
        likes: 3,
        tags: ["technology"]
    },

    {
        id: 4,
        name: "Далай",
        place: "Вьетнам",
        date: "2026-12-04",
        src: "../lab6/img/photo4.jpg",
        likes: 12,
        tags: ["ocean"]
    },

    {
        id: 5,
        name: "Сансар",
        place: "АНУ",
        date: "2026-12-05",
        src: "../lab6/img/photo5.jpg",
        likes: 10,
        tags: ["space"]
    },

    {
        id: 6,
        name: "Ой мод",
        place: "Монгол",
        date: "2026-12-06",
        src: "../lab6/img/photo6.jpg",
        likes: 7,
        tags: ["forest"]
    }

];


// Album үүсгэх

let album = new FeaturedAlbum(initialPhotos);


// Хадгалсан мэдээлэл сэргээх

try {

    const saved = localStorage.getItem("lab10-album");

    if (saved) {

        album = FeaturedAlbum.from(saved);
    }

} catch (error) {

    console.error("Өгөгдөл сэргээх алдаа:", error);
}


const saveAlbum = () => {

    localStorage.setItem(
        "lab10-album",
        JSON.stringify(album)
    );
};


// HTML элементүүд

const photoGrid = document.getElementById("photoGrid");

const featuredGrid =
    document.getElementById("featuredGrid");

const searchInput =
    document.getElementById("searchInput");

const placeFilter =
    document.getElementById("placeFilter");

const sortFilter =
    document.getElementById("sortFilter");


// Зургийн card үүсгэх

const makeCard = photo => {

    const card = document.createElement("article");

    card.className = "card";

    const image = document.createElement("img");

    image.src = photo.src;
    image.alt = photo.name;
    image.loading = "lazy";

    const body = document.createElement("div");

    body.className = "card-body";

    const title = document.createElement("h3");

    title.textContent = photo.name;

    const place = document.createElement("p");

    place.textContent = "📍 " + photo.place;

    const date = document.createElement("p");

    date.textContent = "📅 " + photo.date;

    const actions = document.createElement("div");

    actions.className = "card-actions";

    const likeButton = document.createElement("button");

    likeButton.className = "like-btn";
    likeButton.type = "button";
    likeButton.dataset.id = photo.id;

    likeButton.textContent = "♥ " + photo.likes;

    const deleteButton =
        document.createElement("button");

    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.dataset.id = photo.id;
    deleteButton.textContent = "Устгах";

    actions.append(likeButton, deleteButton);

    body.append(title, place, date, actions);

    card.append(image, body);

    return card;
};


// Зургуудыг дэлгэцэд харуулах

const renderCards = (photos, container) => {

    container.replaceChildren();

    if (photos.length === 0) {

        const message = document.createElement("p");

        message.textContent = "Зураг олдсонгүй.";

        container.append(message);

        return;
    }

    photos.forEach(photo => {

        container.append(makeCard(photo));
    });
};


// Одоогийн шүүсэн жагсаалт

const currentList = () => {

    let photos = album.photos;

    photos = searchPhotos(
        photos,
        searchInput.value
    );

    photos = filterByPlace(
        photos,
        placeFilter.value
    );

    switch (sortFilter.value) {

        case "likes":

            return sortByLikes(photos);

        case "name":

            return sortByName(photos);

        case "date":

            return sortByDate(photos);

        default:

            return photos;
    }
};


// Байршлын сонголтыг шинэчлэх

const updatePlaces = () => {

    const selected = placeFilter.value;

    placeFilter.replaceChildren(
        new Option("Бүх байршил", "")
    );

    uniquePlaces(album.photos).forEach(place => {

        placeFilter.add(
            new Option(place, place)
        );
    });

    placeFilter.value =
        uniquePlaces(album.photos).includes(selected)
            ? selected
            : "";
};


// Нийт статистик

const updateStats = () => {

    document.getElementById("totalPhotos")
        .textContent = album.size;

    document.getElementById("totalLikes")
        .textContent = album.photos.reduce(
            (sum, photo) => sum + photo.likes,
            0
        );

    document.getElementById("totalPlaces")
        .textContent = uniquePlaces(album.photos).length;
};


// Бүх хэсгийг шинэчлэх

const refresh = () => {

    updatePlaces();

    const photos = currentList();

    renderCards(photos, photoGrid);

    renderCards(album.featured, featuredGrid);

    updateStats();

    document.getElementById("resultCount")
        .textContent =
            `${photos.length} зураг олдлоо.`;
};


// Like болон устгах listener

const handleCardClick = event => {

    const likeButton =
        event.target.closest(".like-btn");

    const deleteButton =
        event.target.closest(".delete-btn");

    if (likeButton) {

        album.like(Number(likeButton.dataset.id));

        saveAlbum();

        refresh();
    }

    if (deleteButton) {

        const id = Number(deleteButton.dataset.id);

        if (confirm("Энэ зургийг устгах уу?")) {

            album.remove(id);

            saveAlbum();

            refresh();
        }
    }
};

photoGrid.addEventListener("click", handleCardClick);

featuredGrid.addEventListener("click", handleCardClick);


// Шүүлтүүрийн listener

searchInput.addEventListener("input", refresh);

placeFilter.addEventListener("change", refresh);

sortFilter.addEventListener("change", refresh);


// Шинэ зураг нэмэх form

const addPhotoForm =
    document.getElementById("addPhotoForm");

addPhotoForm.addEventListener("submit", event => {

    event.preventDefault();

    const name =
        document.getElementById("photoName").value;

    const place =
        document.getElementById("photoPlace").value;

    const date =
        document.getElementById("photoDate").value;

    // Lab 9-ийн validator ашиглах

    const nameResult = validateName(name);

    const placeResult = validateName(place);

    document.getElementById("photoNameError")
        .textContent = nameResult.message;

    document.getElementById("photoPlaceError")
        .textContent = placeResult.message;

    document.getElementById("photoDateError")
        .textContent = date
            ? ""
            : "Огноо сонгоно уу.";

    document.getElementById("formResult")
        .textContent = "";

    if (!nameResult.valid ||
        !placeResult.valid ||
        !date) {

        return;
    }

    album.add({

        name: name.trim(),

        place: place.trim(),

        date: date,

        src: "../lab6/img/photo1.jpg"

    });

    saveAlbum();

    addPhotoForm.reset();

    searchInput.value = "";

    placeFilter.value = "";

    refresh();

    document.getElementById("formResult")
        .textContent = "Зураг амжилттай нэмэгдлээ!";
});


// Dark / Light Mode

const themeToggle =
    document.getElementById("themeToggle");

const updateTheme = () => {

    const light =
        document.body.classList.contains("light");

    themeToggle.textContent = light
        ? "🌙 Dark Mode"
        : "☀ Light Mode";
};

if (localStorage.getItem("lab10-theme") === "light") {

    document.body.classList.add("light");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    localStorage.setItem(
        "lab10-theme",
        document.body.classList.contains("light")
            ? "light"
            : "dark"
    );

    updateTheme();
});

updateTheme();

refresh();

console.log("Album:", album.photos);

console.log("Байршлаар бүлэглэсэн:", groupByPlace(album.photos));
