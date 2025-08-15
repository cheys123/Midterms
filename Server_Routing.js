const express = require('express');
const app = express();
const PORT = 3002;

app.get('/', (req, res) => {
  res.send(`
    <h1>Home</h1>
    <p>This is the Home route served by Server_Routing.js</p>
    <ul>
      <li><a href="/about">/about</a></li>
      <li><a href="/contact">/contact</a></li>
      <li><a href="/your-profile">/your-profile (NEW)</a></li>
    </ul>
  `);
});

app.get('/about', (req, res) => {
  res.send('<h1>About</h1><p>About this midterm routing demo.</p>');
});

app.get('/contact', (req, res) => {
  res.send('<h1>Contact</h1><p>Email: you@example.com</p>');
});

// ...existing code...
app.get('/your-profile', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Your Profile</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          .card { max-width: 720px; padding: 24px; border: 1px solid #ddd; border-radius: 16px; background: #f9f9f9; }
          h1 { margin-top: 0; }
          .grid { display: grid; grid-template-columns: 140px 1fr; gap: 12px; }
          .label { font-weight: bold; color: #555; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>My Profile</h1>
          <div class="grid">
            <div class="label">Name</div><div>Cheyanby Nygel Guiao A.</div>
            <div class="label">Course/Section</div><div>BSIT 2A</div>
            <div class="label">Location</div><div>Angeles City, PH</div>
            <div class="label">Interests</div><div>Coding, Design, Music</div>
            <div class="label">About Me</div><div>Aspiring Frontend & Backend Developer with a passion for creative and functional web design.</div>
          </div>
        </div>
      </body>
    </html>
  `);
});
// ...existing code...

app.listen(PORT, () => {
  console.log(`Server_Routing.js listening at http://localhost:${PORT}`);
});