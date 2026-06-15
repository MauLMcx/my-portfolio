/* ============================================
   i18n.js — Bilingual Support (ID/EN)
   ============================================ */

const translations = {
  id: {
    // Navigation
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_services: "Layanan",
    nav_portfolio: "Portfolio",
    nav_blog: "Blog",
    nav_contact: "Kontak",

    // Hero
    hero_badge: "Tersedia untuk project baru",
    hero_title_1: "Halo, saya",
    hero_subtitle: "IT Professional muda dari Kalimantan. Spesialis jaringan komputer, administrasi Linux, desain grafis, dan content creation. Siap membantu bisnis Anda berkembang dengan solusi teknologi terbaik.",
    hero_cta_contact: "Hubungi Saya",
    hero_cta_portfolio: "Lihat Portfolio",
    stat_projects: "Project Selesai",
    stat_clients: "Klien Puas",
    stat_experience: "Tahun Pengalaman",

    // About
    about_label: "Tentang Saya",
    about_title: "Mengenal Lebih Dekat",
    about_subtitle: "Dari siswa SMK hingga profesional IT muda — ini perjalanan saya.",
    badge_role: "IT Professional & Creative",
    about_heading: "Teknologi Adalah Passion Saya 🚀",
    about_p1: "Saya Maula Herga Nusantara, siswa SMK jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT) yang juga merupakan peserta Axioo Class Program. Dari Kalimantan, saya membuktikan bahwa usia dan lokasi bukan batasan untuk berkarya di dunia teknologi.",
    about_p2: "Dengan keahlian di bidang networking (MikroTik & Cisco), administrasi Linux, desain grafis, dan content creation, saya menawarkan solusi teknologi lengkap untuk bisnis Anda — dari infrastruktur jaringan hingga branding visual.",
    about_h1: "Networking & MikroTik",
    about_h2: "Linux Administration",
    about_h3: "Graphic Design",
    about_h4: "Content Creation",

    // Services
    services_label: "Layanan",
    services_title: "Apa yang Saya Tawarkan",
    services_subtitle: "Solusi teknologi lengkap untuk kebutuhan bisnis dan personal Anda.",
    svc1_title: "Instalasi & Konfigurasi Jaringan",
    svc1_desc: "Setup jaringan profesional untuk rumah dan bisnis. Konfigurasi MikroTik, pemasangan WiFi, VLAN, firewall, dan manajemen bandwidth yang optimal.",
    svc2_title: "Maintenance & Troubleshooting",
    svc2_desc: "Perawatan komputer berkala dan troubleshooting masalah IT. Instalasi OS, optimasi performa, perbaikan hardware & software, dan dukungan teknis.",
    svc3_title: "Linux Server Administration",
    svc3_desc: "Setup dan manajemen server Linux untuk kebutuhan bisnis. Web server, file server, DNS, DHCP, dan monitoring sistem yang handal.",
    svc4_title: "Desain Grafis & Branding",
    svc4_desc: "Desain profesional untuk identitas bisnis Anda. Logo, poster, brosur, kartu nama, social media kit, dan branding package lengkap.",
    svc5_title: "Content Creation",
    svc5_desc: "Konten edukatif dan menarik tentang teknologi. Tutorial networking, tips IT, review perangkat, dan video pembelajaran yang berkualitas.",
    svc5_cta: "Lihat Channel →",
    svc6_title: "Konsultasi IT",
    svc6_desc: "Konsultasi gratis untuk kebutuhan IT bisnis Anda. Analisis kebutuhan jaringan, rekomendasi perangkat, dan perencanaan infrastruktur teknologi.",
    svc_cta: "Konsultasi Gratis →",
    tag_analysis: "Analisis",
    tag_planning: "Perencanaan",
    tag_recommendation: "Rekomendasi",

    // Portfolio
    portfolio_label: "Portfolio",
    portfolio_title: "Project Terbaru",
    portfolio_subtitle: "Beberapa project yang telah saya kerjakan dengan penuh dedikasi.",

    // Blog
    blog_label: "Blog & Tips",
    blog_title: "Artikel Terbaru",
    blog_subtitle: "Tips dan tutorial seputar networking, Linux, dan teknologi.",
    blog1_title: "Cara Konfigurasi MikroTik untuk Jaringan UMKM",
    blog1_excerpt: "Panduan lengkap setup MikroTik RouterOS untuk jaringan bisnis kecil. Mulai dari konfigurasi dasar hingga manajemen bandwidth dan firewall...",
    blog1_date: "10 Juni 2026",
    blog2_title: "Tips Memilih Router WiFi yang Tepat untuk Rumah dan Kantor",
    blog2_excerpt: "Bingung memilih router WiFi? Berikut panduan memilih router yang tepat berdasarkan kebutuhan, luas area, jumlah device, dan budget...",
    blog2_date: "5 Juni 2026",
    blog3_title: "Pengenalan Linux untuk Pemula: Mengapa Harus Belajar Linux?",
    blog3_excerpt: "Linux bukan hanya untuk hacker! Pelajari mengapa Linux penting untuk karir IT Anda, distro terbaik untuk pemula, dan langkah pertama untuk memulai...",
    blog3_date: "1 Juni 2026",
    blog_read: "Baca Selengkapnya →",

    // Contact
    contact_label: "Kontak",
    contact_title: "Mari Bekerja Sama",
    contact_subtitle: "Punya project atau pertanyaan? Jangan ragu untuk menghubungi saya.",
    contact_heading: "Hubungi Saya",
    contact_desc: "Saya selalu terbuka untuk diskusi project baru, kesempatan kolaborasi, atau sekadar ngobrol tentang teknologi.",
    contact_wa_desc: "Chat langsung — respon cepat!",
    contact_loc_title: "Lokasi",
    form_name: "Nama Lengkap",
    form_name_ph: "Masukkan nama Anda",
    form_name_err: "Nama wajib diisi",
    form_service: "Layanan yang Dibutuhkan",
    form_service_ph: "Pilih layanan...",
    form_svc_net: "Instalasi & Konfigurasi Jaringan",
    form_svc_mnt: "Maintenance & Troubleshooting",
    form_svc_srv: "Linux Server Administration",
    form_svc_dsg: "Desain Grafis & Branding",
    form_svc_cnt: "Content Creation",
    form_svc_cns: "Konsultasi IT",
    form_svc_oth: "Lainnya",
    form_service_err: "Pilih layanan yang dibutuhkan",
    form_message: "Pesan",
    form_message_ph: "Ceritakan kebutuhan Anda...",
    form_message_err: "Pesan wajib diisi",
    form_submit: "Kirim Pesan",
    form_success_title: "Pesan Terkirim!",
    form_success_desc: "Terima kasih! Saya akan merespon pesan Anda secepatnya.",

    // Footer
    footer_text: "© 2026 Maula Herga Nusantara. Dibuat dengan ❤️ dari Kalimantan.",

    // WhatsApp
    wa_tooltip: "Chat via WhatsApp",

    // Portfolio items
    port1_title: "Jaringan WiFi — Warung Kopi Nusantara",
    port1_desc: "Instalasi jaringan WiFi dengan MikroTik untuk warung kopi. Termasuk bandwidth management, captive portal, dan VLAN untuk jaringan internal.",
    port2_title: "Server Linux — Sekolah SMK",
    port2_desc: "Setup server Debian untuk lab komputer sekolah. Konfigurasi DHCP, DNS, web server, dan file sharing untuk 40+ workstation.",
    port3_title: "Branding Package — Toko Online",
    port3_desc: "Desain logo, kartu nama, banner social media, dan brand guidelines untuk toko online produk lokal Kalimantan.",
    port4_title: "Tutorial MikroTik — YouTube Series",
    port4_desc: "Serial video tutorial konfigurasi MikroTik dari dasar hingga advanced. Mencakup routing, firewall, bandwidth management, dan VPN.",
  },

  en: {
    // Navigation
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_portfolio: "Portfolio",
    nav_blog: "Blog",
    nav_contact: "Contact",

    // Hero
    hero_badge: "Available for new projects",
    hero_title_1: "Hello, I'm",
    hero_subtitle: "Young IT Professional from Kalimantan, Indonesia. Specialist in computer networking, Linux administration, graphic design, and content creation. Ready to help your business grow with the best technology solutions.",
    hero_cta_contact: "Contact Me",
    hero_cta_portfolio: "View Portfolio",
    stat_projects: "Projects Done",
    stat_clients: "Happy Clients",
    stat_experience: "Years Experience",

    // About
    about_label: "About Me",
    about_title: "Get to Know Me",
    about_subtitle: "From SMK student to young IT professional — this is my journey.",
    badge_role: "IT Professional & Creative",
    about_heading: "Technology Is My Passion 🚀",
    about_p1: "I'm Maula Herga Nusantara, an SMK student majoring in Computer Networking and Telecommunications (TJKT) and a participant of the Axioo Class Program. From Kalimantan, I prove that age and location are not barriers to creating in the world of technology.",
    about_p2: "With expertise in networking (MikroTik & Cisco), Linux administration, graphic design, and content creation, I offer complete technology solutions for your business — from network infrastructure to visual branding.",
    about_h1: "Networking & MikroTik",
    about_h2: "Linux Administration",
    about_h3: "Graphic Design",
    about_h4: "Content Creation",

    // Services
    services_label: "Services",
    services_title: "What I Offer",
    services_subtitle: "Complete technology solutions for your business and personal needs.",
    svc1_title: "Network Installation & Configuration",
    svc1_desc: "Professional network setup for homes and businesses. MikroTik configuration, WiFi installation, VLAN, firewall, and optimal bandwidth management.",
    svc2_title: "Maintenance & Troubleshooting",
    svc2_desc: "Regular computer maintenance and IT troubleshooting. OS installation, performance optimization, hardware & software repair, and technical support.",
    svc3_title: "Linux Server Administration",
    svc3_desc: "Linux server setup and management for business needs. Web server, file server, DNS, DHCP, and reliable system monitoring.",
    svc4_title: "Graphic Design & Branding",
    svc4_desc: "Professional design for your business identity. Logo, posters, brochures, business cards, social media kit, and complete branding packages.",
    svc5_title: "Content Creation",
    svc5_desc: "Educational and engaging technology content. Networking tutorials, IT tips, device reviews, and quality learning videos.",
    svc5_cta: "View Channel →",
    svc6_title: "IT Consultation",
    svc6_desc: "Free consultation for your business IT needs. Network requirements analysis, device recommendations, and technology infrastructure planning.",
    svc_cta: "Free Consultation →",
    tag_analysis: "Analysis",
    tag_planning: "Planning",
    tag_recommendation: "Recommendation",

    // Portfolio
    portfolio_label: "Portfolio",
    portfolio_title: "Recent Projects",
    portfolio_subtitle: "Some projects I've completed with full dedication.",

    // Blog
    blog_label: "Blog & Tips",
    blog_title: "Latest Articles",
    blog_subtitle: "Tips and tutorials about networking, Linux, and technology.",
    blog1_title: "How to Configure MikroTik for Small Business Networks",
    blog1_excerpt: "Complete guide to setting up MikroTik RouterOS for small business networks. From basic configuration to bandwidth management and firewall...",
    blog1_date: "June 10, 2026",
    blog2_title: "Tips for Choosing the Right WiFi Router for Home and Office",
    blog2_excerpt: "Confused about choosing a WiFi router? Here's a guide to selecting the right router based on your needs, area size, number of devices, and budget...",
    blog2_date: "June 5, 2026",
    blog3_title: "Introduction to Linux for Beginners: Why Learn Linux?",
    blog3_excerpt: "Linux isn't just for hackers! Learn why Linux is important for your IT career, the best distros for beginners, and the first steps to get started...",
    blog3_date: "June 1, 2026",
    blog_read: "Read More →",

    // Contact
    contact_label: "Contact",
    contact_title: "Let's Work Together",
    contact_subtitle: "Have a project or question? Don't hesitate to reach out.",
    contact_heading: "Get In Touch",
    contact_desc: "I'm always open to discussing new projects, collaboration opportunities, or just chatting about technology.",
    contact_wa_desc: "Direct chat — fast response!",
    contact_loc_title: "Location",
    form_name: "Full Name",
    form_name_ph: "Enter your name",
    form_name_err: "Name is required",
    form_service: "Service Needed",
    form_service_ph: "Select a service...",
    form_svc_net: "Network Installation & Configuration",
    form_svc_mnt: "Maintenance & Troubleshooting",
    form_svc_srv: "Linux Server Administration",
    form_svc_dsg: "Graphic Design & Branding",
    form_svc_cnt: "Content Creation",
    form_svc_cns: "IT Consultation",
    form_svc_oth: "Other",
    form_service_err: "Please select a service",
    form_message: "Message",
    form_message_ph: "Tell us about your needs...",
    form_message_err: "Message is required",
    form_submit: "Send Message",
    form_success_title: "Message Sent!",
    form_success_desc: "Thank you! I will respond to your message as soon as possible.",

    // Footer
    footer_text: "© 2026 Maula Herga Nusantara. Made with ❤️ from Kalimantan.",

    // WhatsApp
    wa_tooltip: "Chat via WhatsApp",

    // Portfolio items
    port1_title: "WiFi Network — Warung Kopi Nusantara",
    port1_desc: "WiFi network installation with MikroTik for a coffee shop. Including bandwidth management, captive portal, and VLAN for internal network.",
    port2_title: "Linux Server — SMK School",
    port2_desc: "Debian server setup for school computer lab. DHCP, DNS, web server, and file sharing configuration for 40+ workstations.",
    port3_title: "Branding Package — Online Store",
    port3_desc: "Logo design, business cards, social media banners, and brand guidelines for a local Kalimantan product online store.",
    port4_title: "MikroTik Tutorial — YouTube Series",
    port4_desc: "Video tutorial series for MikroTik configuration from basic to advanced. Covering routing, firewall, bandwidth management, and VPN.",
  }
};

// Blog full content for modals
const blogContent = {
  id: {
    1: {
      title: "Cara Konfigurasi MikroTik untuk Jaringan UMKM",
      content: `
        <h3>Pendahuluan</h3>
        <p>MikroTik RouterOS adalah salah satu solusi jaringan paling populer untuk bisnis kecil dan menengah (UMKM) di Indonesia. Dengan harga yang terjangkau dan fitur yang lengkap, MikroTik menjadi pilihan tepat untuk membangun infrastruktur jaringan yang andal.</p>

        <h3>1. Persiapan Awal</h3>
        <p>Sebelum memulai konfigurasi, pastikan Anda memiliki:</p>
        <ul>
          <li>Router MikroTik (contoh: RB750Gr3, hAP ac2, atau CCR series)</li>
          <li>Kabel UTP Cat5e/Cat6</li>
          <li>Laptop/PC dengan Winbox terinstal</li>
          <li>Koneksi internet dari ISP</li>
        </ul>

        <h3>2. Konfigurasi Dasar</h3>
        <p>Akses router melalui Winbox dan lakukan konfigurasi dasar:</p>
        <pre><code>/ip address add address=192.168.1.1/24 interface=ether2
/ip dhcp-server setup
/ip dns set servers=8.8.8.8,8.8.4.4 allow-remote-requests=yes</code></pre>

        <h3>3. Setup NAT (Network Address Translation)</h3>
        <p>NAT diperlukan agar jaringan lokal bisa mengakses internet:</p>
        <pre><code>/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade</code></pre>

        <h3>4. Bandwidth Management</h3>
        <p>Untuk UMKM, manajemen bandwidth sangat penting agar semua user mendapat koneksi yang adil:</p>
        <pre><code>/queue simple add name=limit-pc1 target=192.168.1.10/32 max-limit=5M/10M
/queue simple add name=limit-pc2 target=192.168.1.11/32 max-limit=5M/10M</code></pre>

        <h3>5. Firewall Dasar</h3>
        <p>Amankan jaringan dengan firewall rules dasar:</p>
        <pre><code>/ip firewall filter
add chain=input connection-state=established,related action=accept
add chain=input connection-state=invalid action=drop
add chain=input protocol=icmp action=accept
add chain=input action=drop</code></pre>

        <h3>Kesimpulan</h3>
        <p>Dengan konfigurasi di atas, jaringan UMKM Anda sudah memiliki fondasi yang kuat. Untuk kebutuhan lebih lanjut seperti VPN, hotspot, atau load balancing, jangan ragu untuk menghubungi saya!</p>
      `
    },
    2: {
      title: "Tips Memilih Router WiFi yang Tepat untuk Rumah dan Kantor",
      content: `
        <h3>Mengapa Router yang Tepat Itu Penting?</h3>
        <p>Router WiFi adalah jantung dari jaringan wireless Anda. Memilih router yang salah bisa menyebabkan koneksi lambat, dead zone, dan frustrasi. Berikut panduan lengkap memilih router yang tepat.</p>

        <h3>1. Tentukan Kebutuhan Anda</h3>
        <p>Pertanyaan pertama yang harus dijawab:</p>
        <ul>
          <li><strong>Berapa luas area?</strong> — Rumah kecil (&lt;100m²), rumah besar (&gt;100m²), atau kantor?</li>
          <li><strong>Berapa banyak device?</strong> — 5-10, 10-30, atau 30+ perangkat?</li>
          <li><strong>Untuk apa saja?</strong> — Browsing biasa, streaming 4K, gaming, atau kerja?</li>
          <li><strong>Berapa budget?</strong> — Rp 200rb, Rp 500rb, atau Rp 1jt+?</li>
        </ul>

        <h3>2. Pahami Standar WiFi</h3>
        <p>Standar WiFi menentukan kecepatan dan kompatibilitas:</p>
        <ul>
          <li><strong>WiFi 5 (802.11ac)</strong> — Standar populer, cukup untuk kebanyakan kebutuhan</li>
          <li><strong>WiFi 6 (802.11ax)</strong> — Lebih cepat, lebih efisien untuk banyak device</li>
          <li><strong>WiFi 6E / WiFi 7</strong> — Terbaru, untuk kebutuhan extreme</li>
        </ul>

        <h3>3. Single Band vs Dual Band vs Tri Band</h3>
        <p><strong>Dual Band (2.4GHz + 5GHz)</strong> adalah pilihan terbaik untuk kebanyakan orang. Band 2.4GHz untuk jangkauan luas, 5GHz untuk kecepatan tinggi.</p>

        <h3>4. Rekomendasi Berdasarkan Budget</h3>
        <ol>
          <li><strong>Budget (< Rp 300rb):</strong> TP-Link Archer C6 — dual band, 4 antena, cukup untuk rumah kecil</li>
          <li><strong>Mid-range (Rp 300-800rb):</strong> MikroTik hAP ac2 — fitur lengkap, bisa dikonfigurasi profesional</li>
          <li><strong>Premium (Rp 800rb+):</strong> MikroTik hAP ax3 — WiFi 6, performa tinggi untuk kantor</li>
        </ol>

        <h3>5. Tips Penempatan Router</h3>
        <ul>
          <li>Letakkan di posisi tengah dan tinggi</li>
          <li>Jauhkan dari dinding tebal dan logam</li>
          <li>Hindari dekat microwave atau perangkat elektronik lain</li>
          <li>Gunakan mesh system untuk area luas</li>
        </ul>

        <h3>Kesimpulan</h3>
        <p>Tidak ada router yang "terbaik untuk semua orang." Yang terbaik adalah yang sesuai kebutuhan dan budget Anda. Butuh bantuan memilih? Konsultasi gratis dengan saya!</p>
      `
    },
    3: {
      title: "Pengenalan Linux untuk Pemula: Mengapa Harus Belajar Linux?",
      content: `
        <h3>Apa Itu Linux?</h3>
        <p>Linux adalah sistem operasi open-source yang dibuat oleh Linus Torvalds pada tahun 1991. Berbeda dengan Windows atau macOS, Linux gratis dan kode sumbernya terbuka untuk siapa saja. Linux menjalankan lebih dari 90% server di seluruh dunia, termasuk server Google, Facebook, dan Amazon.</p>

        <h3>Mengapa Harus Belajar Linux?</h3>
        <ol>
          <li><strong>Karir IT:</strong> Hampir semua pekerjaan IT membutuhkan pengetahuan Linux. System admin, DevOps, cybersecurity — semua butuh Linux.</li>
          <li><strong>Gratis:</strong> Tidak perlu membayar lisensi seperti Windows. Hemat biaya untuk bisnis!</li>
          <li><strong>Keamanan:</strong> Linux jauh lebih aman dari virus dan malware dibanding Windows.</li>
          <li><strong>Server:</strong> 96.3% server web dunia menggunakan Linux. Kalau mau jadi system admin, Linux wajib dikuasai.</li>
          <li><strong>Fleksibel:</strong> Bisa dikustomisasi sesuai kebutuhan, dari desktop hingga embedded system.</li>
        </ol>

        <h3>Distro Linux Terbaik untuk Pemula</h3>
        <ul>
          <li><strong>Ubuntu:</strong> Paling populer, komunitas besar, banyak tutorial. Pilihan #1 untuk pemula.</li>
          <li><strong>Linux Mint:</strong> Mirip Windows, transisi mudah, sangat user-friendly.</li>
          <li><strong>Zorin OS:</strong> Desain modern, cocok untuk yang baru pindah dari Windows.</li>
          <li><strong>Pop!_OS:</strong> Dari System76, bagus untuk developer dan gamer.</li>
        </ul>

        <h3>Command Linux Dasar yang Wajib Diketahui</h3>
        <pre><code># Navigasi file
ls          # list isi direktori
cd /path    # pindah direktori
pwd         # tampilkan lokasi saat ini

# File management
cp file1 file2    # copy file
mv file1 file2    # pindah/rename file
rm file           # hapus file
mkdir folder      # buat direktori baru

# System info
uname -a          # info sistem
df -h             # cek disk space
top               # monitor proses</code></pre>

        <h3>Langkah Pertama</h3>
        <ol>
          <li>Download Ubuntu dari <code>ubuntu.com</code></li>
          <li>Buat bootable USB menggunakan Rufus atau Balena Etcher</li>
          <li>Coba dulu sebagai Live USB (tanpa instal)</li>
          <li>Kalau sudah nyaman, dual boot bersama Windows</li>
          <li>Mulai praktek perintah dasar di terminal</li>
        </ol>

        <h3>Kesimpulan</h3>
        <p>Belajar Linux adalah investasi terbaik untuk karir IT Anda. Mulai dari hal kecil, praktek setiap hari, dan jangan takut untuk bereksperimen. Saya dulu juga mulai dari nol — dan sekarang Linux sudah jadi bagian dari keseharian saya!</p>
      `
    }
  },
  en: {
    1: {
      title: "How to Configure MikroTik for Small Business Networks",
      content: `
        <h3>Introduction</h3>
        <p>MikroTik RouterOS is one of the most popular networking solutions for small and medium businesses (SMBs) in Indonesia. With affordable pricing and comprehensive features, MikroTik is the perfect choice for building reliable network infrastructure.</p>

        <h3>1. Initial Preparation</h3>
        <p>Before starting configuration, make sure you have:</p>
        <ul>
          <li>MikroTik Router (e.g., RB750Gr3, hAP ac2, or CCR series)</li>
          <li>Cat5e/Cat6 UTP cables</li>
          <li>Laptop/PC with Winbox installed</li>
          <li>Internet connection from ISP</li>
        </ul>

        <h3>2. Basic Configuration</h3>
        <p>Access the router via Winbox and perform basic configuration:</p>
        <pre><code>/ip address add address=192.168.1.1/24 interface=ether2
/ip dhcp-server setup
/ip dns set servers=8.8.8.8,8.8.4.4 allow-remote-requests=yes</code></pre>

        <h3>3. NAT Setup (Network Address Translation)</h3>
        <p>NAT is needed so the local network can access the internet:</p>
        <pre><code>/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade</code></pre>

        <h3>4. Bandwidth Management</h3>
        <p>For SMBs, bandwidth management is crucial to ensure fair connectivity for all users:</p>
        <pre><code>/queue simple add name=limit-pc1 target=192.168.1.10/32 max-limit=5M/10M
/queue simple add name=limit-pc2 target=192.168.1.11/32 max-limit=5M/10M</code></pre>

        <h3>Conclusion</h3>
        <p>With the configuration above, your SMB network has a solid foundation. For more advanced needs like VPN, hotspot, or load balancing, feel free to contact me!</p>
      `
    },
    2: {
      title: "Tips for Choosing the Right WiFi Router for Home and Office",
      content: `
        <h3>Why the Right Router Matters</h3>
        <p>A WiFi router is the heart of your wireless network. Choosing the wrong router can cause slow connections, dead zones, and frustration. Here's a complete guide to choosing the right router.</p>

        <h3>1. Determine Your Needs</h3>
        <ul>
          <li><strong>How large is the area?</strong> — Small home (&lt;100m²), large home (&gt;100m²), or office?</li>
          <li><strong>How many devices?</strong> — 5-10, 10-30, or 30+ devices?</li>
          <li><strong>What for?</strong> — Casual browsing, 4K streaming, gaming, or work?</li>
          <li><strong>What's your budget?</strong></li>
        </ul>

        <h3>2. Understand WiFi Standards</h3>
        <ul>
          <li><strong>WiFi 5 (802.11ac)</strong> — Popular standard, sufficient for most needs</li>
          <li><strong>WiFi 6 (802.11ax)</strong> — Faster, more efficient for many devices</li>
          <li><strong>WiFi 6E / WiFi 7</strong> — Latest, for extreme needs</li>
        </ul>

        <h3>Conclusion</h3>
        <p>There's no "best router for everyone." The best one matches your needs and budget. Need help choosing? Free consultation with me!</p>
      `
    },
    3: {
      title: "Introduction to Linux for Beginners: Why Learn Linux?",
      content: `
        <h3>What Is Linux?</h3>
        <p>Linux is an open-source operating system created by Linus Torvalds in 1991. Unlike Windows or macOS, Linux is free and its source code is open to anyone. Linux runs more than 90% of servers worldwide, including Google, Facebook, and Amazon servers.</p>

        <h3>Why Learn Linux?</h3>
        <ol>
          <li><strong>IT Career:</strong> Almost all IT jobs require Linux knowledge. System admin, DevOps, cybersecurity — all need Linux.</li>
          <li><strong>Free:</strong> No license fees like Windows. Cost savings for businesses!</li>
          <li><strong>Security:</strong> Linux is far more secure from viruses and malware than Windows.</li>
          <li><strong>Servers:</strong> 96.3% of web servers worldwide use Linux.</li>
          <li><strong>Flexible:</strong> Can be customized to any need, from desktop to embedded systems.</li>
        </ol>

        <h3>Best Linux Distros for Beginners</h3>
        <ul>
          <li><strong>Ubuntu:</strong> Most popular, large community, many tutorials. #1 choice for beginners.</li>
          <li><strong>Linux Mint:</strong> Similar to Windows, easy transition, very user-friendly.</li>
          <li><strong>Zorin OS:</strong> Modern design, great for those switching from Windows.</li>
        </ul>

        <h3>Essential Basic Linux Commands</h3>
        <pre><code># File navigation
ls          # list directory contents
cd /path    # change directory
pwd         # show current location

# File management
cp file1 file2    # copy file
mv file1 file2    # move/rename file
rm file           # delete file
mkdir folder      # create new directory</code></pre>

        <h3>Conclusion</h3>
        <p>Learning Linux is the best investment for your IT career. Start small, practice every day, and don't be afraid to experiment!</p>
      `
    }
  }
};

// Current language state
let currentLang = localStorage.getItem('lang') || 'id';

/**
 * Apply translations to all elements with data-i18n attribute
 */
function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Handle placeholders
  const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderElements.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update html lang attribute
  document.documentElement.lang = lang;

  // Update toggle buttons
  document.getElementById('lang-id').classList.toggle('active', lang === 'id');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');

  // Re-render portfolio with new language
  if (typeof renderPortfolio === 'function') {
    renderPortfolio();
  }
}

/**
 * Toggle between ID and EN
 */
function toggleLanguage(lang) {
  applyTranslations(lang);
}

/**
 * Get blog content for current language
 */
function getBlogContent(blogId) {
  return blogContent[currentLang] && blogContent[currentLang][blogId]
    ? blogContent[currentLang][blogId]
    : blogContent['id'][blogId];
}

/**
 * Get a specific translation key
 */
function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || key;
}

// Initialize language toggle event listeners
document.addEventListener('DOMContentLoaded', () => {
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.lang-btn');
      if (btn) {
        const lang = btn.getAttribute('data-lang');
        toggleLanguage(lang);
      }
    });
  }

  // Apply saved language on load
  applyTranslations(currentLang);
});
