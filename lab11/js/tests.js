
const runTests = async () => {

    const results = [];

    const test = async (name, fn) => {

        try {

            const passed = await fn();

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


    // Counter tests

    await test("Counter initial value", () => {

        const counter = createCounter(5);

        return counter.getValue() === 5;
    });

    await test("Counter increment", () => {

        const counter = createCounter();

        return counter.increment() === 1 &&
               counter.increment() === 2;
    });

    await test("Counter decrement", () => {

        const counter = createCounter(5);

        return counter.decrement() === 4;
    });

    await test("Counter reset", () => {

        const counter = createCounter(5);

        counter.increment();

        return counter.reset() === 5;
    });

    await test("Independent closures", () => {

        const a = createCounter();

        const b = createCounter();

        a.increment();

        return a.getValue() === 1 &&
               b.getValue() === 0;
    });


    // Set tests

    await test("Set add", () => {

        const result = toggleInSet(new Set(), 1);

        return result.has(1);
    });

    await test("Set remove", () => {

        const result = toggleInSet(new Set([1]), 1);

        return !result.has(1);
    });

    await test("Immutable Set", () => {

        const original = new Set([1]);

        const result = toggleInSet(original, 2);

        return original.size === 1 &&
               result.size === 2 &&
               original !== result;
    });


    // Tab tests

    await test("wrapIndex forward", () =>

        wrapIndex(4, 4) === 0
    );

    await test("wrapIndex backward", () =>

        wrapIndex(-1, 4) === 3
    );

    await test("wrapIndex empty", () =>

        wrapIndex(0, 0) === -1
    );

    await test("ArrowRight", () =>

        tabIndexFromKey("ArrowRight", 3, 4) === 0
    );

    await test("ArrowLeft", () =>

        tabIndexFromKey("ArrowLeft", 0, 4) === 3
    );

    await test("Home key", () =>

        tabIndexFromKey("Home", 2, 4) === 0
    );

    await test("End key", () =>

        tabIndexFromKey("End", 0, 4) === 3
    );

    await test("Unknown key", () =>

        tabIndexFromKey("A", 2, 4) === 2
    );


    const samplePhotos = [

        { id: 1, category: "nature" },

        { id: 2, category: "city" },

        { id: 3, category: "nature" }
    ];


    await test("Filter all", () =>

        filterByTab(samplePhotos, "all").length === 3
    );

    await test("Filter nature", () =>

        filterByTab(samplePhotos, "nature").length === 2
    );

    await test("Filter empty", () =>

        filterByTab([], "all").length === 0
    );


    // Lightbox tests

    await test("Next photo", () =>

        stepIndex(0, 1, 6) === 1
    );

    await test("Previous photo", () =>

        stepIndex(0, -1, 6) === 5
    );

    await test("Last to first", () =>

        stepIndex(5, 1, 6) === 0
    );

    await test("Caption text", () =>

        captionText(

            { name: "Nature", place: "Монгол" },

            0,

            6

        ) === "Nature — Монгол (1/6)"
    );


    // XSS tests

    await test("Escape HTML tags", () =>

        escapeHtml("<b>Hello</b>") ===

        "&lt;b&gt;Hello&lt;/b&gt;"
    );

    await test("Escape ampersand", () =>

        escapeHtml("A & B") === "A &amp; B"
    );

    await test("Escape quotes", () =>

        escapeHtml('"test"') === "&quot;test&quot;"
    );

    await test("Safe textContent", () => {

        const element = document.createElement("div");

        element.textContent = "<b>Test</b>";

        return element.children.length === 0 &&
               element.textContent === "<b>Test</b>";
    });


    // Debounce test

    await test("Debounce latest value", async () => {

        const calls = [];

        const fn = debounce(value => {

            calls.push(value);

        }, 30);

        fn("a");

        fn("ab");

        fn("abc");

        await new Promise(resolve =>

            setTimeout(resolve, 100)
        );

        return calls.length === 1 &&
               calls[0] === "abc";
    });


    // Test result

    const passed = results.filter(

        item => item.result === "PASS"

    ).length;

    const failed = results.length - passed;

    const summary =

        `Нийт тест: ${results.length}\n` +

        `PASS: ${passed}\n` +

        `FAIL: ${failed}`;


    console.table(results);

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
