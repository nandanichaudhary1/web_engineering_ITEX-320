# Assignment 1.1 - Advanced JavaScript

## Part A: Modules
- Used ES Modules with `import` and `export`.
- Used CommonJS with `require()` and `module.exports`.
- Imported a CommonJS file into an ES Module using `createRequire`.
- Demonstrated top-level `await`.

## Part B: Async Utilities

Implemented:
- `sleep()` - waits for a specified duration.
- `retry()` - retries a function when it fails.
- `withTimeout()` - rejects if an operation takes too long.
- `pool()` - runs multiple tasks with a concurrency limit.

All utilities were tested using the Node.js test runner.

## Part C: Event Loop

The event loop manages synchronous code and asynchronous callbacks.

### Predicted Output
(Paste your predicted output here.)

### Actual Output
(Paste the output from `node src/event-loop.js` here.)

### Questions

**1. What are two differences between CommonJS and ES Modules?**

- CommonJS uses `require()` and `module.exports`, while ES Modules use `import` and `export`.
- CommonJS is traditionally used in Node.js, while ES Modules are the standard JavaScript module system.

**2. Why doesn't `await` block the JavaScript thread?**

`await` pauses the execution of the current async function until its Promise settles. It does not block the entire JavaScript thread, so other tasks can continue.

**3. Why do microtasks execute before `setTimeout(..., 0)`?**

After synchronous code