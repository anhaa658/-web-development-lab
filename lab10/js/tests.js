
const runTests = () => {

    const results = [];

    const test = (name, callback) => {

        try {

            const passed = callback() === true;

            results.push({
                test: name,
                result: passed ? "PASS" : "FAIL"
            });

        } catch (error) {

            results.push({
                test: name,
                result: "FAIL: " + error.message
            });
        }
    };


    const equal = (a, b) =>
        JSON.stringify(a) === JSON.stringify(b);


    // UTILS TESTS

    test("clamp", () =>
        clamp(15, 0, 10) === 10
    );

    test("average", () =>
        average(10, 20, 30) === 20
    );

    test("greet", () =>
        greet() === "Сайн байна уу, Зочин!"
    );

    test("makeCounter", () => {

        const counter = makeCounter(0);

        return counter() === 1 &&
               counter() === 2;
    });

    test("applyN", () =>
        applyN(x => x + 2, 3, 0) === 6
    );

    test("compose", () =>
        compose(x => x * 2, x => x + 1)(5) === 12
    );


    // TEST DATA

    const photos = [

        {
            id: 1,
            name: "Nature",
            place: "Монгол",
            date: "2026-12-01",
            likes: 2,
            tags: ["forest"]
        },

        {
            id: 2,
            name: "City",
            place: "Япон",
            date: "2026-12-02",
            likes: 5,
            tags: ["city"]
        }

    ];


    // ARRAY TESTS

    test("searchPhotos", () =>
        searchPhotos(photos, "nature").length === 1
    );

    test("filterByPlace", () =>
        filterByPlace(photos, "Монгол").length === 1
    );

    test("sortByLikes", () =>
        sortByLikes(photos)[0].id === 2
    );

    test("sortByName", () =>
        sortByName(photos)[0].name === "City"
    );

    test("sortByDate", () =>
        sortByDate(photos)[0].id === 2
    );

    test("topPhotos", () =>
        topPhotos(photos, 1)[0].id === 2
    );

    test("uniquePlaces", () =>
        uniquePlaces(photos).length === 2
    );

    test("photoNames", () =>
        equal(photoNames(photos), ["Nature", "City"])
    );


    // OBJECT TESTS

    test("clonePhoto", () => {

        const copy = clonePhoto(photos[0]);

        copy.tags.push("new");

        return photos[0].tags.length === 1;
    });

    test("updatePhoto", () =>
        updatePhoto(photos[0], { likes: 9 }).likes === 9 &&
        photos[0].likes === 2
    );

    test("incrementLikes", () =>
        incrementLikes(photos[0]).likes === 3
    );

    test("addTags", () =>
        addTags(photos[0], "forest", "new").tags.length === 2
    );

    test("removeId", () =>
        !Object.hasOwn(removeId(photos[0]), "id")
    );

    test("mergeObjects", () =>
        mergeObjects({ a: 1 }, { b: 2 }).b === 2
    );

    test("getPhotoInfo", () =>
        getPhotoInfo(photos[0]).name === "Nature"
    );

    test("groupByPlace", () =>
        groupByPlace(photos)["Монгол"].length === 1
    );


    // CLASS TESTS

    test("Album size", () =>
        new Album(photos).size === 2
    );

    test("Album find", () =>
        new Album(photos).find(1).name === "Nature"
    );

    test("Album add", () => {

        const a = new Album(photos);

        const added = a.add({
            name: "New",
            place: "Монгол"
        });

        return added.id === 3 &&
               added.likes === 0 &&
               added.tags.length === 0 &&
               a.size === 3;
    });

    test("Album remove", () => {

        const a = new Album(photos);

        a.remove(1);

        return a.size === 1;
    });

    test("Album like", () => {

        const a = new Album(photos);

        a.like(1);

        return a.find(1).likes === 3;
    });

    test("Album JSON", () => {

        const a = new Album(photos);

        const restored = Album.from(JSON.stringify(a));

        return equal(a.photos, restored.photos);
    });

    test("FeaturedAlbum", () =>
        new FeaturedAlbum(photos).featured[0].id === 2
    );


    // НЭМЭЛТ 5 ТЕСТ

    // 1. Хоосон массив

    test("Extra 1: Empty array", () =>
        average() === 0 &&
        sortByLikes([]).length === 0 &&
        new Album().size === 0
    );


    // 2. Давтан like дарах

    test("Extra 2: Repeated likes", () => {

        const a = new Album(photos);

        a.like(1);

        a.like(1);

        return a.find(1).likes === 4;
    });


    // 3. Зөвхөн зай бүхий хайлт

    test("Extra 3: Whitespace search", () =>
        searchPhotos(photos, "   ").length === 2
    );


    // 4. Deep copy хамгаалалт

    test("Extra 4: Private deep copy", () => {

        const a = new Album(photos);

        const copy = a.photos;

        copy[0].tags.push("modified");

        return a.find(1).tags.length === 1;
    });


    // 5. Оролтын массив өөрчлөгдөхгүй

    test("Extra 5: Immutable sorting", () => {

        const before = JSON.stringify(photos);

        sortByLikes(photos);

        sortByDate(photos);

        sortByName(photos);

        return JSON.stringify(photos) === before;
    });


    // BUG FIX TESTS

    test("Bug fix 1", () =>
        equal(fixedDouble([1, 2, 3]), [2, 4, 6])
    );

    test("Bug fix 2", () => {

        const input = [3, 1, 2];

        const output = fixedSort(input);

        return equal(input, [3, 1, 2]) &&
               equal(output, [1, 2, 3]);
    });

    test("Bug fix 3", () => {

        const original = {
            tags: ["one"]
        };

        const copy = fixedClone(original);

        copy.tags.push("two");

        return original.tags.length === 1;
    });


    // ҮР ДҮН

    console.table(results);

    const passed = results.filter(
        item => item.result === "PASS"
    ).length;

    const failed = results.length - passed;

    const summary =
        `Нийт тест: ${results.length}\n` +
        `PASS: ${passed}\n` +
        `FAIL: ${failed}`;

    console.log(summary);

    document.getElementById("testResults")
        .textContent =

        summary + "\n\n" +

        results.map(item =>
            `${item.result} — ${item.test}`
        ).join("\n");
};


document.getElementById("runTests")
    .addEventListener("click", runTests);

runTests();
