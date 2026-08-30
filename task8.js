// Task 8: Asynchronous Programming & Callback Functions

function checkTimeLeftCallback(seconds, callback) {
    // Simulate a 2-second delay
    setTimeout(() => {
        callback(seconds);
    }, 2000);
}

// Call the function
checkTimeLeftCallback(10, (timeLeft) => {
    console.log("Time Left:", timeLeft, "seconds");
});