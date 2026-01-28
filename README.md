# Chai Tea — Brew the Royal Tradition

> A premium "Coming Soon" landing page for a luxury instant chai tea premix brand inspired by royal Indian households.

[![Live Demo](https://img.shields.io/badge/🔗_Live_Demo-Visit_Site-gold?style=for-the-badge)](https://indianchaiculture.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/SumitDutta007/Chai-Culture)

---

## 📋 Assignment Overview

**Project**: "Coming Soon" Landing Page  
**Brand**: Premium Instant Chai Tea Premix  
**Tagline**: "Brew the Royal Tradition"  
**Theme**: Royal elegance inspired by Indian palace culture

---

## ✨ Features Implemented

### ✅ Required Elements
- **Logo** — Chai brand logo with elegant hover animation
- **Tagline & Description** — "Brew the Royal Tradition" with brand story
- **Email Signup** — Functional form with Netlify Forms integration & validation
- **"Launching Soon"** — Interactive "Coming Soon" with gold spotlight effect on hover
- **Social Icons** — Instagram, Facebook, Twitter, LinkedIn links

### 🎨 Additional Features
- **Scroll-Driven Animation** — 206-frame canvas sequence for cinematic experience
- **Loading Screen** — Progress bar with animated chai cup and rising steam
- **Interactive Effects** — Cursor-tracking gold spotlight on main heading
- **Custom Typography** — Trajan Pro, Bonheur Royale, Cinzel fonts
- **Performance Optimized** — GPU acceleration, lazy loading, efficient rendering
- **SEO Optimization** — Meta tags, structured data 

---

## 🎯 Design Choices

**1. Cinematic Scroll Animation**  
Implemented an Apple/Tesla-style frame-by-frame scroll animation using Canvas API to create a premium, immersive experience that tells the brand story through motion. This elevates the landing page beyond static design and captures attention immediately.

**2. Royal Color Palette**  
Deep browns (#3d2817, #0a0603) evoke chai's richness and tradition, gold accents (#c59440, #d4af37) represent royalty and luxury, while cream tones (#f5e6d3) suggest warmth and comfort. Gradients mimic steam rising from a chai cup, creating depth and sophistication.

**3. Typography Hierarchy**  
Trajan Pro (used in Titanic, Lord of the Rings) delivers timeless elegance for headings, Bonheur Royale adds a handcrafted touch for accents, and Cinzel ensures modern readability for body text. This combination balances tradition with contemporary design.

---

## 🛠️ Tech Stack

- **React 19.2** — Modern UI framework
- **GSAP 3.14** — Professional-grade animations
- **Canvas API** — Frame-by-frame rendering
- **Netlify Forms** — Email capture without backend
- **Custom Fonts** — Trajan Pro, Bonheur Royale, Cinzel

---

## 🚀 Quick Start

```bash
# Clone repository
git clone https://github.com/SumitDutta007/Chai-Culture.git
cd Chai-Culture

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

---

## 📱 Responsive Design

✅ **Mobile-First Approach**  
✅ **Fluid Typography** — `clamp()` for scalable text  
✅ **Flexible Layouts** — Flexbox for adaptability  
✅ **Touch-Optimized** — 48px+ tap targets  
✅ **Media Queries** — 768px (tablet), 480px (mobile)

---

## 🌐 Deployment

Deployed on **Netlify** with automatic CI/CD from GitHub.

```bash
# Build
npm run build

# Deploy 'build' folder to Netlify
```

**Configuration**: Pre-configured in `netlify.toml`

---

## 📧 Email Signup

Integrated with **Netlify Forms** — submissions automatically collected in Netlify dashboard. No backend required!

**Features**:
- Email validation (regex)
- Visual error feedback
- Success state animation
- Spam protection (honeypot)

---

## 📂 Project Structure

```
Chai-Culture/
├── public/
│   ├── assets/
│   │   ├── chaiLogo.avif          # Brand logo
│   │   ├── chai_loader.png        # Loader animation
│   │   └── videoFrames/           # 206 animation frames
│   ├── fonts/
│   │   └── TrajanPro              # Custom fonts
│   └── index.html                 # HTML shell
├── src/
│   ├── App.js                     # Main component
│   ├── App.css                    # Styles
│   └── index.js                   # Entry point
├── netlify.toml                   # Deployment config
└── package.json                   # Dependencies
```

---

## 🎨 Design System

### Colors
```css
--deep-black: #0a0603
--dark-brown: #1a1410
--warm-brown: #3d2817
--royal-gold: #c59440
--light-gold: #d4af37
--cream: #f5e6d3
```

### Typography
- **Headings**: Trajan Pro (400, bold)
- **Accents**: Bonheur Royale (cursive)
- **Body**: Cinzel (400-900)

---

## 📝 License

© 2026 Chai Tea. All rights reserved.

---

## 👨‍💻 Developer

**Sumit Dutta**  
[GitHub](https://github.com/SumitDutta007) • [LinkedIn](https://www.linkedin.com/in/sumit-dutta007/)

---

**Made with tradition 🍵 served with pride**
