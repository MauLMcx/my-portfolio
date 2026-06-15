/* ============================================
   portfolio.js — Portfolio Gallery Rendering
   ============================================ */

const portfolioItems = [
  {
    id: 1,
    icon: "🌐",
    titleKey: "port1_title",
    descKey: "port1_desc",
    techs: ["MikroTik", "VLAN", "Captive Portal", "QoS"],
    color: "#3b82f6"
  },
  {
    id: 2,
    icon: "🐧",
    titleKey: "port2_title",
    descKey: "port2_desc",
    techs: ["Debian", "DHCP", "DNS", "Samba"],
    color: "#8b5cf6"
  },
  {
    id: 3,
    icon: "🎨",
    titleKey: "port3_title",
    descKey: "port3_desc",
    techs: ["Logo Design", "Canva", "Branding", "Social Media"],
    color: "#ec4899"
  },
  {
    id: 4,
    icon: "📹",
    titleKey: "port4_title",
    descKey: "port4_desc",
    techs: ["YouTube", "Tutorial", "MikroTik", "Editing"],
    color: "#10b981"
  }
];

/**
 * Render portfolio items into the grid
 */
function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  grid.innerHTML = portfolioItems.map(item => `
    <div class="portfolio-card" id="portfolio-item-${item.id}">
      <div class="portfolio-image" style="background: linear-gradient(135deg, ${item.color}15, ${item.color}05);">
        <span style="font-size: 4rem;">${item.icon}</span>
        <div class="portfolio-overlay">
          <a href="#contact" class="btn btn-primary" style="font-size: 0.85rem; padding: 10px 20px;">
            💬 ${typeof t === 'function' ? t('hero_cta_contact') : 'Hubungi Saya'}
          </a>
        </div>
      </div>
      <div class="portfolio-info">
        <h3>${typeof t === 'function' ? t(item.titleKey) : item.titleKey}</h3>
        <p>${typeof t === 'function' ? t(item.descKey) : item.descKey}</p>
        <div class="portfolio-tech">
          ${item.techs.map(tech => `<span>${tech}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// Render on DOM load
document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();
});
