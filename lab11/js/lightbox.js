
// Дараагийн эсвэл өмнөх индекс

const stepIndex = (index, step, length) => {

    return wrapIndex(index + step, length);
};


// Зургийн тайлбар үүсгэх

const captionText = (photo, index, total) => {

    return `${photo.name} — ${photo.place} (${index + 1}/${total})`;
};


// Lightbox DOM

const initLightbox = () => {

    const dialog = document.getElementById("lightbox");

    const image = document.getElementById("lightboxImage");

    const caption = document.getElementById("lightboxCaption");

    const closeButton = document.getElementById("closeLightbox");

    const prevButton = document.getElementById("prevPhoto");

    const nextButton = document.getElementById("nextPhoto");

    let photos = [];

    let currentIndex = 0;

    let previousFocus = null;


    const render = () => {

        const photo = photos[currentIndex];

        if (!photo) {
            return;
        }

        image.src = photo.src;

        image.alt = photo.name;

        caption.textContent = captionText(
            photo,
            currentIndex,
            photos.length
        );

        prevButton.disabled = photos.length <= 1;

        nextButton.disabled = photos.length <= 1;
    };


    const move = step => {

        if (photos.length === 0) {
            return;
        }

        currentIndex = stepIndex(
            currentIndex,
            step,
            photos.length
        );

        render();
    };


    const open = (list, id, trigger) => {

        const index = list.findIndex(
            photo => photo.id === id
        );

        if (index === -1 || dialog.open) {
            return;
        }

        photos = [...list];

        currentIndex = index;

        previousFocus = trigger || document.activeElement;

        render();

        dialog.showModal();

        closeButton.focus();
    };


    closeButton.addEventListener("click", () => {

        dialog.close();
    });


    prevButton.addEventListener("click", () => {

        move(-1);
    });


    nextButton.addEventListener("click", () => {

        move(1);
    });


    dialog.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            move(1);
        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            move(-1);
        }

        if (event.key === "Escape") {

            event.preventDefault();

            dialog.close();
        }
    });


    dialog.addEventListener("close", () => {

        if (previousFocus?.isConnected) {

            previousFocus.focus();

        } else {

            document.getElementById("searchInput").focus();
        }

        previousFocus = null;
    });


    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            dialog.close();
        }
    });

    return { open };
};
