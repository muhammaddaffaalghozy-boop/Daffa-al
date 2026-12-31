(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const arrowSvg = (extraClass = "") => `
    <svg class="arrow-icon ${extraClass}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const socialGlyph = (type) => {
    const icons = {
      instagram: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
      tiktok: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4v9.5a3.5 3.5 0 1 1-2.5-3.35V7.2a6.4 6.4 0 1 0 5.5 6.3V9.1a5.8 5.8 0 0 0 3 1V7.2A3.6 3.6 0 0 1 16.4 4H14Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
      youtube: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M10.2 9.4l5 2.6-5 2.6V9.4Z" fill="currentColor"/></svg>`,
      threads: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.6 11.4c-.3-4.6-3-7.4-7-7.4-4.2 0-7.2 3.1-7.2 8s3 8 7.6 8c2.9 0 5.2-1.2 6.5-3.2M12.2 9.2c1.8 0 2.9 1 3 2.5.1 2.2-1.2 3.6-3.1 3.6-1.4 0-2.4-.7-2.4-1.8 0-1.2 1.1-1.9 2.7-1.9 1.7 0 3.7.7 4.7 2.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
      linkedin: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5v6M8 7.7v.1M12 16.5v-6m0 2c0-1.3 1-2 2.2-2s2.3.8 2.3 2.4v3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
    };
    return icons[type] || icons.instagram;
  };

  // Ikon 3D kaca buatan sendiri (SVG dengan gradasi biru-ungu transparan + highlight)
  const glassIcon = (name) => {
    const defs = (id) => `
      <defs>
        <linearGradient id="${id}-a" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stop-color="#e0e7ff" stop-opacity="0.92"/>
          <stop offset="45%" stop-color="#6b8cff" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="#4c3d99" stop-opacity="0.9"/>
        </linearGradient>
        <linearGradient id="${id}-b" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>
          <stop offset="55%" stop-color="#9b7dff" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#1e2240" stop-opacity="0.6"/>
        </linearGradient>
        <radialGradient id="${id}-glow" cx="32%" cy="28%" r="60%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>`;

    const map = {
      whatsapp: `
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
          ${defs("gw")}
          <path d="M40 10C23.5 10 10 23.2 10 39.5c0 5.7 1.6 11 4.5 15.5L11 69l14.6-3.3c4.3 2.3 9.2 3.5 14.4 3.5 16.5 0 30-13.2 30-29.5S56.5 10 40 10Z" fill="url(#gw-a)" stroke="url(#gw-b)" stroke-width="2.2"/>
          <path d="M40 15C26.4 15 15.3 26 15.3 39.5c0 4.9 1.5 9.6 4.1 13.5l-2.1 8.8 9-2c3.9 2.2 8.5 3.4 13.7 3.4 13.6 0 24.7-11 24.7-24.5S53.6 15 40 15Z" fill="url(#gw-glow)" opacity="0.45"/>
          <path d="M31.7 28.5c-.7-1.6-1.5-1.6-2.2-1.6h-1.8c-.6 0-1.6.2-2.4 1.1-.8.9-3.1 3-3.1 7.4s3.2 8.6 3.6 9.2c.5.6 6.2 9.8 15.3 13.4 7.5 3 9 2.4 10.6 2.2 1.6-.2 5.2-2.1 6-4.2.7-2.1.7-3.8.5-4.2-.2-.4-.8-.6-1.7-1.1-.9-.4-5.2-2.6-6-2.9-.8-.3-1.4-.4-2 .4-.6.9-2.3 2.9-2.8 3.5-.5.6-1 .7-1.9.2-.9-.4-3.7-1.4-7-4.3-2.6-2.3-4.3-5.1-4.8-6-.5-.9-.1-1.3.4-1.8.4-.4.9-1 1.3-1.6.4-.5.6-.9.9-1.5.3-.6.1-1.1-.1-1.5-.2-.4-2-4.9-2.8-6.7Z" fill="#eef2ff" fill-opacity="0.95"/>
        </svg>`,
      prism: `
        <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
          ${defs("gp")}
          <polygon points="42,8 72,26 72,58 42,76 12,58 12,26" fill="url(#gp-a)" stroke="url(#gp-b)" stroke-width="2"/>
          <polygon points="42,8 72,26 42,42 12,26" fill="#e0e7ff" fill-opacity="0.45"/>
          <polygon points="42,42 72,26 72,58 42,76" fill="#2e3168" fill-opacity="0.45"/>
          <line x1="42" y1="42" x2="42" y2="76" stroke="#c7d2fe" stroke-opacity="0.7" stroke-width="1.5"/>
          <circle cx="32" cy="24" r="9" fill="url(#gp-glow)"/>
        </svg>`,
      rings: `
        <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
          ${defs("gr")}
          <circle cx="33" cy="42" r="20" fill="url(#gr-a)" stroke="url(#gr-b)" stroke-width="3"/>
          <circle cx="51" cy="42" r="20" fill="url(#gr-a)" fill-opacity="0.65" stroke="url(#gr-b)" stroke-width="3"/>
          <circle cx="33" cy="42" r="10" fill="#151720" stroke="#c7d2fe" stroke-opacity="0.65" stroke-width="1.5"/>
          <circle cx="51" cy="42" r="10" fill="#151720" stroke="#c7d2fe" stroke-opacity="0.65" stroke-width="1.5"/>
          <ellipse cx="28" cy="29" rx="10" ry="6" transform="rotate(-24 28 29)" fill="url(#gr-glow)"/>
        </svg>`,
      orb: `
        <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
          ${defs("go")}
          <circle cx="42" cy="42" r="24" fill="url(#go-a)" stroke="url(#go-b)" stroke-width="2"/>
          <ellipse cx="42" cy="42" rx="34" ry="11" transform="rotate(-18 42 42)" stroke="#c7d2fe" stroke-opacity="0.82" stroke-width="3.2"/>
          <circle cx="34" cy="31" r="13" fill="url(#go-glow)"/>
          <circle cx="58" cy="26" r="4" fill="#e0e7ff" fill-opacity="0.85"/>
        </svg>`,
      diamond: `
        <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
          ${defs("gd")}
          <path d="M42 10L68 38L42 74L16 38L42 10Z" fill="url(#gd-a)" stroke="url(#gd-b)" stroke-width="2"/>
          <path d="M16 38H68L42 10L16 38Z" fill="#e0e7ff" fill-opacity="0.38"/>
          <path d="M42 10L53 38L42 74L31 38L42 10Z" fill="#ffffff" fill-opacity="0.22"/>
          <circle cx="35" cy="27" r="10" fill="url(#gd-glow)"/>
        </svg>`,
      www: `
        <svg viewBox="0 0 96 52" fill="none" aria-hidden="true">
          ${defs("gwww")}
          <text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="30" letter-spacing="2" fill="url(#gwww-a)" stroke="url(#gwww-b)" stroke-width="1.2">WWW</text>
        </svg>`
    };

    return map[name] || map.prism;
  };

  // 1. Render Kartu ID
  const profile = data.profile || {};
  const backRole = document.getElementById("backRole");
  if (backRole) backRole.textContent = profile.role || "";
  const backName = document.getElementById("backName");
  if (backName) backName.textContent = profile.name || "";
  const backHandle = document.getElementById("backHandle");
  if (backHandle) backHandle.textContent = profile.username || "";
  const backPassId = document.getElementById("backPassId");
  if (backPassId) backPassId.textContent = profile.barcodeText || "MR-ALGHOZY-2026";
  const lines = Array.isArray(profile.displayNameLines) && profile.displayNameLines.length
    ? profile.displayNameLines
    : [profile.name || ""];
  document.getElementById("profileName").innerHTML = lines.map(escapeHtml).join("<br>");
  document.getElementById("profileUsername").textContent = profile.username || "";

  // Decorative deterministic barcode
  const barcodeEl = document.getElementById("profileBarcode");
  const seedStr = profile.barcodeText || profile.username || "ALGHOZY";
  const bars = [];
  for (let i = 0; i < 28; i++) {
    const code = seedStr.charCodeAt(i % seedStr.length);
    const width = ((code + i * 7) % 3) + 1;
    bars.push(`<span style="width:${width}px;opacity:${i % 4 === 0 ? 0.95 : 0.72}"></span>`);
  }
  barcodeEl.innerHTML = bars.join("");

  // Photo with graceful placeholder fallback
  const photoImg = document.getElementById("profilePhoto");
  const photoFallback = document.getElementById("photoFallback");
  document.getElementById("fallbackInitials").textContent = profile.initials || "DA";
  photoImg.alt = profile.photoAlt || profile.name || "Foto profil";

  const showFallback = () => {
    photoImg.style.display = "none";
    photoFallback.hidden = false;
  };

  if (profile.photo) {
    photoImg.addEventListener("error", showFallback, { once: true });
    photoImg.src = profile.photo;
  } else {
    showFallback();
  }

  // Smooth 2D spring-damper pendulum lanyard physics (diagonal strap + inertia)
  const idCard = document.getElementById("idCard");
  const pendulum = document.getElementById("lanyardPendulum");
  const strap = document.getElementById("lanyardStrap");

  if (idCard && pendulum && strap && !prefersReducedMotion) {
    // Rest offset from top-center anchor (0, 0) to clip pin (0, REST_Y)
    const REST_Y = 52;
    const STRAP_OVERLAP = 12;

    // Spring state
    let px = 0;        // displacement X from rest
    let py = 0;        // displacement Y from rest
    let vx = 0;
    let vy = 0;

    // Target while dragging
    let targetX = 0;
    let targetY = 0;

    // Card angular pendulum state (degrees)
    let angle = 0;
    let angVel = 0;

    // Subtle 3D tilt
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    let isDragging = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let lastTime = 0;
    let idlePhase = 0;
    let rafId = null;

    // Soft rubber-band limit only at extreme pull distance
    const softLimit = (val, limit) => {
      const abs = Math.abs(val);
      if (abs <= limit) return val;
      return Math.sign(val) * (limit + (abs - limit) * 0.28);
    };

    const renderLanyard = () => {
      const pinX = px;
      const pinY = REST_Y + py;

      // Strap connects straight from top anchor (0, 0) to clip pin (pinX, pinY)
      const strapLen = Math.max(24, Math.hypot(pinX, pinY));
      const strapDeg = -Math.atan2(pinX, pinY) * (180 / Math.PI);

      strap.style.height = `${(strapLen + STRAP_OVERLAP).toFixed(2)}px`;
      strap.style.transform = `rotate(${strapDeg.toFixed(2)}deg)`;

      // Card follows clip pin and swings with smooth angular inertia
      pendulum.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg)`;

      // Subtle holographic 3D perspective tilt on card itself
      idCard.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    };

    const updateSheen = (clientX, clientY) => {
      const rect = idCard.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      targetTiltY = (nx - 0.5) * 14;
      targetTiltX = (0.5 - ny) * 11;
      idCard.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
      idCard.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
    };

    const tick = (now) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000 || 0.016);
      lastTime = now;
      idlePhase += dt;

      if (isDragging) {
        // Silky low-latency follow while dragging
        const follow = 1 - Math.exp(-24 * dt);
        const prevVx = vx;
        const nextX = px + (targetX - px) * follow;
        const nextY = py + (targetY - py) * follow;
        vx = (nextX - px) / Math.max(dt, 0.001);
        vy = (nextY - py) / Math.max(dt, 0.001);
        px = nextX;
        py = nextY;

        // Card lags naturally in direction of strap angle + horizontal inertia
        const strapAngle = -Math.atan2(px, REST_Y + py) * (180 / Math.PI);
        const accelX = (vx - prevVx) / Math.max(dt, 0.001);
        const desiredAngle = Math.max(-24, Math.min(24, strapAngle * 0.65 - accelX * 0.0012));
        angVel += (desiredAngle - angle) * 65 * dt;
        angVel *= Math.exp(-9 * dt);
        angle += angVel * dt;
      } else {
        // Damped spring-mass physics on release (elastic bounce + pendulum swing)
        const stiffnessX = 115;
        const dampingX = 7.2;
        const stiffnessY = 140;
        const dampingY = 8.4;

        // Very gentle idle breeze sway when near rest
        const idleTargetAngle = Math.sin(idlePhase * 1.15) * 1.25;

        const ax = -stiffnessX * px - dampingX * vx;
        const ay = -stiffnessY * py - dampingY * vy;
        vx += ax * dt;
        vy += ay * dt;
        px += vx * dt;
        py += vy * dt;

        // Angular spring coupled to horizontal acceleration for lifelike whip/swing
        const strapAngle = -Math.atan2(px, Math.max(24, REST_Y + py)) * (180 / Math.PI);
        const angTarget = strapAngle * 0.55 + idleTargetAngle;
        const angAcc = (angTarget - angle) * 48 - angVel * 4.6 - ax * 0.011;
        angVel += angAcc * dt;
        angle += angVel * dt;
      }

      // Smooth 3D tilt interpolation
      const tiltLerp = 1 - Math.exp(-14 * dt);
      tiltX += (targetTiltX - tiltX) * tiltLerp;
      tiltY += (targetTiltY - tiltY) * tiltLerp;

      renderLanyard();
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    idCard.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      idCard._downClientX = e.clientX;
      idCard._downClientY = e.clientY;
      idCard._movedDist = 0;
      pointerStartX = e.clientX - px;
      pointerStartY = e.clientY - py;
      idCard.setPointerCapture(e.pointerId);
      idCard.classList.add("is-dragging");
      updateSheen(e.clientX, e.clientY);
      startLoop();
    });

    idCard.addEventListener("pointermove", (e) => {
      updateSheen(e.clientX, e.clientY);
      if (!isDragging) return;
      idCard._movedDist = Math.max(
        idCard._movedDist || 0,
        Math.hypot(e.clientX - (idCard._downClientX || e.clientX), e.clientY - (idCard._downClientY || e.clientY))
      );
      targetX = softLimit(e.clientX - pointerStartX, 155);
      targetY = softLimit(e.clientY - pointerStartY, 210);
      // Prevent pulling too far above the top anchor
      if (targetY < -24) targetY = -24 + (targetY + 24) * 0.2;
    });

    const toggleFlip = () => {
      const flipped = idCard.classList.toggle("is-flipped");
      idCard.setAttribute("aria-pressed", String(flipped));
      // Add a crisp subtle rotational nudge on flip
      angVel += flipped ? 42 : -42;
    };

    const release = () => {
      if (!isDragging) return;
      isDragging = false;
      idCard.classList.remove("is-dragging");
      if ((idCard._movedDist || 0) < 9) {
        toggleFlip();
      }
      targetTiltX = 0;
      targetTiltY = 0;
      idCard.style.setProperty("--mx", "30%");
      idCard.style.setProperty("--my", "20%");
      // Cap release velocity so flicks feel energetic yet controlled
      vx = Math.max(-1400, Math.min(1400, vx * 0.72));
      vy = Math.max(-1200, Math.min(1200, vy * 0.65));
    };

    idCard.addEventListener("pointerup", release);
    idCard.addEventListener("pointercancel", release);
    idCard.addEventListener("pointerleave", () => {
      if (!isDragging) {
        targetTiltX = 0;
        targetTiltY = 0;
        idCard.style.setProperty("--mx", "30%");
        idCard.style.setProperty("--my", "20%");
      }
    });

    idCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    // Start gentle living pendulum immediately
    startLoop();
  } else if (idCard) {
    // Reduced-motion fallback: click/tap still flips card
    idCard.addEventListener("click", () => {
      const flipped = idCard.classList.toggle("is-flipped");
      idCard.setAttribute("aria-pressed", String(flipped));
    });
  }

  // 2. Render Tombol WhatsApp
  const wa = data.whatsapp;
  const waSection = document.getElementById("whatsappSection");
  if (wa && wa.number) {
    const cleanNum = String(wa.number).replace(/\D/g, "");
    const msg = wa.defaultMessage ? `?text=${encodeURIComponent(wa.defaultMessage)}` : "";
    const waUrl = `https://wa.me/${cleanNum}${msg}`;

    waSection.hidden = false;
    waSection.innerHTML = `
      <a class="tile-link wa-banner" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Hubungi via WhatsApp">
        <div>
          <p class="wa-title">
            ${escapeHtml(wa.label || "WhatsApp")}
            <svg class="wa-mini" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.4-1.2A9 9 0 1 0 12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
            </svg>
          </p>
          <p class="wa-sub">${escapeHtml(wa.subtitle || "Chat langsung")}</p>
        </div>
        <div class="glass-icon-wrap is-wa">${glassIcon("whatsapp")}</div>
        ${arrowSvg()}
      </a>`;
  }

  // 3. Render Statistik Sosmed
  const socials = Array.isArray(data.socials) ? data.socials.filter((s) => s && s.url && s.platform) : [];
  const socialsSection = document.getElementById("socialsSection");
  if (socials.length > 0) {
    socialsSection.hidden = false;
    const isSingle = socials.length === 1;
    socialsSection.innerHTML = `
      <div class="socials-grid" style="--social-cols:${Math.min(socials.length, 4)}">
        ${socials
          .slice(0, 4)
          .map(
            (s) => `
          <a class="tile-link social-item ${isSingle ? "is-single" : ""}" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.platform)} ${escapeHtml(s.count || "")} ${escapeHtml(s.unit || "")}">
            <span class="social-head">
              ${socialGlyph(s.icon)}
              <span>${escapeHtml(s.platform)}</span>
            </span>
            <span class="social-metric">
              <span class="social-count">${escapeHtml(s.count || "")}</span>
              ${s.unit ? `<span class="social-unit">${escapeHtml(s.unit)}</span>` : ""}
              ${arrowSvg()}
            </span>
          </a>`
          )
          .join("")}
      </div>`;
  }

  // 4. Render Grid 2x2 Proyek
  const projects = Array.isArray(data.projects) ? data.projects.filter((p) => p && p.title) : [];
  const projectsSection = document.getElementById("projectsSection");
  if (projects.length > 0) {
    projectsSection.hidden = false;
    projectsSection.innerHTML = `
      <div class="projects-grid">
        ${projects
          .map((p, idx) => {
            const isOrphan = projects.length % 2 === 1 && idx === projects.length - 1;
            const href = p.url ? escapeHtml(p.url) : "#";
            const targetAttrs = p.url ? `target="_blank" rel="noopener noreferrer"` : "";
            return `
            <a class="tile-link project-card ${isOrphan ? "is-orphan" : ""}" href="${href}" ${targetAttrs}>
              ${p.badge ? `<span class="project-badge">${escapeHtml(p.badge)}</span>` : ""}
              ${arrowSvg("project-arrow")}
              <div class="glass-icon-wrap">${glassIcon(p.icon)}</div>
              <div>
                <h2 class="project-title">${escapeHtml(p.title)}</h2>
                ${p.subtitle ? `<p class="project-sub">${escapeHtml(p.subtitle)}</p>` : ""}
              </div>
            </a>`;
          })
          .join("")}
      </div>`;
  }

  // 5. Render Baris Lebar Website Lain (auto-hide jika kosong)
  const websites = Array.isArray(data.websites) ? data.websites.filter((w) => w && w.url && w.title) : [];
  const websitesSection = document.getElementById("websitesSection");
  if (websites.length > 0) {
    websitesSection.hidden = false;
    websitesSection.innerHTML = websites
      .map(
        (w) => `
        <a class="tile-link website-row" href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer">
          <div>
            <h2 class="website-title">${escapeHtml(w.title)}</h2>
            ${w.subtitle ? `<p class="website-sub">${escapeHtml(w.subtitle)}</p>` : ""}
          </div>
          <div class="glass-icon-wrap is-wa">${glassIcon(w.icon || "www")}</div>
          ${arrowSvg()}
        </a>`
      )
      .join("");
  }

  // 6. Render Footer
  const footer = data.footer || {};
  const currentYear = new Date().getFullYear();
  const yearText = footer.startYear && footer.startYear < currentYear ? `${footer.startYear}–${currentYear}` : `${currentYear}`;
  document.getElementById("siteFooter").innerHTML =
    `© ${escapeHtml(yearText)} <strong>${escapeHtml(footer.name || profile.name || "")}</strong>`;

  // 7. Scroll Reveal Animation
  const revealItems = document.querySelectorAll(".reveal:not([hidden])");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 65, 260)}ms`;
      observer.observe(el);
    });
  }
})();
