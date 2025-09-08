import http from 'http';

const server = http.createServer((req, res) => {
    // console.log(req);
    // res.setHeader("Content-Type", "text/html");
    // res.statusCode = 404;
    // res.statusMessage = "URL Not Found!";

    // Shorthand for status (code, message, & header)
    res.writeHead(202, "Good", { 'content-type': 'text/html' });
    res.write("<h1>I'm Working from NodeJS Server");
    // res.end("<h1>I'm Working from NodeJS Server");
});

server.listen(4000, () => {
    console.log('Server is running at: http://localhost:4000...');
});