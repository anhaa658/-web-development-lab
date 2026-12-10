
// 1. Нэр болон байршлаар хайх

const searchPhotos = (photos, query) => {

    const keyword = query.trim().toLowerCase();

    return photos.filter(photo =>
        photo.name.toLowerCase().includes(keyword) ||
        photo.place.toLowerCase().includes(keyword)
    );
};


// 2. Байршлаар шүүх

const filterByPlace = (photos, place) =>
    photos.filter(photo =>
        place === "" || photo.place === place
    );


// 3. Like-ийн тоогоор эрэмбэлэх

const sortByLikes = photos =>
    [...photos].sort((a, b) => b.likes - a.likes);


// 4. Нэрээр эрэмбэлэх

const sortByName = photos =>
    [...photos].sort((a, b) =>
        a.name.localeCompare(b.name, "mn")
    );


// 5. Огноогоор эрэмбэлэх

const sortByDate = photos =>
    [...photos].sort((a, b) =>
        b.date.localeCompare(a.date)
    );


// 6. Хамгийн олон like-тай n зураг

const topPhotos = (photos, n = 3) =>
    sortByLikes(photos).slice(0, Math.max(0, n));


// 7. Давхардалгүй байршлын жагсаалт

const uniquePlaces = photos =>
    [...new Set(photos.map(photo => photo.place))];


// 8. Зургийн нэрсийн жагсаалт

const photoNames = photos =>
    photos.map(photo => photo.name);
