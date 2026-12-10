
// Жишиг сугалааны сервер

const winningNumbers = new Map([

    ["100001", 50000],

    ["100003", 100000],

    ["100005", 20000]

]);


const mockApi = async (

    number,

    { signal, delay = 600 } = {}

) => {

    if (signal?.aborted) {

        throw abortError();
    }


    // Timeout турших дугаар

    if (number === "999999") {

        await sleep(5000, signal);
    }


    // Server error турших дугаар

    if (number === "888888") {

        await sleep(delay, signal);

        throw new Error(
            "Mock server error: 500"
        );
    }


    // Сүлжээний саатлыг дуурайлгах

    await sleep(delay, signal);


    // Хожлын мэдээлэл

    const prize = winningNumbers.get(number) || 0;

    return {

        number,

        won: prize > 0,

        prize
    };
};
