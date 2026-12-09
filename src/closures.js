export function makeCounter(){
    let count=0;
    return function(){
        count++;
        return count;
    };
}

export function memoize(fn){
    const cache=new Map();
    return function(...args){
        const key=JSON.stringify(args);
        if(cache.has(key)){
            return cache.get(key);
        }
        const result=fn(...args);
        cache.set(key,result);
        return result;
    };
}