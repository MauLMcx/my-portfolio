/* ============================================
   badge-3d.js — Interactive Lanyard Badge
   Faithful recreation of Vercel Ship '24 badge
   Canvas-based with rope physics, gravity, and drag
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const scene = document.getElementById('badge-3d-scene');
  if (!scene) return;

  // Replace the old card-based badge with a canvas
  scene.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.id = 'badge-canvas';
  canvas.style.width = '100%';
  canvas.style.maxWidth = '450px';
  canvas.style.height = '560px';
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'none';
  scene.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W, H, dpr;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // ---- Physics: Rope segments + badge ----
  const GRAVITY = 0.45;
  const DAMPING = 0.98;
  const ROPE_SEGMENTS = 8;
  const ROPE_LENGTH = 22; // segment length
  const ITERATIONS = 12; // constraint solver iterations

  // Pin point (top center, where lanyard is attached)
  const pinX = W / 2;
  const pinY = 30;

  // Rope points
  class Point {
    constructor(x, y, pinned = false) {
      this.x = x;
      this.y = y;
      this.ox = x; // old x (for Verlet)
      this.oy = y;
      this.pinned = pinned;
    }
  }

  let points = [];
  let dragging = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let mouseX = 0;
  let mouseY = 0;
  let isHovering = false;

  function initRope() {
    points = [];
    const px = W / 2;
    const py = pinY;
    for (let i = 0; i <= ROPE_SEGMENTS; i++) {
      const p = new Point(px, py + i * ROPE_LENGTH, i === 0);
      points.push(p);
    }
  }
  initRope();

  // When resizing, reinit
  window.addEventListener('resize', () => {
    resize();
    initRope();
  });

  // ---- Badge dimensions ----
  const BADGE_W = 200;
  const BADGE_H = 270;
  const BADGE_RADIUS = 14;
  const CLIP_W = 40;
  const CLIP_H = 16;

  // ---- Physics update ----
  function update() {
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.pinned) {
        p.x = W / 2;
        p.y = pinY;
        continue;
      }

      // Verlet integration
      let vx = (p.x - p.ox) * DAMPING;
      let vy = (p.y - p.oy) * DAMPING;

      p.ox = p.x;
      p.oy = p.y;
      p.x += vx;
      p.y += vy + GRAVITY;
    }

    // If dragging the badge (last point area)
    if (dragging !== null) {
      const last = points[points.length - 1];
      last.x = mouseX + dragOffsetX;
      last.y = mouseY + dragOffsetY;
    }

    // Constraint solver
    for (let iter = 0; iter < ITERATIONS; iter++) {
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const diff = (ROPE_LENGTH - dist) / dist;
        const offsetX = dx * diff * 0.5;
        const offsetY = dy * diff * 0.5;

        if (!a.pinned) {
          a.x -= offsetX;
          a.y -= offsetY;
        }
        if (!b.pinned) {
          b.x += offsetX;
          b.y += offsetY;
        }
      }
    }
  }

  // ---- Rendering ----
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw lanyard/rope using smooth curve
    if (points.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      // Smooth curve through points
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      const last = points[points.length - 1];
      const secondLast = points[points.length - 2];
      ctx.quadraticCurveTo(secondLast.x, secondLast.y, last.x, last.y);

      // Lanyard band style — gradient
      const grad = ctx.createLinearGradient(W / 2, pinY, W / 2, last.y);
      grad.addColorStop(0, '#3b82f6');
      grad.addColorStop(0.5, '#8b5cf6');
      grad.addColorStop(1, '#3b82f6');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Thinner highlight line on top
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.quadraticCurveTo(secondLast.x, secondLast.y, last.x, last.y);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Pin point (small circle at top)
    ctx.beginPath();
    ctx.arc(W / 2, pinY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#6b7280';
    ctx.fill();
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 2;
    ctx.stroke();

    // ---- Draw the badge card ----
    const endPt = points[points.length - 1];
    const prevPt = points[points.length - 2];

    // Calculate badge angle from rope direction
    const angle = Math.atan2(endPt.x - prevPt.x, endPt.y - prevPt.y);

    ctx.save();
    ctx.translate(endPt.x, endPt.y);
    ctx.rotate(-angle);

    // Badge clip at top
    const clipY = -BADGE_H / 2 - CLIP_H;
    drawClip(ctx, -CLIP_W / 2, clipY, CLIP_W, CLIP_H + 4);

    // Badge body
    drawBadgeCard(ctx, -BADGE_W / 2, -BADGE_H / 2, BADGE_W, BADGE_H);

    ctx.restore();
  }

  // ---- Draw clip (metal connector) ----
  function drawClip(ctx, x, y, w, h) {
    ctx.beginPath();
    const r = 4;
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();

    const grad = ctx.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, '#6b7280');
    grad.addColorStop(0.3, '#d1d5db');
    grad.addColorStop(0.5, '#f3f4f6');
    grad.addColorStop(0.7, '#d1d5db');
    grad.addColorStop(1, '#6b7280');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Clip hole
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2 - 1, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#1f2937';
    ctx.fill();
  }

  // ---- Draw badge card ----
  function drawBadgeCard(ctx, x, y, w, h) {
    const r = BADGE_RADIUS;

    // Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 8;

    // Card background
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();

    const bgGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    bgGrad.addColorStop(0, '#111827');
    bgGrad.addColorStop(0.5, '#1a1a2e');
    bgGrad.addColorStop(1, '#0f0f1e');
    ctx.fillStyle = bgGrad;
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // ---- Card content ----
    const cx = x + w / 2;
    const contentTop = y + 20;

    // Top bar: MHN.dev + FULL ACCESS
    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.textAlign = 'left';
    // MHN gradient text
    ctx.fillStyle = '#3b82f6';
    ctx.fillText('MHN', x + 18, contentTop + 14);
    ctx.font = '400 12px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('.dev', x + 53, contentTop + 14);

    // FULL ACCESS tag
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.fillStyle = '#10b981';
    ctx.textAlign = 'right';

    const tagText = 'FULL ACCESS';
    const tagW = ctx.measureText(tagText).width + 14;
    const tagX = x + w - 18;
    const tagY = contentTop + 4;

    ctx.beginPath();
    roundRect(ctx, tagX - tagW, tagY, tagW, 18, 9);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#10b981';
    ctx.textAlign = 'center';
    ctx.fillText(tagText, tagX - tagW / 2, tagY + 12);

    // Avatar circle with spinning gradient ring (approximated as static gradient)
    const avatarCx = cx;
    const avatarCy = contentTop + 75;
    const avatarR = 42;

    // Gradient ring
    const ringGrad = ctx.createConicGradient(0, avatarCx, avatarCy);
    ringGrad.addColorStop(0, '#3b82f6');
    ringGrad.addColorStop(0.25, '#8b5cf6');
    ringGrad.addColorStop(0.5, '#ec4899');
    ringGrad.addColorStop(0.75, '#06b6d4');
    ringGrad.addColorStop(1, '#3b82f6');

    ctx.beginPath();
    ctx.arc(avatarCx, avatarCy, avatarR + 3, 0, Math.PI * 2);
    ctx.fillStyle = ringGrad;
    ctx.fill();

    // Inner avatar background
    ctx.beginPath();
    ctx.arc(avatarCx, avatarCy, avatarR, 0, Math.PI * 2);
    ctx.fillStyle = '#0a0a0f';
    ctx.fill();

    // Avatar emoji
    ctx.font = '40px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('👨‍💻', avatarCx, avatarCy + 2);
    ctx.textBaseline = 'alphabetic';

    // Status dot
    ctx.beginPath();
    ctx.arc(avatarCx + 30, avatarCy + 30, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();
    ctx.strokeStyle = '#0a0a0f';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Name
    ctx.font = '700 17px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f0f0f5';
    ctx.fillText('Maula Herga Nusantara', cx, avatarCy + 65);

    // Role
    ctx.font = '500 11px "Inter", sans-serif';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('IT Professional & Creative', cx, avatarCy + 82);

    // Skill chips
    const chips = [
      { text: '🌐 Networking', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
      { text: '🐧 Linux', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
      { text: '🎨 Design', color: '#ec4899', bg: 'rgba(236,72,153,0.12)' },
      { text: '📹 Content', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    ];

    const chipY = avatarCy + 100;
    const chipH = 22;
    ctx.font = '600 9px "Inter", sans-serif';

    let totalChipsW = 0;
    const chipWidths = chips.map(c => ctx.measureText(c.text).width + 18);
    totalChipsW = chipWidths.reduce((a, b) => a + b, 0) + (chips.length - 1) * 6;
    let chipStartX = cx - totalChipsW / 2;

    chips.forEach((chip, i) => {
      const cw = chipWidths[i];
      ctx.beginPath();
      roundRect(ctx, chipStartX, chipY, cw, chipH, 11);
      ctx.fillStyle = chip.bg;
      ctx.fill();
      ctx.strokeStyle = chip.color.replace(')', ',0.3)').replace('rgb', 'rgba');
      ctx.lineWidth = 0.5;
      // Simple border
      ctx.strokeStyle = `${chip.color}40`;
      ctx.stroke();

      ctx.fillStyle = chip.color;
      ctx.textAlign = 'center';
      ctx.fillText(chip.text, chipStartX + cw / 2, chipY + 14.5);
      chipStartX += cw + 6;
    });

    // Divider line
    const divY = chipY + chipH + 14;
    ctx.beginPath();
    ctx.moveTo(x + 18, divY);
    ctx.lineTo(x + w - 18, divY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Bottom: location + school
    ctx.font = '400 10px "Inter", sans-serif';
    ctx.fillStyle = '#6b7280';
    ctx.textAlign = 'left';
    ctx.fillText('📍 Kalimantan', x + 18, divY + 18);
    ctx.fillText('🎓 SMK — TJKT', x + 18, divY + 34);

    // QR code placeholder (bottom right)
    const qrSize = 34;
    const qrX = x + w - 18 - qrSize;
    const qrY = divY + 6;
    ctx.beginPath();
    roundRect(ctx, qrX, qrY, qrSize, qrSize, 4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // QR grid dots
    const gridSize = 4;
    const dotSize = 4;
    const gap = (qrSize - 8) / gridSize;
    for (let gy = 0; gy < gridSize; gy++) {
      for (let gx = 0; gx < gridSize; gx++) {
        const on = ((gx + gy) * 7 + gx * 3) % 3 !== 0;
        ctx.fillStyle = on ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.1)';
        ctx.fillRect(qrX + 4 + gx * gap, qrY + 4 + gy * gap, dotSize, dotSize);
      }
    }

    // Axioo tag
    ctx.font = '500 7.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#06b6d4';
    const axTag = 'AXIOO CLASS PROGRAM';
    const axW = ctx.measureText(axTag).width + 20;
    const axY = divY + 48;

    ctx.beginPath();
    roundRect(ctx, cx - axW / 2, axY, axW, 18, 9);
    ctx.fillStyle = 'rgba(6, 182, 212, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#06b6d4';
    ctx.fillText(axTag, cx, axY + 12);
  }

  // Helper: rounded rect
  function roundRect(ctx, x, y, w, h, r) {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
  }

  // ---- Input handling ----
  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function isOnBadge(mx, my) {
    const endPt = points[points.length - 1];
    const dx = mx - endPt.x;
    const dy = my - endPt.y;
    return Math.abs(dx) < BADGE_W / 2 + 20 && Math.abs(dy) < BADGE_H / 2 + 20;
  }

  function onDown(e) {
    e.preventDefault();
    const { x, y } = getPos(e);
    mouseX = x;
    mouseY = y;

    if (isOnBadge(x, y)) {
      const endPt = points[points.length - 1];
      dragOffsetX = endPt.x - x;
      dragOffsetY = endPt.y - y;
      dragging = true;
      canvas.style.cursor = 'grabbing';
    }
  }

  function onMove(e) {
    e.preventDefault();
    const { x, y } = getPos(e);
    mouseX = x;
    mouseY = y;

    if (!dragging) {
      canvas.style.cursor = isOnBadge(x, y) ? 'grab' : 'default';
    }
  }

  function onUp(e) {
    if (dragging) {
      dragging = null;
      canvas.style.cursor = 'grab';
    }
  }

  canvas.addEventListener('mousedown', onDown);
  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('mouseup', onUp);
  canvas.addEventListener('mouseleave', onUp);

  canvas.addEventListener('touchstart', onDown, { passive: false });
  canvas.addEventListener('touchmove', onMove, { passive: false });
  canvas.addEventListener('touchend', onUp);

  // ---- Animation loop ----
  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }
  loop();
});
