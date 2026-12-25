(function () {
  "use strict";

  function mountGlassNavPill() {
    if (window.location.pathname.startsWith("/admin")) return;
    if (document.body.getAttribute("data-fk-home") === "1") return;
    const headerEl = document.querySelector("header#header") || document.querySelector("header");
    if (!headerEl) return;
    headerEl.classList.add("arv-header-upgraded");

    // Hide all legacy purple 3D icon triggers & search bar inside header
    headerEl
      .querySelectorAll(
        '.evHdJc, .kTnovr, .kNJlzc, [data-analytics-section="search"], #desktop-home-wishlist-trigger, #desktop-home-cart-trigger, #desktop-home-account-trigger, [data-analytics-target-id="wishlist"], [data-analytics-target-id="cart"], [data-analytics-target-id="account"], [data-analytics-target-id="search"]'
      )
      .forEach((el) => {
        el.style.setProperty("display", "none", "important");
      });

    if (document.getElementById("arv-glass-nav-pill")) return;

    const pill = document.createElement("div");
    pill.id = "arv-glass-nav-pill";
    pill.className = "arv-glass-nav-pill";
    pill.innerHTML = `
      <form id="arv-header-search-form" class="arv-header-search-form" action="/search" method="get" role="search">
        <input type="search" name="q" placeholder="Search eyeglasses, sunglasses, brands..." aria-label="Search eyewear" />
        <button type="submit" aria-label="Submit search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
      </form>
      <a href="/search" class="arv-glass-discover" title="Search Eyewear">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <span>Search</span>
      </a>
      <a href="/wishlist" class="arv-glass-icon-btn arv-glass-labeled" title="Wishlist" aria-label="Wishlist">
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        <span>Wishlist</span>
      </a>
      <a href="/cart" class="arv-glass-icon-btn arv-glass-labeled" title="Add to Cart / Bag" aria-label="Cart">
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span>Cart</span>
      </a>
      <button type="button" class="arv-glass-icon-btn arv-glass-labeled arv-glass-auth-btn" id="arv-glass-account-btn" title="Account" aria-label="Account">
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span id="arv-glass-auth-label">Login / Sign Up</span>
      </button>
    `;

    document.body.appendChild(pill);

    function syncGlassAuthLabel() {
      const lbl = document.getElementById("arv-glass-auth-label");
      const mobLbl = document.querySelector("#arv-mob-account-btn span:last-child");
      let u = null;
      try {
        u = window.LK && window.LK.getUser ? window.LK.getUser() : JSON.parse(localStorage.getItem("ar_vision_user") || "null");
      } catch { }
      const loggedInName = u && u.loggedIn ? (u.name || u.username || "Account") : "";
      if (lbl) lbl.textContent = loggedInName || "Login / Sign Up";
      if (mobLbl) mobLbl.textContent = loggedInName || "Account";
      if (u && u.loggedIn && typeof window._arvPendingAction === "function") {
        const pending = window._arvPendingAction;
        window._arvPendingAction = null;
        setTimeout(pending, 200);
      }
    }

    syncGlassAuthLabel();
    setInterval(syncGlassAuthLabel, 800);

    document.getElementById("arv-glass-account-btn").onclick = function () {
      if (window.LK && window.LK.openAuthModal) {
        window.LK.openAuthModal();
      }
    };
  }

  function optimizeMobileMedia() {
    if (window.innerWidth > 768) return;
    document.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
    });
    document.querySelectorAll("video").forEach((vid) => {
      if (vid.getAttribute("preload") !== "metadata") {
        vid.setAttribute("preload", "metadata");
      }
    });
  }

  async function initScheduledHeroAndTrust() {
    if (window.location.pathname.startsWith("/admin")) return;

    optimizeMobileMedia();
    mountGlassNavPill();
    setTimeout(mountGlassNavPill, 400);
    setTimeout(mountGlassNavPill, 1200);

    // 1. Mobile Bottom Navigation
    if (!document.getElementById("arv-mobile-bottom-nav")) {
      const nav = document.createElement("nav");
      nav.id = "arv-mobile-bottom-nav";
      nav.className = "arv-mobile-bottom-nav";
      nav.setAttribute("aria-label", "Mobile Navigation");
      const path = window.location.pathname;
      const svgIcon = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
      const items = [
        { href: "/", icon: svgIcon('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'), label: "Home", active: path === "/" },
        { href: "/eyeglasses", icon: svgIcon('<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 15a2 2 0 0 1 4 0"/><path d="M2 15l2-6h2"/><path d="M22 15l-2-6h-2"/>'), label: "Shop", active: path.includes("eyeglasses") || path.includes("sunglasses") },
        { href: "/HTO", icon: svgIcon('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'), label: "Eye Test", active: path.includes("HTO") },
        { href: "/cart", icon: svgIcon('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'), label: "Cart", active: path.includes("cart") },
        { href: "#account", icon: svgIcon('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'), label: "Account", isAuth: true },
      ];
      nav.innerHTML = items
        .map(
          (it) =>
            `<a href="${it.href}" ${it.isAuth ? 'id="arv-mob-account-btn"' : ""} class="arv-mobile-nav-link ${it.active ? "active" : ""}">
              <span style="font-size:17px">${it.icon}</span>
              <span>${it.label}</span>
            </a>`
        )
        .join("");
      document.body.appendChild(nav);
      const mobAcc = document.getElementById("arv-mob-account-btn");
      if (mobAcc) {
        mobAcc.onclick = (e) => {
          e.preventDefault();
          if (window.LK && window.LK.openAuthModal) window.LK.openAuthModal();
        };
      }
    }

    // 2. Only render Scheduled Hero & Trust Strip on legacy Homepage (views/home.html has its own Flipkart layout)
    if (window.location.pathname !== "/" && window.location.pathname !== "/index.html") {
      return;
    }
    if (document.body.getAttribute("data-fk-home") === "1") {
      return;
    }

    // 2A. Horizontal E-Commerce Category Navigation Strip
    const hdrEl = document.querySelector("header#header") || document.querySelector("header");
    if (hdrEl && !document.getElementById("arv-fk-cat-strip")) {
      const catStrip = document.createElement("nav");
      catStrip.id = "arv-fk-cat-strip";
      catStrip.className = "arv-fk-cat-strip";
      catStrip.setAttribute("aria-label", "Eyewear Categories");
      const catSvg = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
      const cats = [
        { href: "/eyeglasses", label: "Eyeglasses", icon: catSvg('<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 15a2 2 0 0 1 4 0"/><path d="M2 15l2-6h2"/><path d="M22 15l-2-6h-2"/>') },
        { href: "/sunglasses", label: "Sunglasses", icon: catSvg('<circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><path d="M10 14h4"/><path d="M2 14l2-5"/><path d="M22 14l-2-5"/>') },
        { href: "/eyeglasses.html?category=screen", label: "Computer Glasses", icon: catSvg('<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/>') },
        { href: "/eyeglasses.html?gender=Kids", label: "Kids Eyewear", icon: catSvg('<circle cx="12" cy="8" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>') },
        { href: "/contact-lenses", label: "Contact Lenses", icon: catSvg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>') },
        { href: "/HTO", label: "Free Eye Test", icon: catSvg('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>') },
        { href: "/stores", label: "Stores", icon: catSvg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>') },
        { href: "/offers", label: "Offers", icon: catSvg('<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>') },
      ];
      catStrip.innerHTML = `<div class="arv-fk-cat-inner">${cats
        .map((c) => `<a href="${c.href}" class="arv-fk-cat-item"><span class="arv-fk-cat-ico">${c.icon}</span><span>${c.label}</span></a>`)
        .join("")}</div>`;
      hdrEl.insertAdjacentElement("afterend", catStrip);
    }

    // 2B. Live Product Discovery Shelf (Real database products only — hidden if catalog is empty)
    try {
      const pRes = await fetch("/api/products", { cache: "no-store" });
      const prods = await pRes.json();
      if (Array.isArray(prods) && prods.length > 0 && !document.getElementById("arv-fk-discovery")) {
        const anchor = document.getElementById("arv-fk-cat-strip") || hdrEl;
        if (anchor) {
          const shelf = document.createElement("section");
          shelf.id = "arv-fk-discovery";
          shelf.className = "arv-fk-discovery";
          const cardsHtml = prods.slice(0, 8).map((p, idx) => {
            const price = Number(p.price || 0);
            const mrp = Number(p.mrp || price);
            const disc = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
            const stock = Number(p.stock || 0);
            const img = p.image || "/public/images/ar-vision-logo.png";
            return `
              <article class="arv-fk-card" data-prod-idx="${idx}">
                <a href="/eyeglasses" class="arv-fk-card-img-wrap" data-quick-idx="${idx}">
                  <img src="${img}" alt="${String(p.name || "Eyewear").replace(/"/g, "&quot;")}" loading="eager" decoding="async" />
                  ${disc > 0 ? `<span class="arv-fk-disc-badge">${disc}% OFF</span>` : ""}
                </a>
                <div class="arv-fk-card-body">
                  <div class="arv-fk-brand">${p.brand || "AR VISION"}</div>
                  <a href="/eyeglasses" class="arv-fk-title" data-quick-idx="${idx}">${p.name || "Eyewear"}</a>
                  <div class="arv-fk-meta-row">
                    <span class="arv-fk-rating">★ ${p.rating || 4.8}</span>
                    <span class="arv-fk-stock ${stock > 0 ? "in" : "out"}">${stock > 0 ? "In Stock" : "Out of Stock"}</span>
                  </div>
                  <div class="arv-fk-price-row">
                    <strong class="arv-fk-price">₹${price.toLocaleString("en-IN")}</strong>
                    ${mrp > price ? `<span class="arv-fk-mrp">₹${mrp.toLocaleString("en-IN")}</span>` : ""}
                  </div>
                  <div class="arv-fk-card-actions">
                    <button type="button" class="arv-fk-btn-cart" data-add-idx="${idx}" ${stock <= 0 ? "disabled" : ""}>${stock > 0 ? "Add to Cart" : "Out of Stock"}</button>
                  </div>
                </div>
              </article>
            `;
          }).join("");

          shelf.innerHTML = `
            <div class="arv-fk-discovery-head">
              <div>
                <h2>Featured Eyewear</h2>
                <p>Live collection from AR VISION Eye Care</p>
              </div>
              <a href="/eyeglasses" class="arv-fk-view-all">View All →</a>
            </div>
            <div class="arv-fk-grid">${cardsHtml}</div>
          `;
          anchor.insertAdjacentElement("afterend", shelf);

          shelf.querySelectorAll("[data-add-idx]").forEach((btn) => {
            btn.onclick = () => {
              const prod = prods[Number(btn.getAttribute("data-add-idx"))];
              if (prod && window.LK && window.LK.addToCart) {
                window.LK.addToCart(prod, "Zero Power Blue Light");
              }
            };
          });
          shelf.querySelectorAll("[data-quick-idx]").forEach((lnk) => {
            lnk.onclick = (e) => {
              const prod = prods[Number(lnk.getAttribute("data-quick-idx"))];
              if (prod && window.ARVUpgrade && window.ARVUpgrade.openProductModal) {
                e.preventDefault();
                window.ARVUpgrade.openProductModal(prod);
              }
            };
          });
        }
      }
    } catch {}

    try {
      const res = await fetch("/api/public/scheduled-media");
      const data = await res.json();
      if (!data || !data.ok) return;

      const header = document.querySelector("header#header") || document.querySelector("header");
      if (!header || document.getElementById("arv-scheduled-hero")) return;

      const poster = data.active_poster;
      const video = data.active_video;
      const offset = Number(data.video_offset_seconds || 0);

      // Only render scheduled hero when an active poster or video is scheduled in Admin
      if (!poster && !video) {
        return;
      }

      const hero = document.createElement("section");
      hero.id = "arv-scheduled-hero";
      hero.className = "arv-scheduled-hero";

      const badge = (poster && poster.badge_text) || "AR VISION EXCLUSIVE";
      const heading =
        (poster && poster.title) ||
        (video && video.title) ||
        "BUY 1 EYEGLASS, GET 2ND PAIR ABSOLUTELY FREE!";
      const subtitle =
        (poster && poster.subtitle) ||
        "Precision-crafted eyewear, Blu-Cut computer lenses, and complimentary eye checkups at AR VISION Eye Care.";
      const ctaText = (poster && poster.cta_text) || "Shop Now";
      const ctaLink = (poster && poster.cta_link) || "/eyeglasses";

      let mediaHtml = `<img src="/static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/aviator.jpg" alt="AR Vision Eyewear" />`;
      if (video && video.video_url) {
        const fallbackImg =
          video.fallback_poster_url ||
          video.thumbnail_url ||
          (poster && poster.desktop_image) ||
          "/public/images/ar-vision-logo.png";
        mediaHtml = `
          <video id="arv-synced-video" autoplay muted playsinline loop poster="${fallbackImg}">
            <source src="${video.video_url}" type="video/mp4" />
          </video>
          <span class="arv-live-sync-pill">● Live Scheduled Video</span>
        `;
      } else if (poster && poster.desktop_image) {
        const isMobile = window.innerWidth <= 640 && poster.mobile_image;
        const isTablet = window.innerWidth > 640 && window.innerWidth <= 960 && poster.tablet_image;
        const imgSrc = isMobile ? poster.mobile_image : isTablet ? poster.tablet_image : poster.desktop_image;
        mediaHtml = `<img src="${imgSrc}" alt="${heading}" />`;
      }

      hero.innerHTML = `
        <div class="arv-hero-copy">
          <span class="arv-hero-badge">${badge}</span>
          <h1 class="arv-hero-heading">${heading}</h1>
          <p class="arv-hero-sub">${subtitle}</p>
          <div class="arv-hero-actions">
            <a href="${ctaLink}" class="arv-btn-orange">${ctaText} →</a>
            <a href="/HTO" class="arv-btn-outline-light">Book Free Eye Test</a>
          </div>
        </div>
        <div class="arv-hero-media">${mediaHtml}</div>
      `;

      const trust = document.createElement("section");
      trust.className = "arv-trust-strip";
      const tSvg = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
      trust.innerHTML = `
        <div class="arv-trust-item"><span class="arv-trust-icon">${tSvg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>')}</span><span>Free Eye Test</span></div>
        <div class="arv-trust-item"><span class="arv-trust-icon">${tSvg('<path d="M20 6 9 17l-5-5"/>')}</span><span>Authentic Brands</span></div>
        <div class="arv-trust-item"><span class="arv-trust-icon">${tSvg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>')}</span><span>Easy Returns</span></div>
        <div class="arv-trust-item"><span class="arv-trust-icon">${tSvg('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>')}</span><span>Secure Payments</span></div>
        <div class="arv-trust-item"><span class="arv-trust-icon">${tSvg('<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>')}</span><span>Nationwide Delivery</span></div>
      `;

      header.insertAdjacentElement("afterend", trust);
      header.insertAdjacentElement("afterend", hero);

      const vidEl = document.getElementById("arv-synced-video");
      if (vidEl && offset > 0) {
        vidEl.addEventListener("loadedmetadata", function () {
          if (vidEl.duration && isFinite(vidEl.duration)) {
            vidEl.currentTime = offset % vidEl.duration;
          }
        });
      }
    } catch (err) {
      console.warn("AR Vision scheduled hero load skipped:", err);
    }
  }

  // Global helper for Out-of-Stock Notify Me
  window.ARVUpgrade = {
    requireAuthThen(fn) {
      let u = null;
      try {
        u = window.LK && window.LK.getUser ? window.LK.getUser() : JSON.parse(localStorage.getItem("ar_vision_user") || "null");
      } catch { }
      if (u && u.loggedIn) {
        if (typeof fn === "function") fn();
        return true;
      }
      window._arvPendingAction = typeof fn === "function" ? fn : null;
      if (window.LK && window.LK.toast) {
        window.LK.toast("Please sign up or sign in first to continue.");
      }
      if (window.LK && window.LK.openAuthModal) {
        window.LK.openAuthModal("signup");
      }
      const m = document.getElementById("lk-auth-modal");
      if (m) m.classList.add("open");
      return false;
    },

    async subscribeBackInStock(productId, productName, email, msgEl) {
      try {
        const res = await fetch("/api/public/back-in-stock", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ product_id: productId, product_name: productName, email }),
        });
        const data = await res.json();
        if (msgEl) {
          msgEl.textContent = data.message || data.error || "Subscribed!";
          msgEl.style.color = data.ok ? "#166534" : "#b91c1c";
        }
      } catch {
        if (msgEl) msgEl.textContent = "Unable to subscribe right now.";
      }
    },

    async verifyPaymentAndShowReceipt(orderNumber, paymentMethod) {
      try {
        const res = await fetch("/api/public/payment/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_number: orderNumber, payment_method: paymentMethod || "UPI" }),
        });
        const data = await res.json();
        if (!data || !data.ok || !data.receipt) return;
        const r = data.receipt;
        const wrap = document.createElement("div");
        wrap.className = "arv-receipt-backdrop";
        wrap.innerHTML = `
          <div class="arv-receipt-card">
            <span class="arv-receipt-badge">✓ ${r.payment_status}</span>
            <h2 style="margin:0 0 8px;font-size:22px;color:#111;">Your Order Has Been Confirmed!</h2>
            <p style="font-size:13px;color:#555;margin:0 0 16px;">
              Order ID: <strong>${r.order_number}</strong> &nbsp;|&nbsp; Payment ID: <strong>${r.payment_id}</strong>
            </p>
            <div style="background:#f8f8f8;border-radius:10px;padding:12px 14px;font-size:13px;margin-bottom:16px;line-height:1.7;">
              <div><strong>Customer:</strong> ${r.customer_name}</div>
              <div><strong>Payment Method:</strong> ${r.payment_method}</div>
              <div><strong>Total Paid:</strong> ₹${Number(r.total_amount || 0).toLocaleString("en-IN")}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="/api/public/receipt?order_number=${encodeURIComponent(r.order_number)}&format=pdf"
                 class="arv-btn-orange" style="text-decoration:none;">
                ⬇ Download Payment Receipt (PDF)
              </a>
              <button type="button" onclick="this.closest('.arv-receipt-backdrop').remove()"
                style="padding:10px 18px;border-radius:999px;border:1px solid #d1d5db;background:#fff;font-weight:700;cursor:pointer;">
                Continue Shopping
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(wrap);
      } catch (err) {
        console.warn("Receipt verification error:", err);
      }
    },

    openLuxuryProductPage(product, catalogList) {
      if (!product) return;
      if (!this.requireAuthThen(() => this.openLuxuryProductPage(product, catalogList))) return;
      const existing = document.getElementById("arv-luxury-pdp");
      if (existing) existing.remove();

      const allProds = Array.isArray(catalogList) && catalogList.length ? catalogList : [product];
      const stock = Math.max(0, Number(product.stock ?? 0));
      const mrp = Number(product.mrp || product.price || 1999);
      const price = Number(product.price || 1999);
      const discountPct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

      const colors = [
        { name: product.color || "Brown Tortoise", hex: "#6b3e26" },
        { name: "Obsidian Black", hex: "#1a1a1a" },
        { name: "Plum Slate", hex: "#3A004D" },
        { name: "Blush Mauve", hex: "#D5B9CC" },
        { name: "Sage Olive", hex: "#6b7f70" },
      ];
      const lenses = ["Clear", "Blue Light Filter", "Single Vision", "Bifocal", "Progressive", "Sunglasses"];
      const sizes = ["Medium (Recommended)", "Large"];

      let selectedColor = colors[0].name;
      let selectedLens = lenses[0];
      let selectedSize = sizes[0];
      let activeAngle = 0;

      const angles = [
        { label: "Front", pos: "center center" },
        { label: "Side", pos: "left center" },
        { label: "Temple", pos: "right center" },
        { label: "3/4", pos: "center 35%" },
        { label: "Detail", pos: "center 65%" },
      ];

      const similar = allProds.filter((p) => p.id !== product.id).slice(0, 5);
      const relatedCards = (similar.length ? similar : allProds).slice(0, 5);

      const overlay = document.createElement("div");
      overlay.id = "arv-luxury-pdp";
      overlay.className = "arv-lpdp-overlay";

      overlay.innerHTML = `
        <div class="arv-lpdp-shell">
          <aside class="arv-lpdp-rail">
            <div class="arv-lpdp-brand">
              <img src="/public/images/ar-vision-logo.png" alt="AR Vision" />
              <div>
                <strong>AR VISION</strong>
                <small>SEE A BETTER YOU</small>
              </div>
            </div>
            <nav class="arv-lpdp-nav">
              <a href="/">Home</a>
              <a href="/eyeglasses" class="active">Shop Eyewear</a>
              <a href="/HTO">Virtual Try-On</a>
              <a href="/stores">Stores</a>
              <a href="/gfaq">Help</a>
            </nav>
            <div class="arv-lpdp-rail-foot">
              More than glasses; it's your perspective.
            </div>
          </aside>

          <div class="arv-lpdp-main">
            <div class="arv-lpdp-topbar">
              <button type="button" class="arv-lpdp-back" id="arv-lpdp-close">← Back to Collection</button>
              <div class="arv-lpdp-top-icons">
                <a href="/wishlist" title="Wishlist" aria-label="Wishlist"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></a>
                <a href="/cart" title="Cart" aria-label="Cart"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></a>
              </div>
            </div>

            <div class="arv-lpdp-grid">
              <!-- Center Stage -->
              <div class="arv-lpdp-stage-wrap">
                <div class="arv-lpdp-thumbs">
                  ${angles
          .map(
            (a, idx) => `
                    <button type="button" class="arv-lpdp-thumb ${idx === 0 ? "active" : ""}" data-angle="${idx}">
                      <img src="${product.image}" alt="${a.label}" style="object-position:${a.pos};" />
                    </button>`
          )
          .join("")}
                </div>

                <div class="arv-lpdp-stage">
                  <span class="arv-lpdp-vto-pill">Virtual Try-On</span>
                  <span class="arv-lpdp-360">360°</span>
                  <img id="arv-lpdp-hero-img" src="${product.image}" alt="${product.name}" />
                  <button type="button" class="arv-lpdp-arrow left" id="arv-lpdp-prev">‹</button>
                  <button type="button" class="arv-lpdp-arrow right" id="arv-lpdp-next">›</button>
                </div>
              </div>

              <!-- Right Details -->
              <div class="arv-lpdp-details">
                <span class="arv-lpdp-tag">${product.tag || "BESTSELLER"}</span>
                <h1 class="arv-lpdp-title">${product.name}</h1>
                <div class="arv-lpdp-subtitle">${product.brand || "AR Vision"} · ${product.material || "Acetate"} · ${product.shape || "Classic"}</div>
                <p class="arv-lpdp-desc">${product.description || "Precision crafted eyewear from AR Vision Eye Care with anti-glare UV400 protection."}</p>

                <div class="arv-lpdp-price-row">
                  <span class="arv-lpdp-price">₹${price.toLocaleString("en-IN")}</span>
                  ${mrp > price ? `<span class="arv-lpdp-mrp">₹${mrp.toLocaleString("en-IN")}</span>` : ""}
                  ${discountPct > 0 ? `<span class="arv-lpdp-off">${discountPct}% OFF</span>` : ""}
                </div>

                <div class="arv-lpdp-rating">
                  ★★★★★ <strong>${product.rating || 4.8}</strong> <span>(${product.reviews || 124} reviews)</span>
                  ${stock > 0 && stock <= 5 ? `<span class="arv-lpdp-lowstock">Only ${stock} Left</span>` : ""}
                </div>

                <div class="arv-lpdp-option-block">
                  <div class="arv-lpdp-opt-label">
                    <span>Frame Color</span>
                    <strong id="arv-lpdp-color-label">${selectedColor} →</strong>
                  </div>
                  <div class="arv-lpdp-swatches">
                    ${colors
          .map(
            (c, i) => `
                      <button type="button" class="arv-lpdp-swatch ${i === 0 ? "active" : ""}" data-color="${c.name}" title="${c.name}">
                        <span style="background:${c.hex};"></span>
                      </button>`
          )
          .join("")}
                  </div>
                </div>

                <div class="arv-lpdp-option-block">
                  <div class="arv-lpdp-opt-label"><span>Lens Type</span></div>
                  <div class="arv-lpdp-pills" id="arv-lpdp-lens-pills">
                    ${lenses
          .map(
            (l, i) =>
              `<button type="button" class="arv-lpdp-pill ${i === 0 ? "active" : ""}" data-lens="${l}">${l}</button>`
          )
          .join("")}
                  </div>
                </div>

                <div class="arv-lpdp-option-block">
                  <div class="arv-lpdp-opt-label"><span>Frame Size</span></div>
                  <div class="arv-lpdp-pills" id="arv-lpdp-size-pills">
                    ${sizes
          .map(
            (s, i) =>
              `<button type="button" class="arv-lpdp-pill ${i === 0 ? "active" : ""}" data-size="${s}">${s}</button>`
          )
          .join("")}
                  </div>
                </div>

                <div class="arv-lpdp-option-block" style="background:#F5EEF2;border:1px solid #D5B9CC;border-radius:12px;padding:10px 12px;">
                  <div class="arv-lpdp-opt-label" style="margin-bottom:6px;">
                    <span style="font-weight:700;color:#3A004D;">Optical Power Settings (OD / OS)</span>
                    <small style="color:#8B4F67;">Optional for Zero Power</small>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:11.5px;">
                    <div>
                      <strong style="color:#3A004D;">Right Eye (OD)</strong>
                      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:4px;">
                        <input id="arv-od-sph" type="text" value="0.00" placeholder="SPH" style="padding:5px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                        <input id="arv-od-cyl" type="text" value="0.00" placeholder="CYL" style="padding:5px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                        <input id="arv-od-axis" type="text" value="90°" placeholder="Axis" style="padding:5px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                      </div>
                    </div>
                    <div>
                      <strong style="color:#3A004D;">Left Eye (OS)</strong>
                      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:4px;">
                        <input id="arv-os-sph" type="text" value="0.00" placeholder="SPH" style="padding:5px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                        <input id="arv-os-cyl" type="text" value="0.00" placeholder="CYL" style="padding:5px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                        <input id="arv-os-axis" type="text" value="90°" placeholder="Axis" style="padding:5px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                      </div>
                    </div>
                  </div>
                  <div style="margin-top:6px;display:flex;align-items:center;gap:8px;font-size:11.5px;">
                    <span style="color:#5A3B56;font-weight:600;">PD (Pupillary Distance):</span>
                    <input id="arv-pd-val" type="text" value="62 mm" style="width:74px;padding:4px 6px;border-radius:6px;border:1px solid #D5B9CC;font-size:11px;text-align:center;" />
                  </div>
                </div>

                ${stock > 0
          ? `
                  <div class="arv-lpdp-cta-row">
                    <button type="button" class="arv-lpdp-add-btn" id="arv-lpdp-add-cart">Add to Cart</button>
                    <button type="button" class="arv-lpdp-add-btn" id="arv-lpdp-buy-now" style="background:#3A004D;">Buy Now</button>
                    <button type="button" class="arv-lpdp-wish-btn" id="arv-lpdp-wish" title="Save to Wishlist">♡</button>
                  </div>`
          : `
                  <div class="arv-oos-box">
                    <div class="arv-oos-title">Currently Out of Stock</div>
                    <div class="arv-oos-sub">Enter your email address to get notified when this product is available again.</div>
                    <form class="arv-oos-form" id="arv-lpdp-oos-form">
                      <input type="email" id="arv-lpdp-oos-email" placeholder="Enter your email address" required />
                      <button type="submit">Notify Me</button>
                    </form>
                    <div id="arv-lpdp-oos-msg" style="font-size:11.5px;margin-top:6px;"></div>
                  </div>`
        }

                <div class="arv-lpdp-trust-trio">
                  <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg><span>Free Shipping<br/><small>Above ₹999</small></span></div>
                  <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg><span>14 Days<br/><small>Easy Returns</small></span></div>
                  <div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span>1 Year<br/><small>Warranty</small></span></div>
                </div>
              </div>
            </div>

            <!-- You Might Also Like -->
            <div class="arv-lpdp-related">
              <div class="arv-lpdp-rel-head">
                <div>
                  <strong>✦ You Might Also Like</strong>
                  <small>Explore more styles from the AR Vision collection</small>
                </div>
              </div>
              <div class="arv-lpdp-rel-grid">
                ${relatedCards
          .map(
            (rp) => `
                  <button type="button" class="arv-lpdp-rel-card" data-rel-id="${rp.id}">
                    <span class="arv-lpdp-rel-heart">♡</span>
                    <div class="arv-lpdp-rel-img"><img src="${rp.image}" alt="${rp.name}" /></div>
                    <div class="arv-lpdp-rel-name">${rp.name}</div>
                    <div class="arv-lpdp-rel-price">₹${Number(rp.price || 1999).toLocaleString("en-IN")}</div>
                  </button>`
          )
          .join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      // Event bindings
      document.getElementById("arv-lpdp-close").onclick = () => overlay.remove();

      const heroImg = document.getElementById("arv-lpdp-hero-img");
      const thumbBtns = overlay.querySelectorAll(".arv-lpdp-thumb");
      function setAngle(idx) {
        activeAngle = (idx + angles.length) % angles.length;
        thumbBtns.forEach((b, i) => b.classList.toggle("active", i === activeAngle));
        if (heroImg) heroImg.style.objectPosition = angles[activeAngle].pos;
      }
      thumbBtns.forEach((b) => (b.onclick = () => setAngle(Number(b.dataset.angle))));
      document.getElementById("arv-lpdp-prev").onclick = () => setAngle(activeAngle - 1);
      document.getElementById("arv-lpdp-next").onclick = () => setAngle(activeAngle + 1);

      overlay.querySelectorAll(".arv-lpdp-swatch").forEach((sw) => {
        sw.onclick = () => {
          overlay.querySelectorAll(".arv-lpdp-swatch").forEach((x) => x.classList.remove("active"));
          sw.classList.add("active");
          selectedColor = sw.dataset.color;
          document.getElementById("arv-lpdp-color-label").textContent = `${selectedColor} →`;
        };
      });

      overlay.querySelectorAll("#arv-lpdp-lens-pills .arv-lpdp-pill").forEach((p) => {
        p.onclick = () => {
          overlay.querySelectorAll("#arv-lpdp-lens-pills .arv-lpdp-pill").forEach((x) => x.classList.remove("active"));
          p.classList.add("active");
          selectedLens = p.dataset.lens;
        };
      });

      overlay.querySelectorAll("#arv-lpdp-size-pills .arv-lpdp-pill").forEach((p) => {
        p.onclick = () => {
          overlay.querySelectorAll("#arv-lpdp-size-pills .arv-lpdp-pill").forEach((x) => x.classList.remove("active"));
          p.classList.add("active");
          selectedSize = p.dataset.size;
        };
      });

      function getConfiguredLensSummary() {
        const od = `${document.getElementById("arv-od-sph")?.value || "0.00"}/${document.getElementById("arv-od-cyl")?.value || "0.00"}`;
        const os = `${document.getElementById("arv-os-sph")?.value || "0.00"}/${document.getElementById("arv-os-cyl")?.value || "0.00"}`;
        const pd = document.getElementById("arv-pd-val")?.value || "62 mm";
        return `${selectedLens} · ${selectedSize} · ${selectedColor} · Power OD(${od}) OS(${os}) PD(${pd})`;
      }

      const addBtn = document.getElementById("arv-lpdp-add-cart");
      if (addBtn) {
        addBtn.onclick = () => {
          if (window.LK && window.LK.addToCart) {
            window.LK.addToCart(product, getConfiguredLensSummary());
          }
          overlay.remove();
        };
      }

      const buyBtn = document.getElementById("arv-lpdp-buy-now");
      if (buyBtn) {
        buyBtn.onclick = () => {
          if (window.LK && window.LK.addToCart) {
            window.LK.addToCart(product, getConfiguredLensSummary());
          }
          window.location.href = "/cart";
        };
      }

      const wishBtn = document.getElementById("arv-lpdp-wish");
      if (wishBtn) {
        wishBtn.onclick = () => {
          if (window.LK && window.LK.toggleWishlist) {
            window.LK.toggleWishlist(product);
          }
          wishBtn.textContent = "♥";
          wishBtn.style.color = "#8B4F67";
        };
      }

      const oosForm = document.getElementById("arv-lpdp-oos-form");
      if (oosForm) {
        oosForm.onsubmit = (e) => {
          e.preventDefault();
          const email = document.getElementById("arv-lpdp-oos-email").value.trim();
          const msgEl = document.getElementById("arv-lpdp-oos-msg");
          window.ARVUpgrade.subscribeBackInStock(product.id, product.name, email, msgEl);
        };
      }

      overlay.querySelectorAll(".arv-lpdp-rel-card").forEach((rc) => {
        rc.onclick = () => {
          const nextProd = allProds.find((p) => String(p.id) === String(rc.dataset.relId));
          if (nextProd) window.ARVUpgrade.openLuxuryProductPage(nextProd, allProds);
        };
      });
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScheduledHeroAndTrust);
  } else {
    initScheduledHeroAndTrust();
  }
})();
