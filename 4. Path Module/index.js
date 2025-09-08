import path from "path";

let file = "C:\\ajay\\vijay\\manish\\abc.txt";

// console.log(path.basename(file));
// console.log(path.basename(file, ".txt"));

// console.log();
// console.log(path.dirname(file));

// console.log();
// console.log(path.extname(file));

// console.log();
// console.log(path.join("C:", "Afshaan", "Farheen", "Maqsood", "Nodejs"));
// console.log(path.join("C:", "Afshaan", "Farheen", "Maqsood", "Nodejs", ".."));
// console.log(path.join("C:", "Afshaan", "Farheen", "Maqsood", "Nodejs", "..", ".."));

// console.log();
// file = "C:\\\courses\\redux\\\\stored";
// console.log(path.normalize(file));

file = "C:\\ajay\\vijay\\manish\\abc.txt";
console.log(path.parse(file));
console.log(path.parse(file).root);
console.log(path.parse(file).base);
console.log(path.parse(file).dir);
console.log(path.parse(file).ext);
console.log(path.parse(file).name);
