import http from 'http';

const server = http.createServer((req, res) => {
    res.writeHead(202, "Good", { 'content-type': 'text/html' });
    res.end("<h1>I'm a good developer.</h1>");
});

server.listen(4000, () => {
    console.log('Server is running at: http://localhost:4000...');
});