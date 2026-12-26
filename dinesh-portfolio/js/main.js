/**
 * =========================================================================
 *  DINESH KUMAR S — PORTFOLIO INTERACTIVITY
 *  Pure Vanilla JS (no frameworks or build step required)
 * =========================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // -----------------------------------------------------------------------
  // Icon Library (Clean inline SVG strokes)
  // -----------------------------------------------------------------------
  const ICONS = {
    github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    pin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    cap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`,
    cpu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`,
    zap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
    copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  };

  // Safe HTML escaping for dynamic text
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Generate crisp, offline-ready SVG mockup artwork for each project card
  const THEMES = {
    indigo: { c1: "#6366f1", c2: "#818cf8", c3: "#22d3ee", bg1: "#11122a", bg2: "#0a0a10" },
    cyan: { c1: "#06b6d4", c2: "#22d3ee", c3: "#818cf8", bg1: "#0a1c24", bg2: "#090a0f" },
    emerald: { c1: "#10b981", c2: "#34d399", c3: "#22d3ee", bg1: "#0a1d19", bg2: "#090a0f" },
    violet: { c1: "#8b5cf6", c2: "#a78bfa", c3: "#38bdf8", bg1: "#161029", bg2: "#0a0910" },
    amber: { c1: "#f59e0b", c2: "#fbbf24", c3: "#fb7185", bg1: "#21160b", bg2: "#0b0908" },
    rose: { c1: "#f43f5e", c2: "#fb7185", c3: "#a78bfa", bg1: "#220f17", bg2: "#0a090c" },
  };

  function buildProjectPreviewSVG(project) {
    const t = THEMES[project.theme] || THEMES.indigo;
    const gid = `grad-${esc(project.id)}-${Math.random().toString(36).slice(2, 6)}`;
    const primaryTech = esc(project.tech[0] || "Software");
    const shortTitle = esc(project.title.split("—")[0].trim());

    return `
      <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(project.title)} preview">
        <defs>
          <linearGradient id="${gid}-bg" x1="0" y1="0" x2="480" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${t.bg1}"/>
            <stop offset="100%" stop-color="${t.bg2}"/>
          </linearGradient>
          <radialGradient id="${gid}-glow" cx="72%" cy="28%" r="55%">
            <stop offset="0%" stop-color="${t.c1}" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="${t.bg2}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${gid}-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${t.c1}"/>
            <stop offset="100%" stop-color="${t.c3}"/>
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#${gid}-bg)"/>
        <rect width="480" height="300" fill="url(#${gid}-glow)"/>

        <!-- Subtle UI Browser Window Mockup -->
        <g transform="translate(36, 46)">
          <rect width="408" height="220" rx="14" fill="#0d0d13" fill-opacity="0.92" stroke="#ffffff" stroke-opacity="0.12"/>
          <rect width="408" height="32" rx="14" fill="#ffffff" fill-opacity="0.03"/>
          <rect y="20" width="408" height="12" fill="#0d0d13" fill-opacity="0.92"/>
          <line x1="0" y1="32" x2="408" y2="32" stroke="#ffffff" stroke-opacity="0.08"/>

          <circle cx="20" cy="16" r="4" fill="#fb7185" fill-opacity="0.85"/>
          <circle cx="34" cy="16" r="4" fill="#fbbf24" fill-opacity="0.85"/>
          <circle cx="48" cy="16" r="4" fill="#34d399" fill-opacity="0.85"/>

          <rect x="76" y="10" width="160" height="12" rx="6" fill="#ffffff" fill-opacity="0.06"/>
          <text x="388" y="20" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="${t.c2}">${primaryTech}</text>

          <!-- Sidebar -->
          <rect x="14" y="48" width="76" height="156" rx="8" fill="#ffffff" fill-opacity="0.03" stroke="#ffffff" stroke-opacity="0.06"/>
          <rect x="24" y="62" width="52" height="8" rx="4" fill="url(#${gid}-bar)"/>
          <rect x="24" y="82" width="44" height="6" rx="3" fill="#ffffff" fill-opacity="0.14"/>
          <rect x="24" y="98" width="50" height="6" rx="3" fill="#ffffff" fill-opacity="0.1"/>
          <rect x="24" y="114" width="38" height="6" rx="3" fill="#ffffff" fill-opacity="0.1"/>
          <rect x="24" y="130" width="46" height="6" rx="3" fill="#ffffff" fill-opacity="0.08"/>

          <!-- Main Content Area -->
          <text x="108" y="68" font-family="Inter, system-ui, sans-serif" font-size="15" font-weight="700" fill="#f4f4f5">${shortTitle}</text>
          <rect x="108" y="78" width="132" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.16"/>

          <!-- Metric Cards -->
          <rect x="108" y="96" width="88" height="44" rx="8" fill="#ffffff" fill-opacity="0.04" stroke="${t.c1}" stroke-opacity="0.3"/>
          <rect x="118" y="108" width="34" height="6" rx="3" fill="${t.c2}" fill-opacity="0.8"/>
          <rect x="118" y="121" width="56" height="9" rx="4" fill="#f4f4f5" fill-opacity="0.85"/>

          <rect x="206" y="96" width="88" height="44" rx="8" fill="#ffffff" fill-opacity="0.04" stroke="#ffffff" stroke-opacity="0.08"/>
          <rect x="216" y="108" width="42" height="6" rx="3" fill="#ffffff" fill-opacity="0.22"/>
          <rect x="216" y="121" width="52" height="9" rx="4" fill="${t.c3}" fill-opacity="0.75"/>

          <rect x="304" y="96" width="88" height="44" rx="8" fill="#ffffff" fill-opacity="0.04" stroke="#ffffff" stroke-opacity="0.08"/>
          <rect x="314" y="108" width="36" height="6" rx="3" fill="#ffffff" fill-opacity="0.22"/>
          <rect x="314" y="121" width="46" height="9" rx="4" fill="#ffffff" fill-opacity="0.72"/>

          <!-- Bottom Chart / Panel -->
          <rect x="108" y="152" width="284" height="52" rx="8" fill="#ffffff" fill-opacity="0.03" stroke="#ffffff" stroke-opacity="0.07"/>
          <rect x="122" y="182" width="18" height="14" rx="3" fill="${t.c1}" fill-opacity="0.45"/>
          <rect x="148" y="172" width="18" height="24" rx="3" fill="${t.c1}" fill-opacity="0.65"/>
          <rect x="174" y="164" width="18" height="32" rx="3" fill="url(#${gid}-bar)"/>
          <rect x="200" y="176" width="18" height="20" rx="3" fill="${t.c2}" fill-opacity="0.6"/>
          <rect x="226" y="160" width="18" height="36" rx="3" fill="url(#${gid}-bar)"/>
          <rect x="252" y="170" width="18" height="26" rx="3" fill="${t.c3}" fill-opacity="0.65"/>
          <rect x="286" y="166" width="90" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.2"/>
          <rect x="286" y="180" width="68" height="6" rx="3" fill="#ffffff" fill-opacity="0.12"/>
        </g>
      </svg>`;
  }

  // -----------------------------------------------------------------------
  // Toast Helper
  // -----------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(successMsg);
    } catch {
      showToast(`Email: ${text}`);
    }
  }

  // -----------------------------------------------------------------------
  // Populate Profile, Highlights, About, Education, Contact
  // -----------------------------------------------------------------------
  function renderProfile() {
    const p = data.profile;
    document.getElementById("hero-status").textContent = p.status;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-role").textContent = p.role;
    document.getElementById("hero-subtitle").textContent = `BCA • ${p.college}`;
    document.getElementById("hero-summary").textContent = p.summary;

    const heroSocials = document.getElementById("hero-socials");
    heroSocials.innerHTML = p.socials
      .map(
        (s) => `
        <a
          class="social-link"
          href="${esc(s.url)}"
          target="${s.url.startsWith("mailto:") ? "_self" : "_blank"}"
          rel="${s.url.startsWith("mailto:") ? "" : "noopener noreferrer"}"
          aria-label="${esc(s.label)}"
          title="${esc(s.label)}"
        >
          ${ICONS[s.icon] || ICONS.external}
        </a>`
      )
      .join("");

    document.getElementById("hero-copy-email").addEventListener("click", () => {
      copyToClipboard(p.email, `Copied ${p.email}`);
    });

    // Highlights Strip
    const highlights = [
      { value: "BCA", label: "Bachelor of Computer Applications" },
      { value: `${data.projects.length}+`, label: "Showcase Software Projects" },
      { value: `${data.skills.length}+`, label: "Core Tools & Technologies" },
      { value: "HCAS", label: p.college },
    ];
    document.getElementById("highlights-grid").innerHTML = highlights
      .map(
        (h) => `
        <div class="highlight-card">
          <div class="highlight-value">${esc(h.value)}</div>
          <div class="highlight-label">${esc(h.label)}</div>
        </div>`
      )
      .join("");

    // Current Year
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function renderAbout() {
    document.getElementById("about-meta").innerHTML = data.about.meta
      .map(
        (m) => `
        <div class="meta-item">
          <span class="meta-key">${esc(m.key)}</span>
          <span class="meta-val">${esc(m.val)}</span>
        </div>`
      )
      .join("");

    document.getElementById("about-paragraphs").innerHTML = data.about.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");

    document.getElementById("pillars-grid").innerHTML = data.about.pillars
      .map(
        (pillar) => `
        <article class="pillar-card">
          <div class="pillar-icon">${ICONS[pillar.icon] || ICONS.layers}</div>
          <h3>${esc(pillar.title)}</h3>
          <p>${esc(pillar.desc)}</p>
        </article>`
      )
      .join("");
  }

  function renderEducation() {
    document.getElementById("education-timeline").innerHTML = data.education
      .map(
        (item) => `
        <article class="timeline-item ${item.primary ? "timeline-item--primary" : ""} reveal">
          <span class="timeline-marker" aria-hidden="true"></span>
          <div class="timeline-header">
            <div>
              <h3 class="timeline-title">${esc(item.title)}</h3>
              <p class="timeline-org">${esc(item.organization)} • ${esc(item.location)}</p>
            </div>
            <span class="timeline-period">${esc(item.period)}</span>
          </div>
          <p class="timeline-desc">${esc(item.description)}</p>
          <div class="tag-list">
            ${item.highlights.map((h) => `<span class="tag">${esc(h)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderContact() {
    const p = data.profile;
    const contactList = document.getElementById("contact-list");
    contactList.innerHTML = `
      <div class="contact-item">
        <div class="contact-item-main">
          <span class="contact-item-icon">${ICONS.mail}</span>
          <div>
            <div class="contact-item-label">Email</div>
            <div class="contact-item-value">${esc(p.email)}</div>
          </div>
        </div>
        <button type="button" class="icon-btn" id="contact-copy-email" aria-label="Copy email" title="Copy email">
          ${ICONS.copy}
        </button>
      </div>
      <div class="contact-item">
        <div class="contact-item-main">
          <span class="contact-item-icon">${ICONS.cap}</span>
          <div>
            <div class="contact-item-label">Academic Profile</div>
            <div class="contact-item-value">BCA • ${esc(p.college)}</div>
          </div>
        </div>
      </div>
      <div class="contact-item">
        <div class="contact-item-main">
          <span class="contact-item-icon">${ICONS.pin}</span>
          <div>
            <div class="contact-item-label">Location</div>
            <div class="contact-item-value">${esc(p.location)}</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("contact-copy-email").addEventListener("click", () => {
      copyToClipboard(p.email, `Copied ${p.email}`);
    });

    document.getElementById("contact-socials").innerHTML = p.socials
      .map(
        (s) => `
        <a
          class="contact-social-pill"
          href="${esc(s.url)}"
          target="${s.url.startsWith("mailto:") ? "_self" : "_blank"}"
          rel="${s.url.startsWith("mailto:") ? "" : "noopener noreferrer"}"
        >
          ${ICONS[s.icon] || ICONS.external}
          <span>${esc(s.label)}</span>
        </a>`
      )
      .join("");
  }

  // -----------------------------------------------------------------------
  // Skills Filtering
  // -----------------------------------------------------------------------
  let activeSkillFilter = "All";

  function renderSkills() {
    const categories = ["All", ...new Set(data.skills.map((s) => s.category))];
    const filterEl = document.getElementById("skill-filters");
    const gridEl = document.getElementById("skills-grid");

    filterEl.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeSkillFilter ? "active" : ""}"
          role="tab"
          aria-selected="${cat === activeSkillFilter}"
          data-skill-cat="${esc(cat)}"
        >${esc(cat)}</button>`
      )
      .join("");

    const filtered =
      activeSkillFilter === "All"
        ? data.skills
        : data.skills.filter((s) => s.category === activeSkillFilter);

    gridEl.innerHTML = filtered
      .map(
        (s) => `
        <article class="skill-card">
          <div class="skill-top">
            <span class="skill-badge" aria-hidden="true">${esc(s.code)}</span>
            <span class="skill-level">${esc(s.level)}</span>
          </div>
          <div>
            <h3>${esc(s.name)}</h3>
            <div class="skill-category">${esc(s.category)}</div>
          </div>
          <div class="skill-meter" aria-label="${esc(s.name)} proficiency">
            <div class="skill-meter-fill" style="width: ${Number(s.score) || 70}%"></div>
          </div>
        </article>`
      )
      .join("");

    filterEl.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillFilter = btn.getAttribute("data-skill-cat");
        renderSkills();
      });
    });
  }

  // -----------------------------------------------------------------------
  // Projects Filtering, Search & Modal
  // -----------------------------------------------------------------------
  let activeProjectFilter = "All";
  let projectSearchQuery = "";
  let lastFocusedEl = null;

  function renderProjectFilters() {
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    const filterEl = document.getElementById("project-filters");
    filterEl.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeProjectFilter ? "active" : ""}"
          role="tab"
          aria-selected="${cat === activeProjectFilter}"
          data-proj-cat="${esc(cat)}"
        >${esc(cat)}</button>`
      )
      .join("");

    filterEl.querySelectorAll("[data-proj-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectFilter = btn.getAttribute("data-proj-cat");
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const gridEl = document.getElementById("projects-grid");
    const emptyEl = document.getElementById("projects-empty");
    const q = projectSearchQuery.trim().toLowerCase();

    const filtered = data.projects.filter((p) => {
      const catMatch = activeProjectFilter === "All" || p.category === activeProjectFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card">
          <div class="project-preview">
            ${buildProjectPreviewSVG(p)}
            ${p.featured ? `<span class="project-featured-tag">Featured</span>` : ""}
            <span class="project-year-tag">${esc(p.year)}</span>
          </div>
          <div class="project-body">
            <span class="project-category">${esc(p.category)}</span>
            <h3 class="project-title">${esc(p.title)}</h3>
            <p class="project-summary">${esc(p.summary)}</p>
            <div class="tag-list">
              ${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            <div class="project-actions">
              <button type="button" class="project-detail-btn" data-open-project="${esc(p.id)}">
                <span>View Details</span>
                ${ICONS.arrowRight}
              </button>
              <div class="project-ext-links">
                ${
                  p.repoUrl
                    ? `<a class="icon-btn" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} GitHub repository" title="Source Code">${ICONS.github}</a>`
                    : ""
                }
                ${
                  p.demoUrl
                    ? `<a class="icon-btn" href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} Live demo" title="Live Demo">${ICONS.external}</a>`
                    : ""
                }
              </div>
            </div>
          </div>
        </article>`
      )
      .join("");

    gridEl.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-project");
        openProjectModal(id, btn);
      });
    });
  }

  function openProjectModal(projectId, triggerEl) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById("project-modal");
    const content = document.getElementById("modal-content");
    lastFocusedEl = triggerEl || document.activeElement;

    content.innerHTML = `
      <div class="modal-hero">${buildProjectPreviewSVG(project)}</div>
      <div class="modal-body">
        <div class="modal-meta">
          <span class="timeline-period">${esc(project.category)}</span>
          <span class="tag">${esc(project.year)}</span>
          ${project.featured ? `<span class="tag">Featured Project</span>` : ""}
        </div>
        <h3 id="modal-title">${esc(project.title)}</h3>
        <p class="modal-desc">${esc(project.description)}</p>

        <div class="modal-section-title">Key Features</div>
        <ul class="modal-features">
          ${project.features.map((f) => `<li>${esc(f)}</li>`).join("")}
        </ul>

        <div class="modal-section-title">Technologies Used</div>
        <div class="tag-list">
          ${project.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>

        <div class="modal-actions">
          ${
            project.repoUrl
              ? `<a href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${ICONS.github}<span>View Source Code</span></a>`
              : ""
          }
          ${
            project.demoUrl
              ? `<a href="${esc(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${ICONS.external}<span>Open Live Demo</span></a>`
              : `<a href="#contact" class="btn btn-secondary" id="modal-request-demo">${ICONS.mail}<span>Request Live Walkthrough</span></a>`
          }
        </div>
      </div>
    `;

    const requestBtn = document.getElementById("modal-request-demo");
    if (requestBtn) {
      requestBtn.addEventListener("click", () => closeProjectModal());
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modal-close").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModalAndSearch() {
    const searchInput = document.getElementById("project-search");
    searchInput.addEventListener("input", (e) => {
      projectSearchQuery = e.target.value;
      renderProjects();
    });

    const modal = document.getElementById("project-modal");
    document.getElementById("modal-close").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  // -----------------------------------------------------------------------
  // Header Scroll, Mobile Drawer & Scroll Spy
  // -----------------------------------------------------------------------
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setMenuOpen = (open) => {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      drawer.hidden = !open;
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Active section highlight
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  // -----------------------------------------------------------------------
  // Scroll Reveal Observer
  // -----------------------------------------------------------------------
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // -----------------------------------------------------------------------
  // Contact Form Validation + Working mailto Fallback
  // -----------------------------------------------------------------------
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");

    const fields = {
      name: document.getElementById("sender-name"),
      email: document.getElementById("sender-email"),
      subject: document.getElementById("sender-subject"),
      message: document.getElementById("sender-message"),
    };

    const setError = (key, msg) => {
      const input = fields[key];
      const errEl = document.getElementById(`error-${key}`);
      const group = input.closest(".form-group");
      errEl.textContent = msg;
      group.classList.toggle("has-error", Boolean(msg));
    };

    Object.keys(fields).forEach((key) => {
      fields[key].addEventListener("input", () => setError(key, ""));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      feedback.hidden = true;

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      let valid = true;
      if (name.length < 2) {
        setError("name", "Please enter your name.");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "Please enter a valid email address.");
        valid = false;
      }
      if (subject.length < 3) {
        setError("subject", "Please enter a short subject.");
        valid = false;
      }
      if (message.length < 10) {
        setError("message", "Please include at least 10 characters in your message.");
        valid = false;
      }
      if (!valid) return;

      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Hi ${data.profile.name},\n\n${message}\n\n— ${name}\nReply to: ${email}`
      );
      const mailtoHref = `mailto:${data.profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

      feedback.innerHTML = `Message ready for <strong>${esc(data.profile.name)}</strong>! <a href="${mailtoHref}">Click here to open your email app</a> with this draft pre-filled, or email <strong>${esc(data.profile.email)}</strong> directly.`;
      feedback.hidden = false;
      showToast("Draft prepared — ready to send via email!");
      form.reset();
    });
  }

  // -----------------------------------------------------------------------
  // Boot Application
  // -----------------------------------------------------------------------
  renderProfile();
  renderAbout();
  renderEducation();
  renderContact();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  initModalAndSearch();
  initNavigation();
  initScrollReveal();
  initContactForm();
})();
