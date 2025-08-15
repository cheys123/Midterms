const http = require('http'); // <-- Idagdag ito sa taas

const server = http.createServer((req, res) => {
  if (req.url === '/profile') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Name: [Your Name]\nCourse: [Your Course]\nSection: [Your Section]\n');
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from Server.js using the built-in Node HTTP module!\n');
  }
});

server.listen(3000, () => {
  console.log('Server.js listening at http://localhost:3000');
});