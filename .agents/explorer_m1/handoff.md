# Handoff Report — Explorer M1: Core Structure & Homepage

**Type**: Hard Handoff  
**Date**: 2026-06-13T13:50:22+08:00  
**From**: Explorer M1  
**To**: Implementer M1  

---

## 1. Observation

### Source Documents Analyzed
- `c:\Users\maulz\Desktop\ME\.agents\original_prompt.md` — Full user requirements (70 lines)
- `c:\Users\maulz\Desktop\ME\PROJECT.md` — Architecture, code layout, milestones, interface contracts (81 lines)
- Workspace state: Empty (only `.agents/` dir and `PROJECT.md` exist)

### Key Constraints from Requirements
- Pure HTML5 + CSS3 + JS (ES6+), no frameworks, no build tools
- Dark mode primary theme
- Google Fonts: Inter (body) + Space Grotesk (headings)
- Breakpoints: 360px, 768px, 1440px
- Section IDs: `#hero`, `#about`, `#services`, `#portfolio`, `#blog`, `#contact`, `nav`
- SPA-style single page with smooth scroll
- Default language: Bahasa Indonesia
- All translatable elements need `data-i18n` attributes (for M4)
- Must run with a simple HTTP server

---

## 2. Logic Chain

### M1 Scope Derivation
From PROJECT.md milestone table (line 40):
> M1: "HTML skeleton (all sections), hero section, navigation bar, about section, dark theme CSS, Google Fonts, responsive grid foundation"

This means:
1. **index.html** — Full skeleton with ALL 6 sections, but only hero + about get real content
2. **css/style.css** — Complete dark theme, responsive grid, nav/hero/about styling
3. **js/main.js** — Smooth scroll, hamburger menu, scroll reveal setup

Sections `#services`, `#portfolio`, `#blog`, `#contact` get **placeholder structure only** (heading + empty container) — they'll be populated in M2/M3.

---

## 3. Detailed Implementation Plan

### 3.1 File Structure to Create

```
c:\Users\maulz\Desktop\ME\
├── index.html              # Main SPA page
├── css/
│   └── style.css           # Dark theme + responsive + animations
├── js/
│   └── main.js             # Nav, scroll, hamburger, scroll-reveal
└── assets/
    └── images/             # Empty directory (placeholder for future)
```

> **Note**: `js/i18n.js`, `js/contact.js`, `js/portfolio.js` are NOT part of M1. They come in M2–M4.

---

### 3.2 CSS Design System — Exact Values

#### Color Palette (CSS Custom Properties)

```css
:root {
  /* Backgrounds */
  --bg-primary: #0a0a0f;       /* Deepest dark — body background */
  --bg-secondary: #111827;     /* Card/section backgrounds */
  --bg-tertiary: #1a1a2e;      /* Elevated surfaces, nav background */
  --bg-card: #16213e;          /* Card hover / highlights */

  /* Accent Colors */
  --accent-blue: #4f46e5;      /* Primary accent — indigo-600 */
  --accent-purple: #7c3aed;    /* Secondary accent — violet-600 */
  --accent-gradient: linear-gradient(135deg, #4f46e5, #7c3aed); /* Blue→Purple */
  --accent-green: #10b981;     /* CTA buttons — emerald-500 */
  --accent-green-hover: #059669; /* CTA hover — emerald-600 */

  /* Text Colors */
  --text-primary: #f1f5f9;     /* Main text — slate-100 */
  --text-secondary: #94a3b8;   /* Muted text — slate-400 */
  --text-tertiary: #64748b;    /* Very muted — slate-500 */

  /* Borders & Misc */
  --border-color: #1e293b;     /* Subtle borders — slate-800 */
  --glow-blue: rgba(79, 70, 229, 0.3);   /* Glow effects */
  --glow-purple: rgba(124, 58, 237, 0.3); /* Glow effects */

  /* Spacing Scale (8px base) */
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
  --space-4xl: 6rem;     /* 96px */

  /* Section vertical padding */
  --section-py: var(--space-4xl);  /* 96px top/bottom for each section */

  /* Border Radius */
  --radius-sm: 0.375rem;  /* 6px */
  --radius-md: 0.5rem;    /* 8px */
  --radius-lg: 0.75rem;   /* 12px */
  --radius-xl: 1rem;      /* 16px */
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 500ms ease;

  /* Typography */
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --font-heading: 'Space Grotesk', 'Inter', sans-serif;

  /* Font Sizes (fluid where appropriate) */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
  --text-5xl: 3rem;       /* 48px */
  --text-6xl: 3.75rem;    /* 60px */

  /* Container */
  --container-max: 1200px;
  --container-padding: var(--space-md);

  /* Nav */
  --nav-height: 72px;
}
```

#### Google Fonts Import
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
```

---

### 3.3 index.html — Complete Structure

#### DOCTYPE & Head

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Maula Herga Nusantara — Profesional IT Muda dari Kalimantan. Jasa Jaringan, Desain Grafis, dan Konten Kreator.">
  <meta name="keywords" content="IT Services, Jaringan, MikroTik, Desain Grafis, Kalimantan, Portfolio">
  <meta name="author" content="Maula Herga Nusantara">
  <title>Maula Herga Nusantara — IT Professional & Creative</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="css/style.css">
</head>
```

#### Navigation Bar

```html
<body>
  <!-- Navigation -->
  <nav id="nav" class="navbar">
    <div class="container nav-container">
      <a href="#hero" class="nav-logo">
        <span class="logo-text">MH</span>
        <span class="logo-full" data-i18n="nav_brand">Maula Herga</span>
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
      <ul class="nav-menu" id="nav-menu">
        <li><a href="#hero" class="nav-link active" data-i18n="nav_home">Beranda</a></li>
        <li><a href="#about" class="nav-link" data-i18n="nav_about">Tentang</a></li>
        <li><a href="#services" class="nav-link" data-i18n="nav_services">Layanan</a></li>
        <li><a href="#portfolio" class="nav-link" data-i18n="nav_portfolio">Portfolio</a></li>
        <li><a href="#blog" class="nav-link" data-i18n="nav_blog">Blog</a></li>
        <li><a href="#contact" class="nav-link nav-link--cta" data-i18n="nav_contact">Hubungi Saya</a></li>
      </ul>
    </div>
  </nav>
```

**Navigation items (6 total)**:
| Label (ID) | Label (EN) | href |
|---|---|---|
| Beranda | Home | `#hero` |
| Tentang | About | `#about` |
| Layanan | Services | `#services` |
| Portfolio | Portfolio | `#portfolio` |
| Blog | Blog | `#blog` |
| Hubungi Saya | Contact Me | `#contact` |

#### Hero Section (`#hero`)

```html
  <!-- Hero Section -->
  <section id="hero" class="hero">
    <div class="container hero-container">
      <div class="hero-content">
        <p class="hero-greeting" data-i18n="hero_greeting">
          Halo, saya
        </p>
        <h1 class="hero-title" data-i18n="hero_title">
          Maula Herga<br><span class="text-gradient">Nusantara</span>
        </h1>
        <p class="hero-subtitle" data-i18n="hero_subtitle">
          Profesional IT Muda dari Kalimantan — Membangun Jaringan, Mendesain Brand, dan Menciptakan Konten Digital.
        </p>
        <div class="hero-cta">
          <a href="#services" class="btn btn-primary" data-i18n="hero_cta_services">
            Lihat Layanan Saya
          </a>
          <a href="#contact" class="btn btn-outline" data-i18n="hero_cta_contact">
            Hubungi Saya
          </a>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-number" data-i18n="hero_stat1_number">16</span>
            <span class="stat-label" data-i18n="hero_stat1_label">Tahun & Terus Berkembang</span>
          </div>
          <div class="stat-item">
            <span class="stat-number" data-i18n="hero_stat2_number">SMK TJKT</span>
            <span class="stat-label" data-i18n="hero_stat2_label">Axioo Class Program</span>
          </div>
          <div class="stat-item">
            <span class="stat-number" data-i18n="hero_stat3_number">3+</span>
            <span class="stat-label" data-i18n="hero_stat3_label">Bidang Keahlian</span>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <!-- Abstract tech visual / decorative SVG element -->
        <div class="hero-graphic">
          <div class="glow-orb glow-orb--blue"></div>
          <div class="glow-orb glow-orb--purple"></div>
          <svg class="hero-icon-grid" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="200" cy="200" r="80" stroke="var(--accent-blue)" stroke-width="1" opacity="0.3"/>
            <circle cx="200" cy="200" r="140" stroke="var(--accent-purple)" stroke-width="1" opacity="0.2"/>
            <circle cx="200" cy="200" r="195" stroke="var(--accent-blue)" stroke-width="0.5" opacity="0.1"/>
            <circle cx="200" cy="120" r="6" fill="var(--accent-blue)" opacity="0.8"/>
            <circle cx="280" cy="200" r="6" fill="var(--accent-purple)" opacity="0.8"/>
            <circle cx="200" cy="280" r="6" fill="var(--accent-green)" opacity="0.8"/>
            <circle cx="120" cy="200" r="6" fill="var(--accent-blue)" opacity="0.8"/>
            <circle cx="255" cy="145" r="4" fill="var(--text-secondary)" opacity="0.5"/>
            <circle cx="255" cy="255" r="4" fill="var(--text-secondary)" opacity="0.5"/>
            <circle cx="145" cy="255" r="4" fill="var(--text-secondary)" opacity="0.5"/>
            <circle cx="145" cy="145" r="4" fill="var(--text-secondary)" opacity="0.5"/>
            <line x1="200" y1="120" x2="280" y2="200" stroke="var(--accent-blue)" stroke-width="0.5" opacity="0.3"/>
            <line x1="280" y1="200" x2="200" y2="280" stroke="var(--accent-purple)" stroke-width="0.5" opacity="0.3"/>
            <line x1="200" y1="280" x2="120" y2="200" stroke="var(--accent-green)" stroke-width="0.5" opacity="0.3"/>
            <line x1="120" y1="200" x2="200" y2="120" stroke="var(--accent-blue)" stroke-width="0.5" opacity="0.3"/>
          </svg>
        </div>
      </div>
    </div>
    <!-- Scroll indicator -->
    <div class="scroll-indicator">
      <div class="scroll-mouse">
        <div class="scroll-wheel"></div>
      </div>
      <span data-i18n="hero_scroll">Scroll ke bawah</span>
    </div>
  </section>
```

#### About Section (`#about`)

```html
  <!-- About Section -->
  <section id="about" class="section about">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag" data-i18n="about_tag">Tentang Saya</span>
        <h2 class="section-title" data-i18n="about_title">Dari Kalimantan untuk Dunia Digital</h2>
      </div>
      <div class="about-grid">
        <div class="about-image reveal">
          <!-- Placeholder for profile photo -->
          <div class="about-photo-placeholder">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="200" height="200" rx="16" fill="var(--bg-secondary)"/>
              <circle cx="100" cy="80" r="35" fill="var(--bg-tertiary)"/>
              <ellipse cx="100" cy="160" rx="55" ry="40" fill="var(--bg-tertiary)"/>
            </svg>
            <span class="photo-label">Foto Profil</span>
          </div>
        </div>
        <div class="about-content reveal">
          <p class="about-text" data-i18n="about_text_1">
            Saya Maula Herga Nusantara, siswa SMK jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT) sekaligus peserta Axioo Class Program dari Kalimantan. Di usia 16 tahun, saya sudah membangun passion yang kuat di dunia IT — mulai dari mengonfigurasi router MikroTik, mengelola jaringan untuk usaha kecil, hingga mendesain identitas visual brand.
          </p>
          <p class="about-text" data-i18n="about_text_2">
            Bagi saya, teknologi bukan sekadar pelajaran di sekolah — ini adalah jalan untuk memberdayakan UMKM lokal di Kalimantan agar bisa bersaing di era digital. Setiap jaringan yang saya pasang, setiap desain yang saya buat, dan setiap konten yang saya produksi adalah langkah nyata menuju visi itu.
          </p>
          <p class="about-text" data-i18n="about_text_3">
            Saat ini saya fokus pada tiga bidang keahlian: Jaringan IT (instalasi & konfigurasi MikroTik, troubleshooting WiFi), Desain Grafis (logo, poster, branding), dan Konten Kreator (tips IT di YouTube & TikTok). Saya percaya bahwa usia bukan batasan — yang penting adalah skill, dedikasi, dan hasil kerja nyata.
          </p>
          <div class="about-highlights">
            <div class="highlight-item reveal" style="transition-delay: 0.1s">
              <div class="highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="6" height="6" rx="1"/>
                  <rect x="16" y="2" width="6" height="6" rx="1"/>
                  <rect x="9" y="16" width="6" height="6" rx="1"/>
                  <line x1="5" y1="8" x2="5" y2="12"/>
                  <line x1="19" y1="8" x2="19" y2="12"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </div>
              <div>
                <h4 data-i18n="about_highlight1_title">Jaringan & IT</h4>
                <p data-i18n="about_highlight1_desc">MikroTik, WiFi, Troubleshooting</p>
              </div>
            </div>
            <div class="highlight-item reveal" style="transition-delay: 0.2s">
              <div class="highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <h4 data-i18n="about_highlight2_title">Desain Grafis</h4>
                <p data-i18n="about_highlight2_desc">Logo, Poster, Branding</p>
              </div>
            </div>
            <div class="highlight-item reveal" style="transition-delay: 0.3s">
              <div class="highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"/>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
              </div>
              <div>
                <h4 data-i18n="about_highlight3_title">Konten Kreator</h4>
                <p data-i18n="about_highlight3_desc">YouTube & TikTok IT Tips</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
```

#### Placeholder Sections (M2–M3 will populate)

```html
  <!-- Services Section (Placeholder — M2) -->
  <section id="services" class="section services">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag" data-i18n="services_tag">Layanan</span>
        <h2 class="section-title" data-i18n="services_title">Apa yang Bisa Saya Bantu?</h2>
        <p class="section-desc" data-i18n="services_desc">Solusi IT dan kreatif untuk kebutuhan bisnis Anda.</p>
      </div>
      <div class="services-grid" id="services-grid">
        <!-- Service cards will be added in M2 -->
      </div>
    </div>
  </section>

  <!-- Portfolio Section (Placeholder — M2) -->
  <section id="portfolio" class="section portfolio">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag" data-i18n="portfolio_tag">Portfolio</span>
        <h2 class="section-title" data-i18n="portfolio_title">Karya & Proyek</h2>
        <p class="section-desc" data-i18n="portfolio_desc">Beberapa proyek yang sudah saya kerjakan.</p>
      </div>
      <div class="portfolio-grid" id="portfolio-grid">
        <!-- Portfolio items rendered by portfolio.js in M2 -->
      </div>
    </div>
  </section>

  <!-- Blog Section (Placeholder — M2) -->
  <section id="blog" class="section blog">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag" data-i18n="blog_tag">Blog & Tips</span>
        <h2 class="section-title" data-i18n="blog_title">Artikel & Tutorial</h2>
        <p class="section-desc" data-i18n="blog_desc">Tips dan tutorial seputar dunia IT.</p>
      </div>
      <div class="blog-grid" id="blog-grid">
        <!-- Blog articles will be added in M2 -->
      </div>
    </div>
  </section>

  <!-- Contact Section (Placeholder — M3) -->
  <section id="contact" class="section contact">
    <div class="container">
      <div class="section-header reveal">
        <span class="section-tag" data-i18n="contact_tag">Kontak</span>
        <h2 class="section-title" data-i18n="contact_title">Mari Bekerja Sama</h2>
        <p class="section-desc" data-i18n="contact_desc">Tertarik dengan layanan saya? Hubungi saya sekarang.</p>
      </div>
      <div class="contact-grid" id="contact-grid">
        <!-- Contact form + info will be added in M3 -->
      </div>
    </div>
  </section>
```

#### Footer

```html
  <!-- Footer -->
  <footer class="footer">
    <div class="container footer-container">
      <div class="footer-brand">
        <span class="logo-text">MH</span>
        <p data-i18n="footer_tagline">Profesional IT Muda dari Kalimantan</p>
      </div>
      <div class="footer-links">
        <a href="#hero" data-i18n="nav_home">Beranda</a>
        <a href="#about" data-i18n="nav_about">Tentang</a>
        <a href="#services" data-i18n="nav_services">Layanan</a>
        <a href="#portfolio" data-i18n="nav_portfolio">Portfolio</a>
        <a href="#blog" data-i18n="nav_blog">Blog</a>
        <a href="#contact" data-i18n="nav_contact">Hubungi Saya</a>
      </div>
      <div class="footer-bottom">
        <p data-i18n="footer_copyright">&copy; 2026 Maula Herga Nusantara. Semua hak dilindungi.</p>
      </div>
    </div>
  </footer>

  <!-- Scripts -->
  <script src="js/main.js"></script>
</body>
</html>
```

---

### 3.4 css/style.css — Complete Strategy

#### File Structure (sections in order)

```
1. Google Fonts @import
2. CSS Reset / Normalize
3. :root custom properties (all vars from section 3.2)
4. Base styles (html, body, *, a, img, etc.)
5. Utility classes (.container, .text-gradient, .btn, .btn-primary, .btn-outline)
6. Section shared styles (.section, .section-header, .section-tag, .section-title, .section-desc)
7. Navigation (.navbar, .nav-container, .nav-logo, .nav-menu, .nav-link, .nav-toggle, scrolled state)
8. Hero section (.hero, .hero-container, .hero-content, .hero-title, .hero-subtitle, .hero-cta, .hero-stats, .hero-visual, .scroll-indicator)
9. About section (.about, .about-grid, .about-image, .about-content, .about-text, .about-highlights, .highlight-item)
10. Placeholder sections (minimal styling for .services, .portfolio, .blog, .contact — just alternating bg)
11. Footer (.footer, .footer-container, .footer-links)
12. Scroll Reveal animation classes (.reveal, .reveal--visible)
13. Keyframe animations (rotate-slow, scroll-bounce)
14. Responsive: @media (max-width: 768px) — tablet
15. Responsive: @media (max-width: 360px) — mobile (extra-small adjustments)
16. Responsive: @media (min-width: 1440px) — large desktop
```

#### Key CSS Rules

**CSS Reset:**
```css
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: var(--nav-height);
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

**Container:**
```css
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}
```

**Text Gradient:**
```css
.text-gradient {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Buttons:**
```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 0.75rem 1.75rem;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--text-base);
  text-decoration: none;
  transition: all var(--transition-base);
  cursor: pointer;
  border: none;
}

.btn-primary {
  background: var(--accent-gradient);
  color: white;
  box-shadow: 0 4px 15px var(--glow-blue);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px var(--glow-blue);
}

.btn-outline {
  background: transparent;
  color: var(--text-primary);
  border: 2px solid var(--border-color);
}
.btn-outline:hover {
  border-color: var(--accent-blue);
  color: var(--accent-blue);
  transform: translateY(-2px);
}
```

**Navigation — Fixed, Glassmorphism on Scroll:**
```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--nav-height);
  z-index: 1000;
  transition: background-color var(--transition-base), box-shadow var(--transition-base);
}

.navbar.scrolled {
  background-color: rgba(10, 10, 15, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 1px 0 var(--border-color);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  text-decoration: none;
  color: var(--text-primary);
}

.logo-text {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 700;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: var(--space-xl);
  align-items: center;
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: var(--text-sm);
  font-weight: 500;
  transition: color var(--transition-fast);
  position: relative;
}

.nav-link:hover,
.nav-link.active {
  color: var(--text-primary);
}

.nav-link--cta {
  background: var(--accent-gradient);
  color: white !important;
  padding: 0.5rem 1.25rem;
  border-radius: var(--radius-full);
}

.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--space-sm);
}

.hamburger-line {
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  transition: all var(--transition-base);
  border-radius: 2px;
}
```

**Hero Section:**
```css
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: var(--nav-height);
  position: relative;
  overflow: hidden;
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: center;
}

.hero-greeting {
  font-size: var(--text-lg);
  color: var(--accent-blue);
  font-weight: 500;
  margin-bottom: var(--space-sm);
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 5vw, var(--text-6xl));
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: var(--space-lg);
}

.hero-subtitle {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 540px;
  margin-bottom: var(--space-xl);
  line-height: 1.7;
}

.hero-cta {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
  margin-bottom: var(--space-3xl);
}

.hero-stats {
  display: flex;
  gap: var(--space-2xl);
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

**Hero Visual:**
```css
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.hero-graphic {
  position: relative;
  width: 100%;
  max-width: 400px;
}

.hero-icon-grid {
  width: 100%;
  height: auto;
  animation: rotate-slow 30s linear infinite;
}

@keyframes rotate-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
}

.glow-orb--blue {
  width: 250px;
  height: 250px;
  background: var(--accent-blue);
  top: 10%;
  left: 10%;
}

.glow-orb--purple {
  width: 200px;
  height: 200px;
  background: var(--accent-purple);
  bottom: 10%;
  right: 10%;
}
```

**Scroll Indicator:**
```css
.scroll-indicator {
  position: absolute;
  bottom: var(--space-xl);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  color: var(--text-tertiary);
  font-size: var(--text-xs);
}

.scroll-mouse {
  width: 24px;
  height: 38px;
  border: 2px solid var(--text-tertiary);
  border-radius: 12px;
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.scroll-wheel {
  width: 3px;
  height: 8px;
  background: var(--text-secondary);
  border-radius: 2px;
  animation: scroll-bounce 2s ease-in-out infinite;
}

@keyframes scroll-bounce {
  0%, 100% { transform: translateY(0); opacity: 1; }
  50% { transform: translateY(8px); opacity: 0.3; }
}
```

**About Section:**
```css
.about {
  background: var(--bg-secondary);
}

.about-grid {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: var(--space-3xl);
  align-items: start;
}

.about-photo-placeholder {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-xl);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
}

.photo-label {
  color: var(--text-tertiary);
  font-size: var(--text-sm);
  margin-top: var(--space-sm);
}

.about-text {
  color: var(--text-secondary);
  font-size: var(--text-base);
  line-height: 1.8;
  margin-bottom: var(--space-md);
}

.about-highlights {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
  margin-top: var(--space-xl);
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  transition: all var(--transition-base);
}

.highlight-item:hover {
  border-color: var(--accent-blue);
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.3);
}

.highlight-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background: rgba(79, 70, 229, 0.1);
}

.highlight-item h4 {
  font-family: var(--font-heading);
  font-size: var(--text-base);
  font-weight: 600;
  margin-bottom: var(--space-xs);
}

.highlight-item p {
  font-size: var(--text-sm);
  color: var(--text-tertiary);
}
```

**Section Shared Styles:**
```css
.section {
  padding: var(--section-py) 0;
}

.section-header {
  text-align: center;
  margin-bottom: var(--space-3xl);
}

.section-tag {
  display: inline-block;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-blue);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: var(--space-sm);
}

.section-title {
  font-family: var(--font-heading);
  font-size: clamp(1.75rem, 3vw, var(--text-4xl));
  font-weight: 700;
  margin-bottom: var(--space-md);
}

.section-desc {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}
```

**Alternating Section Backgrounds:**
```css
.services { background: var(--bg-primary); }
.portfolio { background: var(--bg-secondary); }
.blog { background: var(--bg-primary); }
.contact { background: var(--bg-secondary); }
```

**Scroll Reveal:**
```css
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.reveal--visible {
  opacity: 1;
  transform: translateY(0);
}
```

**Footer:**
```css
.footer {
  padding: var(--space-3xl) 0 var(--space-xl);
  border-top: 1px solid var(--border-color);
}

.footer-container {
  text-align: center;
}

.footer-brand .logo-text {
  font-size: var(--text-2xl);
}

.footer-brand p {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  margin-top: var(--space-sm);
}

.footer-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-lg);
  margin: var(--space-lg) 0;
}

.footer-links a {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: var(--text-sm);
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: var(--text-primary);
}

.footer-bottom {
  color: var(--text-tertiary);
  font-size: var(--text-xs);
  margin-top: var(--space-xl);
}
```

#### Responsive Breakpoints

**Tablet (max-width: 768px):**
```css
@media (max-width: 768px) {
  :root {
    --section-py: var(--space-3xl);
    --container-padding: var(--space-lg);
  }

  .nav-toggle { display: flex; }

  .nav-menu {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    right: 0;
    background: var(--bg-tertiary);
    flex-direction: column;
    padding: var(--space-xl);
    gap: var(--space-lg);
    transform: translateY(-100%);
    opacity: 0;
    transition: all var(--transition-base);
    pointer-events: none;
    border-bottom: 1px solid var(--border-color);
  }

  .nav-menu.active {
    transform: translateY(0);
    opacity: 1;
    pointer-events: all;
  }

  .nav-toggle.active .hamburger-line:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  .nav-toggle.active .hamburger-line:nth-child(2) {
    opacity: 0;
  }
  .nav-toggle.active .hamburger-line:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }

  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-subtitle { margin-left: auto; margin-right: auto; }
  .hero-cta { justify-content: center; }
  .hero-stats { justify-content: center; }
  .hero-visual { display: none; }

  .about-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .about-photo-placeholder {
    max-width: 200px;
    margin: 0 auto;
  }

  .about-highlights { grid-template-columns: 1fr; }

  .footer-links {
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
  }
}
```

**Small Mobile (max-width: 360px):**
```css
@media (max-width: 360px) {
  .hero-title { font-size: 2rem; }
  .hero-stats { flex-direction: column; gap: var(--space-md); }
  .btn { width: 100%; justify-content: center; }
}
```

**Large Desktop (min-width: 1440px):**
```css
@media (min-width: 1440px) {
  :root { --container-padding: var(--space-xl); }
  .container { max-width: 1320px; }
}
```

---

### 3.5 js/main.js — Complete Strategy

```javascript
/**
 * main.js — Navigation, Smooth Scroll, Hamburger Menu, Scroll Reveal
 * Milestone 1: Core Structure & Homepage
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSmoothScroll();
  initScrollReveal();
  initNavScrollEffect();
});

/**
 * 1. HAMBURGER MENU TOGGLE
 */
function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on nav link click
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/**
 * 2. SMOOTH SCROLL + ACTIVE NAV TRACKING
 */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === '#' + sectionId) {
            item.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });
}

/**
 * 3. SCROLL REVEAL via Intersection Observer
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 4. NAVBAR SCROLL EFFECT (glassmorphism on scroll)
 */
function initNavScrollEffect() {
  const navbar = document.getElementById('nav');
  if (!navbar) return;

  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}
```

---

### 3.6 Text Content Summary

#### Hero Section Text (Bahasa Indonesia)

| Element | Text |
|---|---|
| `hero_greeting` | `Halo, saya` |
| `hero_title` | `Maula Herga` + `Nusantara` (gradient) |
| `hero_subtitle` | `Profesional IT Muda dari Kalimantan — Membangun Jaringan, Mendesain Brand, dan Menciptakan Konten Digital.` |
| `hero_cta_services` | `Lihat Layanan Saya` |
| `hero_cta_contact` | `Hubungi Saya` |
| `hero_stat1` | `16` / `Tahun & Terus Berkembang` |
| `hero_stat2` | `SMK TJKT` / `Axioo Class Program` |
| `hero_stat3` | `3+` / `Bidang Keahlian` |

#### About Section Text (Bahasa Indonesia)

| Element | Text |
|---|---|
| `about_tag` | `Tentang Saya` |
| `about_title` | `Dari Kalimantan untuk Dunia Digital` |
| `about_text_1` | Saya Maula Herga Nusantara, siswa SMK jurusan TJKT sekaligus peserta Axioo Class Program dari Kalimantan. Di usia 16 tahun, saya sudah membangun passion yang kuat di dunia IT — mulai dari mengonfigurasi router MikroTik, mengelola jaringan untuk usaha kecil, hingga mendesain identitas visual brand. |
| `about_text_2` | Bagi saya, teknologi bukan sekadar pelajaran di sekolah — ini adalah jalan untuk memberdayakan UMKM lokal di Kalimantan agar bisa bersaing di era digital. Setiap jaringan yang saya pasang, setiap desain yang saya buat, dan setiap konten yang saya produksi adalah langkah nyata menuju visi itu. |
| `about_text_3` | Saat ini saya fokus pada tiga bidang keahlian: Jaringan IT (instalasi & konfigurasi MikroTik, troubleshooting WiFi), Desain Grafis (logo, poster, branding), dan Konten Kreator (tips IT di YouTube & TikTok). Saya percaya bahwa usia bukan batasan — yang penting adalah skill, dedikasi, dan hasil kerja nyata. |

---

### 3.7 Animation Approach (5 Micro-animations for M1)

1. **Hero SVG slow rotation**: `@keyframes rotate-slow` — 30s infinite rotation of the network node graphic
2. **Scroll indicator bounce**: `@keyframes scroll-bounce` — mouse wheel animation at bottom of hero
3. **Scroll reveal fade-up**: `.reveal` → `.reveal--visible` — fade + translateY on scroll via Intersection Observer
4. **Button hover lift**: `transform: translateY(-2px)` + box-shadow increase on `.btn:hover`
5. **Highlight card hover lift**: `transform: translateY(-4px)` + box-shadow + border-color change on `.highlight-item:hover`

Additional micro-interactions: Nav glassmorphism on scroll, nav link color transitions, glow orb blur effects.

---

### 3.8 `data-i18n` Key Convention

All keys follow the pattern `{section}_{element}`. Full list for M1:

```
nav_brand, nav_home, nav_about, nav_services, nav_portfolio, nav_blog, nav_contact
hero_greeting, hero_title, hero_subtitle, hero_cta_services, hero_cta_contact
hero_stat1_number, hero_stat1_label, hero_stat2_number, hero_stat2_label, hero_stat3_number, hero_stat3_label
hero_scroll
about_tag, about_title, about_text_1, about_text_2, about_text_3
about_highlight1_title, about_highlight1_desc, about_highlight2_title, about_highlight2_desc, about_highlight3_title, about_highlight3_desc
services_tag, services_title, services_desc
portfolio_tag, portfolio_title, portfolio_desc
blog_tag, blog_title, blog_desc
contact_tag, contact_title, contact_desc
footer_tagline, footer_copyright
```

---

## 4. Caveats

- **No real profile photo**: Using SVG placeholder. Worker should structure `.about-image` so a real `<img>` can replace it later.
- **No WhatsApp floating button in M1**: This comes in M3.
- **No `<script>` tags for i18n.js, contact.js, portfolio.js**: Those are M2–M4. Only `main.js` is loaded.
- **Font loading**: Using `@import` in CSS. The `<head>` includes `preconnect` hints to mitigate render-blocking.
- **No favicon**: Not specified in requirements. Worker may add a simple SVG favicon if desired.
- **assets/images/**: Create as empty directory. No image files needed for M1.

---

## 5. Conclusion

The M1 implementation requires exactly **3 files** plus one empty directory:
1. `index.html` — ~200 lines, full skeleton with all sections, rich hero + about content
2. `css/style.css` — ~500–600 lines, complete dark theme with all variables, responsive breakpoints, and animations
3. `js/main.js` — ~120 lines, 4 functions (hamburger, smooth scroll, scroll reveal, nav scroll effect)
4. `assets/images/` — empty directory for future use

The design follows a premium dark-mode aesthetic with blue/purple accent gradients, Space Grotesk for headings, and Inter for body text. The responsive strategy uses CSS Grid with 3 breakpoints. All HTML elements that need translation have `data-i18n` attributes already in place for M4.

---

## 6. Verification Method

After implementation, verify with:

1. **Open in browser**: `index.html` should load without errors (check DevTools console)
2. **Visual check**: Dark theme renders, gradient text visible, hero fills viewport
3. **Responsive test**: Resize to 360px → hamburger menu, single-column layout
4. **Smooth scroll**: Click nav links → page scrolls smoothly to sections
5. **Hamburger menu**: On mobile view, toggle button opens/closes nav menu
6. **Scroll reveal**: Scroll down → about section elements fade in
7. **Nav glassmorphism**: Scroll → navbar gains blurred background
8. **Console**: Zero JavaScript errors
9. **Section IDs**: All match PROJECT.md contracts (`#hero`, `#about`, `#services`, `#portfolio`, `#blog`, `#contact`)

**Invalidation conditions**: If any section ID doesn't match the interface contract, later milestones will break.
