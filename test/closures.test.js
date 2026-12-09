import test from "node:test";
import assert from "node:assert";
import { makeCounter,memoize } from "../src/closures.js";
import { TaskQueue } from "../src/task-queue.js";

test("counter increases each time",()=>{
    const counter=makeCounter();
    assert.strictEqual(counter(),1);
    assert.strictEqual(counter(),2);
    assert.strictEqual(counter(),3);
});

test("memoize saves the result",()=>{
    let calls=0;
    const add=memoize((a,b)=>{
        calls++;
        return a+b;
    });
    assert.strictEqual(add(2,3),5);
    assert.strictEqual(add(2,3),5);
    assert.strictEqual(calls,1);
});

test("TaskQueue runs tasks in order",async()=>{
    const queue=new TaskQueue();
    const results=[];
    queue.add(async()=>results.push(1));
    queue.add(async()=>results.push(2));
    queue.add(async()=>results.push(3));
    assert.strictEqual(queue.size,3);
    await queue.runAll();
    assert.deepStrictEqual(results,[1,2,3]);
    assert.strictEqual(queue.size,0);
});