import * as fs from 'fs';

fs.mkdir('D:\\nodejs\\abc', { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Directory Created!');
});

// Read the contents of a directory
fs.readdir('C:\\Windows', (err, files) => {
  if (err) throw err;
  console.log('Files and Directories:', files);
});

// Create a new file and write data to it
fs.writeFile('D:\\nodejs\\courses\\sample.txt', 'Hello, Node.js!', (err) => {
  if (err) throw err;
  console.log('File Created and Data Written');
});

// Read data from a file
fs.readFile('D:\\nodejs\\courses\\sample.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log('File Data:', data);
});

// Delete a file and a directory
fs.rmdir('D:\\nodejs\\courses\\javascript', { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Directory Removed');
});

// Delete a file
fs.unlink('D:\\nodejs\\courses\\sample.txt', (err) => {
  if (err) throw err;
  console.log('File Deleted');
});

// Rename a file
fs.rename(
  'D:\\nodejs\\courses\\oldname.txt',
  'D:\\nodejs\\courses\\newname.txt',
  (err) => {
    if (err) throw err;
    console.log('File Renamed');
  }
);

// Get file statistics
fs.stat('D:\\nodejs\\courses\\newname.txt', (err, stats) => {
  if (err) throw err;
  console.log('File Stats:', stats);
});

// Append data to a file
fs.appendFile('D:\\nodejs\\courses\\newname.txt', '\nAppended Data', (err) => {
  if (err) throw err;
  console.log('Data Appended to File');
});

// Watch for changes in a file
fs.watch('D:\\nodejs\\courses\\newname.txt', (eventType, filename) => {
  if (filename) {
    console.log(`File ${filename} changed: ${eventType}`);
  }
});

// Copy a file
fs.copyFile(
  'D:\\nodejs\\courses\\newname.txt',
  'D:\\nodejs\\courses\\copy_of_newname.txt',
  (err) => {
    if (err) throw err;
    console.log('File Copied');
  }
);
