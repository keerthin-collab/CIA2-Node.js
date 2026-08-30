// Task 9: Node Timers & Global Objects

let seconds = 5;

// Print countdown every 1 second
const timer = setInterval(() => {
    console.log("Remaining:", seconds);
    seconds--;

    // Stop when countdown reaches zero
    if (seconds < 0) {
        clearInterval(timer);
    }
}, 1000);

// Show notification after countdown ends
setTimeout(() => {
    console.log("Time's up!");
}, 6000);