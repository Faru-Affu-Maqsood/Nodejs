import http from 'http';

const hostname = 'localhost';
const port = 3000;

const server = http.createServer((req, res) => {
  //   console.log(req.url);
  if (req.url === '/') {
    res.writeHead(200, 'OK', { 'Content-Type': 'text/html' });
    res.write('<h1>Welcome to the Home Page</h1>');
    res.write("<a href='/about'>About</a><br>");
    res.write("<a href='/contact'>Contact</a>");
    res.end();
  } else if (req.url === '/about') {
    res.writeHead(200, 'OK', { 'Content-Type': 'text/html' });
    res.write('<h1>Welcome to the About Page</h1>');
    res.write("<a href='/'>Home</a><br>");
    res.write("<a href='/contact'>Contact</a>");
    res.end();
  } else if (req.url === '/contact') {
    res.writeHead(200, 'OK', { 'Content-Type': 'text/html' });
    res.write('<h1>Welcome to the Contact Page</h1>');
    res.write("<a href='/'>Home</a><br>");
    res.write("<a href='/about'>About</a>");
    res.end();
  } else {
    res.writeHead(404, 'Not Found', { 'Content-Type': 'text/html' });
    res.write('<h1>404 Page Not Found</h1>');
    res.write("<a href='/'>Home</a><br>");
    res.write("<a href='/about'>About</a><br>");
    res.write("<a href='/contact'>Contact</a>");
    res.end();
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
