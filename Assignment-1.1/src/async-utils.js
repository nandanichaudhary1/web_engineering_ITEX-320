export function sleep(ms){
    return new Promise((resolve)=>{
        setTimeout(resolve,ms);
    });
}
    
export async function retry(fn, attempts=3){
    let lastError;
    for(let i=0;i<attempts;i++){
        try {
            return await fn();

        } 
        catch(error){
            lastError=error;
        }

        }
        throw lastError;
    }
export function withTimeout(promise, ms){
    const timeout=new Promise((_,reject)=>{
        setTimeout(()=>{
            reject(new Error("Operation timed out"));
        },ms);
    });
    return Promise.race([promise,timeout]);
}

export async function pool(tasks,limit){
    const results=new Array(tasks.length);
    let nextIndex=0;

    async function worker() {
        while(nextIndex<tasks.length){
            const currentIndex=nextIndex++;
            results[currentIndex]=await tasks[currentIndex]();
        }
    }

    const workers=Array.from(
        { length: Math.min(limit, tasks.length) },
        ()=>worker()
    );

    await Promise.all(workers);

    return results;
}

