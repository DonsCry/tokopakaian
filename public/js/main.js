document.addEventListener('DOMContentLoaded', () => {
  // Config: WA Phone Number (Ganti dengan nomor WA UMKM asli, format internasional tanpa '+' atau '0' di depan)
  const WHATSAPP_PHONE = '628123456789';

  // --- 1. Header Scroll Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scroll-shadow');
    } else {
      header.classList.remove('scroll-shadow');
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Ubah ikon menu hamburger (menggunakan Lucide icons)
      const icon = hamburger.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'lucide-x';
      } else {
        icon.className = 'lucide-menu';
      }
    });
  }

  // --- 3. Smooth Scroll and Close Mobile Menu ---
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Tutup menu mobile jika aktif
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.className = 'lucide-menu';
      }

      // Scroll ke target section
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const headerOffset = 80; // Sesuaikan dengan tinggi header
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- 4. WhatsApp Order Integration ---
  const buyButtons = document.querySelectorAll('.btn-whatsapp-order');
  buyButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      const productName = button.getAttribute('data-product-name');
      const productPrice = button.getAttribute('data-product-price');
      const productCategory = button.getAttribute('data-product-category');

      // Format template teks WhatsApp
      const text = `Halo Krafla, saya tertarik untuk memesan produk berikut:

- *Nama Produk*: ${productName}
- *Kategori*: ${productCategory}
- *Harga*: Rp ${parseFloat(productPrice).toLocaleString('id-ID')}

Mohon panduan untuk proses pembayaran dan kustomisasi ukuran baju ini. Terima kasih!`;

      // Buat WhatsApp API Link
      const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
      
      // Buka link di tab baru
      window.open(waUrl, '_blank');
    });
  });
});
