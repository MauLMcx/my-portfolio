# Project: Maula Herga Nusantara Portfolio Website

## Architecture
Single-page static website (SPA-style) with smooth scroll navigation. All content in one HTML file with multiple sections. Styling in a separate CSS file. JavaScript in separate JS files for functionality (i18n, form handling, animations, navigation).

### Technology
- Pure HTML5, CSS3, JavaScript (ES6+)
- No frameworks, no build tools
- Google Fonts for typography
- CSS custom properties for theming
- Intersection Observer API for scroll animations
- localStorage for contact form CRM

### Design System
- **Theme**: Dark mode primary, cohesive modern palette
- **Colors**: Deep dark backgrounds (#0a0a0f, #111827), accent blue/purple gradient, green for CTAs
- **Typography**: Google Fonts - Inter (body), Space Grotesk or Poppins (headings)
- **Layout**: CSS Grid + Flexbox, responsive breakpoints at 360px, 768px, 1440px
- **Animations**: CSS transitions + Intersection Observer for scroll reveals, hover effects

## Code Layout
```
c:\Users\maulz\Desktop\ME\
├── index.html          # Main SPA page with all sections
├── css/
│   └── style.css       # All styles (dark theme, responsive, animations)
├── js/
│   ├── main.js         # Navigation, smooth scroll, scroll animations
│   ├── i18n.js         # Bilingual support (ID/EN translations + toggle)
│   ├── contact.js      # Contact form validation + localStorage CRM
│   └── portfolio.js    # Portfolio gallery rendering
├── assets/
│   └── images/         # Portfolio images, icons (placeholder SVGs)
└── PROJECT.md          # This file
```

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Core Structure & Homepage | HTML skeleton (all sections), hero section, navigation bar, about section, dark theme CSS, Google Fonts, responsive grid foundation | none | PLANNED |
| 2 | Services, Portfolio & Blog | Service cards (IT/Design/Content), portfolio gallery with project cards, blog/tips section with 3 articles, all content in Bahasa Indonesia | M1 | PLANNED |
| 3 | Contact, WhatsApp & CRM | Contact form with validation, localStorage CRM, WhatsApp floating button + section link, social media links (IG/YT/TikTok/GitHub) | M1 | PLANNED |
| 4 | Bilingual Support & Polish | i18n system with ID/EN toggle, all text translations, 5+ micro-animations (scroll reveal, hover, typing, etc.), responsive polish, final integration | M2, M3 | PLANNED |

## Interface Contracts

### index.html Sections (IDs)
All sections in index.html must use these IDs:
- `#hero` — Hero section with headline and CTA
- `#about` — About Me section
- `#services` — Services showcase
- `#portfolio` — Portfolio gallery
- `#blog` — Blog/Tips section
- `#contact` — Contact form and info
- `nav` — Navigation bar

### JavaScript Module Interfaces
- **main.js**: Initializes on DOMContentLoaded, calls init functions from other modules
- **i18n.js**: Exports/exposes `toggleLanguage()`, uses `data-i18n` attributes on HTML elements, stores preference in localStorage key `lang`
- **contact.js**: Handles `#contact-form` submit event, validates fields (`#name`, `#service`, `#message`), saves to localStorage key `contactSubmissions`
- **portfolio.js**: Renders portfolio items into `#portfolio-grid` container

### WhatsApp Integration
- Floating button: Fixed position, links to `https://wa.me/62XXXXXXXXXXX?text=...` with pre-filled message
- Contact section: Same WhatsApp link

### i18n Data Attributes
- All translatable elements get `data-i18n="key"` attribute
- Translation dictionary in i18n.js with structure: `{ id: { key: "value" }, en: { key: "value" } }`

## Content Requirements
### Blog Articles (3 minimum)
1. "Cara Konfigurasi MikroTik untuk Jaringan UMKM" (MikroTik config for small business)
2. "Tips Memilih Router WiFi yang Tepat untuk Rumah dan Kantor" (Choosing the right WiFi router)
3. "Pengenalan Linux untuk Pemula: Mengapa Harus Belajar Linux?" (Linux intro for beginners)

### Services
1. **IT Networking**: MikroTik installation, WiFi setup, network troubleshooting
2. **Graphic Design**: Logo, poster, branding packages
3. **Content Creation**: YouTube/TikTok IT tips and tutorials
