
const runTests = async () => {

    if (busy || testing) return;

    testing = true;

    setBusy(false);

    $("testResults").textContent =
        "Тест ажиллаж байна...";

    const results = [];


    const test = async (name, fn) => {

        try {

            const passed = await fn();

            results.push({

                test: name,

                result: passed === true

                    ? "PASS"

                    : "FAIL"
            });

        } catch (error) {

            results.push({

                test: name,

                result: "FAIL: " + error.message
            });
        }
    };


    const rejects = async (fn, name) => {

        try {

            await fn();

            return false;

        } catch (error) {

            return error.name === name;
        }
    };


    const equal = (a, b) =>

        JSON.stringify(a) === JSON.stringify(b);


    const fastApi = async number => ({

        number,

        won: true,

        prize: 1000
    });


    const options = {

        api: fastApi,

        timeout: 100,

        retries: 0
    };


    // ==================================
    // ДААЛГАВАР 1: 12 ТЕСТ
    // ==================================


    await test("01. sleep returns Promise", async () => {

        const promise = sleep(1);

        const valid = promise instanceof Promise;

        await promise;

        return valid;
    });


    await test("02. sleep waits", async () => {

        const start = performance.now();

        await sleep(30);

        return performance.now() - start >= 25;
    });


    await test("03. sleep abort", async () => {

        const c = new AbortController();

        const p = sleep(100, c.signal);

        c.abort();

        return rejects(() => p, "AbortError");
    });


    await test("04. sleep pre-aborted", async () => {

        const c = new AbortController();

        c.abort();

        return rejects(

            () => sleep(10, c.signal),

            "AbortError"
        );
    });


    await test("05. withTimeout success", async () =>

        await withTimeout(() => 42, 100) === 42
    );


    await test("06. withTimeout timeout", () =>

        rejects(

            () => withTimeout(

                signal => sleep(100, signal),

                10
            ),

            "TimeoutError"
        )
    );


    await test("07. withTimeout error", () =>

        rejects(

            () => withTimeout(() => {

                throw new TypeError("Test");

            }, 100),

            "TypeError"
        )
    );


    await test("08. withTimeout abort", async () => {

        const c = new AbortController();

        const p = withTimeout(

            signal => sleep(100, signal),

            200,

            c.signal
        );

        c.abort();

        return rejects(() => p, "AbortError");
    });


    await test("09. retry success", async () =>

        await retry(() => 7, 2, 1) === 7
    );


    await test("10. retry after failure", async () => {

        let calls = 0;

        const result = await retry(() => {

            calls++;

            if (calls < 2) throw new Error("Retry");

            return 10;

        }, 2, 1);

        return result === 10 && calls === 2;
    });


    await test("11. retry exhausted", async () => {

        let calls = 0;

        const failed = await rejects(() =>

            retry(() => {

                calls++;

                throw new Error("Failure");

            }, 2, 1),

            "Error"
        );

        return failed && calls === 3;
    });


    await test("12. retry abort", async () => {

        const c = new AbortController();

        c.abort();

        return rejects(

            () => retry(() => 1, 2, 1, c.signal),

            "AbortError"
        );
    });


    // ==================================
    // ДААЛГАВАР 2: 12 ТЕСТ
    // ==================================


    await test("13. checkOne success", async () =>

        (await checkOne("100001", options)).status === "ok"
    );


    await test("14. checkOne winning", async () =>

        (await checkOne("100001", options)).won === true
    );


    await test("15. checkOne losing", async () => {

        const result = await checkOne("100002", {

            ...options,

            api: async () => ({ won: false, prize: 0 })
        });

        return result.status === "ok" && !result.won;
    });


    await test("16. Invalid letters", async () =>

        (await checkOne("abcdef", options)).status === "invalid"
    );


    await test("17. Invalid length", async () =>

        (await checkOne("123", options)).status === "invalid"
    );


    await test("18. Empty number", async () =>

        (await checkOne("", options)).status === "invalid"
    );


    await test("19. Trim input", async () =>

        (await checkOne(" 100001 ", options)).number === "100001"
    );


    await test("20. Timeout status", async () => {

        const result = await checkOne("100001", {

            ...options,

            timeout: 5,

            api: async (number, { signal }) => {

                await sleep(100, signal);
            }
        });

        return result.status === "timeout";
    });


    await test("21. Error status", async () => {

        const result = await checkOne("100001", {

            ...options,

            api: async () => {

                throw new Error("Server error");
            }
        });

        return result.status === "error";
    });


    await test("22. Aborted status", async () => {

        const c = new AbortController();

        c.abort();

        const result = await checkOne("100001", {

            ...options,

            signal: c.signal
        });

        return result.status === "aborted";
    });


    await test("23. Retry recovery", async () => {

        let calls = 0;

        const result = await checkOne("100001", {

            ...options,

            retries: 1,

            retryDelay: 1,

            api: async () => {

                if (++calls === 1) {

                    throw new Error("Temporary");
                }

                return { won: true, prize: 1000 };
            }
        });

        return result.status === "ok" && calls === 2;
    });


    await test("24. Elapsed time", async () =>

        (await checkOne("100001", options)).elapsed >= 0
    );


    // ==================================
    // ДААЛГАВАР 3: 16 ТЕСТ
    // ==================================


    await test("25. mapLimit empty", async () =>

        equal(await mapLimit([], 3, x => x), [])
    );


    await test("26. mapLimit one item", async () =>

        equal(await mapLimit([2], 3, x => x * 2), [4])
    );


    await test("27. mapLimit mapping", async () =>

        equal(

            await mapLimit([1, 2, 3], 2, x => x * 2),

            [2, 4, 6]
        )
    );


    await test("28. mapLimit preserves order", async () => {

        const result = await mapLimit(

            [30, 10, 20],

            3,

            async x => {

                await sleep(x);

                return x;
            }
        );

        return equal(result, [30, 10, 20]);
    });


    const measureConcurrency = async limit => {

        let active = 0;

        let peak = 0;

        await mapLimit(

            [1, 2, 3, 4, 5],

            limit,

            async x => {

                active++;

                peak = Math.max(peak, active);

                await sleep(10);

                active--;

                return x;
            }
        );

        return peak;
    };


    await test("29. Limit 1", async () =>

        await measureConcurrency(1) === 1
    );


    await test("30. Limit 2", async () =>

        await measureConcurrency(2) === 2
    );


    await test("31. Limit 3", async () =>

        await measureConcurrency(3) === 3
    );


    await test("32. Limit 5", async () =>

        await measureConcurrency(5) === 5
    );


    await test("33. Invalid limit", () =>

        rejects(

            () => mapLimit([1], 0, x => x),

            "RangeError"
        )
    );


    await test("34. Mapper index", async () =>

        equal(

            await mapLimit(["a", "b"], 2, (x, i) => i),

            [0, 1]
        )
    );


    await test("35. Mapper error", () =>

        rejects(

            () => mapLimit([1], 1, () => {

                throw new Error("Test");

            }),

            "Error"
        )
    );


    await test("36. checkMany empty", async () =>

        equal(await checkMany([], 3, options), [])
    );


    await test("37. checkMany count", async () => {

        const result = await checkMany(

            ["100001", "100002"],

            2,

            options
        );

        return result.length === 2;
    });


    await test("38. checkMany mixed results", async () => {

        const result = await checkMany(

            ["100001", "abc"],

            2,

            options
        );

        return result[0].status === "ok" &&

               result[1].status === "invalid";
    });


    await test("39. Progress callback", async () => {

        let count = 0;

        await checkMany(

            ["100001", "100002"],

            2,

            {

                ...options,

                onProgress: () => count++
            }
        );

        return count === 2;
    });


    await test("40. checkMany abort", async () => {

        const c = new AbortController();

        c.abort();

        const result = await checkMany(

            ["100001", "100002"],

            1,

            { ...options, signal: c.signal }
        );

        return result.every(

            item => item.status === "aborted"
        );
    });


    // ==================================
    // ДААЛГАВАР 4: 5 ТЕСТ
    // ==================================


    await test("41. setBusy true", () => {

        setBusy(true);

        const valid = $("submitBtn").disabled &&

                      !$("cancelBtn").disabled;

        setBusy(false);

        return valid;
    });


    await test("42. setBusy false", () => {

        setBusy(false);

        return !busy && $("cancelBtn").disabled;
    });


    await test("43. Safe showResult XSS", () => {

        const container = document.createElement("tbody");

        const row = showResult({

            number: "<b>Test</b>",

            status: "invalid",

            elapsed: 0

        }, container);

        return row.querySelector("b") === null &&

               row.cells[0].textContent === "<b>Test</b>";
    });


    await test("44. Parse multiple numbers", () =>

        equal(

            parseNumbers("100001, 100002\n100003"),

            ["100001", "100002", "100003"]
        )
    );


    await test("45. Form and cancel controls", () =>

        typeof onSubmit === "function" &&

        $("checkForm") instanceof HTMLFormElement &&

        $("cancelBtn").type === "button"
    );


    // ==================================
    // ТЕСТИЙН ҮР ДҮН
    // ==================================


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


    $("testResults").textContent =

        summary + "\n\n" +

        results.map(item =>

            `${item.result} — ${item.test}`

        ).join("\n");


    testing = false;

    setBusy(false);
};


$("testBtn").addEventListener("click", runTests);
