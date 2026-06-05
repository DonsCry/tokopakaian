const express = require('express');
const path = require('path');
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up EJS view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, JS, Images)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Main Landing Page Route
app.get('/', async (req, res) => {
  try {
    // Fetch products from database
    const products = await db.all('SELECT * FROM products ORDER BY id ASC');
    
    // Fetch testimonials from database
    const testimonials = await db.all('SELECT * FROM testimonials ORDER BY id ASC');

    // Render index page with dynamic data
    res.render('index', { 
      products, 
      testimonials,
      brandName: 'KRAFLA',
      tagline: 'Ekspresikan Jati Dirimu Lewat Pakaian Kustom Terbaik'
    });
  } catch (error) {
    console.error('Database query error:', error);
    res.status(500).send('Internal Server Error. Silakan coba beberapa saat lagi.');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
