// Task 5: Node Process Object, Command Line & Terminal I/O

// Get countdown time from command-line argument
let seconds = parseInt(process.argv[2]);

// Start countdown
const timer = setInterval(() => {
    console.log("Remaining:", seconds);
    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown Finished!");
        process.exit();
    }
}, 1000);

// Read user input from terminal
process.stdin.on("data", (data) => {
    const input = data.toString().trim();

    if (input === "cancel") {
        clearInterval(timer);
        console.log("Countdown Cancelled!");
        process.exit();
    }
});