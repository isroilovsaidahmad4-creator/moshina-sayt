/* ==========================================================================
   VORTEX MOTORS — FULL APPLICATION ENGINE (main.js)
   Includes:
   - Duplicate header button cleanup
   - Dual Theme Switcher (Default: Light Mode -> Toggle to Dark Mode)
   - Preloader & Responsive Navigation
   - Scroll Reveal & Interactive Motion Animations
   - 100-Vehicle Fleet Generator, Search, Category Filter & Sort
   - Studio Configurator (Model, Color, Wheels, Autopilot)
   - Charging Savings Calculator
   - Official Shop & Cart System (localStorage)
   - Test-Drive Booking System
   - Login & Special Admin Redirect (isroilovsaidahmad4@gmail.com / said@2013$)
   - Full Admin Dashboard (Bookings, Orders, Custom Models)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    CART: "vm_cart_v1",
    BOOKINGS: "vm_bookings_v1",
    MODELS: "vm_custom_models_v1",
    SESSION: "vm_session_v1",
    THEME: "vm_theme_v1"
  };

  const ADMIN_CREDENTIALS = {
    email: "isroilovsaidahmad4@gmail.com",
    password: "said@2013$"
  };

  const VEHICLE_IMAGES = {
    hypercar:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSZnf1LdBvPJWSGnRPC7dZiFBZPyJ8q9DDohQIuNb8GdnVutSVWXbjj3R77eb4d6oMI4R1yBDOOIf8ELM8",
    sedan:
      "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSr1YdsC2_85pyS116NK52OfnGaaiVuBZNrgLxzZqfWbr8y1piZYCAJGSwahPJCDQwrp1OInX4VctUp-YU",
    suv:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTPOPZE7bJ0KGTRYltppH4NpIz6pqKw1T_xAQyUonN1pzNbafVwp950SE9XgmmdjNjrwrGPNHRI3rM7PLY",
    coupe:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSZnf1LdBvPJWSGnRPC7dZiFBZPyJ8q9DDohQIuNb8GdnVutSVWXbjj3R77eb4d6oMI4R1yBDOOIf8ELM8",
    pickup:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTPOPZE7bJ0KGTRYltppH4NpIz6pqKw1T_xAQyUonN1pzNbafVwp950SE9XgmmdjNjrwrGPNHRI3rM7PLY"
  };

  /* ========================================================================
     1. 100-VEHICLE FLEET GENERATOR
     ======================================================================== */

  function build100VehiclesFleet() {
    const seriesConfig = [
      {
        category: "hypercar",
        catLabel: "Giper-Kuper",
        badgeClass: "",
        prefixes: ["Valkyrie", "Nemesis", "Helios", "Spectre"],
        trims: ["X", "RS", "Track", "Apex", "Carbon"],
        basePrice: 168000,
        baseHp: 1080,
        baseAccel: 1.8,
        baseRange: 640
      },
      {
        category: "sedan",
        catLabel: "Biznes Sedan",
        badgeClass: "vm-badge-cyan",
        prefixes: ["Sovereign", "Phantom", "Meridian", "Echelon"],
        trims: ["S", "LR", "Executive", "Plaid", "Signature"],
        basePrice: 82000,
        baseHp: 640,
        baseAccel: 2.9,
        baseRange: 810
      },
      {
        category: "suv",
        catLabel: "Ekspeditsiya SUV",
        badgeClass: "vm-badge-emerald",
        prefixes: ["Horizon", "Titan", "Atlas", "Vanguard"],
        trims: ["AWD", "X-Pro", "Summit", "Touring", "Overland"],
        basePrice: 98000,
        baseHp: 720,
        baseAccel: 3.5,
        baseRange: 740
      },
      {
        category: "coupe",
        catLabel: "Sport Coupe",
        badgeClass: "",
        prefixes: ["Apex", "Mirage", "Kestrel", "Pulse"],
        trims: ["GT", "GTS", "Aero", "Velocity", "Night"],
        basePrice: 124000,
        baseHp: 860,
        baseAccel: 2.3,
        baseRange: 700
      },
      {
        category: "pickup",
        catLabel: "Cyber Pickup",
        badgeClass: "vm-badge-cyan",
        prefixes: ["Colossus", "Raptor-E", "Tundra-X", "Bastion"],
        trims: ["4x4", "Max-Tow", "Dune", "Heavy", "Cyber"],
        basePrice: 92000,
        baseHp: 790,
        baseAccel: 3.2,
        baseRange: 780
      }
    ];

    const fleet = [];
    let index = 1;

    for (const group of seriesConfig) {
      for (const prefix of group.prefixes) {
        for (const trim of group.trims) {
          const code = String(index).padStart(3, "0");
          const step = (index % 7) * 3200;
          const hp = group.baseHp + (index % 9) * 35;
          const accel = (group.baseAccel + (index % 5) * 0.1).toFixed(1);
          const range = group.baseRange + (index % 8) * 20;
          const price = group.basePrice + step;

          fleet.push({
            id: `vx-${code}`,
            code: `#${code}`,
            name: `VORTEX ${prefix} ${trim} ${code}`,
            category: group.category,
            catLabel: group.catLabel,
            badgeClass: group.badgeClass,
            price,
            hp,
            accel: `${accel}s`,
            range,
            img: VEHICLE_IMAGES[group.category],
            desc: `900V Solid-Core batareya, vektorli to‘liq uzatma va Neyro-Kokpit OS 4.0 tizimiga ega #${code} seriyali elektromobil.`
          });
          index++;
        }
      }
    }

    return fleet;
  }

  const FLEET_100 = build100VehiclesFleet();

  const DEFAULT_BOOKINGS = [
    {
      id: "TD-1001",
      name: "Jasurbek Karimov",
      phone: "+998 90 912 34 56",
      model: "VORTEX Valkyrie X 001",
      showroom: "Toshkent — Yunusobod Flagship",
      date: "2026-12-18",
      time: "14:00",
      status: "Tasdiqlangan"
    },
    {
      id: "TD-1002",
      name: "Madina Rustamova",
      phone: "+998 93 554 11 22",
      model: "VORTEX Sovereign S 021",
      showroom: "Toshkent — City Experience Center",
      date: "2026-12-20",
      time: "10:00",
      status: "Kutilmoqda"
    }
  ];

  /* ========================================================================
     2. STORAGE & UI HELPERS
     ======================================================================== */

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage errors
    }
  }

  function formatUSD(amount) {
    return "$" + (Number(amount) || 0).toLocaleString("en-US");
  }

  function showToast(message) {
    let stack = document.getElementById("vmToastStack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "vmToastStack";
      stack.className = "vm-toast-stack";
      document.body.appendChild(stack);
    }

    const toast = document.createElement("div");
    toast.className = "vm-toast";
    toast.textContent = message;
    stack.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  /* ========================================================================
     3. DUPLICATE BUTTON CLEANUP & THEME SWITCHER (LIGHT DEFAULT -> DARK)
     ======================================================================== */

  function fixDuplicateHeaderButtons() {
    const headerActions = document.querySelector(".vm-header-actions");
    if (!headerActions) return;

    const carts = Array.from(headerActions.querySelectorAll("#headerCartBtn"));
    carts.forEach((el, idx) => {
      if (idx > 0) el.remove();
    });

    const auths = Array.from(
      headerActions.querySelectorAll('#headerAuthBtn, a[href="login.html"], a[href="admin.html"]')
    );
    auths.forEach((el, idx) => {
      if (idx > 0) el.remove();
    });
  }

  function initThemeSwitcher() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("themeToggleBtn");
    const iconEl = document.getElementById("themeToggleIcon");
    const labelEl = document.getElementById("themeToggleLabel");

    function applyTheme(theme) {
      const mode = theme === "dark" ? "dark" : "light";
      root.setAttribute("data-theme", mode);
      document.body.classList.toggle("vm-dark-theme", mode === "dark");
      document.body.classList.toggle("vm-light-theme", mode === "light");
      writeStorage(STORAGE_KEYS.THEME, mode);

      if (iconEl && labelEl) {
        if (mode === "dark") {
          iconEl.textContent = "☀️";
          labelEl.textContent = "Light Mode";
        } else {
          iconEl.textContent = "🌙";
          labelEl.textContent = "Dark Mode";
        }
      }
    }

    const saved = readStorage(STORAGE_KEYS.THEME, "light");
    applyTheme(saved);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        showToast(next === "dark" ? "Dark Mode faollashdi" : "Oq fon (Light Mode) faollashdi");
      });
    }
  }

  /* ========================================================================
     4. PRELOADER, NAVIGATION & SCROLL ANIMATIONS
     ======================================================================== */

  function initPreloader() {
    const preloader = document.getElementById("vmPreloader");
    if (!preloader) return;
    const hide = () => preloader.classList.add("is-hidden");
    window.addEventListener("load", () => setTimeout(hide, 220));
    setTimeout(hide, 1100);
  }

  function initNavigation() {
    fixDuplicateHeaderButtons();

    const burger = document.getElementById("vmBurger");
    const nav = document.getElementById("vmNav");
    if (burger && nav) {
      burger.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const authBtn = document.getElementById("headerAuthBtn");
    const session = readStorage(STORAGE_KEYS.SESSION, null);
    if (authBtn && session && session.role === "admin") {
      authBtn.textContent = "Admin";
      authBtn.href = "admin.html";
      authBtn.classList.remove("vm-btn-outline");
      authBtn.classList.add("vm-btn-primary");
    }

    updateCartBadge();
  }

  function initAnimations() {
    const targets = document.querySelectorAll(
      ".vm-car-card, .vm-info-card, .vm-panel, .vm-metric-card, .vm-showcase-frame, .vm-banner-box"
    );

    targets.forEach((el, idx) => {
      el.classList.add("vm-anim-ready");
      el.style.transitionDelay = `${Math.min((idx % 6) * 65, 320)}ms`;
    });

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     5. 100-VEHICLE CATALOG RENDERER (models.html) + HOME TABS
     ======================================================================== */

  function initModelsCatalog100() {
    const grid = document.getElementById("modelsCatalogGrid");
    const searchInput = document.getElementById("fleetSearchInput");
    const sortSelect = document.getElementById("fleetSortSelect");
    const countEl = document.getElementById("fleetVisibleCount");
    const catTabs = document.querySelectorAll("#fleetCategoryTabs .vm-tab-btn");

    const homeTabs = document.querySelectorAll(".vm-tab-btn[data-filter]");
    if (homeTabs.length && !grid) {
      homeTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const filter = tab.getAttribute("data-filter");
          homeTabs.forEach((t) => t.classList.remove("is-active"));
          tab.classList.add("is-active");
          document.querySelectorAll(".vm-car-card[data-category]").forEach((card) => {
            const match = filter === "all" || card.getAttribute("data-category") === filter;
            card.style.display = match ? "flex" : "none";
          });
        });
      });
      return;
    }

    if (!grid) return;

    let activeCategory = "all";

    function renderFleet() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const sortMode = sortSelect ? sortSelect.value : "default";
      const customModels = readStorage(STORAGE_KEYS.MODELS, []).map((m, idx) => ({
        id: m.id || `custom-${idx}`,
        code: `#C${idx + 1}`,
        name: m.name,
        category: m.category || "hypercar",
        catLabel: "Maxsus Model",
        badgeClass: "vm-badge-emerald",
        price: Number(m.price) || 100000,
        hp: 950,
        accel: "2.2s",
        range: Number(m.range) || 750,
        img: VEHICLE_IMAGES[m.category] || VEHICLE_IMAGES.hypercar,
        desc: "Administrator tomonidan qo‘shilgan maxsus VORTEX MOTORS elektromobili."
      }));

      const fullFleet = [...customModels, ...FLEET_100];

      let list = fullFleet.filter((car) => {
        const matchCat = activeCategory === "all" || car.category === activeCategory;
        const matchQuery =
          !query ||
          car.name.toLowerCase().includes(query) ||
          car.catLabel.toLowerCase().includes(query) ||
          car.code.toLowerCase().includes(query);
        return matchCat && matchQuery;
      });

      if (sortMode === "price-asc") {
        list = [...list].sort((a, b) => a.price - b.price);
      } else if (sortMode === "price-desc") {
        list = [...list].sort((a, b) => b.price - a.price);
      } else if (sortMode === "hp-desc") {
        list = [...list].sort((a, b) => b.hp - a.hp);
      } else if (sortMode === "range-desc") {
        list = [...list].sort((a, b) => b.range - a.range);
      }

      if (countEl) countEl.textContent = String(list.length);

      if (!list.length) {
        grid.innerHTML = `
          <div class="vm-panel" style="grid-column: 1 / -1; text-align: center;">
            <h3>Hech qanday avtomobil topilmadi</h3>
            <p style="color: var(--text-secondary);">Qidiruv so‘zini o‘zgartiring yoki "Barchasi (100)" bo‘limini tanlang.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = list
        .map(
          (car) => `
          <article class="vm-car-card vm-anim-ready is-visible" id="${car.id}">
            <div class="vm-car-badge ${car.badgeClass}">${car.code} • ${car.catLabel.toUpperCase()}</div>
            <div class="vm-car-media">
              <img src="${car.img}" alt="${car.name}" loading="lazy" />
            </div>
            <div class="vm-car-body">
              <div class="vm-car-top">
                <h3>${car.name}</h3>
                <span class="vm-car-price">${formatUSD(car.price)}</span>
              </div>
              <p class="vm-car-text">${car.desc}</p>
              <ul class="vm-spec-list">
                <li><strong>0–100 km/soat:</strong> ${car.accel}</li>
                <li><strong>Quvvat:</strong> ${car.hp} HP</li>
                <li><strong>Zaxira:</strong> ${car.range} km (WLTP)</li>
              </ul>
              <div class="vm-car-actions">
                <a href="configurator.html?model=${car.id}" class="vm-btn vm-btn-primary vm-btn-sm">Sozlash</a>
                <a href="test-drive.html?model=${encodeURIComponent(car.name)}" class="vm-btn vm-btn-outline vm-btn-sm">Test-Drayv</a>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    catTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        catTabs.forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        activeCategory = tab.getAttribute("data-fleet-cat") || "all";
        renderFleet();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderFleet);
    if (sortSelect) sortSelect.addEventListener("change", renderFleet);

    renderFleet();
  }

  /* ========================================================================
     6. CONFIGURATOR (ALL 100 MODELS)
     ======================================================================== */

  function initConfigurator() {
    const form = document.getElementById("configuratorForm");
    if (!form) return;

    const modelSelect = document.getElementById("cfgModelSelect");
    const wheelSelect = document.getElementById("cfgWheelSelect");
    const autopilotSelect = document.getElementById("cfgAutopilotSelect");
    const swatches = document.querySelectorAll("#cfgColorSwatches .vm-swatch-btn");

    const previewImg = document.getElementById("cfgPreviewImg");
    const previewBadge = document.getElementById("cfgPreviewBadge");
    const colorLabel = document.getElementById("cfgColorLabel");
    const wheelLabel = document.getElementById("cfgWheelLabel");
    const totalPriceEl = document.getElementById("cfgTotalPrice");
    const summaryList = document.getElementById("cfgSummaryList");
    const saveOrderBtn = document.getElementById("cfgSaveOrderBtn");

    if (modelSelect) {
      modelSelect.innerHTML = FLEET_100.map(
        (car) =>
          `<option value="${car.id}" data-name="${car.name}" data-price="${car.price}" data-img="${car.img}">${car.name} — ${formatUSD(car.price)}</option>`
      ).join("");
    }

    const params = new URLSearchParams(window.location.search);
    const presetModel = params.get("model");
    if (presetModel && modelSelect) {
      const exists = Array.from(modelSelect.options).some((o) => o.value === presetModel);
      if (exists) modelSelect.value = presetModel;
    }

    let selectedColor = { name: "Obsidian Qora", price: 0 };

    swatches.forEach((btn) => {
      btn.addEventListener("click", () => {
        swatches.forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        selectedColor = {
          name: btn.getAttribute("data-color") || "Obsidian Qora",
          price: Number(btn.getAttribute("data-price")) || 0
        };
        recalculate();
      });
    });

    function recalculate() {
      const modelOpt = modelSelect.options[modelSelect.selectedIndex];
      const wheelOpt = wheelSelect.options[wheelSelect.selectedIndex];
      const autoOpt = autopilotSelect.options[autopilotSelect.selectedIndex];

      const modelName = modelOpt.getAttribute("data-name");
      const modelPrice = Number(modelOpt.getAttribute("data-price")) || 0;
      const modelImg = modelOpt.getAttribute("data-img");

      const wheelName = wheelOpt.getAttribute("data-name");
      const wheelPrice = Number(wheelOpt.getAttribute("data-price")) || 0;

      const autoName = autoOpt.getAttribute("data-name");
      const autoPrice = Number(autoOpt.getAttribute("data-price")) || 0;

      const total = modelPrice + selectedColor.price + wheelPrice + autoPrice;

      if (previewImg && modelImg) previewImg.src = modelImg;
      if (previewBadge) previewBadge.textContent = modelName.toUpperCase();
      if (colorLabel) colorLabel.textContent = selectedColor.name;
      if (wheelLabel) wheelLabel.textContent = wheelName;
      if (totalPriceEl) totalPriceEl.textContent = formatUSD(total);

      if (summaryList) {
        summaryList.innerHTML = `
          <li><strong>Model:</strong> ${modelName} (${formatUSD(modelPrice)})</li>
          <li><strong>Rang:</strong> ${selectedColor.name} (+${formatUSD(selectedColor.price)})</li>
          <li><strong>Disklar:</strong> ${wheelName} (+${formatUSD(wheelPrice)})</li>
          <li><strong>Avtopilot:</strong> ${autoName} (+${formatUSD(autoPrice)})</li>
        `;
      }

      return {
        id: "cfg-" + Date.now(),
        name: `${modelName} [${selectedColor.name}, ${wheelName}, ${autoName}]`,
        price: total,
        qty: 1
      };
    }

    modelSelect.addEventListener("change", recalculate);
    wheelSelect.addEventListener("change", recalculate);
    autopilotSelect.addEventListener("change", recalculate);

    if (saveOrderBtn) {
      saveOrderBtn.addEventListener("click", () => {
        addItemToCart(recalculate());
        showToast("Konfiguratsiya savatchaga qo‘shildi!");
      });
    }

    recalculate();
  }

  /* ========================================================================
     7. CHARGING SAVINGS CALCULATOR
     ======================================================================== */

  function initChargingCalculator() {
    const kmInput = document.getElementById("calcMonthlyKm");
    const fuelInput = document.getElementById("calcFuelPrice");
    const modeSelect = document.getElementById("calcChargeMode");
    if (!kmInput || !fuelInput || !modeSelect) return;

    const monthlyEl = document.getElementById("calcMonthlySave");
    const yearlyEl = document.getElementById("calcYearlySave");
    const fiveYearEl = document.getElementById("calcFiveYearSave");

    function compute() {
      const km = Math.max(0, Number(kmInput.value) || 0);
      const consumption = Math.max(0, Number(fuelInput.value) || 0);
      const isSupercharge = modeSelect.value === "supercharge";

      const gasCost = (km / 100) * consumption * 1.15;
      const evCost = km * (isSupercharge ? 0.045 : 0.018);

      const monthlySave = Math.max(0, Math.round(gasCost - evCost));
      if (monthlyEl) monthlyEl.textContent = formatUSD(monthlySave);
      if (yearlyEl) yearlyEl.textContent = formatUSD(monthlySave * 12);
      if (fiveYearEl) fiveYearEl.textContent = formatUSD(monthlySave * 60);
    }

    kmInput.addEventListener("input", compute);
    fuelInput.addEventListener("input", compute);
    modeSelect.addEventListener("change", compute);
    compute();
  }

  /* ========================================================================
     8. SHOP & CART SYSTEM
     ======================================================================== */

  function getCart() {
    return readStorage(STORAGE_KEYS.CART, []);
  }

  function saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
    updateCartBadge();
    renderCartTable();
  }

  function updateCartBadge() {
    const cart = getCart();
    const totalQty = cart.reduce((acc, item) => acc + (Number(item.qty) || 1), 0);
    document.querySelectorAll("#cartCountBadge").forEach((b) => {
      b.textContent = String(totalQty);
    });
  }

  function addItemToCart(newItem) {
    const cart = getCart();
    const existing = cart.find((item) => item.id === newItem.id);
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + (Number(newItem.qty) || 1);
    } else {
      cart.push({ ...newItem, qty: Number(newItem.qty) || 1 });
    }
    saveCart(cart);
  }

  function renderCartTable() {
    const tbody = document.getElementById("cartTableBody");
    const grandTotalEl = document.getElementById("cartGrandTotal");
    if (!tbody) return;

    const cart = getCart();
    if (!cart.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">Savatcha hozircha bo‘sh.</td></tr>`;
      if (grandTotalEl) grandTotalEl.textContent = "$0";
      return;
    }

    let grandTotal = 0;
    tbody.innerHTML = cart
      .map((item) => {
        const lineTotal = (Number(item.price) || 0) * (Number(item.qty) || 1);
        grandTotal += lineTotal;
        return `
          <tr>
            <td><strong>${item.name}</strong></td>
            <td>${formatUSD(item.price)}</td>
            <td>${item.qty}</td>
            <td style="color: var(--accent-cyan); font-weight: 700;">${formatUSD(lineTotal)}</td>
            <td><button type="button" class="vm-btn vm-btn-outline vm-btn-sm" data-remove-id="${item.id}">O‘chirish</button></td>
          </tr>
        `;
      })
      .join("");

    if (grandTotalEl) grandTotalEl.textContent = formatUSD(grandTotal);

    tbody.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove-id");
        saveCart(getCart().filter((i) => i.id !== id));
        showToast("Mahsulot savatchadan o‘chirildi.");
      });
    });
  }

  function initShopPage() {
    document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        addItemToCart({
          id: btn.getAttribute("data-id"),
          name: btn.getAttribute("data-name"),
          price: Number(btn.getAttribute("data-price")) || 0,
          qty: 1
        });
        showToast(`${btn.getAttribute("data-name")} savatchaga qo‘shildi!`);
      });
    });

    const clearBtn = document.getElementById("clearCartBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveCart([]);
        showToast("Savatcha tozalandi.");
      });
    }

    const checkoutBtn = document.getElementById("checkoutCartBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (!getCart().length) {
          showToast("Savatcha bo‘sh.");
          return;
        }
        showToast("Buyurtmangiz rasmiylashtirildi!");
        saveCart([]);
      });
    }

    renderCartTable();
  }

  /* ========================================================================
     9. TEST-DRIVE FORM (ALL 100 MODELS)
     ======================================================================== */

  function initTestDriveForm() {
    const form = document.getElementById("testDriveForm");
    if (!form) return;

    const modelSelect = document.getElementById("tdModel");
    if (modelSelect) {
      modelSelect.innerHTML = FLEET_100.map(
        (car) => `<option value="${car.name}">${car.name} (${car.catLabel})</option>`
      ).join("");

      const params = new URLSearchParams(window.location.search);
      const preset = params.get("model");
      if (preset) {
        const match = Array.from(modelSelect.options).find((o) => o.value === preset);
        if (match) modelSelect.value = preset;
      }
    }

    const dateInput = document.getElementById("tdDate");
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("tdFullName").value.trim();
      const phone = document.getElementById("tdPhone").value.trim();
      if (!fullName || !phone) return;

      const bookings = readStorage(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
      bookings.unshift({
        id: "TD-" + Math.floor(1000 + Math.random() * 9000),
        name: fullName,
        phone,
        model: document.getElementById("tdModel").value,
        showroom: document.getElementById("tdShowroom").value,
        date: document.getElementById("tdDate").value,
        time: document.getElementById("tdTime").value,
        status: "Kutilmoqda"
      });
      writeStorage(STORAGE_KEYS.BOOKINGS, bookings);

      const alertBox = document.getElementById("tdSuccessAlert");
      if (alertBox) alertBox.classList.add("is-visible");
      form.reset();
      showToast("Test-drayv arizasi qabul qilindi!");
    });
  }

  /* ========================================================================
     10. LOGIN & FULL ADMIN DASHBOARD
     ======================================================================== */

  function initLoginForm() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const errorAlert = document.getElementById("authErrorAlert");
    const successAlert = document.getElementById("authSuccessAlert");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (errorAlert) errorAlert.classList.remove("is-visible");
      if (successAlert) successAlert.classList.remove("is-visible");

      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;

      if (
        email === ADMIN_CREDENTIALS.email.toLowerCase() &&
        password === ADMIN_CREDENTIALS.password
      ) {
        writeStorage(STORAGE_KEYS.SESSION, {
          email: ADMIN_CREDENTIALS.email,
          role: "admin",
          loggedInAt: Date.now()
        });
        if (successAlert) {
          successAlert.textContent = "Admin tasdiqlandi! admin.html ga yo‘naltirilmoqda...";
          successAlert.classList.add("is-visible");
        }
        setTimeout(() => {
          window.location.href = "admin.html";
        }, 500);
        return;
      }

      if (email && password.length >= 4) {
        writeStorage(STORAGE_KEYS.SESSION, { email, role: "user", loggedInAt: Date.now() });
        if (successAlert) {
          successAlert.textContent = `Xush kelibsiz, ${email}!`;
          successAlert.classList.add("is-visible");
        }
      } else if (errorAlert) {
        errorAlert.textContent = "Email yoki parol noto‘g‘ri.";
        errorAlert.classList.add("is-visible");
      }
    });
  }

  function initAdminDashboard() {
    if (document.body.getAttribute("data-page") !== "admin") return;

    const guard = document.getElementById("adminAccessGuard");
    const layout = document.getElementById("adminDashboardLayout");
    const session = readStorage(STORAGE_KEYS.SESSION, null);

    if (!session || session.role !== "admin") {
      if (guard) guard.style.display = "flex";
      if (layout) layout.style.display = "none";
      return;
    }

    if (guard) guard.style.display = "none";
    if (layout) layout.style.display = "grid";

    const activeEmailEl = document.getElementById("adminActiveEmail");
    if (activeEmailEl) activeEmailEl.textContent = session.email;

    const logoutBtn = document.getElementById("adminLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
        window.location.href = "login.html";
      });
    }

    const tabButtons = document.querySelectorAll("[data-admin-tab]");
    const tabPanels = document.querySelectorAll(".vm-admin-tab-panel");
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-admin-tab");
        tabButtons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        tabPanels.forEach((p) => {
          p.style.display = p.id === `adminTab-${target}` ? "block" : "none";
        });
      });
    });

    const searchInput = document.getElementById("adminBookingSearch");
    if (searchInput) {
      searchInput.addEventListener("input", () => renderAdminTables(searchInput.value));
    }

    const resetBtn = document.getElementById("resetDemoDataBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        writeStorage(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
        renderAdminTables(searchInput ? searchInput.value : "");
        showToast("Standart test-drayv arizalari tiklandi.");
      });
    }

    const clearCartBtn = document.getElementById("adminClearCartBtn");
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", () => {
        saveCart([]);
        renderAdminTables(searchInput ? searchInput.value : "");
        showToast("Savatcha tozalandi.");
      });
    }

    const addModelForm = document.getElementById("adminAddModelForm");
    if (addModelForm) {
      addModelForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("newModelName").value.trim();
        const price = Number(document.getElementById("newModelPrice").value) || 0;
        const category = document.getElementById("newModelCategory").value;
        const range = Number(document.getElementById("newModelRange").value) || 700;
        if (!name || !price) return;

        const customModels = readStorage(STORAGE_KEYS.MODELS, []);
        customModels.unshift({ id: "cm-" + Date.now(), name, price, category, range });
        writeStorage(STORAGE_KEYS.MODELS, customModels);
        addModelForm.reset();
        renderAdminTables(searchInput ? searchInput.value : "");
        showToast(`"${name}" modeli qo‘shildi!`);
      });
    }

    renderAdminTables("");
  }

  function renderAdminTables(filterQuery) {
    const q = (filterQuery || "").trim().toLowerCase();
    const bookings = readStorage(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
    const cart = getCart();
    const customModels = readStorage(STORAGE_KEYS.MODELS, []);

    const statBookings = document.getElementById("adminStatBookings");
    const sideBookings = document.getElementById("adminSidebarBookingsCount");
    const statCartTotal = document.getElementById("adminStatCartTotal");
    const statModels = document.getElementById("adminStatModels");

    if (statBookings) statBookings.textContent = String(bookings.length);
    if (sideBookings) sideBookings.textContent = String(bookings.length);
    if (statModels) statModels.textContent = String(FLEET_100.length + customModels.length);

    const cartTotal = cart.reduce((acc, i) => acc + (Number(i.price) || 0) * (Number(i.qty) || 1), 0);
    if (statCartTotal) statCartTotal.textContent = formatUSD(cartTotal);

    const recentBody = document.getElementById("adminRecentBookingsBody");
    if (recentBody) {
      recentBody.innerHTML = bookings
        .slice(0, 4)
        .map(
          (b) => `
          <tr>
            <td><strong>${b.id}</strong></td>
            <td>${b.name}</td>
            <td>${b.model}</td>
            <td>${b.date} • ${b.time}</td>
            <td><span class="vm-status-pill ${b.status === "Tasdiqlangan" ? "" : "vm-status-pending"}">${b.status}</span></td>
          </tr>
        `
        )
        .join("");
    }

    const bookingsBody = document.getElementById("adminBookingsBody");
    if (bookingsBody) {
      const filtered = bookings.filter(
        (b) =>
          !q ||
          b.name.toLowerCase().includes(q) ||
          b.phone.toLowerCase().includes(q) ||
          b.model.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q)
      );

      bookingsBody.innerHTML = filtered
        .map((b) => {
          const realIndex = bookings.findIndex((item) => item.id === b.id);
          return `
            <tr>
              <td><strong>${b.id}</strong></td>
              <td><strong>${b.name}</strong></td>
              <td>${b.phone}</td>
              <td>${b.model}</td>
              <td>${b.showroom}</td>
              <td>${b.date} • ${b.time}</td>
              <td><span class="vm-status-pill ${b.status === "Tasdiqlangan" ? "" : "vm-status-pending"}">${b.status}</span></td>
              <td style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="vm-btn vm-btn-primary vm-btn-sm" data-approve-booking="${realIndex}">Tasdiqlash</button>
                <button type="button" class="vm-btn vm-btn-outline vm-btn-sm" data-delete-booking="${realIndex}">O‘chirish</button>
              </td>
            </tr>
          `;
        })
        .join("");

      bookingsBody.querySelectorAll("[data-approve-booking]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-approve-booking"));
          const list = readStorage(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
          if (list[idx]) {
            list[idx].status = "Tasdiqlangan";
            writeStorage(STORAGE_KEYS.BOOKINGS, list);
            renderAdminTables(q);
            showToast("Ariza tasdiqlandi!");
          }
        });
      });

      bookingsBody.querySelectorAll("[data-delete-booking]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-delete-booking"));
          const list = readStorage(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
          list.splice(idx, 1);
          writeStorage(STORAGE_KEYS.BOOKINGS, list);
          renderAdminTables(q);
          showToast("Ariza o‘chirildi.");
        });
      });
    }

    const ordersBody = document.getElementById("adminOrdersBody");
    if (ordersBody) {
      if (!cart.length) {
        ordersBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">Hozircha savatchada buyurtma yo‘q.</td></tr>`;
      } else {
        ordersBody.innerHTML = cart
          .map(
            (item) => `
            <tr>
              <td><strong>${item.name}</strong></td>
              <td>${formatUSD(item.price)}</td>
              <td>${item.qty}</td>
              <td style="color:var(--accent-cyan);font-weight:700;">${formatUSD((Number(item.price) || 0) * (Number(item.qty) || 1))}</td>
            </tr>
          `
          )
          .join("");
      }
    }

    const customModelsBody = document.getElementById("adminCustomModelsBody");
    if (customModelsBody) {
      if (!customModels.length) {
        customModelsBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">Hozircha qo‘shimcha model qo‘shilmagan.</td></tr>`;
      } else {
        customModelsBody.innerHTML = customModels
          .map(
            (m, idx) => `
            <tr>
              <td><strong>${m.name}</strong></td>
              <td>${m.category}</td>
              <td>${m.range} km</td>
              <td style="color:var(--accent-cyan);font-weight:700;">${formatUSD(m.price)}</td>
              <td><button type="button" class="vm-btn vm-btn-outline vm-btn-sm" data-del-model="${idx}">O‘chirish</button></td>
            </tr>
          `
          )
          .join("");

        customModelsBody.querySelectorAll("[data-del-model]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-del-model"));
            const arr = readStorage(STORAGE_KEYS.MODELS, []);
            arr.splice(idx, 1);
            writeStorage(STORAGE_KEYS.MODELS, arr);
            renderAdminTables(q);
            showToast("Maxsus model o‘chirildi.");
          });
        });
      }
    }
  }

  /* ========================================================================
     11. BOOTSTRAP
     ======================================================================== */

  document.addEventListener("DOMContentLoaded", () => {
    initThemeSwitcher();
    initPreloader();
    initNavigation();
    initAnimations();
    initModelsCatalog100();
    initConfigurator();
    initChargingCalculator();
    initShopPage();
    initTestDriveForm();
    initLoginForm();
    initAdminDashboard();
  });
})();