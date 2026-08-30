// Task 7: Debugging Node Programs (Buggy Version)

let seconds = 5;

const timer = setInterval(() => {
    console.log("Remaining:", seconds);
    seconds--;

    // BUG: Wrong comparison operator
    if (seconds > 0) {
        clearInterval(timer);
        console.log("Countdown Finished!");
    }
}, 1000);