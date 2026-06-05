const fs = require('fs');
const path = require('path');
const db = require('../config/database');

const schemaPath = path.join(__dirname, 'schema.sql');

async function seedDatabase() {
  try {
    console.log('Reading database schema...');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log('Executing schema to create tables...');
    // Split the schema by semicolon and execute queries
    const statements = schemaSql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const stmt of statements) {
      await db.run(stmt);
    }
    console.log('Tables created successfully.');

    // Clear existing data (optional, for clean re-seeding)
    await db.run('DELETE FROM products');
    await db.run('DELETE FROM testimonials');
    await db.run('DELETE FROM sqlite_sequence WHERE name IN ("products", "testimonials")');

    console.log('Seeding products data...');
    const products = [
      {
        name: 'Aetheria Linen Shirt',
        price: 189000,
        description: 'Kemeja linen organik premium dengan cutting loose-fit modern. Sejuk, lembut, dan sempurna untuk gaya kasual minimalis sehari-hari.',
        image_url: '/images/product_linen.png',
        category: 'Kemeja'
      },
      {
        name: 'Oversized Embroidery Tee',
        price: 129000,
        description: 'Kaos oversize dari katun heavy-weight 24s premium dengan detail bordir garis minimalis estetik buatan tangan di bagian dada.',
        image_url: '/images/product_tshirt.png',
        category: 'Kaos'
      },
      {
        name: 'Hand-Painted Denim Jacket',
        price: 349000,
        description: 'Jaket denim washed vintage dengan lukisan cat tekstil tahan lama bermotif botanical minimalis yang eksklusif dilukis di bagian punggung.',
        image_url: '/images/product_jacket.png',
        category: 'Outerwear'
      },
      {
        name: 'Sand Tailored Chino',
        price: 199000,
        description: 'Celana chino dengan potongan kustom pas di badan. Dibuat menggunakan bahan katun twill stretch berkualitas tinggi yang fleksibel.',
        image_url: '/images/product_chino.png',
        category: 'Celana'
      }
    ];

    for (const prod of products) {
      await db.run(
        `INSERT INTO products (name, price, description, image_url, category) 
         VALUES (?, ?, ?, ?, ?)`,
        [prod.name, prod.price, prod.description, prod.image_url, prod.category]
      );
    }
    console.log('Products seeded successfully.');

    console.log('Seeding testimonials data...');
    const testimonials = [
      {
        customer_name: 'Ahmad Rizky',
        rating: 5,
        review_text: 'Jahitan kemeja linen-nya rapi sekali, bahannya sangat dingin dipakai siang hari. Pasti order lagi untuk warna lain!',
        profile_pic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&fit=crop&q=80'
      },
      {
        customer_name: 'Sarah Amanda',
        rating: 5,
        review_text: 'Jaket denim lukisnya luar biasa! Detail lukisannya rapi dan bahannya tebal tapi tidak kaku. Cocok banget buat outfit OOTD saya.',
        profile_pic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&fit=crop&q=80'
      },
      {
        customer_name: 'Bimo Wicaksono',
        rating: 5,
        review_text: 'Kaos oversize-nya tebal dan bordirannya sangat rapi. Customer service juga ramah sekali saat konsultasi ukuran kustom.',
        profile_pic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&fit=crop&q=80'
      }
    ];

    for (const test of testimonials) {
      await db.run(
        `INSERT INTO testimonials (customer_name, rating, review_text, profile_pic) 
         VALUES (?, ?, ?, ?)`,
        [test.customer_name, test.rating, test.review_text, test.profile_pic]
      );
    }
    console.log('Testimonials seeded successfully.');
    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await db.close();
  }
}

seedDatabase();
