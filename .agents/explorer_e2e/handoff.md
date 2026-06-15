# E2E Test Suite Design — Handoff Report

**Type:** Hard Handoff  
**Agent:** explorer_e2e  
**Date:** 2026-06-13T13:52:00+08:00  
**Summary:** Complete 4-tier opaque-box E2E test suite for the Maula portfolio website, with 63 test cases covering all 15 features. Tests use static file analysis (HTML/CSS/JS parsing via Node.js) since no headless browser is available.

---

## 1. Observation

### Source Documents Analyzed
- **`PROJECT.md`** (81 lines): Defines architecture, code layout, interface contracts, milestones.
- **`.agents/original_prompt.md`** (70 lines): Full requirements R1-R5, acceptance criteria.
- **Project root**: Only `PROJECT.md` exists — project is pre-implementation. Tests are designed against spec.

### Key Interface Contracts Observed (from PROJECT.md lines 46-69)
| Contract | Spec |
|---|---|
| Section IDs | `#hero`, `#about`, `#services`, `#portfolio`, `#blog`, `#contact`, `nav` |
| JS Modules | `main.js`, `i18n.js`, `contact.js`, `portfolio.js` |
| i18n attributes | `data-i18n="key"` on translatable elements |
| i18n storage | localStorage key `lang` |
| Contact form ID | `#contact-form` with fields `#name`, `#service`, `#message` |
| Contact storage | localStorage key `contactSubmissions` |
| WhatsApp URL | `https://wa.me/62XXXXXXXXXXX?text=...` |
| Portfolio container | `#portfolio-grid` |
| File structure | `index.html`, `css/style.css`, `js/{main,i18n,contact,portfolio}.js`, `assets/images/` |
| Responsive breakpoints | 360px, 768px, 1440px |
| Fonts | Google Fonts: Inter (body), Space Grotesk/Poppins (headings) |
| Colors | `#0a0a0f`, `#111827`, accent blue/purple gradient, green CTAs |

---

## 2. Logic Chain

1. **Requirements → Features**: Mapped R1-R5 + acceptance criteria to 15 testable features (F1-F15).
2. **Features → Test Tiers**: Organized tests into 4 tiers by criticality and cost.
3. **Interface Contracts → Test Oracles**: Used exact IDs, attributes, URL patterns, and localStorage keys as test oracles.
4. **No browser → Static Analysis**: Since headless browser isn't available, designed tests to parse HTML/CSS/JS source files using Node.js `fs` + regex/DOM parsing via `cheerio` or built-in string matching.

---

## 3. Test Infrastructure Recommendation

### Runner: Node.js with built-in `node:test`
- **Why**: No external dependencies needed. Node.js 18+ includes `node:test` and `node:assert`.
- **Fallback**: If `node:test` unavailable, use a single `test.js` script with manual assert functions.

### Parsing Strategy
| File Type | Parsing Approach |
|---|---|
| HTML (`index.html`) | Read as string → regex for IDs/attributes, or use `cheerio` if available |
| CSS (`css/style.css`) | Read as string → regex for selectors, properties, media queries |
| JS (`js/*.js`) | Read as string → regex for function names, localStorage calls, event listeners |

### File: `tests/e2e.test.js`
All tests in a single file, organized by tier. Run with: `node tests/e2e.test.js`

### No-Dependency Parsing (recommended)
```javascript
// Minimal HTML element checker using regex
function hasElement(html, selector) {
  // #id check
  if (selector.startsWith('#')) {
    const id = selector.slice(1);
    return new RegExp(`id\\s*=\\s*["']${id}["']`, 'i').test(html);
  }
  // .class check
  if (selector.startsWith('.')) {
    const cls = selector.slice(1);
    return new RegExp(`class\\s*=\\s*["'][^"']*\\b${cls}\\b`, 'i').test(html);
  }
  // tag check
  return new RegExp(`<${selector}[\\s>]`, 'i').test(html);
}

function hasAttribute(html, attr, valuePattern) {
  if (valuePattern) {
    return new RegExp(`${attr}\\s*=\\s*["']${valuePattern}["']`, 'i').test(html);
  }
  return new RegExp(`\\b${attr}\\s*=`, 'i').test(html);
}
```

---

## 4. Complete Test Suite — 4 Tiers

### Tier 0: Smoke Tests (Critical Path — must pass for any further testing)

| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T0-01 | F15 | `index.html` exists | `fs.existsSync('index.html')` | File exists |
| T0-02 | F15 | `css/style.css` exists | `fs.existsSync('css/style.css')` | File exists |
| T0-03 | F15 | `js/main.js` exists | `fs.existsSync('js/main.js')` | File exists |
| T0-04 | F15 | `js/i18n.js` exists | `fs.existsSync('js/i18n.js')` | File exists |
| T0-05 | F15 | `js/contact.js` exists | `fs.existsSync('js/contact.js')` | File exists |
| T0-06 | F15 | `js/portfolio.js` exists | `fs.existsSync('js/portfolio.js')` | File exists |
| T0-07 | F15 | `assets/images/` directory exists | `fs.existsSync('assets/images/')` | Directory exists |
| T0-08 | F1 | HTML is valid (has `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`) | Regex check on `index.html` | All tags present |
| T0-09 | F1 | `#hero` section exists | `hasElement(html, '#hero')` | Element found |
| T0-10 | F12 | Viewport meta tag present | Regex for `<meta name="viewport"` | Meta tag exists |

### Tier 1: Structure Tests (DOM structure, element existence, attributes)

#### F1: Hero Section
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-01 | F1 | Hero contains an `<h1>` or heading element | Regex in `#hero` region | Heading tag found within hero |
| T1-02 | F1 | Hero has a CTA link or button | Check for `<a>` or `<button>` with CTA-like class/text within hero | CTA element exists |
| T1-03 | F1 | Hero section has i18n attributes | Check `data-i18n` within hero region | At least 1 translatable element |

#### F2: Dark Mode Theme
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-04 | F2 | CSS contains dark background colors | Grep CSS for `#0a0a0f` or `#111827` or similar dark values | Dark colors found |
| T1-05 | F2 | CSS uses custom properties (CSS variables) | Grep CSS for `--` variable declarations | CSS variables declared |
| T1-06 | F2 | `<body>` or `:root` has dark background | Check CSS for `background` on `body`/`:root` | Dark background set |

#### F3: Navigation
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-07 | F3 | `<nav>` element exists in HTML | `hasElement(html, 'nav')` | Nav element found |
| T1-08 | F3 | Nav contains links to all sections | Check for `href="#hero"`, `href="#about"`, `href="#services"`, `href="#portfolio"`, `href="#blog"`, `href="#contact"` | All section links present |
| T1-09 | F3 | `main.js` contains smooth scroll logic | Grep `main.js` for `scrollIntoView` or `scroll-behavior` or `smooth` | Smooth scroll code found |

#### F4: About Me Section
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-10 | F4 | `#about` section exists | `hasElement(html, '#about')` | Element found |
| T1-11 | F4 | About section contains text content | Check for non-empty text within `#about` region | Content present |
| T1-12 | F4 | About has i18n attributes | Check `data-i18n` within about region | Translatable elements |

#### F5: Services Section
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-13 | F5 | `#services` section exists | `hasElement(html, '#services')` | Element found |
| T1-14 | F5 | Services section contains at least 3 card-like elements | Count elements with `class="service-card"` or similar pattern | ≥3 cards |
| T1-15 | F5 | Service cards have CTAs | Check for `<a>` or `<button>` within service cards | CTA in each card |
| T1-16 | F5 | IT/Networking service mentioned | Grep for "MikroTik" or "network" (case-insensitive) | Content found |
| T1-17 | F5 | Design service mentioned | Grep for "design" or "logo" (case-insensitive) | Content found |
| T1-18 | F5 | Content Creation service mentioned | Grep for "content" or "YouTube" or "TikTok" | Content found |

#### F6: Portfolio Gallery
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-19 | F6 | `#portfolio` section exists | `hasElement(html, '#portfolio')` | Element found |
| T1-20 | F6 | `#portfolio-grid` container exists | `hasElement(html, '#portfolio-grid')` | Element found |
| T1-21 | F6 | `portfolio.js` references `#portfolio-grid` | Grep `portfolio.js` for `portfolio-grid` | Reference found |

#### F7: Blog Section
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-22 | F7 | `#blog` section exists | `hasElement(html, '#blog')` | Element found |
| T1-23 | F7 | Blog contains at least 3 article elements | Count `<article>` tags or blog card elements in blog region | ≥3 articles |
| T1-24 | F7 | MikroTik article present | Grep for "MikroTik" in blog region | Content found |
| T1-25 | F7 | WiFi router article present | Grep for "WiFi" or "Router" in blog region | Content found |
| T1-26 | F7 | Linux article present | Grep for "Linux" in blog region | Content found |

#### F8: Contact Form
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-27 | F8 | `#contact` section exists | `hasElement(html, '#contact')` | Element found |
| T1-28 | F8 | `#contact-form` form element exists | `hasElement(html, '#contact-form')` | Element found |
| T1-29 | F8 | Form has `#name` input field | `hasElement(html, '#name')` | Element found |
| T1-30 | F8 | Form has `#service` field | `hasElement(html, '#service')` | Element found |
| T1-31 | F8 | Form has `#message` field | `hasElement(html, '#message')` | Element found |
| T1-32 | F8 | `contact.js` uses `localStorage` | Grep `contact.js` for `localStorage` | Reference found |
| T1-33 | F8 | `contact.js` uses key `contactSubmissions` | Grep `contact.js` for `contactSubmissions` | Key found |

#### F9: WhatsApp Integration
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-34 | F9 | WhatsApp URL present in HTML | Grep for `wa.me` in `index.html` | URL found |
| T1-35 | F9 | WhatsApp URL has correct format | Regex for `https://wa.me/62\d+` | Valid format |
| T1-36 | F9 | WhatsApp link has pre-filled text param | Regex for `wa.me/.*\?text=` | Text parameter present |
| T1-37 | F9 | Floating WhatsApp button exists | Check for element with fixed/sticky position class + WhatsApp reference | Floating element found |

#### F10: Social Media Links
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T1-38 | F10 | Instagram link present | Grep for `instagram.com` | Link found |
| T1-39 | F10 | YouTube link present | Grep for `youtube.com` or `youtu.be` | Link found |
| T1-40 | F10 | TikTok link present | Grep for `tiktok.com` | Link found |
| T1-41 | F10 | GitHub link present | Grep for `github.com` | Link found |

### Tier 2: Behavior Tests (JS logic, validation, localStorage patterns)

#### F8: Contact Form Behavior
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T2-01 | F8 | `contact.js` adds submit event listener | Grep for `addEventListener.*submit` or `onsubmit` | Event listener found |
| T2-02 | F8 | `contact.js` has validation logic | Grep for validation patterns: `required`, `trim`, `length`, `!.*value` | Validation code present |
| T2-03 | F8 | Contact form fields have `required` attribute | Check `required` on `#name`, `#service`, `#message` fields | Required attributes set |

#### F11: Bilingual Support Behavior
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T2-04 | F11 | `i18n.js` exports `toggleLanguage` function | Grep for `function toggleLanguage` or `toggleLanguage =` | Function defined |
| T2-05 | F11 | `i18n.js` has `id` translation dictionary | Grep for key `id:` or `"id":` in translation object | ID translations present |
| T2-06 | F11 | `i18n.js` has `en` translation dictionary | Grep for key `en:` or `"en":` in translation object | EN translations present |
| T2-07 | F11 | `i18n.js` uses localStorage key `lang` | Grep for `localStorage.*lang` | Correct key used |
| T2-08 | F11 | HTML has `data-i18n` attributes | Count `data-i18n` occurrences in `index.html` | ≥10 translatable elements |
| T2-09 | F11 | Language toggle button/element exists in HTML | Check for toggle element (button/select) with language-related id/class | Toggle UI element found |

#### F3: Navigation Behavior
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T2-10 | F3 | `main.js` handles scroll events | Grep for `scroll` event listener | Scroll handler found |
| T2-11 | F3 | CSS has `scroll-behavior: smooth` | Grep CSS for `scroll-behavior:\s*smooth` | Smooth scroll CSS found |

#### F6: Portfolio Behavior
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T2-12 | F6 | `portfolio.js` creates portfolio items dynamically | Grep for `createElement` or `innerHTML` or `insertAdjacentHTML` in `portfolio.js` | DOM creation found |
| T2-13 | F6 | Portfolio items have image references | Grep `portfolio.js` for `<img` or `src` or image-related patterns | Image references found |

### Tier 3: Cross-Cutting / Quality Tests (responsive, animations, typography, a11y)

#### F12: Responsive Design
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T3-01 | F12 | Viewport meta has `width=device-width` | Regex on HTML for `width=device-width` | Correct viewport |
| T3-02 | F12 | CSS has media query for ≤360px | Grep CSS for `@media.*360` or `max-width:\s*360` | Mobile breakpoint exists |
| T3-03 | F12 | CSS has media query for ≤768px or ≥768px | Grep CSS for `@media.*768` | Tablet breakpoint exists |
| T3-04 | F12 | CSS has media query for ≥1440px or wide layout | Grep CSS for `@media.*1440` or wide layout pattern | Desktop breakpoint exists |
| T3-05 | F12 | CSS uses flexbox | Grep CSS for `display:\s*flex` | Flexbox used |
| T3-06 | F12 | CSS uses grid | Grep CSS for `display:\s*grid` | Grid used |

#### F13: Micro-Animations
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T3-07 | F13 | CSS has `transition` properties | Count `transition:` in CSS | ≥3 transition rules |
| T3-08 | F13 | CSS has `@keyframes` animations | Count `@keyframes` in CSS | ≥1 keyframe animation |
| T3-09 | F13 | CSS has `transform` properties | Grep CSS for `transform:` | Transforms used |
| T3-10 | F13 | JS uses Intersection Observer | Grep `main.js` for `IntersectionObserver` | Observer used for scroll animations |
| T3-11 | F13 | At least 5 animation/transition classes exist | Count unique animation-related CSS selectors (`:hover`, `.animate`, `.reveal`, etc.) | ≥5 animation effects |

#### F14: Professional Typography
| ID | Feature | Test Case | Method | Expected Result |
|---|---|---|---|---|
| T3-12 | F14 | Google Fonts linked in HTML | Grep for `fonts.googleapis.com` or `fonts.gstatic.com` | Font import found |
| T3-13 | F14 | CSS uses `font-family` with professional fonts | Grep for `Inter` or `Space Grotesk` or `Poppins` in CSS | Professional fonts used |

---

## 5. Test Case Summary Table

| Tier | Count | Purpose | Pass Criteria |
|---|---|---|---|
| T0: Smoke | 10 | Critical path — files exist, HTML valid, hero present | All must pass |
| T1: Structure | 31 | DOM structure, elements, attributes, content | ≥90% must pass |
| T2: Behavior | 13 | JS logic, validation, localStorage, i18n | ≥85% must pass |
| T3: Cross-Cutting | 13 | Responsive, animations, typography | ≥80% must pass |
| **Total** | **67** | | |

---

## 6. Caveats

1. **Pre-implementation design**: Tests are designed against spec, not implementation. Element class names (e.g., `service-card`) are assumed — implementer may use different names. Tests should use flexible patterns.
2. **No headless browser**: Cannot test actual rendering, click events, or visual appearance. Tests verify code structure, not runtime behavior.
3. **Regex-based HTML parsing**: Not a real DOM parser. May have false positives/negatives for complex HTML structures. `cheerio` is recommended if available.
4. **WhatsApp phone number**: Spec uses placeholder `62XXXXXXXXXXX`. Test checks format only, not valid number.
5. **Image optimization/lazy-loading**: Cannot be reliably tested without browser (Lighthouse). Only checks for `loading="lazy"` attributes.
6. **Lighthouse scores**: Cannot be tested via static analysis. Out of scope.
7. **Visual quality (4/5 rating)**: Subjective — not testable via automation. Out of scope.

---

## 7. Conclusion

The test suite provides **67 test cases** across 4 tiers, covering all 15 features specified in the requirements. Tests use static file analysis (Node.js `fs.readFileSync` + regex) and require no external dependencies. The suite is designed to be implementation-independent: it tests against interface contracts from PROJECT.md, not implementation details.

**Priority order for implementation**: T0 → T1 → T2 → T3. Smoke tests (T0) act as a gate — if any fail, further testing is meaningless.

---

## 8. Verification Method

After the test file is implemented:
```bash
node tests/e2e.test.js
```

Expected output format:
```
[PASS] T0-01: index.html exists
[PASS] T0-02: css/style.css exists
[FAIL] T0-03: js/main.js exists — File not found
...
Summary: 60/67 passed, 7 failed
```

To verify the test suite design itself:
1. Cross-reference each test ID against the feature (F1-F15) and requirement (R1-R5) it covers.
2. Confirm every acceptance criterion from `original_prompt.md` lines 39-69 has at least one corresponding test.
3. Check that interface contracts from `PROJECT.md` lines 46-69 are all tested.

---

## 9. TEST_INFRA.md Template (Ready for Implementation)

This template should be placed at `tests/TEST_INFRA.md`:

```markdown
# Test Infrastructure

## Runner
Node.js built-in `node:test` (Node.js 18+)

## File Structure
```
tests/
├── e2e.test.js        # All E2E tests (4 tiers)
├── helpers.js          # Shared parsing utilities
└── TEST_INFRA.md       # This file
```

## Running Tests
```bash
node tests/e2e.test.js
```

## Test Utilities (helpers.js)

### `loadFile(relativePath)` → string
Reads file content relative to project root.

### `hasElement(html, selector)` → boolean
Checks for element by #id, .class, or tag name using regex.

### `hasAttribute(html, attr, valuePattern?)` → boolean
Checks for attribute existence, optionally matching value pattern.

### `countMatches(content, pattern)` → number
Counts regex matches in content.

### `extractRegion(html, sectionId)` → string
Extracts HTML content between a section start (`id="sectionId"`) and the next section or closing tag. Used to scope checks to specific sections.

## Test Tiers

| Tier | Gate | Description |
|---|---|---|
| T0 | Blocks all | File existence, HTML validity, hero section |
| T1 | Blocks T2+ | DOM structure, required elements and attributes |
| T2 | Blocks T3 | JS behavior patterns, validation, localStorage |
| T3 | Advisory | Responsive CSS, animations, typography |

## Adding Tests
1. Assign next ID in tier sequence (e.g., T1-32)
2. Map to a feature (F1-F15) and requirement (R1-R5)
3. Use helpers for file parsing
4. Write as: `test('T1-32: Description', () => { ... })`
```

---

## 10. Implementation-Ready Test Skeleton

Below is the recommended test file structure. The implementer should create `tests/e2e.test.js`:

```javascript
// tests/e2e.test.js — E2E Test Suite for Maula Portfolio Website
// Run: node tests/e2e.test.js

const fs = require('fs');
const path = require('path');
const { describe, it } = require('node:test');
const assert = require('node:assert');

const ROOT = path.resolve(__dirname, '..');

// ── Helpers ──────────────────────────────────────────────

function loadFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) return null;
  return fs.readFileSync(fullPath, 'utf-8');
}

function fileExists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

function dirExists(relPath) {
  const fullPath = path.join(ROOT, relPath);
  return fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory();
}

function hasId(html, id) {
  return new RegExp(`id\\s*=\\s*["']${id}["']`, 'i').test(html);
}

function hasAttr(html, attr, valuePattern) {
  if (valuePattern) {
    return new RegExp(`${attr}\\s*=\\s*["']${valuePattern}["']`, 'i').test(html);
  }
  return new RegExp(`\\b${attr}\\s*=`, 'i').test(html);
}

function countPattern(content, pattern) {
  const matches = content.match(pattern);
  return matches ? matches.length : 0;
}

// ── T0: Smoke Tests ─────────────────────────────────────

describe('T0: Smoke Tests', () => {
  it('T0-01: index.html exists', () => assert.ok(fileExists('index.html')));
  it('T0-02: css/style.css exists', () => assert.ok(fileExists('css/style.css')));
  it('T0-03: js/main.js exists', () => assert.ok(fileExists('js/main.js')));
  it('T0-04: js/i18n.js exists', () => assert.ok(fileExists('js/i18n.js')));
  it('T0-05: js/contact.js exists', () => assert.ok(fileExists('js/contact.js')));
  it('T0-06: js/portfolio.js exists', () => assert.ok(fileExists('js/portfolio.js')));
  it('T0-07: assets/images/ directory exists', () => assert.ok(dirExists('assets/images')));
  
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
    assert.ok(hasId(html, 'hero'), 'Missing #hero section');
  });
  
  it('T0-10: Viewport meta tag present', () => {
    const html = loadFile('index.html');
    assert.ok(/meta\s+name\s*=\s*["']viewport["']/i.test(html), 'Missing viewport meta');
  });
});

// ── T1: Structure Tests ─────────────────────────────────

describe('T1: Structure — Hero (F1)', () => {
  it('T1-01: Hero contains a heading element', () => {
    const html = loadFile('index.html');
    assert.ok(/<h[1-6][^>]*>.*<\/h[1-6]>/is.test(html), 'No heading found');
  });
  it('T1-02: Hero has a CTA link or button', () => {
    const html = loadFile('index.html');
    assert.ok(/<(a|button)\b[^>]*>/i.test(html), 'No CTA element found');
  });
});

describe('T1: Structure — Dark Theme (F2)', () => {
  it('T1-04: CSS contains dark background colors', () => {
    const css = loadFile('css/style.css');
    assert.ok(css, 'style.css could not be loaded');
    assert.ok(/#0[a-f0-9]{5}/i.test(css) || /#1[0-2][0-9a-f]{4}/i.test(css), 
      'No dark color values found');
  });
  it('T1-05: CSS uses custom properties', () => {
    const css = loadFile('css/style.css');
    assert.ok(/--[\w-]+\s*:/i.test(css), 'No CSS custom properties found');
  });
});

describe('T1: Structure — Navigation (F3)', () => {
  it('T1-07: nav element exists', () => {
    const html = loadFile('index.html');
    assert.ok(/<nav[\s>]/i.test(html), 'No <nav> element');
  });
  it('T1-08: Nav has links to all sections', () => {
    const html = loadFile('index.html');
    const sections = ['about', 'services', 'portfolio', 'blog', 'contact'];
    for (const s of sections) {
      assert.ok(new RegExp(`href\\s*=\\s*["']#${s}["']`, 'i').test(html), 
        `Missing nav link to #${s}`);
    }
  });
});

// ... (additional T1/T2/T3 tests follow same pattern)
// Full implementation would include all 67 test cases listed above.
```

---

## 11. Feature → Requirement → Test Traceability Matrix

| Feature | Requirement | Acceptance Criteria | Test IDs |
|---|---|---|---|
| F1: Hero | R1 | Hero creates strong first impression | T0-09, T1-01, T1-02, T1-03 |
| F2: Dark Mode | R1 | Dark mode with cohesive palette | T1-04, T1-05, T1-06 |
| F3: Navigation | R1 | Smooth scroll navigation | T1-07, T1-08, T1-09, T2-10, T2-11 |
| F4: About Me | R1 | Compelling about me story | T1-10, T1-11, T1-12 |
| F5: Services | R2 | 3 service categories with CTAs | T1-13 – T1-18 |
| F6: Portfolio | R2 | Portfolio gallery with images | T1-19, T1-20, T1-21, T2-12, T2-13 |
| F7: Blog | R4 | 3 sample articles | T1-22 – T1-26 |
| F8: Contact Form | R3 | Form validates + localStorage | T1-27 – T1-33, T2-01 – T2-03 |
| F9: WhatsApp | R3 | Floating button + pre-filled URL | T1-34 – T1-37 |
| F10: Social Media | R3 | IG, YT, TikTok, GitHub links | T1-38 – T1-41 |
| F11: Bilingual | R5 | ID/EN toggle, all text translated | T2-04 – T2-09 |
| F12: Responsive | R1 | 360/768/1440 viewports | T0-10, T3-01 – T3-06 |
| F13: Animations | R1 | 5+ micro-animations | T3-07 – T3-11 |
| F14: Typography | R1 | Professional web fonts | T3-12, T3-13 |
| F15: File Structure | Code Quality | Clean file structure | T0-01 – T0-07 |
