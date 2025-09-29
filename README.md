🎮 ZezzyCraft Minecraft Server Website

Website modern dan responsif untuk Minecraft server dengan desain yang elegan dan fitur lengkap. Dibuat dengan HTML, CSS, dan JavaScript murni.

https://img.shields.io/badge/ZezzyCraft-Minecraft_Server-brightgreen https://img.shields.io/badge/Responsive-Yes-success https://img.shields.io/badge/Design-Modern-blueviolet

✨ Fitur Utama

· 🎯 Fully Responsive - Optimal di semua device (Desktop, Tablet, Mobile)
· ⚡ Real-time Server Status - Cek status server menggunakan API mcstatus.io
· 🛒 Dynamic Store System - Sistem toko dengan payment gateway yang dapat dikonfigurasi
· 🎨 Modern Animations - Smooth scrolling, hover effects, dan micro-interactions
· 📱 Mobile-First Design - Optimized untuk pengguna mobile
· 🔧 Easy Configuration - Semua setting terpusat di config.js
· 💫 Glassmorphism UI - Desain modern dengan efek kaca dan gradient

🗂️ Struktur File

```
minecraft-website/
├── 📄 index.html          # Landing Page / Home
├── 📄 store.html          # Halaman Store dengan Payment Gateway
├── 📄 info.html           # Informasi Server & Rules
├── 📄 events.html         # Event & Kompetisi
├── 📄 contact.html        # Kontak & Support
├── 🎨 globals.css         # Global Stylesheet
├── ⚙️ config.js           # Konfigurasi Terpusat
├── 🧠 logic.js            # JavaScript Logic
└── 📁 assets/             # Folder untuk assets
    ├── images/
    ├── icons/
    └── particles.json
```

🚀 Quick Start

1. 📥 Download & Setup

```bash
# Clone repository atau download ZIP
git clone https://github.com/zezzy4rever/minecraft-website.git
cd minecraft-website

# Atau cukup extract ZIP file ke folder yang diinginkan
```

2. ⚙️ Konfigurasi Website

Edit file config.js untuk menyesuaikan dengan server Anda:

```javascript
// config.js
const CONFIG = {
    SERVER: {
        NAME: "NamaServerAnda",
        IP: "play.namaserveranda.net",
        PORT: "25565",
        VERSION: "1.20.1",
        // ... sesuaikan dengan server Anda
    },
    
    PAYMENT: {
        WHATSAPP: {
            enabled: true,
            phone: "+6281234567890",
            // ... konfigurasi WhatsApp
        },
        // ... pilih payment gateway yang diinginkan
    },
    
    // ... konfigurasi lainnya
};
```

3. 🌐 Deploy Website

Pilih salah satu metode deploy di bawah:

📦 Metode Deploy

🆓 Option 1: Netlify (Gratis & Recommended)

1. Buat akun di Netlify
2. Drag & drop folder website ke area deploy Netlify
3. Atau connect GitHub repository untuk auto-deploy
4. Website langsung live! 🎉

```bash
# Atau deploy via Netlify CLI
npm install -g netlify-cli
netlify deploy
```

🆓 Option 2: Vercel (Gratis)

1. Buat akun di Vercel
2. Import project dari GitHub atau upload folder
3. Deploy dengan satu klik
4. Dapatkan domain gratis.vercel.app

```bash
# Deploy via Vercel CLI
npm install -g vercel
vercel
```

🆓 Option 3: GitHub Pages (Gratis)

1. Upload files ke GitHub repository
2. Pergi ke Settings > Pages
3. Pilih branch main dan folder / (root)
4. Save dan tunggu beberapa menit

```bash
# Contoh push ke GitHub
git init
git add .
git commit -m "Deploy Minecraft Website"
git branch -M main
git remote add origin https://github.com/username/repository.git
git push -u origin main
```

💰 Option 4: Shared Hosting (Berbayar)

1. Upload semua files ke hosting via FTP/cPanel
2. Pastikan file structure tetap sama
3. Test website di domain Anda

🔧 Konfigurasi Lengkap

🌐 Server Configuration

```javascript
// Di config.js - Sesuaikan dengan server Anda
SERVER: {
    NAME: "ZezzyCraft Network",
    IP: "play.zezzycraft.net",
    PORT: "25565",
    VERSION: "1.20.1",
    DESCRIPTION: "The ultimate Minecraft survival experience",
    
    SPECS: {
        RAM: "16GB DDR4",
        CPU: "Intel Xeon E5-2680", 
        LOCATION: "Singapore",
        UPTIME: "99.9%"
    }
}
```

💳 Payment Gateway Setup

Pilih salah satu payment method:

📱 WhatsApp Payment

```javascript
WHATSAPP: {
    enabled: true,
    phone: "+6281234567890",
    message: "Halo, saya ingin membeli {package} seharga ${price}",
    instructions: "Kami akan membalas pesan Anda dalam 5 menit"
}
```

🤖 Telegram Bot

```javascript
TELEGRAM_BOT: {
    enabled: false,
    bot_username: "@YourMinecraftBot",
    start_command: "/start",
    instructions: "Gunakan bot Telegram kami untuk pembayaran otomatis"
}
```

📧 Email Payment

```javascript
EMAIL: {
    enabled: false, 
    email: "payment@yourserver.net",
    subject: "Pembelian {package} - {username}",
    instructions: "Kirim email dengan detail pembelian Anda"
}
```

🛒 Store Configuration

```javascript
STORE: {
    RANK_PACKAGES: [
        {
            id: "vip",
            name: "VIP Rank", 
            price: 5.99,
            featured: false,
            features: [
                "VIP Prefix in-game",
                "Access to /fly command",
                // ... tambahkan fitur lainnya
            ]
        }
        // ... tambahkan package lainnya
    ]
}
```

🎨 Customization

Warna Theme

Edit di config.js bagian THEME:

```javascript
THEME: {
    COLORS: {
        PRIMARY: "#6a11cb",
        SECONDARY: "#2575fc",
        ACCENT: "#00ff88",
        DARK: "#1a1a2e"
    }
}
```

Konten & Teks

Semua teks dapat disesuaikan di config.js bagian TEXT:

```javascript
TEXT: {
    HERO: {
        TITLE: "Welcome to <span class='highlight'>Server Anda</span>",
        DESCRIPTION: "Deskripsi server Anda yang menarik...",
    }
}
```

🌟 Fitur Advanced

🔌 Real-time Server Status

Website secara otomatis mengecek status server setiap 30 detik menggunakan API mcstatus.io.

📱 Progressive Web App

Website sudah optimized untuk mobile dengan touch-friendly interface.

🎯 SEO Optimized

Struktur HTML yang clean dan semantic untuk SEO yang baik.

⚡ Performance

· Minimal dependencies
· Optimized images dan assets
· Fast loading time

🐛 Troubleshooting

❌ Server Status Tidak Muncul

· Pastikan IP server benar di config.js
· Cek koneksi internet
· Server mungkin sedang offline

❌ Payment Gateway Tidak Bekerja

· Pastikan salah satu payment method enabled: true
· Cek nomor WhatsApp/Telegram/Email sudah benar
· Test di device yang berbeda

❌ Layout Rusak di Mobile

· Clear cache browser
· Pastikan viewport meta tag ada
· Test di browser mobile yang updated

❌ Form Tidak Bisa Submit

· Pastikan semua field required terisi
· Cek console untuk error JavaScript
· Test di browser yang berbeda

📞 Support

Jika mengalami masalah:

1. Cek Troubleshooting di atas
2. Buka Issue di GitHub repository
3. Contact Developer: essentsr@gmail.com

🛡️ License

Website ini dibuat oleh Zezzy4Rever dan dapat digunakan secara gratis untuk Komunitas server Minecraft.

🌟 Credits

Created with ❤️ by Zezzy4Rever

---

<div align="center">

⭐ Don't forget to star this repository if you find it helpful!

https://img.shields.io/github/stars/zezzy4rever/minecraft-website?style=social
https://img.shields.io/github/forks/zezzy4rever/minecraft-website?style=social

</div>

🚀 Quick Deploy Links

https://www.netlify.com/img/deploy/button.svg
https://vercel.com/button

---

Happy Gaming! 🎮