import * as fs from 'fs';

fs.mkdir("D:\\nodejs\\abc", { recursive: true }, (err) => {
    if (err) throw err;
    console.log("Directory Created!");
});