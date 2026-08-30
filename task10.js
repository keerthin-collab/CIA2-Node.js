// Task 10: JavaScript Promises

function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (seconds >= 0) {
                resolve(seconds);
            } else {
                reject("Invalid countdown time");
            }
        }, 2000);
    });
}

// Call the Promise
checkTimeLeftPromise(10)
    .then((time) => {
        console.log("Time Left:", time, "seconds");
    })
    .catch((error) => {
        console.log("Error:", error);
    });