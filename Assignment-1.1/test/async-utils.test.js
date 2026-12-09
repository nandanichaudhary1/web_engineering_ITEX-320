import test from "node:test";
import assert from "node:assert";
import {sleep} from "../src/async-utils.js";
test("sleep should wait for the specified duration",async()=>{
    const start=Date.now();
    await sleep(1000);
    const elapsed=Date.now()-start;
    assert.ok(elapsed>=1000);
});
