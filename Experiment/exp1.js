// Experiment 1: EventEmitter, event handling and event loop
const EventEmitter = require("events");
 
const customEvent = new EventEmitter();
     
customEvent.on("greet", (name) => console.log(`Hello , ${name}!`));
customEvent.on("exit", () => console.log("Exit event triggered."));
customEvent.emit("greet", "Student");
customEvent.emit("exit");
//exp1

const button = new EventEmitter();
button.on("click", () => console.log("Button clicked!"));
button.on("mouseover", () => console.log("Mouse is over the button!"));
button.emit("click");
button.emit("mouseover");

console.log("Event loop demo: Start");
process.nextTick(() => console.log("process.nextTick"));
setTimeout(() => console.log("setTimeout"), 0);
setImmediate(() => console.log("setImmediate"));
console.log("Event loop demo: End");

// Note: setTimeout(0) and setImmediate order can vary when scheduled
// from the main module. process.nextTick runs before these callbacks.