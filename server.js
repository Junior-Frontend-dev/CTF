// server.js
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();
app.use(cookieParser());

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

app.use(express.static(PUBLIC));

// helper route: set admin cookie (for dev testing, remove in prod)
app.get('/set-admin-cookie', (req, res) => {
  res.cookie('role', 'admin', { httpOnly: false, maxAge: 3600 * 1000 });
  res.send('<p>Cookie role=admin has been set. <a href="/admin.html">Go to admin</a></p>');
});

// helper route: clear cookie
app.get('/clear-cookie', (req, res) => {
  res.clearCookie('role');
  res.send('<p>Cookie cleared. <a href="/">Home</a></p>');
});

app.listen(PORT, () => {
  console.log(`CTF app running at http://localhost:${PORT}`);
});