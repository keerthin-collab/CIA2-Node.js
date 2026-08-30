// Task 13: Callback Examples & Event Loop, Job Queue

// Callback function
function notifyUser(message, callback) {
    console.log("Starting countdown...");

    setTimeout(() => {
        callback(message);
    }, 2000);
}

// Callback execution
notifyUser("Time's up!", (msg) => {
    console.log(msg);
});

console.log("Waiting for notification...");