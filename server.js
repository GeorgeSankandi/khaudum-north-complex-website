// server.js

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set the view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));
// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// --- Core Site Routes ---
app.get('/', (req, res) => res.render('index', { title: 'Home' }));
app.get('/about', (req, res) => res.render('about', { title: 'About Us' }));
app.get('/projects', (req, res) => res.render('projects', { title: 'Projects & Programs' }));
app.get('/news', (req, res) => res.render('news', { title: 'News & Updates' }));
app.get('/gallery', (req, res) => res.render('gallery', { title: 'Gallery' }));
app.get('/donate', (req, res) => res.render('donate', { title: 'Donate & Support' }));
app.get('/contact', (req, res) => res.render('contact', { title: 'Contact Us' }));

// --- FORM HANDLING (Simulated Backend) ---
app.post('/contact-submit', (req, res) => {
    console.log('New Contact Form Submission:');
    console.log(req.body);
    // In a real app, you might redirect to a 'thank you' page
    res.redirect('/contact?submitted=true');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});