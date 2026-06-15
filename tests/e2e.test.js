// tests/e2e.test.js — E2E Test Suite for Maula Portfolio Website
// Run: node --test tests/e2e.test.js
// Total: 67 test cases across 4 tiers

const fs = require('fs');
const path = require('path');
const { describe, it } = require('node:test');
const assert = require('node:assert');

const ROOT = path.resolve(__dirname, '..');

// ── Helpers ──────────────────────────────────────────────

/**
 * Load a file relative to the project root. Returns null if not found.
 */
function loadFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) return null;
  return fs.readFileSync(fullPath, 'utf-8');
}

/**
 * Check if a file exists relative to project root.
 */
function fileExists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

/**
 * Check if a directory exists relative to project root.
 */
function dirExists(relPath) {
  const fullPath = path.join(ROOT, relPath);
  return fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory();
}

/**
 * Check if an element with the given ID exists in the HTML.
 */
function hasId(html, id) {
  return new RegExp(`id\\s*=\\s*["']${id}["']`, 'i').test(html);
}

/**
 * Check if an attribute exists in the HTML, optionally matching a value pattern.
 */
function hasAttr(html, attr, valuePattern) {
  if (valuePattern) {
    return new RegExp(`${attr}\\s*=\\s*["']${valuePattern}["']`, 'i').test(html);
  }
  return new RegExp(`\\b${attr}\\s*=`, 'i').test(html);
}

/**
 * Count occurrences of a regex pattern in content.
 */
function countPattern(content, pattern) {
  const matches = content.match(pattern);
  return matches ? matches.length : 0;
}

/**
 * Extract the content of a section by its ID from the HTML.
 * Finds the element with id="sectionId" and returns everything from that
 * opening tag until the next sibling section-level element or closing tag.
 */
function extractRegion(html, sectionId) {
  // Match the opening tag with the given ID and capture everything until
  // the next section/div/footer/header with an id attribute, or the end of body
  const startPattern = new RegExp(
    `(<[a-z][a-z0-9]*[^>]*\\bid\\s*=\\s*["']${sectionId}["'][^>]*>)`,
    'i'
  );
  const startMatch = startPattern.exec(html);
  if (!startMatch) return null;

  const startIndex = startMatch.index;
  const tagName = startMatch[0].match(/^<([a-z][a-z0-9]*)/i)[1];

  // Track nesting depth for the same tag type
  let depth = 1;
  let pos = startMatch.index + startMatch[0].length;
  const openPattern = new RegExp(`<${tagName}[\\s>]`, 'gi');
  const closePattern = new RegExp(`</${tagName}\\s*>`, 'gi');

  // Find the matching closing tag
  while (depth > 0 && pos < html.length) {
    openPattern.lastIndex = pos;
    closePattern.lastIndex = pos;

    const nextOpen = openPattern.exec(html);
    const nextClose = closePattern.exec(html);

    if (!nextClose) {
      // No matching close tag found; take the rest
      return html.substring(startIndex);
    }

    if (nextOpen && nextOpen.index < nextClose.index) {
      depth++;
      pos = nextOpen.index + nextOpen[0].length;
    } else {
      depth--;
      if (depth === 0) {
        return html.substring(startIndex, nextClose.index + nextClose[0].length);
      }
      pos = nextClose.index + nextClose[0].length;
    }
  }

  return html.substring(startIndex);
}

// ── Test Counters ────────────────────────────────────────

let totalPassed = 0;
let totalFailed = 0;

// Hook into test results by wrapping describe/it usage with counters
// (Node's test runner tracks results; we just count for summary)

// ── T0: Smoke Tests ─────────────────────────────────────
// 10 tests — All must pass for any further testing to be meaningful

describe('T0: Smoke Tests', () => {
  it('T0-01: index.html exists', () => {
    assert.ok(fileExists('index.html'), 'index.html not found at project root');
  });

  it('T0-02: css/style.css exists', () => {
    assert.ok(fileExists('css/style.css'), 'css/style.css not found');
  });

  it('T0-03: js/main.js exists', () => {
    assert.ok(fileExists('js/main.js'), 'js/main.js not found');
  });

  it('T0-04: js/i18n.js exists', () => {
    assert.ok(fileExists('js/i18n.js'), 'js/i18n.js not found');
  });

  it('T0-05: js/contact.js exists', () => {
    assert.ok(fileExists('js/contact.js'), 'js/contact.js not found');
  });

  it('T0-06: js/portfolio.js exists', () => {
    assert.ok(fileExists('js/portfolio.js'), 'js/portfolio.js not found');
  });

  it('T0-07: assets/images/ directory exists', () => {
    assert.ok(dirExists('assets/images'), 'assets/images/ directory not found');
  });

  it('T0-08: HTML has valid document structure', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(/<!DOCTYPE\s+html>/i.test(html), 'Missing <!DOCTYPE html>');
    assert.ok(/<html[\s>]/i.test(html), 'Missing <html> tag');
    assert.ok(/<head[\s>]/i.test(html), 'Missing <head> tag');
    assert.ok(/<body[\s>]/i.test(html), 'Missing <body> tag');
  });

  it('T0-09: #hero section exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'hero'), 'Missing #hero section');
  });

  it('T0-10: Viewport meta tag present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /meta\s+[^>]*name\s*=\s*["']viewport["']/i.test(html) ||
      /meta\s+[^>]*content\s*=\s*["'][^"']*width=device-width/i.test(html),
      'Missing viewport meta tag'
    );
  });
});

// ── T1: Structure Tests ─────────────────────────────────
// 31 tests — DOM structure, element existence, attributes, content

// ── F1: Hero Section ──
describe('T1: Structure — Hero (F1)', () => {
  it('T1-01: Hero contains a heading element', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const heroRegion = extractRegion(html, 'hero');
    assert.ok(heroRegion, 'Could not extract #hero region');
    assert.ok(
      /<h[1-6][\s>]/i.test(heroRegion),
      'No heading element (h1-h6) found in hero section'
    );
  });

  it('T1-02: Hero has a CTA link or button', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const heroRegion = extractRegion(html, 'hero');
    assert.ok(heroRegion, 'Could not extract #hero region');
    assert.ok(
      /<(a|button)\b[^>]*>/i.test(heroRegion),
      'No CTA (link or button) found in hero section'
    );
  });

  it('T1-03: Hero section has i18n attributes', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const heroRegion = extractRegion(html, 'hero');
    assert.ok(heroRegion, 'Could not extract #hero region');
    assert.ok(
      /data-i18n\s*=\s*["']/i.test(heroRegion),
      'No data-i18n attributes found in hero section'
    );
  });
});

// ── F2: Dark Mode Theme ──
describe('T1: Structure — Dark Theme (F2)', () => {
  it('T1-04: CSS contains dark background colors', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /#0a0a0f/i.test(css) || /#111827/i.test(css) ||
      /#0[a-f0-9]{5}/i.test(css) || /#1[0-2][0-9a-f]{4}/i.test(css) ||
      /rgba?\s*\(\s*[0-2]?\d\s*,/i.test(css),
      'No dark color values found in CSS'
    );
  });

  it('T1-05: CSS uses custom properties (CSS variables)', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /--[\w-]+\s*:/i.test(css),
      'No CSS custom properties (--variable) found'
    );
  });

  it('T1-06: Body or :root has dark background', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    // Check that body or :root has a background or background-color declaration
    assert.ok(
      /(body|:root)\s*\{[^}]*(background(-color)?\s*:)/i.test(css),
      'No background set on body or :root'
    );
  });
});

// ── F3: Navigation ──
describe('T1: Structure — Navigation (F3)', () => {
  it('T1-07: nav element exists in HTML', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(/<nav[\s>]/i.test(html), 'No <nav> element found');
  });

  it('T1-08: Nav contains links to all 5 sections', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const sections = ['about', 'services', 'portfolio', 'blog', 'contact'];
    for (const s of sections) {
      assert.ok(
        new RegExp(`href\\s*=\\s*["']#${s}["']`, 'i').test(html),
        `Missing nav link to #${s}`
      );
    }
  });

  it('T1-09: main.js contains smooth scroll logic', () => {
    const js = loadFile('js/main.js');
    assert.ok(js, 'js/main.js could not be loaded');
    assert.ok(
      /scrollIntoView/i.test(js) || /scroll-behavior/i.test(js) ||
      /smooth/i.test(js) || /scrollTo/i.test(js),
      'No smooth scroll logic found in main.js'
    );
  });
});

// ── F4: About Me Section ──
describe('T1: Structure — About Me (F4)', () => {
  it('T1-10: #about section exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'about'), 'Missing #about section');
  });

  it('T1-11: About section contains text content', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const aboutRegion = extractRegion(html, 'about');
    assert.ok(aboutRegion, 'Could not extract #about region');
    // Strip HTML tags and check for meaningful text (at least 20 chars)
    const textContent = aboutRegion.replace(/<[^>]+>/g, '').trim();
    assert.ok(
      textContent.length >= 20,
      `About section has too little text content (${textContent.length} chars)`
    );
  });

  it('T1-12: About section has i18n attributes', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const aboutRegion = extractRegion(html, 'about');
    assert.ok(aboutRegion, 'Could not extract #about region');
    assert.ok(
      /data-i18n\s*=\s*["']/i.test(aboutRegion),
      'No data-i18n attributes found in about section'
    );
  });
});

// ── F5: Services Section ──
describe('T1: Structure — Services (F5)', () => {
  it('T1-13: #services section exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'services'), 'Missing #services section');
  });

  it('T1-14: Services section contains at least 3 card-like elements', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const servicesRegion = extractRegion(html, 'services');
    assert.ok(servicesRegion, 'Could not extract #services region');
    // Flexible: look for repeated card-like elements (div/article with class containing
    // "card", "service", "item", or simply count repeated structural divs)
    const cardPatterns = [
      /class\s*=\s*["'][^"']*\bcard\b/gi,
      /class\s*=\s*["'][^"']*\bservice[_-]?card\b/gi,
      /class\s*=\s*["'][^"']*\bservice[_-]?item\b/gi,
      /class\s*=\s*["'][^"']*\bservice\b/gi,
    ];

    let maxCount = 0;
    for (const pattern of cardPatterns) {
      const count = countPattern(servicesRegion, pattern);
      if (count > maxCount) maxCount = count;
    }

    // Fallback: count <article> or <div> children with any class inside services
    if (maxCount < 3) {
      // Count any article elements
      const articleCount = countPattern(servicesRegion, /<article[\s>]/gi);
      if (articleCount > maxCount) maxCount = articleCount;
    }

    if (maxCount < 3) {
      // Final fallback: count direct children div elements with class
      const divWithClassCount = countPattern(servicesRegion, /<div\s+[^>]*class\s*=\s*["'][^"']+["'][^>]*>/gi);
      // Subtract 1 for the container div
      const adjustedCount = divWithClassCount > 1 ? divWithClassCount - 1 : divWithClassCount;
      if (adjustedCount > maxCount) maxCount = adjustedCount;
    }

    assert.ok(
      maxCount >= 3,
      `Expected at least 3 service cards, found ${maxCount}`
    );
  });

  it('T1-15: Service cards have CTAs', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const servicesRegion = extractRegion(html, 'services');
    assert.ok(servicesRegion, 'Could not extract #services region');
    assert.ok(
      /<(a|button)\b[^>]*>/i.test(servicesRegion),
      'No CTA (link or button) found in services section'
    );
  });

  it('T1-16: IT/Networking service mentioned', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const servicesRegion = extractRegion(html, 'services');
    assert.ok(servicesRegion, 'Could not extract #services region');
    assert.ok(
      /mikrotik/i.test(servicesRegion) || /network/i.test(servicesRegion) ||
      /jaringan/i.test(servicesRegion),
      'No IT/Networking service content found'
    );
  });

  it('T1-17: Design service mentioned', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const servicesRegion = extractRegion(html, 'services');
    assert.ok(servicesRegion, 'Could not extract #services region');
    assert.ok(
      /design/i.test(servicesRegion) || /logo/i.test(servicesRegion) ||
      /desain/i.test(servicesRegion) || /grafis/i.test(servicesRegion),
      'No Design service content found'
    );
  });

  it('T1-18: Content Creation service mentioned', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const servicesRegion = extractRegion(html, 'services');
    assert.ok(servicesRegion, 'Could not extract #services region');
    assert.ok(
      /content/i.test(servicesRegion) || /youtube/i.test(servicesRegion) ||
      /tiktok/i.test(servicesRegion) || /konten/i.test(servicesRegion),
      'No Content Creation service content found'
    );
  });
});

// ── F6: Portfolio Gallery ──
describe('T1: Structure — Portfolio (F6)', () => {
  it('T1-19: #portfolio section exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'portfolio'), 'Missing #portfolio section');
  });

  it('T1-20: #portfolio-grid container exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'portfolio-grid'), 'Missing #portfolio-grid container');
  });

  it('T1-21: portfolio.js references portfolio-grid', () => {
    const js = loadFile('js/portfolio.js');
    assert.ok(js, 'js/portfolio.js could not be loaded');
    assert.ok(
      /portfolio-grid/i.test(js),
      'portfolio.js does not reference portfolio-grid'
    );
  });
});

// ── F7: Blog Section ──
describe('T1: Structure — Blog (F7)', () => {
  it('T1-22: #blog section exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'blog'), 'Missing #blog section');
  });

  it('T1-23: Blog contains at least 3 article elements', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const blogRegion = extractRegion(html, 'blog');
    assert.ok(blogRegion, 'Could not extract #blog region');

    // Look for <article> tags first
    let count = countPattern(blogRegion, /<article[\s>]/gi);

    // Fallback: look for card-like elements in the blog region
    if (count < 3) {
      const cardCount = countPattern(
        blogRegion,
        /class\s*=\s*["'][^"']*\b(blog[_-]?card|blog[_-]?item|blog[_-]?post|card|article[_-]?card)\b/gi
      );
      if (cardCount > count) count = cardCount;
    }

    // Fallback: count divs with class containing "blog" or "article"
    if (count < 3) {
      const divCount = countPattern(
        blogRegion,
        /class\s*=\s*["'][^"']*\b(blog|article|post)\b/gi
      );
      if (divCount > count) count = divCount;
    }

    assert.ok(
      count >= 3,
      `Expected at least 3 blog articles/cards, found ${count}`
    );
  });

  it('T1-24: MikroTik article present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const blogRegion = extractRegion(html, 'blog');
    assert.ok(blogRegion, 'Could not extract #blog region');
    assert.ok(
      /mikrotik/i.test(blogRegion),
      'No MikroTik article found in blog section'
    );
  });

  it('T1-25: WiFi/Router article present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const blogRegion = extractRegion(html, 'blog');
    assert.ok(blogRegion, 'Could not extract #blog region');
    assert.ok(
      /wifi/i.test(blogRegion) || /router/i.test(blogRegion),
      'No WiFi/Router article found in blog section'
    );
  });

  it('T1-26: Linux article present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const blogRegion = extractRegion(html, 'blog');
    assert.ok(blogRegion, 'Could not extract #blog region');
    assert.ok(
      /linux/i.test(blogRegion),
      'No Linux article found in blog section'
    );
  });
});

// ── F8: Contact Form ──
describe('T1: Structure — Contact Form (F8)', () => {
  it('T1-27: #contact section exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'contact'), 'Missing #contact section');
  });

  it('T1-28: #contact-form form element exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'contact-form'), 'Missing #contact-form element');
  });

  it('T1-29: Form has #name input field', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'name'), 'Missing #name input field');
  });

  it('T1-30: Form has #service field', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'service'), 'Missing #service field');
  });

  it('T1-31: Form has #message field', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(hasId(html, 'message'), 'Missing #message field');
  });

  it('T1-32: contact.js uses localStorage', () => {
    const js = loadFile('js/contact.js');
    assert.ok(js, 'js/contact.js could not be loaded');
    assert.ok(
      /localStorage/i.test(js),
      'contact.js does not reference localStorage'
    );
  });

  it('T1-33: contact.js uses key contactSubmissions', () => {
    const js = loadFile('js/contact.js');
    assert.ok(js, 'js/contact.js could not be loaded');
    assert.ok(
      /contactSubmissions/i.test(js),
      'contact.js does not use the contactSubmissions key'
    );
  });
});

// ── F9: WhatsApp Integration ──
describe('T1: Structure — WhatsApp (F9)', () => {
  it('T1-34: WhatsApp URL present in HTML', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /wa\.me/i.test(html),
      'No WhatsApp (wa.me) URL found in HTML'
    );
  });

  it('T1-35: WhatsApp URL has correct format', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /https:\/\/wa\.me\/62\d+/i.test(html) ||
      /https:\/\/wa\.me\/62X+/i.test(html),
      'WhatsApp URL does not match expected format (https://wa.me/62...)'
    );
  });

  it('T1-36: WhatsApp link has pre-filled text param', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /wa\.me\/[^"']*\?text=/i.test(html) ||
      /wa\.me\/[^"']*[?&]text=/i.test(html),
      'WhatsApp URL missing pre-filled text parameter'
    );
  });

  it('T1-37: Floating WhatsApp button exists', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const css = loadFile('css/style.css');
    // Check for a floating element related to WhatsApp
    // Look for class names like "whatsapp-float", "wa-float", "floating-wa", etc.
    const hasFloatingClass =
      /class\s*=\s*["'][^"']*\b(float|fixed|sticky|whatsapp|wa-btn|wa-float)\b/i.test(html);
    // Also check CSS for position: fixed on WhatsApp-related elements
    const hasFixedPosition = css && /position\s*:\s*fixed/i.test(css);
    assert.ok(
      hasFloatingClass || hasFixedPosition,
      'No floating WhatsApp button found (no fixed/floating element)'
    );
  });
});

// ── F10: Social Media Links ──
describe('T1: Structure — Social Media (F10)', () => {
  it('T1-38: Instagram link present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /instagram\.com/i.test(html),
      'No Instagram link found in HTML'
    );
  });

  it('T1-39: YouTube link present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /youtube\.com/i.test(html) || /youtu\.be/i.test(html),
      'No YouTube link found in HTML'
    );
  });

  it('T1-40: TikTok link present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /tiktok\.com/i.test(html),
      'No TikTok link found in HTML'
    );
  });

  it('T1-41: GitHub link present', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /github\.com/i.test(html),
      'No GitHub link found in HTML'
    );
  });
});

// ── T2: Behavior Tests ──────────────────────────────────
// 13 tests — JS logic, validation, localStorage patterns

// ── F8: Contact Form Behavior ──
describe('T2: Behavior — Contact Form (F8)', () => {
  it('T2-01: contact.js adds submit event listener', () => {
    const js = loadFile('js/contact.js');
    assert.ok(js, 'js/contact.js could not be loaded');
    assert.ok(
      /addEventListener\s*\(\s*['"]submit['"]/i.test(js) ||
      /onsubmit/i.test(js) ||
      /\.submit\s*\(/i.test(js),
      'No submit event listener found in contact.js'
    );
  });

  it('T2-02: contact.js has validation logic', () => {
    const js = loadFile('js/contact.js');
    assert.ok(js, 'js/contact.js could not be loaded');
    assert.ok(
      /required/i.test(js) || /trim\s*\(\s*\)/i.test(js) ||
      /\.length/i.test(js) || /!.*\.value/i.test(js) ||
      /===?\s*['"]['"]/.test(js) || /validate/i.test(js),
      'No validation logic found in contact.js'
    );
  });

  it('T2-03: Contact form fields have required attribute', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const contactRegion = extractRegion(html, 'contact');
    assert.ok(contactRegion, 'Could not extract #contact region');
    // Check that at least some form fields have required attribute
    assert.ok(
      /\brequired\b/i.test(contactRegion),
      'No required attributes found on contact form fields'
    );
  });
});

// ── F11: Bilingual Support Behavior ──
describe('T2: Behavior — Bilingual Support (F11)', () => {
  it('T2-04: i18n.js exports toggleLanguage function', () => {
    const js = loadFile('js/i18n.js');
    assert.ok(js, 'js/i18n.js could not be loaded');
    assert.ok(
      /function\s+toggleLanguage/i.test(js) ||
      /toggleLanguage\s*=/i.test(js) ||
      /toggleLanguage\s*\(/i.test(js),
      'No toggleLanguage function found in i18n.js'
    );
  });

  it('T2-05: i18n.js has Indonesian translation dictionary', () => {
    const js = loadFile('js/i18n.js');
    assert.ok(js, 'js/i18n.js could not be loaded');
    assert.ok(
      /\bid\s*:/i.test(js) || /["']id["']\s*:/i.test(js) ||
      /\bid\s*=\s*\{/i.test(js),
      'No Indonesian (id) translation dictionary found in i18n.js'
    );
  });

  it('T2-06: i18n.js has English translation dictionary', () => {
    const js = loadFile('js/i18n.js');
    assert.ok(js, 'js/i18n.js could not be loaded');
    assert.ok(
      /\ben\s*:/i.test(js) || /["']en["']\s*:/i.test(js) ||
      /\ben\s*=\s*\{/i.test(js),
      'No English (en) translation dictionary found in i18n.js'
    );
  });

  it('T2-07: i18n.js uses localStorage key lang', () => {
    const js = loadFile('js/i18n.js');
    assert.ok(js, 'js/i18n.js could not be loaded');
    assert.ok(
      /localStorage\s*\.\s*(getItem|setItem)\s*\(\s*["']lang["']\s*\)/i.test(js) ||
      /localStorage\s*\[\s*["']lang["']\s*\]/i.test(js),
      'i18n.js does not use localStorage key "lang"'
    );
  });

  it('T2-08: HTML has data-i18n attributes (>=10)', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    const count = countPattern(html, /data-i18n\s*=\s*["']/gi);
    assert.ok(
      count >= 10,
      `Expected at least 10 data-i18n attributes, found ${count}`
    );
  });

  it('T2-09: Language toggle button/element exists in HTML', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /lang(uage)?[-_]?toggle/i.test(html) ||
      /toggle[-_]?lang/i.test(html) ||
      /toggleLanguage/i.test(html) ||
      /id\s*=\s*["'][^"']*lang/i.test(html) ||
      /class\s*=\s*["'][^"']*lang/i.test(html),
      'No language toggle element found in HTML'
    );
  });
});

// ── F3: Navigation Behavior ──
describe('T2: Behavior — Navigation (F3)', () => {
  it('T2-10: main.js handles scroll events', () => {
    const js = loadFile('js/main.js');
    assert.ok(js, 'js/main.js could not be loaded');
    assert.ok(
      /['"]scroll['"]/i.test(js) || /onscroll/i.test(js) ||
      /addEventListener\s*\([^)]*scroll/i.test(js),
      'No scroll event handling found in main.js'
    );
  });

  it('T2-11: CSS has scroll-behavior: smooth', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /scroll-behavior\s*:\s*smooth/i.test(css),
      'CSS does not have scroll-behavior: smooth'
    );
  });
});

// ── F6: Portfolio Behavior ──
describe('T2: Behavior — Portfolio (F6)', () => {
  it('T2-12: portfolio.js creates portfolio items dynamically', () => {
    const js = loadFile('js/portfolio.js');
    assert.ok(js, 'js/portfolio.js could not be loaded');
    assert.ok(
      /createElement/i.test(js) || /innerHTML/i.test(js) ||
      /insertAdjacentHTML/i.test(js) || /template/i.test(js) ||
      /appendChild/i.test(js) || /append\s*\(/i.test(js),
      'portfolio.js does not appear to create DOM elements dynamically'
    );
  });

  it('T2-13: Portfolio items have image references', () => {
    const js = loadFile('js/portfolio.js');
    assert.ok(js, 'js/portfolio.js could not be loaded');
    assert.ok(
      /<img/i.test(js) || /\.src\s*=/i.test(js) ||
      /src\s*=/i.test(js) || /image/i.test(js) ||
      /\.jpg|\.png|\.webp|\.svg/i.test(js),
      'portfolio.js does not reference images'
    );
  });
});

// ── T3: Cross-Cutting / Quality Tests ───────────────────
// 13 tests — Responsive, animations, typography

// ── F12: Responsive Design ──
describe('T3: Cross-Cutting — Responsive (F12)', () => {
  it('T3-01: Viewport meta has width=device-width', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /width=device-width/i.test(html),
      'Viewport meta does not have width=device-width'
    );
  });

  it('T3-02: CSS has media query for mobile (<=360px)', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /@media[^{]*360/i.test(css) ||
      /@media[^{]*max-width\s*:\s*3[6-9]\dpx/i.test(css) ||
      /@media[^{]*max-width\s*:\s*4[0-8]\dpx/i.test(css),
      'No media query for mobile (<=360px) breakpoint found'
    );
  });

  it('T3-03: CSS has media query for tablet (~768px)', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /@media[^{]*768/i.test(css),
      'No media query for tablet (768px) breakpoint found'
    );
  });

  it('T3-04: CSS has media query for desktop (>=1440px)', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /@media[^{]*1440/i.test(css) ||
      /@media[^{]*1200/i.test(css) ||
      /@media[^{]*min-width\s*:\s*1[2-5]\d\dpx/i.test(css),
      'No media query for desktop (>=1440px or >=1200px) breakpoint found'
    );
  });

  it('T3-05: CSS uses flexbox', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /display\s*:\s*flex/i.test(css),
      'CSS does not use display: flex'
    );
  });

  it('T3-06: CSS uses grid', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /display\s*:\s*grid/i.test(css),
      'CSS does not use display: grid'
    );
  });
});

// ── F13: Micro-Animations ──
describe('T3: Cross-Cutting — Animations (F13)', () => {
  it('T3-07: CSS has transition properties (>=3)', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    const count = countPattern(css, /transition\s*:/gi);
    assert.ok(
      count >= 3,
      `Expected at least 3 transition rules, found ${count}`
    );
  });

  it('T3-08: CSS has @keyframes animations (>=1)', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    const count = countPattern(css, /@keyframes\s+/gi);
    assert.ok(
      count >= 1,
      `Expected at least 1 @keyframes animation, found ${count}`
    );
  });

  it('T3-09: CSS has transform properties', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /transform\s*:/i.test(css),
      'CSS does not use transform property'
    );
  });

  it('T3-10: JS uses Intersection Observer for scroll animations', () => {
    const js = loadFile('js/main.js');
    assert.ok(js, 'js/main.js could not be loaded');
    assert.ok(
      /IntersectionObserver/i.test(js),
      'main.js does not use IntersectionObserver'
    );
  });

  it('T3-11: At least 5 distinct animation/transition effects exist', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    // Count distinct animation-related CSS effects:
    // 1. hover transforms (selectors with :hover that have transform)
    // 2. @keyframes definitions
    // 3. transition on different selectors
    // 4. animation properties on selectors

    let effectCount = 0;

    // Count unique @keyframes animations
    const keyframeNames = css.match(/@keyframes\s+[\w-]+/gi);
    if (keyframeNames) effectCount += keyframeNames.length;

    // Count :hover rules that contain transform or opacity changes
    const hoverBlocks = css.match(/:hover\s*\{[^}]*\}/gi);
    if (hoverBlocks) {
      for (const block of hoverBlocks) {
        if (/transform|opacity|color|background|scale|translate|box-shadow/i.test(block)) {
          effectCount++;
        }
      }
    }

    // Count selectors with transition (not inside :hover)
    // Look for transition declarations on distinct selectors
    const transitionSelectors = css.match(/[^{}]+\{[^}]*transition\s*:[^}]*\}/gi);
    if (transitionSelectors) {
      // Count unique selectors
      const uniqueSelectors = new Set();
      for (const block of transitionSelectors) {
        const selectorPart = block.split('{')[0].trim();
        if (selectorPart && !/:hover/i.test(selectorPart)) {
          uniqueSelectors.add(selectorPart);
        }
      }
      effectCount += uniqueSelectors.size;
    }

    assert.ok(
      effectCount >= 5,
      `Expected at least 5 animation/transition effects, found ${effectCount}`
    );
  });
});

// ── F14: Professional Typography ──
describe('T3: Cross-Cutting — Typography (F14)', () => {
  it('T3-12: Google Fonts linked in HTML', () => {
    const html = loadFile('index.html');
    assert.ok(html, 'index.html could not be loaded');
    assert.ok(
      /fonts\.googleapis\.com/i.test(html) || /fonts\.gstatic\.com/i.test(html),
      'No Google Fonts link found in HTML'
    );
  });

  it('T3-13: CSS uses professional font families', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'css/style.css could not be loaded');
    assert.ok(
      /Inter/i.test(css) || /Space\s*Grotesk/i.test(css) ||
      /Poppins/i.test(css) || /Montserrat/i.test(css) ||
      /Roboto/i.test(css),
      'CSS does not reference professional font families (Inter, Poppins, etc.)'
    );
  });
});
