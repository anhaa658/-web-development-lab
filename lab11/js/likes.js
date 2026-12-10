
// Closure ашигласан тоолуур

const createCounter = (start = 0) => {

    let count = start;

    return {

        increment: () => ++count,

        decrement: () => --count,

        getValue: () => count,

        reset: () => {
            count = start;
            return count;
        }
    };
};


// Эх Set-ийг өөрчлөхгүй

const toggleInSet = (set, value) => {

    const nextSet = new Set(set);

    if (nextSet.has(value)) {

        nextSet.delete(value);

    } else {

        nextSet.add(value);
    }

    return nextSet;
};


// Like товчны listener

const initLikes = (container, onToggle) => {

    container.addEventListener("click", event => {

        const button = event.target.closest(".like-btn");

        if (!button) {
            return;
        }

        const id = Number(button.dataset.id);

        onToggle(id);

        // Render хийсний дараа focus буцаах

        const newButton = container.querySelector(
            `.like-btn[data-id="${id}"]`
        );

        newButton?.focus({
            preventScroll: true
        });
    });
};
