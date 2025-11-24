import { createReadStream } from 'fs';

// const stream = createReadStream('./14. Streams/data.txt', { highWaterMark: 90000 });
const stream = createReadStream('./14. Streams/data.txt', { highWaterMark: 90000, 'encoding': 'utf-8' });

stream.on("data", (data) => {
    console.log(data);
});