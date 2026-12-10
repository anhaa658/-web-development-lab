
// BUG 1: return байхгүй

const buggyDouble = numbers =>
    numbers.map(n => {
        n * 2;
    });


// Зассан хувилбар

const fixedDouble = numbers =>
    numbers.map(n => n * 2);


// BUG 2: Оролтын массивыг өөрчилж байна

const buggySort = numbers =>
    numbers.sort((a, b) => a - b);


// Зассан хувилбар

const fixedSort = numbers =>
    [...numbers].sort((a, b) => a - b);


// BUG 3: Shallow copy

const buggyClone = photo => ({
    ...photo
});


// Зассан хувилбар

const fixedClone = photo =>
    structuredClone(photo);


// Debug туршилт

const debugBugs = () => {

    console.group("BUG 1: Missing return");

    console.log(
        "Алдаатай:",
        buggyDouble([1, 2, 3])
    );

    console.log(
        "Зассан:",
        fixedDouble([1, 2, 3])
    );

    console.groupEnd();


    console.group("BUG 2: Array mutation");

    const original = [3, 1, 2];

    buggySort(original);

    console.log(
        "Өөрчлөгдсөн эх массив:",
        original
    );

    const safeArray = [3, 1, 2];

    console.log(
        "Эрэмбэлсэн:",
        fixedSort(safeArray)
    );

    console.log(
        "Хэвээр үлдсэн:",
        safeArray
    );

    console.groupEnd();


    console.group("BUG 3: Shallow copy");

    const photo = {
        name: "Nature",
        tags: ["forest"]
    };

    const copy = buggyClone(photo);

    copy.tags.push("mountain");

    console.log(
        "Эх объект өөрчлөгдсөн:",
        photo
    );

    const safePhoto = {
        name: "Nature",
        tags: ["forest"]
    };

    const deepCopy = fixedClone(safePhoto);

    deepCopy.tags.push("mountain");

    console.log(
        "Эх объект хэвээр:",
        safePhoto
    );

    console.groupEnd();
};

debugBugs();
