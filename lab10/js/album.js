
class Album {

    #photos = [];

    constructor(photos = []) {

        this.#photos = structuredClone(photos);
    }


    // Зургийн тоо

    get size() {

        return this.#photos.length;
    }


    // Зургийн гүн хуулбар

    get photos() {

        return structuredClone(this.#photos);
    }


    // ID-аар зураг хайх

    find(id) {

        const photo = this.#photos.find(
            photo => photo.id === id
        );

        return photo
            ? structuredClone(photo)
            : undefined;
    }


    // Шинэ зураг нэмэх

    add(photo) {

        const maxId = this.#photos.reduce(
            (max, item) => Math.max(max, item.id),
            0
        );

        const newPhoto = {

            ...structuredClone(photo),

            id: photo.id ?? maxId + 1,

            likes: 0,

            tags: []
        };

        if (this.#photos.some(
            item => item.id === newPhoto.id
        )) {

            throw new Error("ID давхардсан байна.");
        }

        this.#photos.push(newPhoto);

        return structuredClone(newPhoto);
    }


    // Зураг устгах

    remove(id) {

        const oldSize = this.size;

        this.#photos = this.#photos.filter(
            photo => photo.id !== id
        );

        return this.size !== oldSize;
    }


    // Like нэмэх

    like(id) {

        const photo = this.#photos.find(
            photo => photo.id === id
        );

        if (!photo) {

            return false;
        }

        photo.likes++;

        return true;
    }


    // JSON хэлбэрт хөрвүүлэх

    toJSON() {

        return this.photos;
    }


    // JSON-оос Album үүсгэх

    static from(json) {

        const photos = typeof json === "string"
            ? JSON.parse(json)
            : json;

        if (!Array.isArray(photos)) {

            throw new TypeError("Массив шаардлагатай.");
        }

        return new this(photos);
    }
}


// Нэмэлт даалгавар: Inheritance

class FeaturedAlbum extends Album {

    constructor(photos = []) {

        super(photos);
    }


    // Хамгийн олон like-тай 3 зураг

    get featured() {

        return topPhotos(super.photos, 3);
    }


    // Эцэг class-ийн like функцийг ашиглах

    like(id) {

        return super.like(id);
    }
}
