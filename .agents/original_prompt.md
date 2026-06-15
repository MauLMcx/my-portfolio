# Original User Request

## 2026-06-13T05:47:40Z

Build a stunning, professional personal portfolio website and IT services landing page for Maula Herga Nusantara — a 16-year-old SMK student specializing in Computer Networking (TJKT) and Axioo Class Program participant based in Kalimantan, Indonesia. This website will serve as his digital "base camp" for building a multi-stream income: local IT networking services, freelance graphic design, content creation, and personal branding as Kalimantan's young tech professional. The site must look premium, feel modern, and convert visitors into clients. Target audience: local UMKM (small businesses), potential freelance clients, and tech enthusiast followers.

Working directory: c:\Users\maulz\Desktop\ME
Integrity mode: development

## Requirements

### R1. Personal Brand Homepage
The website must have a visually stunning homepage that establishes Maula as a credible, professional IT service provider despite his young age. It should feature a hero section with a compelling headline, a brief "about me" story, and clear calls-to-action. The design should feel premium, modern, and tech-savvy — using dark mode aesthetics, subtle animations, and a color scheme that evokes technology and trust. The site must be fully responsive across mobile, tablet, and desktop. It should be a single multi-section page (SPA-style) with smooth scroll navigation.

### R2. Services & Portfolio Showcase
The website must clearly present the services Maula offers across his multiple income streams:
- **IT Services:** Network installation & configuration (MikroTik/WiFi), computer maintenance & troubleshooting
- **Graphic Design:** Logo design, posters, branding packages
- **Content Creation:** Links to YouTube/TikTok channels for IT tips

Each service should have its own card/section with description, icon/visual, and a CTA (call to action). There must also be a portfolio gallery section where Maula can showcase completed projects with images and descriptions.

### R3. Lead Generation & Contact
The website must include a functional contact system that makes it easy for potential clients to reach Maula. This should include:
- A WhatsApp direct link/button (floating and in contact section) — this is the primary communication channel in Indonesia
- A contact form that captures name, service needed, and message
- Social media links (Instagram, YouTube, TikTok, GitHub)
The contact form data should be stored locally (localStorage or JSON file) as a simple CRM.

### R4. Blog/Tips Section
The website must include a simple blog or tips section where Maula can publish short articles about networking, IT tips, and tutorials. This serves two purposes: establishing expertise and SEO. The blog should support at least 3 sample articles pre-loaded with relevant content about MikroTik setup, Linux tips, or similar topics.

### R5. Bilingual Support
The website must support both Bahasa Indonesia (primary) and English. The default language should be Bahasa Indonesia with a toggle to switch to English. All content sections must have translations.

## Acceptance Criteria

### Visual Quality & Design
- [ ] The homepage hero section creates a strong first impression with professional design, animations, and clear value proposition
- [ ] Dark mode theme is implemented with a cohesive, modern color palette (not generic colors)
- [ ] At least 5 micro-animations or transitions are used throughout the site (hover effects, scroll animations, etc.)
- [ ] Typography uses professional web fonts, not browser defaults
- [ ] The design would be rated 4/5 or higher on visual professionalism by an independent reviewer

### Responsiveness & Performance
- [ ] The website displays correctly on mobile (360px), tablet (768px), and desktop (1440px) viewports
- [ ] Lighthouse performance score is 80 or higher
- [ ] All images are optimized and lazy-loaded where appropriate
- [ ] Page loads completely within 3 seconds on a standard connection

### Functionality
- [ ] Smooth scroll navigation works correctly between all sections
- [ ] WhatsApp integration opens a pre-filled WhatsApp message with the correct phone number placeholder
- [ ] Contact form validates input and stores submissions in localStorage
- [ ] Language toggle switches all visible text between Bahasa Indonesia and English
- [ ] Portfolio gallery displays project cards with images and descriptions
- [ ] Blog section renders at least 3 sample articles with proper formatting

### Content Quality
- [ ] All service descriptions accurately reflect Maula's actual skills (networking, Linux, design, content creation)
- [ ] The "About Me" section tells a compelling story about a young tech professional
- [ ] Sample blog posts contain technically accurate content about networking or IT topics
- [ ] All Indonesian text uses natural, professional Bahasa Indonesia

### Code Quality
- [ ] The project runs with a simple HTTP server (no complex build steps required)
- [ ] Code is organized with clear file structure (separate HTML, CSS, JS files)
- [ ] No console errors in the browser developer tools
- [ ] All interactive elements have unique, descriptive IDs
