import EventEmitter from 'events';

// Creating Instance
const customEmitter = new EventEmitter();

// 1. on: listen/register for an event.
// 2. once: listen/register form an event only once.
// 3. emit: emit/call an event.

customEmitter.once("response", (name, id) => {
    console.log(`User: ${name}, Id: ${id}`);
});

customEmitter.emit("response", "Ahmed", 29);
customEmitter.emit("response", "Affu", 16);
customEmitter.emit("response", "Faru", 28);
