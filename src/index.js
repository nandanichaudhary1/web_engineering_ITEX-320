import{sleep} from "./async-utils.js";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const legacyGreet=require("./legacy.cjs");
console.log("assignment 1.1")
console.log("by nandani");
await sleep(2000);
console.log("2 seconds completed");