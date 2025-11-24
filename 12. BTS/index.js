// Without Callback

import fs from 'fs';

console.log("Start");

fs.readFile("./12. BTS/test.txt", "utf-8", (err, res) => {
    err ? console.log(err) : console.log(res);
});

console.log("End");