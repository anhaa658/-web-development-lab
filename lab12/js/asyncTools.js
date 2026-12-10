
class TimeoutError extends Error {

    constructor(message = "Хугацаа хэтэрсэн") {

        super(message);

        this.name = "TimeoutError";
    }
}


const abortError = () =>

    new DOMException(
        "Үйлдэл цуцлагдсан",
        "AbortError"
    );


// 1. Тодорхой хугацаагаар хүлээх

const sleep = (ms, signal) => {

    return new Promise((resolve, reject) => {

        if (signal?.aborted) {

            reject(abortError());

            return;
        }

        let timer;

        const cleanup = () => {

            clearTimeout(timer);

            signal?.removeEventListener(
                "abort", onAbort
            );
        };

        const onAbort = () => {

            cleanup();

            reject(abortError());
        };

        timer = setTimeout(() => {

            cleanup();

            resolve();

        }, Math.max(0, ms));

        signal?.addEventListener(
            "abort", onAbort, { once: true }
        );
    });
};


// 2. Хугацааны хязгаар

const withTimeout = (task, ms, signal) => {

    return new Promise((resolve, reject) => {

        if (signal?.aborted) {

            reject(abortError());

            return;
        }

        const controller = new AbortController();

        let timer;

        let settled = false;

        const finish = (callback, value) => {

            if (settled) return;

            settled = true;

            clearTimeout(timer);

            signal?.removeEventListener(
                "abort", onAbort
            );

            callback(value);
        };

        const onAbort = () => {

            finish(reject, abortError());

            controller.abort();
        };

        timer = setTimeout(() => {

            finish(reject, new TimeoutError());

            controller.abort();

        }, Math.max(0, ms));

        signal?.addEventListener(
            "abort", onAbort, { once: true }
        );

        Promise.resolve()

            .then(() => {

                if (controller.signal.aborted) {

                    throw abortError();
                }

                return typeof task === "function"

                    ? task(controller.signal)

                    : task;
            })

            .then(

                value => finish(resolve, value),

                error => finish(reject, error)
            );
    });
};


// 3. Алдаа гарвал дахин оролдох

const retry = async (

    fn,

    retries = 2,

    delay = 100,

    signal

) => {

    if (!Number.isInteger(retries) || retries < 0) {

        throw new RangeError(
            "Retry тоо буруу байна."
        );
    }

    for (let attempt = 0; attempt <= retries; attempt++) {

        if (signal?.aborted) {

            throw abortError();
        }

        try {

            const value = await fn(attempt);

            if (signal?.aborted) {

                throw abortError();
            }

            return value;

        } catch (error) {

            if (signal?.aborted ||
                error.name === "AbortError") {

                throw abortError();
            }

            if (attempt === retries) {

                throw error;
            }

            await sleep(delay, signal);
        }
    }
};
