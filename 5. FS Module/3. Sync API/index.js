import * as fs from 'fs';

fs.mkdirSync('D:\\nodejs\\test\\redux', { recursive: true });
console.log('Directory Created');

// To Remove Only Sub-directory
fs.rmdirSync('D:\\nodejs\\test\\redux');
console.log('Directory Removed');

// To Remove Main and Sub-directories
fs.rmSync('D:\\nodejs', { recursive: true });
console.log('Directories Removed');

// To Create a File
fs.writeFileSync('D:\\nodejs\\test.txt', 'Hello, this is a test file.');
console.log('File Created');

// To Read a File
const data = fs.readFileSync('D:\\nodejs\\test.txt', 'utf8');
console.log('File Content:', data);

// To Update a File
fs.appendFileSync('D:\\nodejs\\test.txt', '\nThis is an appended line.');
console.log('File Updated');

// To Delete a File
fs.unlinkSync('D:\\nodejs\\test.txt');
console.log('File Deleted');

// To Rename a File
fs.writeFileSync('D:\\nodejs\\oldname.txt', 'This file will be renamed.');
fs.renameSync('D:\\nodejs\\oldname.txt', 'D:\\nodejs\\newname.txt');
console.log('File Renamed');

// To Get File Statistics
const stats = fs.statSync('D:\\nodejs\\newname.txt');
console.log('File Stats:', stats);

// Clean up
fs.unlinkSync('D:\\nodejs\\newname.txt');
fs.rmdirSync('D:\\nodejs', { recursive: true });
console.log('Cleanup Done');
