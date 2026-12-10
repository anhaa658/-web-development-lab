
// Индексийг тойрог хэлбэрээр шилжүүлэх

const wrapIndex = (index, length) => {

    if (length <= 0) {
        return -1;
    }

    return ((index % length) + length) % length;
};


// Keyboard товчоос дараагийн индекс олох

const tabIndexFromKey = (key, index, length) => {

    if (length <= 0) {
        return -1;
    }

    switch (key) {

        case "ArrowRight":
            return wrapIndex(index + 1, length);

        case "ArrowLeft":
            return wrapIndex(index - 1, length);

        case "Home":
            return 0;

        case "End":
            return length - 1;

        default:
            return index;
    }
};


// Ангиллаар шүүх цэвэр функц

const filterByTab = (photos, tab) => {

    return photos.filter(photo =>

        tab === "all" ||
        photo.category === tab

    );
};


// DOM хэсэг

const initTabs = (onChange) => {

    const tabList = document.getElementById("tabs");

    const buttons = [
        ...tabList.querySelectorAll('[role="tab"]')
    ];

    const panel = document.getElementById("photoPanel");


    const activateTab = (index, moveFocus = true) => {

        const active = buttons[index];

        if (!active) {
            return;
        }

        buttons.forEach((button, i) => {

            const selected = i === index;

            button.setAttribute(
                "aria-selected",
                String(selected)
            );

            button.tabIndex = selected ? 0 : -1;
        });

        panel.setAttribute(
            "aria-labelledby",
            active.id
        );

        onChange(active.dataset.tab);

        if (moveFocus) {

            active.focus();
        }
    };


    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {

            activateTab(index);
        });


        button.addEventListener("keydown", event => {

            const keys = [
                "ArrowLeft",
                "ArrowRight",
                "Home",
                "End"
            ];

            if (!keys.includes(event.key)) {
                return;
            }

            event.preventDefault();

            const nextIndex = tabIndexFromKey(
                event.key,
                index,
                buttons.length
            );

            activateTab(nextIndex);
        });
    });

    activateTab(0, false);
};
