
const $ = id => document.getElementById(id);

let activeController = null;

let busy = false;

let testing = false;


// Ажиллаж байгаа төлөв

const setBusy = value => {

    busy = value;

    $("submitBtn").disabled = value || testing;

    $("cancelBtn").disabled = !value;

    $("benchmarkBtn").disabled = value || testing;

    $("testBtn").disabled = value || testing;

    $("numbers").disabled = value || testing;

    $("mode").disabled = value || testing;

    $("timeout").disabled = value || testing;

    $("retries").disabled = value || testing;
};


// Дугааруудыг массив болгох

const parseNumbers = value =>

    value.split(/[\s,;]+/)

        .map(number => number.trim())

        .filter(Boolean);


// Үр дүн харуулах

const showResult = (

    result,

    container = $("results")

) => {

    const row = document.createElement("tr");

    const numberCell = document.createElement("td");

    const statusCell = document.createElement("td");

    const resultCell = document.createElement("td");

    const timeCell = document.createElement("td");


    // XSS хамгаалалт

    numberCell.textContent = result.number;

    statusCell.textContent = result.status;

    timeCell.textContent = `${result.elapsed} ms`;


    switch (result.status) {

        case "ok":

            resultCell.textContent = result.won

                ? `Хожсон: ${result.prize.toLocaleString()} ₮`

                : "Хожоогүй";

            statusCell.className = "success";

            if (result.won) {

                resultCell.className = "success";
            }

            break;


        case "invalid":

            resultCell.textContent =
                "Дугаарын формат буруу";

            statusCell.className = "error";

            break;


        case "timeout":

            resultCell.textContent =
                "Хугацаа хэтэрсэн";

            statusCell.className = "warning";

            break;


        case "aborted":

            resultCell.textContent =
                "Цуцлагдсан";

            statusCell.className = "warning";

            break;


        default:

            resultCell.textContent =
                "Серверийн алдаа";

            statusCell.className = "error";
    }


    row.append(

        numberCell,

        statusCell,

        resultCell,

        timeCell
    );

    container.append(row);

    return row;
};


// Статистик шинэчлэх

const updateStats = (results, elapsed) => {

    $("totalCount").textContent = results.length;

    $("winCount").textContent = results.filter(

        result => result.status === "ok" && result.won

    ).length;

    $("errorCount").textContent = results.filter(

        result => result.status !== "ok"

    ).length;

    $("elapsedTime").textContent = `${elapsed} ms`;
};


// Form submit

const onSubmit = async event => {

    event.preventDefault();

    if (busy || testing) return;

    const numbers = parseNumbers(

        $("numbers").value
    );

    if (numbers.length === 0) {

        $("status").textContent =
            "Дугаар оруулна уу.";

        return;
    }


    const mode = $("mode").value;

    const limit = mode === "all"

        ? numbers.length

        : Number(mode);


    const timeout = Number($("timeout").value);

    const retries = Number($("retries").value);


    activeController = new AbortController();

    const controller = activeController;

    const started = performance.now();

    let completed = 0;

    const partialResults = [];


    $("results").replaceChildren();

    $("progress").max = numbers.length;

    $("progress").value = 0;

    $("status").textContent = "Шалгаж байна...";

    updateStats([], 0);

    setBusy(true);


    try {

        const results = await checkMany(

            numbers,

            limit,

            {

                timeout,

                retries,

                signal: controller.signal,

                onProgress: result => {

                    completed++;

                    partialResults.push(result);

                    showResult(result);

                    $("progress").value = completed;

                    $("status").textContent =

                        `${completed}/${numbers.length} шалгасан`;

                    updateStats(

                        partialResults,

                        Math.round(
                            performance.now() - started
                        )
                    );
                }
            }
        );


        const elapsed = Math.round(

            performance.now() - started
        );


        // Эцсийн үр дүнг оролтын дарааллаар харуулах

        $("results").replaceChildren();

        results.forEach(result => showResult(result));

        updateStats(results, elapsed);


        $("status").textContent = controller.signal.aborted

            ? "Шалгалтыг цуцаллаа."

            : "Бүх дугаарыг шалгаж дууслаа.";


    } catch (error) {

        $("status").textContent =

            "Алдаа: " + error.message;

    } finally {

        activeController = null;

        setBusy(false);
    }
};


// Цуцлах товч

$("cancelBtn").addEventListener("click", () => {

    activeController?.abort();

    $("status").textContent = "Цуцалж байна...";
});


// Submit listener

$("checkForm").addEventListener(

    "submit",

    onSubmit
);


// Хугацааны туршилт

const runBenchmark = async () => {

    if (busy || testing) return;

    const numbers = [

        "100001",

        "100002",

        "100003",

        "100004",

        "100005"
    ];

    const modes = [

        { name: "Дараалан", limit: 1 },

        { name: "3-аар зэрэг", limit: 3 },

        { name: "Бүгдийг зэрэг", limit: 5 }
    ];


    activeController = new AbortController();

    const controller = activeController;

    setBusy(true);

    $("benchmarkResults").replaceChildren();

    $("status").textContent =
        "Хугацаа хэмжиж байна...";


    try {

        for (const mode of modes) {

            if (controller.signal.aborted) break;

            const started = performance.now();

            await checkMany(

                numbers,

                mode.limit,

                {

                    timeout: 2000,

                    retries: 0,

                    signal: controller.signal
                }
            );

            if (controller.signal.aborted) break;


            const elapsed = Math.round(

                performance.now() - started
            );


            const theoretical =

                Math.ceil(numbers.length / mode.limit)

                * 600;


            const row = document.createElement("tr");

            [

                mode.name,

                `${theoretical} ms`,

                `${elapsed} ms`

            ].forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.append(cell);
            });

            $("benchmarkResults").append(row);
        }


        $("status").textContent = controller.signal.aborted

            ? "Хугацааны туршилтыг цуцаллаа."

            : "Хугацааны туршилт дууслаа.";


    } catch (error) {

        $("status").textContent = error.message;

    } finally {

        activeController = null;

        setBusy(false);
    }
};


$("benchmarkBtn").addEventListener(

    "click",

    runBenchmark
);
