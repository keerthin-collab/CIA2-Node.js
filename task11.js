// Task 11: Try/Catch Error Handling & Async-Await

// Promise function
function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        if (seconds >= 0) {
            resolve(seconds);
        } else {
            reject("Invalid countdown duration");
        }
    });
}

// Async function
async function runCountdownAsync(seconds) {
    try {
        const result = await checkTimeLeftPromise(seconds);
        console.log("Time Left:", result, "seconds");
    } catch (error) {
        console.log("Error:", error);
    }
}

// Pass a negative value to trigger catch block
runCountdownAsync(-5);