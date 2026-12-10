
// Нэг дугаар шалгах

const checkOne = async (

    input,

    options = {}

) => {

    const started = performance.now();

    let number = "";

    const result = (status, extra = {}) => ({

        number,

        status,

        elapsed: Math.round(
            performance.now() - started
        ),

        ...extra
    });

    try {

        number = String(input ?? "").trim();

        const {

            timeout = 1500,

            retries = 1,

            retryDelay = 100,

            signal,

            api = mockApi

        } = options;


        if (signal?.aborted) {

            return result("aborted");
        }


        // 6 оронтой дугаар шалгах

        if (!/^\d{6}$/.test(number)) {

            return result("invalid");
        }


        const data = await retry(

            () => withTimeout(

                requestSignal => api(number, {

                    signal: requestSignal
                }),

                timeout,

                signal
            ),

            retries,

            retryDelay,

            signal
        );


        return result("ok", {

            won: data.won,

            prize: data.prize
        });


    } catch (error) {

        if (options?.signal?.aborted ||
            error?.name === "AbortError") {

            return result("aborted");
        }

        if (error?.name === "TimeoutError") {

            return result("timeout");
        }

        return result("error", {

            message: error?.message || "Unknown error"
        });
    }
};


// Хязгаартай зэрэгцээ ажиллагаа

const mapLimit = async (items, limit, mapper) => {

    if (!Array.isArray(items)) {

        throw new TypeError("Массив шаардлагатай.");
    }

    if (!Number.isInteger(limit) || limit < 1) {

        throw new RangeError("Limit буруу байна.");
    }

    const results = new Array(items.length);

    let nextIndex = 0;

    let failed = false;

    let firstError;


    const worker = async () => {

        while (!failed && nextIndex < items.length) {

            const index = nextIndex++;

            try {

                results[index] = await mapper(

                    items[index],

                    index
                );

            } catch (error) {

                if (!failed) {

                    failed = true;

                    firstError = error;
                }
            }
        }
    };


    const workerCount = Math.min(

        limit,

        items.length
    );


    await Promise.all(

        Array.from(

            { length: workerCount },

            () => worker()
        )
    );


    if (failed) {

        throw firstError;
    }

    return results;
};


// Олон дугаар шалгах

const checkMany = async (

    numbers,

    limit = 3,

    options = {}

) => {

    return mapLimit(

        numbers,

        limit,

        async (number, index) => {

            const result = await checkOne(

                number,

                options
            );

            options.onProgress?.(result, index);

            return result;
        }
    );
};
