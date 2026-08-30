// Task 3: NodeJS Resources & Working with NodeJS Examples

// Timers methods used:
// 1. setInterval()
// 2. clearInterval()

let seconds = 5;

const timer = setInterval(() => {
    console.log("Remaining:", seconds);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown Complete!");
    }
}, 1000);