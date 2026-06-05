-- SQLite Database Schema for local clothing brand (UMKM)

-- Table for clothing products
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    category TEXT DEFAULT 'Kustom',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table for customer testimonials
CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    rating INTEGER CHECK(rating >= 1 AND rating <= 5),
    review_text TEXT NOT NULL,
    profile_pic TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
