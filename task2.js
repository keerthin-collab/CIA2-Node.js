// Task 2: Understanding How Node.js Works & Architecture

// V8 executes JavaScript code.
// libuv handles timers and background asynchronous tasks.
// Node.js can continue running other code while waiting for the timer.

setTimeout(() => {
    console.log("Timer Finished!");
}, 3000);

console.log("App is still running...");