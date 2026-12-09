function repeat(){
    queueMicrotask(()=>{
        console.log("Microtask running");
        repeat();
    });
}

console.log("Program started");
repeat();

setTimeout(()=>{
    console.log("Timer executed");
},0);