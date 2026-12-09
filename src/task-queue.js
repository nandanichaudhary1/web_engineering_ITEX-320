export class TaskQueue{
    #tasks=[];

    add(task){
        this.#tasks.push(task);
    }

    get size(){
        return this.#tasks.length;
    }

    async runAll(){
        const results=[];
        while(this.#tasks.length>0){
            const task=this.#tasks.shift();
            results.push(await task());
        }
        return results;
    }
}