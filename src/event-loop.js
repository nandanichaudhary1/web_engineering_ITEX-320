console.log("Start");

setTimeout(()=>{
    console.log("Timeout");
},0);

setImmediate(()=>{
    console.log("Immediate");
});

Promise.resolve().then(()=>{
    console.log("Promise");
});

queueMicrotask(()=>{
    console.log("Microtask");
});

process.nextTick(()=>{
    console.log("Next Tick");
});

async function main(){
    console.log("Async start");
    await Promise.resolve();
    console.log("Async end");
}

main();
console.log("End");