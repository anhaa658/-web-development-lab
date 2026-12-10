
// 1. Объект хуулбарлах

const clonePhoto = photo =>
    structuredClone(photo);


// 2. Объектын мэдээлэл шинэчлэх

const updatePhoto = (photo, changes) => ({
    ...photo,
    ...changes
});


// 3. Like нэмэх

const incrementLikes = photo => ({
    ...photo,
    likes: photo.likes + 1
});


// 4. Tag нэмэх

const addTags = (photo, ...tags) => ({
    ...photo,
    tags: [...new Set([...(photo.tags || []), ...tags])]
});


// 5. ID талбарыг хасах

const removeId = ({ id, ...rest }) =>
    rest;


// 6. Хоёр объектыг нэгтгэх

const mergeObjects = (first, second) => ({
    ...first,
    ...second
});


// 7. Destructuring ашиглан мэдээлэл авах

const getPhotoInfo = ({ name, place, likes }) => ({
    name,
    place,
    likes
});


// 8. Байршлаар бүлэглэх

const groupByPlace = photos => {

    if (typeof Object.groupBy === "function") {

        return Object.groupBy(
            photos,
            photo => photo.place
        );
    }

    // Хуучин browser-д зориулсан хувилбар

    return photos.reduce((groups, photo) => ({

        ...groups,

        [photo.place]: [
            ...(Object.hasOwn(groups, photo.place)
                ? groups[photo.place]
                : []),
            photo
        ]

    }), {});
};
