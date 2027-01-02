/* ==========================================================================
   Mangal Ayojan — Interactive Application Logic
   Multi-occasion marketplace, planner suite, live E-Invite studio & persistence
   ========================================================================== */

(function () {
  const D = window.MANGAL_DATA;
  const STORE_KEY = "mangal_ayojan_state_v1";

  /* ---------- Minimal Crisp SVG Icons ---------- */
  const ICONS = {
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></svg>`,
    flower: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M12 2a3 3 0 0 1 3 3c0 1.4-1 2.7-3 4-2-1.3-3-2.6-3-4a3 3 0 0 1 3-3ZM12 22a3 3 0 0 1-3-3c0-1.4 1-2.7 3-4 2 1.3 3 2.6 3 4a3 3 0 0 1-3 3ZM2 12a3 3 0 0 1 3-3c1.4 0 2.7 1 4 3-1.3 2-2.6 3-4 3a3 3 0 0 1-3-3ZM22 12a3 3 0 0 1-3 3c-1.4 0-2.7-1-4-3 1.3-2 2.6-3 4-3a3 3 0 0 1 3 3Z"/></svg>`,
    utensils: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 3v7a4 4 0 0 0 4 4v7M8 3v7M12 3v7a4 4 0 0 1-4 4M18 3v18M18 3c2 2 2.5 5 2.5 8H18"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.5"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3s4 4.2 4 8.5a4 4 0 1 1-8 0c0-1.9.9-3.7 1.8-5.1C11 8 12 8.5 12 8.5S13.5 6 12 3Z"/><path d="M5 19h14l-1.5 2h-11Z"/></svg>`,
    brush: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m14.5 3.5 6 6L9 21H3v-6L14.5 3.5Z"/><path d="m12 6 6 6"/></svg>`,
    cake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 14h16v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6ZM6 10h12v4H6zM12 4v3M12 7c.8-.8 1.2-1.8 0-3-1.2 1.2-.8 2.2 0 3ZM4 17c2 1 3-1 4 0s3-1 4 0 3-1 4 0 3-1 4 0"/></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5h6V3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v1.5ZM9 11h6M9 15h4"/></svg>`,
    phone: `<svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z"/></svg>`,
    whatsapp: `<svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.91 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.07c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`
  };

  /* ---------- Persistent State ---------- */
  const defaultState = {
    shortlist: ["v1", "v4"],
    inquiries: [],
    customListings: [],
    plannerOccasion: "wedding",
    checklists: JSON.parse(JSON.stringify(D.checklistTemplates)),
    budgets: JSON.parse(JSON.stringify(D.budgetTemplates)),
    guests: [
      { id: "gu1", name: "Verma Family", side: "Family", members: 4, meal: "Pure Veg", status: "Confirmed" },
      { id: "gu2", name: "Ankit & Neha Jain", side: "Friends", members: 2, meal: "Jain", status: "Confirmed" },
      { id: "gu3", name: "Patel Parivar", side: "Neighbors", members: 3, meal: "Pure Veg", status: "Pending" },
      { id: "gu4", name: "Sharma Ji (Office)", side: "Colleagues", members: 2, meal: "Veg + Non-Veg", status: "Invited" }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState;
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        checklists: { ...defaultState.checklists, ...(parsed.checklists || {}) },
        budgets: { ...defaultState.budgets, ...(parsed.budgets || {}) }
      };
    } catch {
      return defaultState;
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  let currentOccasionGroup = "all";
  let currentStoryFilter = "all";
  let currentDrawerTab = "inquiries";
  let activeInviteTheme = "kumkum";
  let currentLang = state.langV3 || "hi_en";
  let activeHubOccasion = "wedding";
  let activeHubTab = "all";
  let currentLightboxList = [];
  let currentLightboxIndex = 0;

  function isHiContent() {
    return currentLang === "hi" || currentLang === "hi_en";
  }

  function t(key) {
    const dict = window.MANGAL_I18N && window.MANGAL_I18N[currentLang];
    return (dict && dict[key]) || key;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    state.lang = lang;
    state.langV3 = lang;
    saveState();

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    const setHTML = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    setHTML("stripMessage", t("stripText"));
    setText("stripComboBtn", t("stripBtn"));
    setHTML("heroBadgeText", `<span class="dot"></span><span>${t("heroBadge")}</span>`);
    setHTML("heroTitleText", t("heroTitle"));
    setHTML("heroSubText", t("heroSub"));
    setHTML("searchSubmitLabel", t("searchBtn"));
    setText("howStepsTitle", t("howTitle"));
    setText("howStepsSub", t("howSub"));
    setText("step1Title", t("step1Title"));
    setText("step1Desc", t("step1Desc"));
    setText("step2Title", t("step2Title"));
    setText("step2Desc", t("step2Desc"));
    setText("step3Title", t("step3Title"));
    setText("step3Desc", t("step3Desc"));
    setText("helpBarText", t("helpBannerText"));

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      el.innerHTML = t(k);
    });

    renderHomeCategories();
    renderHomeFeatured(document.getElementById("homeFeaturedOccasion")?.value || "all");
    if (document.getElementById("view-explore")?.classList.contains("active")) {
      renderExploreResults();
    }
  }

  const filters = {
    query: "",
    occasion: "all",
    category: "all",
    city: "All Cities",
    price: "all",
    sort: "featured"
  };

  function allListings() {
    return [...state.customListings, ...D.listings];
  }

  function getOccasionName(id) {
    const o = D.occasions.find(item => item.id === id);
    return o ? o.name : id;
  }

  function getCategoryName(id) {
    const c = D.categories.find(item => item.id === id);
    return c ? c.name : id;
  }

  function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  /* ---------- Hydrate static icon slots ---------- */
  function hydrateIcons() {
    document.querySelectorAll(".icon-slot[data-icon]").forEach(el => {
      const name = el.getAttribute("data-icon");
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  /* ---------- Navigation ---------- */
  function navigateTo(viewId, opts = {}) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === viewId);
    });

    document.getElementById("mobileNav").classList.remove("open");

    if (viewId === "explore") {
      if (opts.occasion) filters.occasion = opts.occasion;
      if (opts.category) filters.category = opts.category;
      if (opts.city) filters.city = opts.city;
      syncFilterControls();
      renderExploreResults();
    } else if (viewId === "planner") {
      if (opts.occasion && D.checklistTemplates[opts.occasion]) {
        state.plannerOccasion = opts.occasion;
        saveState();
      }
      renderPlanner();
    } else if (viewId === "invites") {
      renderInvitePreview();
    } else if (viewId === "stories") {
      renderStories(currentStoryFilter, "fullStoryGrid");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Populate Datalists & Dropdowns ---------- */
  function populateDropdowns() {
    const customCities = state.customListings.map(l => l.city).filter(Boolean);
    const allCities = [...new Set([...D.cities.filter(c => c !== "All Cities"), ...customCities])];
    const customCats = state.customListings.map(l => l.customCategory).filter(Boolean);
    const allCats = [...new Set([...D.categories.filter(c => c.id !== "all").map(c => c.name), ...customCats])];
    const customOccs = state.customListings.flatMap(l => l.customOccasions || []).filter(Boolean);
    const allOccs = [...new Set([...D.occasions.map(o => o.name), ...customOccs])];

    const occList = document.getElementById("occasionsList");
    if (occList) occList.innerHTML = allOccs.map(n => `<option value="${escapeHtml(n)}"></option>`).join("");
    const catList = document.getElementById("categoriesList");
    if (catList) catList.innerHTML = allCats.map(n => `<option value="${escapeHtml(n)}"></option>`).join("");
    const cityList = document.getElementById("citiesList");
    if (cityList) cityList.innerHTML = allCities.map(n => `<option value="${escapeHtml(n)}"></option>`).join("");

    const featOcc = document.getElementById("homeFeaturedOccasion");
    if (featOcc) {
      featOcc.innerHTML = `<option value="all">All Celebrations</option>` +
        D.occasions.map(o => `<option value="${o.id}">${o.name}</option>`).join("");
    }

    document.getElementById("vbOccasionChecks").innerHTML = D.occasions
      .map((o, i) => `
        <label class="chk-pill">
          <input type="checkbox" name="vbOcc" value="${o.id}" ${i < 3 ? "checked" : ""} />
          <span>${o.name}</span>
        </label>`).join("");
  }

  function normalizeOccFilter(raw) {
    const val = String(raw || "").trim();
    if (!val || val.toLowerCase() === "all" || val.toLowerCase() === "all celebrations") return "all";
    const byId = D.occasions.find(o => o.id.toLowerCase() === val.toLowerCase());
    if (byId) return byId.id;
    const byName = D.occasions.find(o => o.name.toLowerCase() === val.toLowerCase() || o.hindi === val);
    if (byName) return byName.id;
    return val;
  }

  function normalizeCatFilter(raw) {
    const val = String(raw || "").trim();
    if (!val || val.toLowerCase() === "all" || val.toLowerCase() === "all services") return "all";
    const byId = D.categories.find(c => c.id.toLowerCase() === val.toLowerCase());
    if (byId) return byId.id;
    const byName = D.categories.find(c => c.name.toLowerCase() === val.toLowerCase() || c.hi === val);
    if (byName) return byName.id;
    return val;
  }

  function displayOccLabel(val) {
    if (!val || val === "all") return "";
    const found = D.occasions.find(o => o.id === val);
    return found ? found.name : val;
  }

  function displayCatLabel(val) {
    if (!val || val === "all") return "";
    const found = D.categories.find(c => c.id === val);
    return found ? found.name : val;
  }

  /* ---------- Home Renders ---------- */
  function renderHeroPills() {
    const picks = [
      { id: "wedding", label: "Wedding" },
      { id: "engagement", label: "Engagement" },
      { id: "haldi-mehendi", label: "Haldi & Mehendi" },
      { id: "sangeet", label: "Sangeet" },
      { id: "birthday", label: "Birthday" },
      { id: "anniversary", label: "Anniversary" },
      { id: "baby-shower", label: "Godh Bharai" },
      { id: "festive", label: "Festive Parties" }
    ];
    document.getElementById("heroOccasionPills").innerHTML = picks.map(p =>
      `<button type="button" class="hero-pill" data-quick-occ="${p.id}">${p.label}</button>`
    ).join("");
  }

  function renderOccasionGroupTabs() {
    document.getElementById("occasionGroupTabs").innerHTML = D.occasionGroups.map(g =>
      `<button class="tab-pill ${g.id === currentOccasionGroup ? "active" : ""}" data-occ-group="${g.id}">${g.label}</button>`
    ).join("");
  }

  function renderHomeOccasions() {
    const items = currentOccasionGroup === "all"
      ? D.occasions
      : D.occasions.filter(o => o.group === currentOccasionGroup);

    document.getElementById("homeOccasionGrid").innerHTML = items.map(o => `
      <button class="occasion-card" data-jump-occ="${o.id}">
        <img src="${o.image}" alt="${escapeHtml(o.name)}" loading="lazy" />
        <div class="occasion-card-body">
          <span class="occasion-hindi">${o.hindi}</span>
          <h3>${escapeHtml(o.name)}</h3>
          <div class="occasion-meta">
            <span>${o.count}</span>
            <span>Explore →</span>
          </div>
        </div>
      </button>
    `).join("");
  }

  function renderHomeCategories() {
    const cats = D.categories.filter(c => c.id !== "all");
    document.getElementById("homeCategoryStrip").innerHTML = cats.map(c => `
      <button class="cat-tile" data-jump-cat="${c.id}">
        <div class="cat-icon">${ICONS[c.icon] || ICONS.grid}</div>
        <strong>${escapeHtml(isHiContent() && c.hi ? c.hi : c.name)}</strong>
        <span>${escapeHtml(c.desc)}</span>
      </button>
    `).join("");
  }

  function buildListingCard(item) {
    const isSaved = state.shortlist.includes(item.id);
    const chips = item.occasions.slice(0, 3).map(oid =>
      `<span class="mini-chip">${escapeHtml(getOccasionName(oid).replace(/\s*\(.*?\)/, ""))}</span>`
    ).join("");
    const extraCount = item.occasions.length > 3 ? `<span class="mini-chip">+${item.occasions.length - 3} more</span>` : "";
    const title = isHiContent() && item.hiName ? item.hiName : item.name;
    const catLabel = D.categories.find(c => c.id === item.type);
    const typeDisplay = item.customCategory
      ? item.customCategory
      : (isHiContent() && catLabel?.hi ? catLabel.hi : getCategoryName(item.type));
    const token = item.advanceAmount || 500;
    const telHref = `tel:${item.phone || "+919800000108"}`;

    return `
      <article class="listing-card">
        <div class="card-media" data-open-listing="${item.id}">
          <img src="${item.image}" alt="${escapeHtml(title)}" loading="lazy" />
          ${item.verified ? `<span class="media-badge-left verified">✓ ${isHiContent() ? "भरोसेमंद" : "Verified"}</span>` : `<span class="media-badge-left">${isHiContent() ? "नया" : "New"}</span>`}
          <button type="button" class="heart-btn ${isSaved ? "saved" : ""}" data-toggle-save="${item.id}" aria-label="${isSaved ? "Remove from shortlist" : "Save to shortlist"}">
            ${isSaved ? ICONS.heartFill : ICONS.heart}
          </button>
        </div>
        <div class="card-body">
          <div class="card-top-meta">
            <span class="type-tag">${escapeHtml(typeDisplay)}</span>
            <span class="rating-pill"><span class="star">★</span> ${item.rating.toFixed(1)} <small>(${item.reviews})</small></span>
          </div>
          <h3 class="card-title" data-open-listing="${item.id}">${escapeHtml(title)}</h3>
          <div class="card-loc">📍 ${escapeHtml(item.area)}, ${escapeHtml(item.city)}</div>
          <div class="occasion-chips">${chips}${extraCount}</div>
          <div class="card-footer">
            <div class="price-box">
              <strong>${formatINR(item.price)} <span class="token-tag">₹${token} ${isHiContent() ? "टोकन" : "token"}</span></strong>
              <small>${escapeHtml(item.priceUnit)}</small>
            </div>
            <div class="card-actions-row">
              <a class="card-call-btn" href="${telHref}" title="${t("callNow")}" aria-label="Call">${ICONS.phone}</a>
              <button type="button" class="btn btn-primary btn-sm" data-open-listing="${item.id}">${t("bookNow")}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderHomeFeatured(occasionFilter = "all") {
    let items = allListings().filter(l => l.featured || state.customListings.includes(l));
    if (occasionFilter !== "all") {
      items = allListings().filter(l => l.occasions.includes(occasionFilter));
    }
    document.getElementById("homeFeaturedGrid").innerHTML = items.slice(0, 6).map(buildListingCard).join("");
  }

  function renderPackages(targetId) {
    document.getElementById(targetId).innerHTML = D.packages.map(pkg => `
      <article class="pkg-card">
        <div class="pkg-media">
          <img src="${pkg.image}" alt="${escapeHtml(pkg.title)}" loading="lazy" />
          <span class="pkg-badge">${escapeHtml(pkg.badge)}</span>
          <span class="pkg-savings">${escapeHtml(pkg.savings)}</span>
        </div>
        <div class="pkg-body">
          <span class="type-tag">${escapeHtml(getOccasionName(pkg.occasionId))}</span>
          <h3>${escapeHtml(pkg.title)}</h3>
          <p class="pkg-sub">${escapeHtml(pkg.subtitle)}</p>
          <ul class="pkg-list">
            ${pkg.includes.map(line => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
          <div class="pkg-footer">
            <div class="pkg-price">${pkg.price}</div>
            <button type="button" class="btn btn-primary btn-sm" data-book-pkg="${pkg.id}">Request Combo</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderStoryTabs() {
    const occs = [
      { id: "all", label: "All Celebrations" },
      { id: "wedding", label: "Wedding" },
      { id: "baby-shower", label: "Godh Bharai" },
      { id: "birthday", label: "Birthday" },
      { id: "anniversary", label: "Anniversary" },
      { id: "haldi-mehendi", label: "Haldi & Mehendi" }
    ];
    document.getElementById("storyFilterTabs").innerHTML = occs.map(o =>
      `<button class="tab-pill ${o.id === currentStoryFilter ? "active" : ""}" data-story-filter="${o.id}">${o.label}</button>`
    ).join("");
  }

  function renderStories(filterOcc = "all", targetId = "homeStoryGrid") {
    const list = filterOcc === "all" ? D.stories : D.stories.filter(s => s.occasionId === filterOcc);
    const items = targetId === "homeStoryGrid" ? list.slice(0, 3) : list;
    document.getElementById(targetId).innerHTML = items.map(s => `
      <article class="story-card" data-open-story="${s.id}">
        <div class="story-media">
          <img src="${s.image}" alt="${escapeHtml(s.title)}" loading="lazy" />
          <span class="story-pill">${escapeHtml(s.occasionLabel)}</span>
        </div>
        <div class="story-body">
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.summary)}</p>
          <div class="story-meta">
            <span>📍 ${escapeHtml(s.city)} · ${escapeHtml(s.guests)}</span>
            <span class="rose-text">Est. ${escapeHtml(s.budget)}</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderTestimonials() {
    document.getElementById("homeTestimonialGrid").innerHTML = D.testimonials.map(t => `
      <article class="testimonial-card">
        <div class="quote-stars">★★★★★</div>
        <p>“${escapeHtml(t.quote)}”</p>
        <strong>${escapeHtml(t.name)}</strong>
        <small>${escapeHtml(t.event)} · ${escapeHtml(t.city)}</small>
      </article>
    `).join("");
  }

  /* ---------- Explore Directory Filtering ---------- */
  function syncFilterControls() {
    document.getElementById("dirSearchInput").value = filters.query;
    document.getElementById("dirOccasionSelect").value = displayOccLabel(filters.occasion);
    document.getElementById("dirCategorySelect").value = displayCatLabel(filters.category);
    document.getElementById("dirCitySelect").value = (filters.city === "All Cities" || !filters.city) ? "" : filters.city;
    document.getElementById("dirPriceSelect").value = filters.price;
    document.getElementById("dirSortSelect").value = filters.sort;
  }

  function matchesFilters(item, ignoreCity = false) {
    if (filters.occasion && filters.occasion !== "all") {
      const qOcc = filters.occasion.toLowerCase();
      const occHay = [
        ...item.occasions,
        ...item.occasions.map(getOccasionName),
        ...(item.customOccasions || []),
        item.name,
        item.summary
      ].join(" ").toLowerCase();
      if (!item.occasions.includes(filters.occasion) && !occHay.includes(qOcc)) return false;
    }
    if (filters.category && filters.category !== "all") {
      const qCat = filters.category.toLowerCase();
      const catHay = `${item.type} ${getCategoryName(item.type)} ${item.customCategory || ""} ${item.name} ${item.summary}`.toLowerCase();
      if (item.type !== filters.category && !catHay.includes(qCat)) return false;
    }
    if (!ignoreCity && filters.city && filters.city !== "All Cities") {
      const qCity = filters.city.toLowerCase();
      const locHay = `${item.city} ${item.area} ${item.summary}`.toLowerCase();
      if (!locHay.includes(qCity)) return false;
    }
    if (filters.price !== "all" && item.priceBand !== filters.price) return false;
    if (filters.query.trim()) {
      const q = filters.query.toLowerCase();
      const hay = `${item.name} ${item.hiName || ""} ${item.city} ${item.area} ${item.summary} ${item.customCategory || ""} ${getCategoryName(item.type)} ${item.occasions.map(getOccasionName).join(" ")} ${(item.customOccasions || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderExploreResults() {
    let usedCityFallback = false;
    let list = allListings().filter(item => matchesFilters(item, false));

    // If user typed any custom village/city with no exact local listing yet, show all bookable services with a clear notice
    if (!list.length && filters.city && filters.city !== "All Cities") {
      const broader = allListings().filter(item => matchesFilters(item, true));
      if (broader.length) {
        list = broader;
        usedCityFallback = true;
      }
    }

    if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (filters.sort === "reviews") list.sort((a, b) => b.reviews - a.reviews);
    else if (filters.sort === "price-low") list.sort((a, b) => a.price - b.price);
    else if (filters.sort === "price-high") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);

    const grid = document.getElementById("exploreGrid");
    const empty = document.getElementById("exploreEmpty");
    const notice = document.getElementById("fallbackNotice");
    document.getElementById("resultsSummary").innerHTML = `<strong>${list.length}</strong> trusted ${list.length === 1 ? "expert" : "experts"} found`;

    if (notice) {
      if (usedCityFallback) {
        notice.classList.remove("hidden");
        notice.innerHTML = `Showing trusted partners available to book online for <strong>${escapeHtml(filters.city)}</strong>. Know a local vendor there? <button type="button" class="text-btn" id="noticeAddShopBtn">Add Shop →</button>`;
        const btn = document.getElementById("noticeAddShopBtn");
        if (btn) btn.addEventListener("click", () => {
          document.getElementById("vbCity").value = filters.city;
          openModal("vendorModal");
        });
      } else {
        notice.classList.add("hidden");
        notice.innerHTML = "";
      }
    }

    const chips = [];
    if (filters.occasion !== "all") chips.push({ key: "occasion", label: displayOccLabel(filters.occasion) });
    if (filters.category !== "all") chips.push({ key: "category", label: displayCatLabel(filters.category) });
    if (filters.city && filters.city !== "All Cities") chips.push({ key: "city", label: filters.city });
    if (filters.price !== "all") chips.push({ key: "price", label: filters.price.toUpperCase() });
    if (filters.query.trim()) chips.push({ key: "query", label: `“${filters.query}”` });

    document.getElementById("activeFilterChips").innerHTML = chips.map(c =>
      `<span class="active-chip">${escapeHtml(c.label)} <button type="button" data-clear-chip="${c.key}" aria-label="Remove">×</button></span>`
    ).join("");

    if (!list.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
    } else {
      empty.classList.add("hidden");
      grid.innerHTML = list.map(buildListingCard).join("");
    }
  }

  /* ---------- Shortlist & Inquiries ---------- */
  function updateShortlistBadge() {
    document.getElementById("shortlistCount").textContent = state.inquiries.length + state.shortlist.length;
    document.getElementById("drawerSavedCount").textContent = state.shortlist.length;
    document.getElementById("drawerInqCount").textContent = state.inquiries.length;
  }

  function toggleShortlist(id) {
    const idx = state.shortlist.indexOf(id);
    if (idx === -1) {
      state.shortlist.push(id);
      showToast("Saved to your family shortlist ♥");
    } else {
      state.shortlist.splice(idx, 1);
      showToast("Removed from shortlist");
    }
    saveState();
    updateShortlistBadge();
    renderHomeFeatured(document.getElementById("homeFeaturedOccasion").value || "all");
    if (document.getElementById("view-explore").classList.contains("active")) renderExploreResults();
    if (document.getElementById("shortlistDrawer").classList.contains("open")) renderDrawer();
  }

  function renderDrawer() {
    const body = document.getElementById("drawerBody");
    if (currentDrawerTab === "saved") {
      const items = state.shortlist.map(id => allListings().find(l => l.id === id)).filter(Boolean);
      if (!items.length) {
        body.innerHTML = `<div class="empty-state"><div class="empty-icon">💝</div><h3>Your shortlist is empty</h3><p class="muted">Tap the heart on any venue or vendor to save favorites here.</p></div>`;
        return;
      }
      body.innerHTML = items.map(item => `
        <div class="drawer-item">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
          <div style="flex:1; min-width:0;">
            <strong style="display:block; font-size:0.9rem;">${escapeHtml(item.name)}</strong>
            <small class="muted">${escapeHtml(item.city)} · ${formatINR(item.price)} ${escapeHtml(item.priceUnit)}</small>
            <div style="margin-top:6px; display:flex; gap:10px;">
              <button class="text-btn" data-open-listing="${item.id}">View &amp; Inquire</button>
              <button class="text-btn" style="color:#b91c1c;" data-toggle-save="${item.id}">Remove</button>
            </div>
          </div>
        </div>
      `).join("");
    } else {
      if (!state.inquiries.length) {
        body.innerHTML = `<div class="empty-state"><div class="empty-icon">🧾</div><h3>${isHiContent() ? "अभी कोई बुकिंग नहीं हुई है" : "No bookings yet"}</h3><p class="muted">${isHiContent() ? "टेंट, हलवाई, पंडित जी, बैंड-बाजा या हॉल चुनें और 1 मिनट में ऑनलाइन बुक करें!" : "Open any service or combo pack to book online with a slip."}</p></div>`;
        return;
      }
      body.innerHTML = state.inquiries.map(inq => `
        <div class="inq-card">
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px; align-items:center;">
            <strong>${escapeHtml(inq.targetName)}</strong>
            <span class="inq-status">${escapeHtml(inq.bookingId || "Confirmed")}</span>
          </div>
          <div class="muted">${isHiContent() ? "कार्यक्रम" : "Function"}: <strong>${escapeHtml(inq.occasion)}</strong> · ${escapeHtml(inq.date || "Flexible")}</div>
          ${inq.village ? `<div class="muted">📍 ${escapeHtml(inq.village)}</div>` : ""}
          <div class="muted inline-icon-row">${ICONS.phone} ${escapeHtml(inq.phone)} · <strong>${escapeHtml(inq.paymentMode || "Cash on Event")}</strong></div>
          <div style="margin-top:8px; display:flex; gap:10px;">
            <button type="button" class="text-btn" data-show-receipt="${escapeHtml(inq.id)}">🧾 ${currentLang === "hi" ? "पर्ची देखें / प्रिंट करें" : "View Receipt"}</button>
          </div>
        </div>
      `).join("");
    }
  }

  function showReceiptModal(booking) {
    const waText = encodeURIComponent([
      isHiContent() ? "🙏 *Mangal Ayojan — पक्की ऑनलाइन बुकिंग पर्ची*" : "🙏 *Mangal Ayojan — Online Booking Confirmation Slip*",
      `Booking ID: *${booking.bookingId}*`,
      `Service: *${booking.targetName}*`,
      `Naam: ${booking.name}`,
      `Mobile: ${booking.phone}`,
      `Gaon / Address: ${booking.village || "Not specified"}`,
      `Function: ${booking.occasion}`,
      `Date: ${booking.date || "Flexible"}`,
      `Guests/Days: ${booking.guests || "TBD"}`,
      `Payment: ${booking.paymentMode}`,
      `Token / Rate: ${booking.tokenDisplay || "As discussed"}`
    ].join("\n"));

    document.getElementById("receiptModalBody").innerHTML = `
      <div class="receipt-box">
        <div class="receipt-head">
          <div style="font-size:2.2rem;">✅</div>
          <h2 style="margin:4px 0;">${isHiContent() ? "बुकिंग पक्की हो गई!" : "Booking Confirmed!"}</h2>
          <p class="muted" style="margin:0; font-size:0.86rem;">मंगल आयोजन · ${isHiContent() ? "आपकी ऑनलाइन पर्ची तैयार है" : "Your online booking slip is ready"}</p>
          <span class="receipt-id">Booking ID: ${escapeHtml(booking.bookingId)}</span>
        </div>
        <div class="receipt-row"><span>${isHiContent() ? "बुक की गई सेवा" : "Booked Service"}</span><strong>${escapeHtml(booking.targetName)}</strong></div>
        <div class="receipt-row"><span>${isHiContent() ? "ग्राहक का नाम" : "Name"}</span><strong>${escapeHtml(booking.name)}</strong></div>
        <div class="receipt-row"><span>${isHiContent() ? "मोबाइल नंबर" : "Mobile"}</span><strong>${escapeHtml(booking.phone)}</strong></div>
        <div class="receipt-row"><span>${isHiContent() ? "गाँव / पता" : "Village / Address"}</span><strong>${escapeHtml(booking.village || "—")}</strong></div>
        <div class="receipt-row"><span>${isHiContent() ? "कार्यक्रम व तारीख" : "Function & Date"}</span><strong>${escapeHtml(booking.occasion)} · ${escapeHtml(booking.date || "Flexible")}</strong></div>
        <div class="receipt-row"><span>${isHiContent() ? "भुगतान तरीका" : "Payment Mode"}</span><strong>${escapeHtml(booking.paymentMode)}</strong></div>
        <div class="receipt-row"><span>${isHiContent() ? "अंदाजित टोकन / रेट" : "Token / Rate"}</span><strong class="rose-text">${escapeHtml(booking.tokenDisplay || "—")}</strong></div>
        ${booking.note ? `<div class="receipt-row"><span>${isHiContent() ? "विशेष नोट" : "Note"}</span><strong>${escapeHtml(booking.note)}</strong></div>` : ""}
      </div>
      <div class="receipt-actions">
        <a class="btn btn-wa" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${ICONS.whatsapp} ${currentLang === "hi" ? "WhatsApp पर पर्ची भेजें" : "Share on WhatsApp"}</a>
        <button type="button" class="btn btn-primary" onclick="window.print()">🖨️ ${currentLang === "hi" ? "प्रिंट / PDF सेव करें" : "Print / Save Slip"}</button>
        <button type="button" class="btn btn-outline" data-close="receiptModal">${currentLang === "hi" ? "ठीक है" : "Done"}</button>
      </div>
    `;
    openModal("receiptModal");
  }

  /* ---------- Detail Modals ---------- */
  function openListingModal(id) {
    const item = allListings().find(l => l.id === id);
    if (!item) return;
    const isSaved = state.shortlist.includes(item.id);
    const token = item.advanceAmount || 500;
    const title = isHiContent() && item.hiName ? item.hiName : item.name;
    const summaryText = isHiContent() && item.hiSummary ? item.hiSummary : item.summary;
    const occOptions = item.occasions.map(oid => `<option value="${escapeHtml(getOccasionName(oid))}">${escapeHtml(getOccasionName(oid))}</option>`).join("");
    const telHref = `tel:${item.phone || "+919800000108"}`;
    const waHref = `https://wa.me/${(item.phone || "+919800000108").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Namaste, mujhe " + item.name + " book karna hai.")}`;

    document.getElementById("detailModalBody").innerHTML = `
      <div class="detail-hero">
        <img src="${item.image}" alt="${escapeHtml(title)}" />
        <span class="media-badge-left verified">${item.verified ? "✓ " + (isHiContent() ? "भरोसेमंद पार्टनर" : "Verified Partner") : "Community Listing"}</span>
      </div>
      <div class="detail-content">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; flex-wrap:wrap;">
          <div>
            <span class="type-tag">${escapeHtml(item.customCategory || getCategoryName(item.type))}</span>
            <h2 style="font-size:1.65rem; margin-top:4px;">${escapeHtml(title)}</h2>
            <p class="muted" style="margin:4px 0 0;">📍 ${escapeHtml(item.area)}, ${escapeHtml(item.city)} · ${escapeHtml(item.capacity)} · <strong>★ ${item.rating.toFixed(1)}</strong></p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a class="btn btn-call btn-sm" href="${telHref}">${ICONS.phone} ${t("callNow")}</a>
            <a class="btn btn-wa btn-sm" href="${waHref}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp</a>
            <button type="button" class="btn ${isSaved ? "btn-primary" : "btn-outline"} btn-sm" data-toggle-save="${item.id}">
              ${isSaved ? "♥ Saved" : "♡ Save"}
            </button>
          </div>
        </div>

        <div class="detail-grid">
          <div>
            <p style="margin-top:0; font-size:0.95rem;">${escapeHtml(summaryText)}</p>
            <div class="highlight-grid">
              ${item.highlights.map(h => `<span class="highlight-chip">✓ ${escapeHtml(h)}</span>`).join("")}
            </div>
            <h4 style="margin:16px 0 6px; font-size:0.9rem;">${isHiContent() ? "उपलब्ध पैकेज व रेट" : "Popular Packages"}</h4>
            <div class="detail-box">
              ${item.packages.map(p => `<div class="detail-pkg"><span>${escapeHtml(p.name)}</span><strong class="rose-text">${escapeHtml(p.price)}</strong></div>`).join("")}
            </div>
            ${item.sampleReviews && item.sampleReviews.length ? `
              <h4 style="margin:18px 0 6px; font-size:0.9rem;">${isHiContent() ? "परिवारों के रिव्यू" : "Family Reviews"}</h4>
              ${item.sampleReviews.map(r => `
                <div class="review-item">
                  <strong>${escapeHtml(r.author)}</strong> · <span class="rose-text">${escapeHtml(r.event)}</span>
                  <p style="margin:4px 0 0;">“${escapeHtml(r.text)}”</p>
                </div>`).join("")}
            ` : ""}
          </div>

          <div>
            <div class="detail-box">
              <div style="margin-bottom:10px;">
                <small class="muted">${isHiContent() ? "शुरुआती रेट" : "Starting From"}</small>
                <div style="font-size:1.45rem; font-family:var(--font-serif); font-weight:700; color:var(--brand);">${formatINR(item.price)} <small style="font-family:var(--font-sans); font-size:0.78rem; color:var(--muted);">${escapeHtml(item.priceUnit)}</small></div>
              </div>
              <h4 style="margin-bottom:8px;">${isHiContent() ? "घर बैठे ऑनलाइन बुक करें" : "Book Online (No Login)"}</h4>
              <form id="inquiryForm" class="form-grid">
                <div class="form-field full">
                  <label>${isHiContent() ? "आपका नाम *" : "Your Name *"}</label>
                  <input type="text" name="name" required placeholder="${isHiContent() ? "जैसे: रमेश यादव" : "e.g., Ramesh Yadav"}" />
                </div>
                <div class="form-field full">
                  <label>${isHiContent() ? "मोबाइल / WhatsApp नंबर *" : "Mobile / WhatsApp Number *"}</label>
                  <input type="tel" name="phone" required pattern="[0-9+\\s-]{10,14}" placeholder="10 digit mobile number" />
                </div>
                <div class="form-field full">
                  <label>${isHiContent() ? "गाँव / मोहल्ला, ब्लॉक व ज़िला *" : "Village / Block / District *"}</label>
                  <input type="text" name="village" required placeholder="${isHiContent() ? "जैसे: ग्राम रामपुर, ब्लॉक फूलपुर, प्रयागराज" : "e.g., Village Rampur, Block Phulpur"}" />
                </div>
                <div class="form-field full">
                  <label>${isHiContent() ? "कार्यक्रम चुनें" : "Function Type"}</label>
                  <select name="occasion">${occOptions}</select>
                </div>
                <div class="form-field">
                  <label>${isHiContent() ? "तारीख *" : "Event Date *"}</label>
                  <input type="date" name="date" required />
                </div>
                <div class="form-field">
                  <label>${isHiContent() ? "अंदाजित लोग / दिन" : "Est. Guests / Days"}</label>
                  <input type="text" name="guests" placeholder="e.g., 200 log" />
                </div>
                <div class="form-field full">
                  <label>${isHiContent() ? "भुगतान का तरीका चुनें *" : "Payment Option *"}</label>
                  <div class="pay-options">
                    <label class="pay-card">
                      <input type="radio" name="paymentMode" value="UPI Token Advance (₹${token})" checked />
                      <div><strong>${isHiContent() ? `UPI / PhonePe / GPay टोकन (₹${token})` : `UPI / PhonePe / GPay Token (₹${token})`}</strong><small>${isHiContent() ? "बुकिंग तुरंत पक्की — बाकी रकम कार्यक्रम पर दें" : "Instant booking hold — pay balance on event day"}</small></div>
                    </label>
                    <label class="pay-card">
                      <input type="radio" name="paymentMode" value="${isHiContent() ? "Cash on Event (नकद भुगतान)" : "Cash on Event"}" />
                      <div><strong>${isHiContent() ? "कार्यक्रम पर नकद (Cash on Event)" : "Cash on Event"}</strong><small>${isHiContent() ? "अभी ₹0 दें — सामान/सेवा मिलने पर नकद दें" : "Pay ₹0 now — pay cash after confirmation"}</small></div>
                    </label>
                    <label class="pay-card">
                      <input type="radio" name="paymentMode" value="${isHiContent() ? "50% Half-Advance (किश्त / आधा)" : "50% Advance / 50% Later"}" />
                      <div><strong>${isHiContent() ? "आधा पहले, आधा बाद में (50%-50%)" : "50% Advance / 50% on Event"}</strong><small>${isHiContent() ? "बड़े कार्यक्रम के लिए आसान भुगतान" : "Easy split payment for big family events"}</small></div>
                    </label>
                  </div>
                  <div class="upi-qr-box" id="upiInfoBox">
                    <strong>UPI ID: mangalayojan@upi · ₹${token} Token</strong>
                    <span>${isHiContent() ? "डेमो बुकिंग है — नीचे 'Confirm Online Booking' दबाते ही आपको असली जैसी पर्ची मिल जाएगी!" : "Demo mode — click Confirm Booking below to generate your booking slip!"}</span>
                  </div>
                </div>
                <div class="form-field full">
                  <label>${isHiContent() ? "कोई खास बात (वैकल्पिक)" : "Special Request (Optional)"}</label>
                  <textarea name="note" rows="2" placeholder="${isHiContent() ? "जैसे: सुबह 8 बजे टेंट चाहिए, शुद्ध शाकाहारी खाना..." : "e.g., Need delivery by 8 AM, pure veg food"}"></textarea>
                </div>
                <div class="form-field full">
                  <button type="submit" class="btn btn-primary w-full">✅ ${currentLang === "hi" ? "ऑनलाइन बुकिंग पक्की करें" : "Confirm Online Booking"}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('input[name="paymentMode"]').forEach(radio => {
      radio.addEventListener("change", () => {
        document.getElementById("upiInfoBox").style.display = radio.value.includes("UPI") ? "block" : "none";
      });
    });

    document.getElementById("inquiryForm").addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const bookingId = "MA-2026-" + Math.floor(1000 + Math.random() * 9000);
      const booking = {
        id: "bk-" + Date.now(),
        bookingId,
        targetName: title,
        name: fd.get("name"),
        phone: fd.get("phone"),
        village: fd.get("village"),
        occasion: fd.get("occasion"),
        date: fd.get("date"),
        guests: fd.get("guests"),
        paymentMode: fd.get("paymentMode"),
        tokenDisplay: String(fd.get("paymentMode")).includes("UPI") ? `₹${token} ${currentLang === "hi" ? "टोकन" : "token"} (${formatINR(item.price)} ${item.priceUnit})` : `${formatINR(item.price)} ${item.priceUnit}`,
        note: fd.get("note")
      };
      state.inquiries.unshift(booking);
      saveState();
      updateShortlistBadge();
      closeModal("detailModal");
      showReceiptModal(booking);
      showToast(currentLang === "hi" ? `बधाई! बुकिंग ID ${bookingId} पक्की हो गई!` : `Booking ${bookingId} confirmed!`);
    });

    openModal("detailModal");
  }

  function openPackageInquiry(pkgId) {
    const pkg = D.packages.find(p => p.id === pkgId);
    if (!pkg) return;
    document.getElementById("detailModalBody").innerHTML = `
      <div class="detail-hero">
        <img src="${pkg.image}" alt="${escapeHtml(pkg.title)}" />
        <span class="media-badge-left">${escapeHtml(pkg.badge)} · ${escapeHtml(pkg.savings)}</span>
      </div>
      <div class="detail-content">
        <span class="type-tag">${escapeHtml(getOccasionName(pkg.occasionId))}</span>
        <h2 style="font-size:1.7rem; margin:4px 0;">${escapeHtml(pkg.title)}</h2>
        <p class="muted">${escapeHtml(pkg.subtitle)} — <strong>${pkg.price}</strong></p>
        <div class="detail-grid">
          <div class="detail-box">
            <h4 style="margin-bottom:8px;">What's Included</h4>
            <ul class="pkg-list">${pkg.includes.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
          </div>
          <form id="pkgInqForm" class="detail-box form-grid">
            <div class="form-field full">
              <label>Your Name *</label>
              <input type="text" name="name" required />
            </div>
            <div class="form-field full">
              <label>Phone / WhatsApp *</label>
              <input type="tel" name="phone" required placeholder="+91" />
            </div>
            <div class="form-field">
              <label>Event Date</label>
              <input type="date" name="date" />
            </div>
            <div class="form-field">
              <label>${currentLang === "hi" ? "गाँव / ज़िला *" : "Village / District *"}</label>
              <input type="text" name="city" required placeholder="${currentLang === "hi" ? "जैसे: ग्राम रामपुर, वाराणसी" : "e.g., Rampur, Varanasi"}" />
            </div>
            <div class="form-field full">
              <label>${currentLang === "hi" ? "भुगतान तरीका" : "Payment Option"}</label>
              <select name="paymentMode">
                <option value="UPI Token Advance (₹${pkg.advanceAmount || 500})">UPI Token (₹${pkg.advanceAmount || 500})</option>
                <option value="Cash on Event">Cash on Event</option>
              </select>
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary w-full">✅ ${currentLang === "hi" ? "कॉम्बो ऑनलाइन बुक करें" : "Confirm Combo Booking"}</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.getElementById("pkgInqForm").addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const bookingId = "MA-2026-" + Math.floor(1000 + Math.random() * 9000);
      const booking = {
        id: "bk-" + Date.now(),
        bookingId,
        targetName: `${pkg.title} (Combo)`,
        name: fd.get("name"),
        phone: fd.get("phone"),
        village: fd.get("city"),
        occasion: getOccasionName(pkg.occasionId),
        date: fd.get("date"),
        guests: "Combo Package",
        paymentMode: fd.get("paymentMode"),
        tokenDisplay: pkg.price,
        note: "All-in-one village/family combo package"
      };
      state.inquiries.unshift(booking);
      saveState();
      updateShortlistBadge();
      closeModal("detailModal");
      showReceiptModal(booking);
    });
    openModal("detailModal");
  }

  function openStoryModal(id) {
    const s = D.stories.find(st => st.id === id);
    if (!s) return;
    const vendors = s.taggedVendors.map(vid => D.listings.find(l => l.id === vid)).filter(Boolean);
    document.getElementById("storyModalBody").innerHTML = `
      <div class="detail-hero">
        <img src="${s.image}" alt="${escapeHtml(s.title)}" />
        <span class="media-badge-left">${escapeHtml(s.occasionLabel)}</span>
      </div>
      <div class="detail-content">
        <span class="eyebrow">${escapeHtml(s.city)} · ${escapeHtml(s.guests)} · Budget ${escapeHtml(s.budget)}</span>
        <h2 style="font-size:1.7rem; margin:6px 0 10px;">${escapeHtml(s.title)}</h2>
        <p style="font-size:0.96rem;">${escapeHtml(s.summary)}</p>
        <h4 style="margin:20px 0 10px;">Tagged Experts From This Celebration</h4>
        <div style="display:grid; gap:10px;">
          ${vendors.map(v => `
            <div class="drawer-item">
              <img src="${v.image}" alt="${escapeHtml(v.name)}" />
              <div style="flex:1;">
                <strong>${escapeHtml(v.name)}</strong>
                <div class="muted" style="font-size:0.8rem;">${escapeHtml(getCategoryName(v.type))} · ${escapeHtml(v.city)} · ${formatINR(v.price)} ${escapeHtml(v.priceUnit)}</div>
              </div>
              <button class="btn btn-outline btn-sm" data-open-listing-from-story="${v.id}">View</button>
            </div>`).join("")}
        </div>
      </div>
    `;
    openModal("storyModal");
  }

  function openModal(id) {
    const el = document.getElementById(id);
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open, .drawer-backdrop.open")) {
      document.body.style.overflow = "";
    }
  }

  /* ---------- Planning Tools ---------- */
  const PLANNER_OCCASIONS = [
    { id: "wedding", label: "Wedding (Shaadi)" },
    { id: "birthday", label: "Birthday" },
    { id: "baby-shower", label: "Godh Bharai" },
    { id: "anniversary", label: "Anniversary" }
  ];

  function renderPlanner() {
    const occ = state.plannerOccasion;
    document.getElementById("plannerOccasionSwitcher").innerHTML = PLANNER_OCCASIONS.map(o =>
      `<button class="tab-pill ${o.id === occ ? "active" : ""}" data-planner-occ="${o.id}">${o.label}</button>`
    ).join("");

    renderChecklist();
    renderBudget();
    renderGuests();
  }

  function renderChecklist() {
    const occ = state.plannerOccasion;
    const tasks = state.checklists[occ] || [];
    const done = tasks.filter(t => t.done).length;
    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
    const label = PLANNER_OCCASIONS.find(o => o.id === occ)?.label || occ;

    document.getElementById("checklistHeading").textContent = `${label} Checklist`;
    document.getElementById("checklistStats").textContent = `${done} of ${tasks.length} tasks completed`;
    document.getElementById("checklistBar").style.width = `${pct}%`;
    document.getElementById("checklistPct").textContent = `${pct}%`;

    document.getElementById("checklistContainer").innerHTML = tasks.map(t => `
      <div class="task-item ${t.done ? "done" : ""}">
        <input type="checkbox" class="task-check" data-toggle-task="${t.id}" ${t.done ? "checked" : ""} />
        <span class="task-text">${escapeHtml(t.text)}</span>
        <span class="phase-tag">${escapeHtml(t.phase)}</span>
        <button type="button" class="del-btn" data-del-task="${t.id}" title="Delete">×</button>
      </div>
    `).join("");
  }

  function renderBudget() {
    const occ = state.plannerOccasion;
    const rows = state.budgets[occ] || [];
    const estTotal = rows.reduce((s, r) => s + Number(r.estimated || 0), 0);
    const actTotal = rows.reduce((s, r) => s + Number(r.actual || 0), 0);
    const rem = estTotal - actTotal;

    document.getElementById("budgetEstTotal").textContent = formatINR(estTotal);
    document.getElementById("budgetActTotal").textContent = formatINR(actTotal);
    const remEl = document.getElementById("budgetRemTotal");
    remEl.textContent = formatINR(rem);
    remEl.className = rem < 0 ? "rose-text" : "green-text";

    document.getElementById("budgetTableBody").innerHTML = rows.map(r => {
      const over = Number(r.actual) > Number(r.estimated);
      const status = Number(r.actual) === 0 ? "Planned" : over ? "Over Budget" : "On Track";
      return `
        <tr>
          <td><strong>${escapeHtml(r.category)}</strong></td>
          <td><input type="number" class="inline-num" min="0" value="${r.estimated}" data-budget-field="estimated" data-budget-id="${r.id}" /></td>
          <td><input type="number" class="inline-num" min="0" value="${r.actual}" data-budget-field="actual" data-budget-id="${r.id}" /></td>
          <td><span class="${over ? "rose-text" : Number(r.actual) > 0 ? "green-text" : "muted"}" style="font-weight:700; font-size:0.8rem;">${status}</span></td>
          <td><button type="button" class="del-btn" data-del-budget="${r.id}">×</button></td>
        </tr>`;
    }).join("");
  }

  function renderGuests() {
    const list = state.guests;
    const total = list.reduce((s, g) => s + Number(g.members || 0), 0);
    const confirmed = list.filter(g => g.status === "Confirmed").reduce((s, g) => s + Number(g.members || 0), 0);
    const pending = list.filter(g => g.status === "Pending" || g.status === "Invited").reduce((s, g) => s + Number(g.members || 0), 0);
    const vegJain = list.filter(g => g.meal === "Pure Veg" || g.meal === "Jain").reduce((s, g) => s + Number(g.members || 0), 0);

    document.getElementById("guestTotalCount").textContent = total;
    document.getElementById("guestConfirmedCount").textContent = confirmed;
    document.getElementById("guestPendingCount").textContent = pending;
    document.getElementById("guestMealCount").textContent = vegJain;

    document.getElementById("guestTableBody").innerHTML = list.map(g => `
      <tr>
        <td><strong>${escapeHtml(g.name)}</strong></td>
        <td>${escapeHtml(g.side)}</td>
        <td>${g.members}</td>
        <td>${escapeHtml(g.meal)}</td>
        <td>
          <select class="status-select" data-guest-status="${g.id}">
            ${["Invited", "Confirmed", "Pending", "Declined"].map(st =>
              `<option value="${st}" ${g.status === st ? "selected" : ""}>${st}</option>`
            ).join("")}
          </select>
        </td>
        <td><button type="button" class="del-btn" data-del-guest="${g.id}">×</button></td>
      </tr>
    `).join("");
  }

  /* ---------- E-Invites Studio ---------- */
  function initInvites() {
    document.getElementById("inviteTemplateRow").innerHTML = D.inviteTemplates.map((t, i) =>
      `<button class="tab-pill ${i === 0 ? "active" : ""}" data-inv-tpl="${t.id}">${escapeHtml(t.name)}</button>`
    ).join("");
    loadInviteTemplate(D.inviteTemplates[0].id);
  }

  function loadInviteTemplate(tplId) {
    const t = D.inviteTemplates.find(x => x.id === tplId);
    if (!t) return;
    document.getElementById("invMotif").value = t.motif;
    document.getElementById("invHeadline").value = t.headline;
    document.getElementById("invSubline").value = t.subline;
    document.getElementById("invNames").value = t.names;
    document.getElementById("invDate").value = t.date;
    document.getElementById("invTime").value = t.time;
    document.getElementById("invVenue").value = t.venue;
    document.getElementById("invMessage").value = t.message;
    setInviteTheme(t.theme);
    renderInvitePreview();
  }

  function setInviteTheme(theme) {
    activeInviteTheme = theme;
    const card = document.getElementById("liveInviteCard");
    card.className = `invite-card theme-${theme}`;
    document.querySelectorAll("#inviteThemeSwatches .swatch").forEach(sw => {
      sw.classList.toggle("active", sw.getAttribute("data-theme") === theme);
    });
  }

  function renderInvitePreview() {
    document.getElementById("prevMotif").textContent = document.getElementById("invMotif").value;
    document.getElementById("prevHeadline").textContent = document.getElementById("invHeadline").value;
    document.getElementById("prevSubline").textContent = document.getElementById("invSubline").value;
    document.getElementById("prevNames").textContent = document.getElementById("invNames").value;
    document.getElementById("prevDate").textContent = document.getElementById("invDate").value;
    document.getElementById("prevTime").textContent = document.getElementById("invTime").value;
    document.getElementById("prevVenue").textContent = document.getElementById("invVenue").value;
    document.getElementById("prevMessage").textContent = document.getElementById("invMessage").value;
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let currY = y;
    for (let n = 0; n < words.length; n++) {
      const test = line + words[n] + " ";
      if (ctx.measureText(test).width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currY);
        line = words[n] + " ";
        currY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), x, currY);
    return currY;
  }

  function downloadInvitePNG() {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1200;
    const ctx = canvas.getContext("2d");

    const palettes = {
      kumkum: { bg1: "#5d0d2e", bg2: "#8e1345", accent: "#f3c86a", text: "#fff9f2", muted: "#f5decb" },
      marigold: { bg1: "#fff5dc", bg2: "#fde5b3", accent: "#b45309", text: "#451a03", muted: "#78350f" },
      blush: { bg1: "#fff5f7", bg2: "#fce1e8", accent: "#be185d", text: "#4c0519", muted: "#831843" },
      emerald: { bg1: "#064e3b", bg2: "#0f766e", accent: "#f5d073", text: "#f0fdf4", muted: "#d1fae5" },
      royal: { bg1: "#171a33", bg2: "#2b244d", accent: "#f3ca6e", text: "#fffaf0", muted: "#e5dcc5" }
    };
    const p = palettes[activeInviteTheme] || palettes.kumkum;

    const grad = ctx.createLinearGradient(0, 0, 900, 1200);
    grad.addColorStop(0, p.bg1);
    grad.addColorStop(1, p.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1200);

    // Ornate borders
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(44, 44, 812, 1112);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(64, 64, 772, 1072);

    ctx.textAlign = "center";
    ctx.fillStyle = p.accent;
    ctx.font = "36px Georgia, serif";
    ctx.fillText("❦", 450, 165);

    ctx.font = "bold 28px sans-serif";
    ctx.fillText(document.getElementById("invMotif").value, 450, 230);

    ctx.fillStyle = p.text;
    ctx.font = "bold 56px Georgia, serif";
    wrapCanvasText(ctx, document.getElementById("invHeadline").value, 450, 325, 680, 66);

    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(280, 390); ctx.lineTo(620, 390); ctx.stroke();

    ctx.fillStyle = p.muted;
    ctx.font = "27px sans-serif";
    let y = wrapCanvasText(ctx, document.getElementById("invSubline").value, 450, 470, 660, 40);

    ctx.fillStyle = p.accent;
    ctx.font = "italic bold 66px Georgia, serif";
    y = wrapCanvasText(ctx, document.getElementById("invNames").value, 450, y + 108, 700, 78);

    ctx.fillStyle = p.text;
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(document.getElementById("invDate").value, 450, y + 95);
    ctx.font = "26px sans-serif";
    ctx.fillText(document.getElementById("invTime").value, 450, y + 140);

    ctx.fillStyle = p.muted;
    ctx.font = "26px sans-serif";
    y = wrapCanvasText(ctx, document.getElementById("invVenue").value, 450, y + 195, 680, 38);

    ctx.font = "italic 24px Georgia, serif";
    wrapCanvasText(ctx, document.getElementById("invMessage").value, 450, Math.min(y + 92, 995), 640, 36);

    ctx.fillStyle = p.accent;
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("PLANNED WITH MANGAL AYOJAN", 450, 1090);

    const a = document.createElement("a");
    a.download = "mangal-ayojan-invite.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    showToast("E-Invite downloaded as PNG!");
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", e => {
      const langBtn = e.target.closest(".lang-btn[data-lang]");
      if (langBtn) {
        applyLanguage(langBtn.getAttribute("data-lang"));
        return;
      }

      const rcptBtn = e.target.closest("[data-show-receipt]");
      if (rcptBtn) {
        const bk = state.inquiries.find(x => x.id === rcptBtn.getAttribute("data-show-receipt"));
        if (bk) showReceiptModal(bk);
        return;
      }

      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        navigateTo(navBtn.getAttribute("data-nav"), { category: navBtn.getAttribute("data-cat") });
        return;
      }

      const quickOcc = e.target.closest("[data-quick-occ]");
      if (quickOcc) {
        const oid = quickOcc.getAttribute("data-quick-occ");
        document.getElementById("searchOccasion").value = displayOccLabel(oid);
        document.querySelectorAll(".hero-pill").forEach(p => p.classList.toggle("active", p === quickOcc));
        return;
      }

      const occGroup = e.target.closest("[data-occ-group]");
      if (occGroup) {
        currentOccasionGroup = occGroup.getAttribute("data-occ-group");
        renderOccasionGroupTabs();
        renderHomeOccasions();
        return;
      }

      const jumpOcc = e.target.closest("[data-jump-occ]");
      if (jumpOcc) {
        openOccasionHub(jumpOcc.getAttribute("data-jump-occ"));
        return;
      }

      const hubTab = e.target.closest("[data-hub-tab]");
      if (hubTab) {
        activeHubTab = hubTab.getAttribute("data-hub-tab");
        renderOccasionThemes();
        return;
      }

      const openTheme = e.target.closest("[data-open-theme]");
      if (openTheme) {
        openThemeLightbox(openTheme.getAttribute("data-open-theme"));
        return;
      }

      const bookTheme = e.target.closest("[data-book-theme]");
      if (bookTheme) {
        openThemeBookingModal(bookTheme.getAttribute("data-book-theme"));
        return;
      }

      const lbNav = e.target.closest("[data-lb-step]");
      if (lbNav) {
        const step = Number(lbNav.getAttribute("data-lb-step"));
        if (currentLightboxList.length) {
          currentLightboxIndex = (currentLightboxIndex + step + currentLightboxList.length) % currentLightboxList.length;
          renderLightboxContent();
        }
        return;
      }

      const jumpCat = e.target.closest("[data-jump-cat]");
      if (jumpCat) {
        navigateTo("explore", { category: jumpCat.getAttribute("data-jump-cat"), occasion: "all" });
        return;
      }

      const saveBtn = e.target.closest("[data-toggle-save]");
      if (saveBtn) {
        e.stopPropagation();
        toggleShortlist(saveBtn.getAttribute("data-toggle-save"));
        return;
      }

      const openListing = e.target.closest("[data-open-listing]");
      if (openListing) {
        openListingModal(openListing.getAttribute("data-open-listing"));
        return;
      }

      const openFromStory = e.target.closest("[data-open-listing-from-story]");
      if (openFromStory) {
        closeModal("storyModal");
        openListingModal(openFromStory.getAttribute("data-open-listing-from-story"));
        return;
      }

      const bookPkg = e.target.closest("[data-book-pkg]");
      if (bookPkg) {
        openPackageInquiry(bookPkg.getAttribute("data-book-pkg"));
        return;
      }

      const openStory = e.target.closest("[data-open-story]");
      if (openStory) {
        openStoryModal(openStory.getAttribute("data-open-story"));
        return;
      }

      const storyFilter = e.target.closest("[data-story-filter]");
      if (storyFilter) {
        currentStoryFilter = storyFilter.getAttribute("data-story-filter");
        renderStoryTabs();
        renderStories(currentStoryFilter, "fullStoryGrid");
        return;
      }

      const clearChip = e.target.closest("[data-clear-chip]");
      if (clearChip) {
        const key = clearChip.getAttribute("data-clear-chip");
        filters[key] = key === "city" ? "All Cities" : key === "query" ? "" : "all";
        syncFilterControls();
        renderExploreResults();
        return;
      }

      const closeBtn = e.target.closest("[data-close]");
      if (closeBtn) {
        closeModal(closeBtn.getAttribute("data-close"));
        return;
      }

      // Close modal when clicking backdrop
      if (e.target.classList.contains("modal-backdrop") || e.target.classList.contains("drawer-backdrop")) {
        closeModal(e.target.id);
        return;
      }

      const plannerOcc = e.target.closest("[data-planner-occ]");
      if (plannerOcc) {
        state.plannerOccasion = plannerOcc.getAttribute("data-planner-occ");
        saveState();
        renderPlanner();
        return;
      }

      const toolTab = e.target.closest("[data-tool]");
      if (toolTab) {
        const t = toolTab.getAttribute("data-tool");
        document.querySelectorAll(".tool-tab").forEach(b => b.classList.toggle("active", b === toolTab));
        document.querySelectorAll(".tool-panel").forEach(p => p.classList.toggle("active", p.id === `panel-${t}`));
        return;
      }

      const delTask = e.target.closest("[data-del-task]");
      if (delTask) {
        const id = delTask.getAttribute("data-del-task");
        state.checklists[state.plannerOccasion] = (state.checklists[state.plannerOccasion] || []).filter(t => t.id !== id);
        saveState();
        renderChecklist();
        return;
      }

      const delBudget = e.target.closest("[data-del-budget]");
      if (delBudget) {
        const id = delBudget.getAttribute("data-del-budget");
        state.budgets[state.plannerOccasion] = (state.budgets[state.plannerOccasion] || []).filter(r => r.id !== id);
        saveState();
        renderBudget();
        return;
      }

      const delGuest = e.target.closest("[data-del-guest]");
      if (delGuest) {
        const id = delGuest.getAttribute("data-del-guest");
        state.guests = state.guests.filter(g => g.id !== id);
        saveState();
        renderGuests();
        return;
      }

      const invTpl = e.target.closest("[data-inv-tpl]");
      if (invTpl) {
        document.querySelectorAll("#inviteTemplateRow .tab-pill").forEach(b => b.classList.toggle("active", b === invTpl));
        loadInviteTemplate(invTpl.getAttribute("data-inv-tpl"));
        return;
      }

      const sw = e.target.closest("#inviteThemeSwatches .swatch");
      if (sw) {
        setInviteTheme(sw.getAttribute("data-theme"));
        return;
      }

      const dtab = e.target.closest("[data-dtab]");
      if (dtab) {
        currentDrawerTab = dtab.getAttribute("data-dtab");
        document.querySelectorAll(".drawer-tab").forEach(b => b.classList.toggle("active", b === dtab));
        renderDrawer();
        return;
      }
    });

    // Change events
    document.addEventListener("change", e => {
      if (e.target.matches("[data-toggle-task]")) {
        const id = e.target.getAttribute("data-toggle-task");
        const task = (state.checklists[state.plannerOccasion] || []).find(t => t.id === id);
        if (task) {
          task.done = e.target.checked;
          saveState();
          renderChecklist();
        }
      }
      if (e.target.matches("[data-budget-field]")) {
        const id = e.target.getAttribute("data-budget-id");
        const field = e.target.getAttribute("data-budget-field");
        const row = (state.budgets[state.plannerOccasion] || []).find(r => r.id === id);
        if (row) {
          row[field] = Math.max(0, Number(e.target.value) || 0);
          saveState();
          renderBudget();
        }
      }
      if (e.target.matches("[data-guest-status]")) {
        const id = e.target.getAttribute("data-guest-status");
        const g = state.guests.find(x => x.id === id);
        if (g) {
          g.status = e.target.value;
          saveState();
          renderGuests();
        }
      }
    });

    // Header actions
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("mobileNav").classList.toggle("open");
    });
    const openSearchBtn = document.getElementById("openSearchBtn");
    if (openSearchBtn) {
      openSearchBtn.addEventListener("click", () => {
        openModal("searchModal");
        setTimeout(() => document.getElementById("navQuickSearchInput")?.focus(), 80);
      });
    }
    const navQuickSearchForm = document.getElementById("navQuickSearchForm");
    if (navQuickSearchForm) {
      navQuickSearchForm.addEventListener("submit", e => {
        e.preventDefault();
        const q = document.getElementById("navQuickSearchInput").value.trim();
        closeModal("searchModal");
        filters.query = q;
        filters.occasion = "all";
        filters.category = "all";
        filters.city = "All Cities";
        navigateTo("explore");
      });
    }
    document.querySelectorAll(".quick-search-chip[data-qsearch]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = btn.getAttribute("data-qsearch");
        document.getElementById("navQuickSearchInput").value = q;
        closeModal("searchModal");
        filters.query = q;
        filters.occasion = "all";
        filters.category = "all";
        filters.city = "All Cities";
        navigateTo("explore");
      });
    });
    document.getElementById("openShortlistBtn").addEventListener("click", () => {
      renderDrawer();
      openModal("shortlistDrawer");
    });
    ["openVendorModalBtn", "mobileVendorBtn", "footerVendorBtn"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", () => openModal("vendorModal"));
    });

    // Hero Search Form (free-type searchable!)
    document.getElementById("heroSearchForm").addEventListener("submit", e => {
      e.preventDefault();
      navigateTo("explore", {
        occasion: normalizeOccFilter(document.getElementById("searchOccasion").value),
        category: normalizeCatFilter(document.getElementById("searchCategory").value),
        city: document.getElementById("searchCity").value.trim() || "All Cities"
      });
    });

    // Home featured occasion filter
    document.getElementById("homeFeaturedOccasion").addEventListener("change", e => {
      renderHomeFeatured(e.target.value);
    });

    // Directory filter controls (live free-type search!)
    document.getElementById("dirSearchInput").addEventListener("input", e => {
      filters.query = e.target.value; renderExploreResults();
    });
    document.getElementById("dirOccasionSelect").addEventListener("input", e => {
      filters.occasion = normalizeOccFilter(e.target.value); renderExploreResults();
    });
    document.getElementById("dirCategorySelect").addEventListener("input", e => {
      filters.category = normalizeCatFilter(e.target.value); renderExploreResults();
    });
    document.getElementById("dirCitySelect").addEventListener("input", e => {
      filters.city = e.target.value.trim() || "All Cities"; renderExploreResults();
    });
    document.getElementById("dirPriceSelect").addEventListener("change", e => {
      filters.price = e.target.value; renderExploreResults();
    });
    document.getElementById("dirSortSelect").addEventListener("change", e => {
      filters.sort = e.target.value; renderExploreResults();
    });

    function resetAllFilters() {
      filters.query = "";
      filters.occasion = "all";
      filters.category = "all";
      filters.city = "All Cities";
      filters.price = "all";
      filters.sort = "featured";
      syncFilterControls();
      renderExploreResults();
    }
    document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
    document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

    // Planner Forms
    document.getElementById("addTaskForm").addEventListener("submit", e => {
      e.preventDefault();
      const text = document.getElementById("newTaskText").value.trim();
      const phase = document.getElementById("newTaskPhase").value;
      if (!text) return;
      state.checklists[state.plannerOccasion] = state.checklists[state.plannerOccasion] || [];
      state.checklists[state.plannerOccasion].push({ id: "t-" + Date.now(), phase, text, done: false });
      document.getElementById("newTaskText").value = "";
      saveState();
      renderChecklist();
      showToast("Task added to checklist");
    });

    document.getElementById("addBudgetForm").addEventListener("submit", e => {
      e.preventDefault();
      const category = document.getElementById("newBudgetCat").value.trim();
      const estimated = Number(document.getElementById("newBudgetEst").value) || 0;
      const actual = Number(document.getElementById("newBudgetAct").value) || 0;
      state.budgets[state.plannerOccasion] = state.budgets[state.plannerOccasion] || [];
      state.budgets[state.plannerOccasion].push({ id: "b-" + Date.now(), category, estimated, actual });
      e.target.reset();
      saveState();
      renderBudget();
      showToast("Budget line item added");
    });

    document.getElementById("addGuestForm").addEventListener("submit", e => {
      e.preventDefault();
      state.guests.unshift({
        id: "gu-" + Date.now(),
        name: document.getElementById("guestNameInput").value.trim(),
        members: Number(document.getElementById("guestMembersInput").value) || 1,
        side: document.getElementById("guestSideInput").value,
        meal: document.getElementById("guestMealInput").value,
        status: "Invited"
      });
      e.target.reset();
      document.getElementById("guestMembersInput").value = 2;
      saveState();
      renderGuests();
      showToast("Guest added to list");
    });

    // Live invite inputs
    ["invMotif", "invHeadline", "invSubline", "invNames", "invDate", "invTime", "invVenue", "invMessage"].forEach(id => {
      document.getElementById(id).addEventListener("input", renderInvitePreview);
    });
    document.getElementById("downloadInviteBtn").addEventListener("click", downloadInvitePNG);
    document.getElementById("copyInviteTextBtn").addEventListener("click", async () => {
      const msg = [
        document.getElementById("invMotif").value,
        `*${document.getElementById("invHeadline").value}*`,
        document.getElementById("invSubline").value,
        `*${document.getElementById("invNames").value}*`,
        `📅 ${document.getElementById("invDate").value}`,
        `⏰ ${document.getElementById("invTime").value}`,
        `📍 ${document.getElementById("invVenue").value}`,
        "",
        document.getElementById("invMessage").value,
        "— Planned with Mangal Ayojan"
      ].join("\n");
      try {
        await navigator.clipboard.writeText(msg);
        showToast("WhatsApp invitation text copied!");
      } catch {
        showToast("Copy ready — select text to copy.");
      }
    });

    // Vendor Onboarding Form (free-type City, Category, Area, Phone & Custom Function!)
    document.getElementById("vendorOnboardForm").addEventListener("submit", e => {
      e.preventDefault();
      const occs = Array.from(document.querySelectorAll('input[name="vbOcc"]:checked')).map(c => c.value);
      const customOccRaw = (document.getElementById("vbCustomOccasion")?.value || "").trim();
      const customOccasions = customOccRaw ? customOccRaw.split(",").map(s => s.trim()).filter(Boolean) : [];
      if (!occs.length && !customOccasions.length) {
        showToast("Please select or type at least one function.");
        return;
      }
      const rawCat = document.getElementById("vbType").value.trim();
      const typeNorm = normalizeCatFilter(rawCat);
      const isKnownCat = D.categories.some(c => c.id === typeNorm);
      const cityVal = document.getElementById("vbCity").value.trim() || "All India";
      const areaVal = (document.getElementById("vbArea")?.value || "").trim() || "Town / Village Area";
      const phoneVal = (document.getElementById("vbPhone")?.value || "").trim() || "+919800000108";
      const price = Number(document.getElementById("vbPrice").value) || 5000;
      const fallbackImg = D.occasions.find(o => o.id === occs[0])?.image || "assets/hero-celebration.jpg";
      const newItem = {
        id: "cust-" + Date.now(),
        name: document.getElementById("vbName").value.trim(),
        type: isKnownCat ? typeNorm : "venue",
        customCategory: isKnownCat ? "" : rawCat,
        city: cityVal,
        area: areaVal,
        phone: phoneVal,
        advanceAmount: price >= 25000 ? 1000 : 500,
        rating: 5.0,
        reviews: 1,
        price,
        priceUnit: document.getElementById("vbUnit").value.trim() || "per event",
        priceBand: price < 20000 ? "budget" : price < 60000 ? "mid" : "premium",
        capacity: "Custom Family Events",
        maxGuests: 500,
        verified: false,
        featured: true,
        occasions: occs.length ? occs : ["wedding"],
        customOccasions,
        image: fallbackImg,
        summary: document.getElementById("vbSummary").value.trim(),
        highlights: ["Multi-Occasion Partner", rawCat || "Custom Service", "Direct Online Booking"],
        packages: [{ name: "Standard Celebration Package", price: `${formatINR(price)} ${document.getElementById("vbUnit").value.trim()}` }],
        sampleReviews: []
      };
      state.customListings.unshift(newItem);
      saveState();
      populateDropdowns();
      e.target.reset();
      closeModal("vendorModal");
      showToast(`${newItem.name} published in ${cityVal}!`);
      navigateTo("explore", { city: cityVal, occasion: "all", category: "all" });
    });

    // Escape closes modals
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        ["detailModal", "storyModal", "vendorModal", "shortlistDrawer", "receiptModal", "searchModal", "themeLightbox"].forEach(closeModal);
      }
    });
  }

  /* ---------- Function Themes & Ideas Hub ---------- */
  function getHubData(occId) {
    const all = window.MANGAL_THEMES || {};
    return all[occId] || { tabs: [{ id: "all", label: "All Themes" }], items: [] };
  }

  function openOccasionHub(occId) {
    const occ = D.occasions.find(o => o.id === occId);
    if (!occ) {
      navigateTo("explore", { occasion: occId, category: "all" });
      return;
    }
    activeHubOccasion = occId;
    activeHubTab = "all";

    document.getElementById("occHubBg").src = occ.image;
    document.getElementById("occHubBg").alt = occ.name;
    document.getElementById("occHubHindi").textContent = occ.hindi || "";
    document.getElementById("occHubTitle").textContent = `${occ.name} — थीम व आइडियाज़`;
    document.getElementById("occHubDesc").textContent = occ.description || "";

    document.getElementById("occHubBookVendorsBtn").onclick = () => navigateTo("explore", { occasion: occId, category: "all" });
    document.getElementById("occHubAllVendorsBtn").onclick = () => navigateTo("explore", { occasion: occId, category: "all" });
    document.getElementById("occHubPlannerBtn").onclick = () => navigateTo("planner", { occasion: D.checklistTemplates[occId] ? occId : "wedding" });
    document.getElementById("occHubInviteBtn").onclick = () => {
      const matchingTpl = D.inviteTemplates.find(t => t.occasionId === occId);
      if (matchingTpl) loadInviteTemplate(matchingTpl.id);
      navigateTo("invites");
    };

    renderOccasionThemes();

    const matchedVendors = allListings().filter(l => l.occasions.includes(occId)).slice(0, 6);
    document.getElementById("occHubVendorGrid").innerHTML = matchedVendors.map(buildListingCard).join("");

    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById("view-occasion").classList.add("active");
    document.querySelectorAll(".nav-link").forEach(b => b.classList.remove("active"));
    document.getElementById("mobileNav").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderOccasionThemes() {
    const hub = getHubData(activeHubOccasion);
    document.getElementById("occThemeTabs").innerHTML = hub.tabs.map(tb =>
      `<button type="button" class="tab-pill ${tb.id === activeHubTab ? "active" : ""}" data-hub-tab="${tb.id}">${escapeHtml(tb.label)}</button>`
    ).join("");

    const filtered = activeHubTab === "all"
      ? hub.items
      : hub.items.filter(it => it.sub === activeHubTab);
    currentLightboxList = filtered;

    const occName = getOccasionName(activeHubOccasion);
    document.getElementById("occThemesHeading").textContent = `${occName} (${filtered.length} फोटो व थीम)`;

    const grid = document.getElementById("occThemeGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><div class="empty-icon">📸</div><h3>नए थीम जल्द जुड़ रहे हैं</h3><p class="muted">इस सेक्शन की नई फोटो व थीम अभी अपडेट की जा रही हैं। तब तक नीचे दिए गए विशेषज्ञों से सीधे बुकिंग करें।</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(item => `
      <article class="theme-card">
        <div class="theme-media ${item.portrait ? "portrait" : ""}" data-open-theme="${item.id}">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="theme-cat-badge">${escapeHtml(item.badge)}</span>
        </div>
        <div class="theme-body">
          <h3 data-open-theme="${item.id}">${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <div class="theme-foot">
            <span class="theme-budget">${escapeHtml(item.budget)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-book-theme="${item.id}">Book Theme</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function findThemeById(themeId) {
    const all = window.MANGAL_THEMES || {};
    for (const occId of Object.keys(all)) {
      const found = (all[occId].items || []).find(i => i.id === themeId);
      if (found) return { theme: found, occId };
    }
    return null;
  }

  function openThemeLightbox(themeId) {
    const idx = currentLightboxList.findIndex(x => x.id === themeId);
    if (idx !== -1) currentLightboxIndex = idx;
    else {
      const found = findThemeById(themeId);
      if (!found) return;
      currentLightboxList = [found.theme];
      currentLightboxIndex = 0;
    }
    renderLightboxContent();
    openModal("themeLightbox");
  }

  function renderLightboxContent() {
    const item = currentLightboxList[currentLightboxIndex];
    if (!item) return;
    const hasMany = currentLightboxList.length > 1;
    document.getElementById("themeLightboxBody").innerHTML = `
      <div class="lightbox-layout">
        <div class="lightbox-img-wrap ${item.portrait ? "portrait" : ""}">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" />
          ${hasMany ? `<button type="button" class="lb-nav-btn lb-prev" data-lb-step="-1" aria-label="Previous">‹</button>` : ""}
          ${hasMany ? `<button type="button" class="lb-nav-btn lb-next" data-lb-step="1" aria-label="Next">›</button>` : ""}
        </div>
        <div class="lightbox-info">
          <span class="type-tag">${escapeHtml(item.badge)} · ${currentLightboxIndex + 1} / ${currentLightboxList.length}</span>
          <h2>${escapeHtml(item.title)}</h2>
          <p class="muted" style="margin:0; font-size:0.9rem;">${escapeHtml(item.desc)}</p>
          <div class="lightbox-meta-box">
            <div><strong class="rose-text">अंदाजित बजट:</strong> ${escapeHtml(item.budget)}</div>
            ${item.includes ? `<div style="margin-top:6px;"><strong>शामिल:</strong> ${escapeHtml(item.includes)}</div>` : ""}
          </div>
          <div class="lightbox-actions">
            <button type="button" class="btn btn-primary w-full" data-book-theme="${item.id}">Book This Theme Online</button>
            <button type="button" class="btn btn-outline btn-sm w-full" data-close="themeLightbox">Close Preview</button>
          </div>
        </div>
      </div>
    `;
  }

  function openThemeBookingModal(themeId) {
    const res = findThemeById(themeId);
    if (!res) return;
    const { theme, occId } = res;
    closeModal("themeLightbox");

    document.getElementById("detailModalBody").innerHTML = `
      <div class="detail-hero">
        <img src="${theme.image}" alt="${escapeHtml(theme.title)}" />
        <span class="media-badge-left">${escapeHtml(theme.badge)}</span>
      </div>
      <div class="detail-content">
        <span class="type-tag">${escapeHtml(getOccasionName(occId))}</span>
        <h2 style="font-size:1.6rem; margin:4px 0;">${escapeHtml(theme.title)}</h2>
        <p class="muted" style="margin:0 0 14px;">${escapeHtml(theme.desc)} — <strong class="rose-text">${escapeHtml(theme.budget)}</strong></p>
        <form id="themeBookingForm" class="detail-box form-grid">
          <div class="form-field full">
            <label>आपका नाम *</label>
            <input type="text" name="name" required placeholder="जैसे: रमेश यादव" />
          </div>
          <div class="form-field">
            <label>मोबाइल / WhatsApp नंबर *</label>
            <input type="tel" name="phone" required pattern="[0-9+\\s-]{10,14}" placeholder="10 digit mobile" />
          </div>
          <div class="form-field">
            <label>कार्यक्रम की तारीख *</label>
            <input type="date" name="date" required />
          </div>
          <div class="form-field full">
            <label>गाँव / मोहल्ला, ब्लॉक व ज़िला *</label>
            <input type="text" name="village" required placeholder="जैसे: ग्राम रामपुर, ब्लॉक फूलपुर, प्रयागराज" />
          </div>
          <div class="form-field full">
            <label>भुगतान का तरीका *</label>
            <select name="paymentMode">
              <option value="UPI Token Advance (₹500)">UPI / PhonePe / GPay Token (₹500)</option>
              <option value="Cash on Event">Cash on Event</option>
              <option value="50% Advance / 50% Later">50% Advance / 50% on Event</option>
            </select>
          </div>
          <div class="form-field full">
            <label>विशेष पसंद / नोट (वैकल्पिक)</label>
            <textarea name="note" rows="2" placeholder="जैसे: फूलों का रंग, सुबह/शाम का समय..."></textarea>
          </div>
          <div class="form-field full">
            <button type="submit" class="btn btn-primary w-full">Confirm Online Booking</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById("themeBookingForm").addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const bookingId = "MA-2027-" + Math.floor(1000 + Math.random() * 9000);
      const booking = {
        id: "bk-" + Date.now(),
        bookingId,
        targetName: `${theme.title} (${theme.badge})`,
        name: fd.get("name"),
        phone: fd.get("phone"),
        village: fd.get("village"),
        occasion: getOccasionName(occId),
        date: fd.get("date"),
        guests: "Custom Theme Setup",
        paymentMode: fd.get("paymentMode"),
        tokenDisplay: theme.budget,
        note: fd.get("note")
      };
      state.inquiries.unshift(booking);
      saveState();
      updateShortlistBadge();
      closeModal("detailModal");
      showReceiptModal(booking);
      showToast(`Booking ${bookingId} confirmed!`);
    });

    openModal("detailModal");
  }

  /* ---------- Init ---------- */
  function init() {
    hydrateIcons();
    populateDropdowns();
    renderHeroPills();
    renderOccasionGroupTabs();
    renderHomeOccasions();
    renderHomeCategories();
    renderHomeFeatured("all");
    renderPackages("homePackageGrid");
    renderPackages("fullPackageGrid");
    renderStoryTabs();
    renderStories("all", "homeStoryGrid");
    renderStories("all", "fullStoryGrid");
    renderTestimonials();
    initInvites();
    renderPlanner();
    updateShortlistBadge();
    applyLanguage(currentLang);
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
