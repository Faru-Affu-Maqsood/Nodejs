import * as fs from 'fs';

fs.mkdirSync("D:\\nodejs\\test\\redux", { recursive: true });
console.log("Directory Created");

// fs.rmdirSync("D:\\nodejs\\test\\redux");
// console.log("Directory Removed");

// To Remove Main and Sub-directories
fs.rmSync("D:\\nodejs", { recursive: true });
console.log("Directories Removed");
