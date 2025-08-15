const express = require('express');
const path = require('path');
const app = express();
const PORT = 3003;


app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.send('<h1>Welcome to My Static Server!</h1><p>Go to <a href="/your-profile">Your Profile</a></p>');
});


app.get('/your-profile', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'profile.html'));
});

app.listen(PORT, () => {
  console.log(`Serve_Static_Files.js listening at http://localhost:${PORT}`);
  console.log(`Open http://localhost:${PORT}/ and http://localhost:${PORT}/your-profile`);
});