const http = require('http');
const PORT = 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from Server2.js using the built-in Node HTTP module!\n');
});

server.listen(PORT, () => {
  console.log(`Server2.js listening at http://localhost:${PORT}`);
});