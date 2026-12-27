(function () {
  "use strict";

  function applyGlobalTheme(mode) {
    const isDark = mode === "dark";
    document.body.classList.toggle("mc-dark", isDark);
    const btn = document.getElementById("mc-theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
  }

  function mountGlassNavPill() {
    if (window.location.pathname.startsWith("/admin")) return;
    try {
      applyGlobalTheme(localStorage.getItem("arv_theme") || "light");
    } catch { }

    const existingPill = document.getElementById("arv-glass-nav-pill");
    if (existingPill) existingPill.remove();

    if (!document.getElementById("mc-shared-nav-style")) {
      const st = document.createElement("style");
      st.id = "mc-shared-nav-style";
      st.textContent = `
        :root {
          --mc-bg: #FFFFFF;
          --mc-surface: #FFFFFF;
          --mc-sand: #F3EFE9;
          --mc-navy: #131A26;
          --mc-ink: #1C1917;
          --mc-muted: #57534E;
          --mc-bronze: #8C5835;
          --mc-border: #E7E0D8;
        }
        html, body, body.workable-page { min-height: 100vh !important; background: #FFFFFF !important; background-color: #FFFFFF !important; color: var(--mc-ink); }
        @media (min-width: 901px) { .arv-mobile-bottom-nav { display: none !important; } }
        @media (max-width: 900px) {
          .arv-mobile-bottom-nav { position: fixed; left: 0; right: 0; bottom: 0; z-index: 9995; background: #FFFFFF; border-top: 1px solid #E7E0D8; display: flex; justify-content: space-around; align-items: center; padding: 6px 4px calc(6px + env(safe-area-inset-bottom)); box-shadow: 0 -4px 16px rgba(19,26,38,0.08); }
          .arv-mobile-bottom-nav a, .arv-mobile-bottom-nav button { display: flex; flex-direction: column; align-items: center; gap: 2px; background: none; border: 0; color: #374151; font-size: 10.5px; font-weight: 600; text-decoration: none; padding: 4px 6px; cursor: pointer; }
        }
        #lk-floating-cart-btn { background: #131A26 !important; color: #FFFFFF !important; border: 1px solid rgba(255,255,255,0.16) !important; }
        .lk-btn-primary, .lk-cta-btn { background: #8C5835 !important; border-color: #8C5835 !important; color: #FFFFFF !important; }
        .mc-announce { background: #131A26; color: #F5F2ED; font-size: 12px; font-weight: 500; text-align: center; padding: 8px 16px; display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap; }
        .mc-announce .mc-sep { opacity: 0.35; }
        header#header.mc-header, header.mc-header { position: sticky !important; top: 0 !important; z-index: 10000 !important; background: #FFFFFF !important; background-color: #FFFFFF !important; background-image: none !important; border-bottom: 1px solid var(--mc-border) !important; box-shadow: 0 2px 12px rgba(19,26,38,0.05) !important; height: auto !important; min-height: 0 !important; padding: 0 !important; }
        .mc-header-inner { max-width: 1320px; margin: 0 auto; padding: 12px 24px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
        .mc-brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: #131A26; flex-shrink: 0; }
        .mc-brand img { height: 36px; width: auto; object-fit: contain; border-radius: 6px; }
        .mc-brand-text { display: flex; flex-direction: column; line-height: 1.05; }
        .mc-brand-text strong { font-family: Georgia, serif; font-size: 20px; font-weight: 700; letter-spacing: 0.06em; color: #131A26; }
        .mc-brand-text small { font-size: 9.5px; font-weight: 600; letter-spacing: 0.24em; color: #8C5835; text-transform: uppercase; }
        .mc-nav { display: flex; align-items: center; gap: 26px; }
        .mc-nav a { text-decoration: none; color: #1C1917; font-size: 14px; font-weight: 500; padding: 6px 2px; border-bottom: 2px solid transparent; white-space: nowrap; }
        .mc-nav a:hover, .mc-nav a.active { color: #8C5835; border-bottom-color: #8C5835; }
        .mc-header-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .mc-icon-btn { position: relative; display: inline-flex; align-items: center; gap: 6px; background: transparent !important; background-image: none !important; border: 1px solid transparent; color: #131A26 !important; padding: 7px 9px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer; text-decoration: none; filter: none !important; }
        .mc-icon-btn:hover { background: #F3EFE9 !important; color: #8C5835 !important; }
        .mc-avatar-img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; border: 1.5px solid #E7E0D8; box-shadow: 0 2px 6px rgba(19,26,38,0.1); display: none; flex-shrink: 0; }
        .mc-theme-btn { border: 1px solid #E7E0D8 !important; padding: 7px 10px !important; }
        .mc-theme-btn .mc-icon-sun { display: none; }
        body.mc-dark .mc-theme-btn .mc-icon-sun { display: inline-block; color: #FBBF24; }
        body.mc-dark .mc-theme-btn .mc-icon-moon { display: none; }
        .mc-search-drawer { display: none; background: #FFFFFF; border-top: 1px solid #E7E0D8; padding: 12px 24px; }
        .mc-search-drawer.open { display: block; }
        .mc-search-form { max-width: 720px; margin: 0 auto; display: flex; align-items: center; gap: 10px; background: #FAF8F5; border: 1px solid #E7E0D8; border-radius: 999px; padding: 6px 8px 6px 16px; }
        .mc-search-form input { flex: 1; border: 0; background: transparent; outline: none; font-size: 14px; color: #1C1917; min-width: 0; }
        .mc-search-form button { background: #131A26; color: #FFFFFF; border: 0; border-radius: 999px; padding: 8px 18px; font-size: 13px; font-weight: 600; cursor: pointer; }
        body.mc-dark, body.mc-dark main, body.mc-dark .lk-main, body.mc-dark .lk-catalog-wrap { background: #0F141C !important; color: #F3F4F6 !important; }
        body.mc-dark header#header.mc-header, body.mc-dark header.mc-header { background: #131A26 !important; border-bottom-color: #263142 !important; }
        body.mc-dark .mc-brand-text strong, body.mc-dark .mc-nav a, body.mc-dark .mc-icon-btn { color: #F3F4F6 !important; }
        body.mc-dark .mc-nav a.active, body.mc-dark .mc-nav a:hover { color: #D6A178 !important; }
        body.mc-dark .mc-search-drawer { background: #131A26; border-top-color: #263142; }
        body.mc-dark .mc-search-form { background: #0F141C; border-color: #263142; }
        body.mc-dark .mc-search-form input { color: #F3F4F6; }
        .mc-account-wrap { position: relative; display: inline-flex; align-items: center; }
        .mc-account-dropdown {
          display: none; position: absolute; top: calc(100% + 10px); right: 0; width: 250px;
          background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 14px;
          box-shadow: 0 18px 40px rgba(15,23,42,0.14); padding: 10px 0; z-index: 9999;
          text-align: left;
        }
        .mc-account-dropdown.open { display: block; }
        .mc-acc-head { padding: 8px 18px 10px; border-bottom: 1px solid #F1F5F9; margin-bottom: 4px; }
        .mc-acc-head-title { font-size: 16px; font-weight: 800; color: #111827; }
        .mc-acc-head-sub { font-size: 12px; color: #64748B; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .mc-acc-item {
          display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 18px;
          background: transparent; border: 0; color: #1F2937; font-size: 14px; font-weight: 500;
          cursor: pointer; text-align: left; text-decoration: none; transition: background 0.14s ease;
        }
        .mc-acc-item:hover { background: #F8FAFC; color: #0F172A; }
        .mc-acc-item svg { width: 18px; height: 18px; flex-shrink: 0; color: #374151; }
        .mc-acc-item.logout { border-top: 1px solid #F1F5F9; margin-top: 4px; padding-top: 12px; color: #DC2626; }
        .mc-acc-item.logout svg { color: #DC2626; }
        body.mc-dark .mc-account-dropdown { background: #131A26; border-color: #263142; }
        body.mc-dark .mc-acc-head { border-bottom-color: #263142; }
        body.mc-dark .mc-acc-head-title { color: #F9FAFB; }
        body.mc-dark .mc-acc-item { color: #E5E7EB; }
        body.mc-dark .mc-acc-item:hover { background: #1E293B; }
        body.mc-dark .mc-acc-item svg { color: #CBD5E1; }
        .mc-acc-modal-backdrop {
          display: none; position: fixed; inset: 0; background: rgba(15,23,42,0.55);
          z-index: 10050; align-items: center; justify-content: center; padding: 16px;
        }
        .mc-acc-modal-backdrop.open { display: flex; }
        .mc-acc-modal-box {
          background: #FFFFFF; color: #111827; border-radius: 16px; max-width: 500px; width: 100%;
          max-height: 85vh; overflow-y: auto; padding: 22px; box-shadow: 0 24px 60px rgba(0,0,0,0.25);
        }
        body.mc-dark .mc-acc-modal-box { background: #131A26; color: #F3F4F6; border: 1px solid #263142; }
        @media (max-width: 900px) {
          .mc-announce { font-size: 11px; padding: 6px 10px; }
          .mc-header-inner { padding: 10px 14px; }
          .mc-nav { display: none; }
          #fk-login-btn { display: none !important; }
        }
      `;
      document.head.appendChild(st);
    }

    const p = window.location.pathname.toLowerCase();
    const isShop = p.includes("eyeglass") || p.includes("catalog") || p.includes("contact-lens") || p.includes("search");
    const isCol = p.includes("sunglass") || p.includes("offer");
    const isStores = p.includes("store");
    const isEyeCare = p.includes("hto") || p.includes("guide");
    const isContact = p.includes("contact-us") || p.includes("partner") || p.includes("refer");

    const oldHeader = document.querySelector("header.lk-header, header.arv-policy-topbar, header#header, header");
    if (!document.getElementById("mc-shared-announce") && !document.querySelector(".mc-announce")) {
      const ann = document.createElement("div");
      ann.id = "mc-shared-announce";
      ann.className = "mc-announce";
      ann.innerHTML = '<span>New Year Lens Event</span><span class="mc-sep">|</span><span>20% Off All Prescription Lenses</span><span class="mc-sep">|</span><span>Free Shipping Over ₹999</span>';
      document.body.insertBefore(ann, document.body.firstChild);
    }

    const newHeader = document.createElement("header");
    newHeader.id = "header";
    newHeader.className = "mc-header";
    newHeader.innerHTML = `
      <div class="mc-header-inner">
        <a href="/" class="mc-brand" aria-label="AR VISION Eye Care">
          <img src="/public/images/ar-vision-logo.png?v=12" alt="AR VISION" class="ar-vision-logo-img" />
          <div class="mc-brand-text">
            <strong>AR VISION</strong>
            <small>OPTICS</small>
          </div>
        </a>
        <nav class="mc-nav" aria-label="Main Navigation">
          <a href="/" class="${p === "/" || p === "/home" || p === "/index.html" ? "active" : ""}">Home</a>
          <a href="/eyeglasses" class="${isShop ? "active" : ""}">Shop</a>
          <a href="/sunglasses" class="${isCol ? "active" : ""}">Collections</a>
          <a href="/stores" class="${isStores ? "active" : ""}">Our Stores</a>
          <a href="/HTO" class="${isEyeCare ? "active" : ""}">Eye Care</a>
          <a href="/contact-us" class="${isContact ? "active" : ""}">Contact</a>
        </nav>
        <div class="mc-header-actions">
          <button type="button" class="mc-icon-btn mc-theme-btn" id="mc-theme-toggle" title="Toggle Light / Dark Mode" aria-label="Toggle Light / Dark Mode">
            <svg class="mc-icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            <svg class="mc-icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12Zm-1-16h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.93 3.51l1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12Zm12.02 12.02 1.41-1.41 2.12 2.12-1.41 1.41-2.12-2.12Zm2.12-12.02 1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12ZM7.05 15.53l1.41 1.41-2.12 2.12-1.41-1.41 2.12-2.12Z"/></svg>
          </button>
          <button type="button" class="mc-icon-btn" id="mc-search-toggle" title="Search" aria-label="Search">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 3a7.5 7.5 0 1 0 4.66 13.38l4.23 4.23a1 1 0 0 0 1.42-1.42l-4.23-4.23A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"/></svg>
          </button>
          <div class="mc-account-wrap" id="mc-account-wrap">
            <button type="button" class="mc-icon-btn" id="fk-login-btn" title="Account">
              <img id="fk-login-avatar" class="mc-avatar-img" src="" alt="Profile" />
              <svg id="fk-login-svg" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z"/></svg>
              <span id="fk-login-lbl" class="mc-lbl">Login</span>
            </button>
            <div class="mc-account-dropdown" id="mc-account-dropdown" role="menu">
              <div class="mc-acc-head">
                <div class="mc-acc-head-title">Your Account</div>
                <div class="mc-acc-head-sub" id="mc-acc-user-sub">Customer</div>
              </div>
              <button type="button" class="mc-acc-item" data-acc-act="profile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/><circle cx="12" cy="12" r="10"/></svg>
                <span>My Profile</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="orders">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05"/><path d="M12 22.08V12"/></svg>
                <span>Orders</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="coupons">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r=".5" fill="currentColor"/><circle cx="14.5" cy="14.5" r=".5" fill="currentColor"/></svg>
                <span>Coupons</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="supercoin">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M13 7l-4 6h5l-1 4 4-6h-5l1-4Z"/></svg>
                <span>AR Vision Coins</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="plus">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l2.4 7.4L22 12l-7.6 2.6L12 22l-2.4-7.4L2 12l7.6-2.6Z"/></svg>
                <span>AR Vision Plus Zone</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="wallet">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h6"/></svg>
                <span>Saved Cards &amp; Wallet</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="addresses">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11.5A7 7 0 1 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
                <span>Saved Addresses</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="wishlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21Z"/></svg>
                <span>Wishlist</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="giftcards">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8a3 3 0 1 0-3-3c0 1.7 3 3 3 3Zm0 0a3 3 0 1 1 3-3c0 1.7-3 3-3 3Z"/></svg>
                <span>Gift Cards</span>
              </button>
              <button type="button" class="mc-acc-item" data-acc-act="notifications">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span>Notifications</span>
              </button>
              <button type="button" class="mc-acc-item logout" data-acc-act="logout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
          <a href="/wishlist" class="mc-icon-btn" data-analytics-target-id="wishlist" title="Wishlist" aria-label="Wishlist">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z"/></svg>
          </a>
          <a href="/cart" class="mc-icon-btn" data-analytics-target-id="cart" title="Cart" aria-label="Cart">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2Zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2ZM7.16 14.26l.04-.12L8.1 12h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 3H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.25Z"/></svg>
          </a>
          <div class="mc-account-wrap" id="mc-more-wrap">
            <button type="button" class="mc-icon-btn" id="mc-more-btn" title="More" aria-label="More options">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </button>
            <div class="mc-account-dropdown" id="mc-more-dropdown" role="menu" style="width:240px;">
              <div class="mc-acc-head">
                <div class="mc-acc-head-title">More</div>
              </div>
              <a href="/partner" class="mc-acc-item" data-more-act="seller">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l1-5h16l1 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9"/><path d="M9 21v-5h6v5"/></svg>
                <span>Become a Seller</span>
              </a>
              <button type="button" class="mc-acc-item" data-more-act="notif_settings">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <span>Notification Settings</span>
              </button>
              <a href="/contact-us" class="mc-acc-item" data-more-act="care">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
                <span>24x7 Customer Care</span>
              </a>
              <a href="/partner" class="mc-acc-item" data-more-act="advertise">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 12l3-3 3 2 4-4"/></svg>
                <span>Advertise on AR Vision</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="mc-search-drawer" id="mc-search-drawer">
        <form class="mc-search-form" action="/search" method="get" role="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 3a7.5 7.5 0 1 0 4.66 13.38l4.23 4.23a1 1 0 0 0 1.42-1.42l-4.23-4.23A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"/></svg>
          <input type="search" name="q" id="mc-search-input" placeholder="Search for Eyeglasses, Sunglasses, Blue Light &amp; More..." aria-label="Search eyewear" />
          <button type="submit">Search</button>
        </form>
      </div>
    `;

    if (oldHeader && oldHeader.parentNode) {
      oldHeader.parentNode.replaceChild(newHeader, oldHeader);
    } else {
      const ann = document.getElementById("mc-shared-announce");
      if (ann && ann.parentNode) ann.parentNode.insertBefore(newHeader, ann.nextSibling);
    }

    const themeBtn = document.getElementById("mc-theme-toggle");
    if (themeBtn) {
      themeBtn.onclick = function () {
        const next = document.body.classList.contains("mc-dark") ? "light" : "dark";
        applyGlobalTheme(next);
        try { localStorage.setItem("arv_theme", next); } catch { }
      };
    }
    const searchToggle = document.getElementById("mc-search-toggle");
    const searchDrawer = document.getElementById("mc-search-drawer");
    const searchInput = document.getElementById("mc-search-input");
    if (searchToggle && searchDrawer) {
      searchToggle.onclick = function () {
        searchDrawer.classList.toggle("open");
        if (searchDrawer.classList.contains("open") && searchInput) searchInput.focus();
      };
    }
    const loginBtn = document.getElementById("fk-login-btn");
    const accDropdown = document.getElementById("mc-account-dropdown");
    const accWrap = document.getElementById("mc-account-wrap");
    const moreBtn = document.getElementById("mc-more-btn");
    const moreDropdown = document.getElementById("mc-more-dropdown");
    const moreWrap = document.getElementById("mc-more-wrap");

    if (moreBtn && moreDropdown) {
      moreBtn.onclick = function (e) {
        e.stopPropagation();
        if (accDropdown) accDropdown.classList.remove("open");
        moreDropdown.classList.toggle("open");
      };
      moreDropdown.addEventListener("click", function (e) {
        const item = e.target.closest("[data-more-act='notif_settings']");
        if (!item) return;
        e.preventDefault();
        moreDropdown.classList.remove("open");
        const waOn = localStorage.getItem("ar_notif_wa") !== "0";
        const emOn = localStorage.getItem("ar_notif_em") !== "0";
        openAccModal("Notification Settings", `
          <div style="display:grid;gap:12px;font-size:13.5px;">
            <label style="display:flex;justify-content:space-between;align-items:center;padding:12px;border:1px solid #e2e8f0;border-radius:10px;cursor:pointer;">
              <span><strong>WhatsApp Order &amp; Offer Alerts</strong><div style="font-size:12px;color:#64748b;">Receive OTPs, order updates &amp; PDF bills on WhatsApp</div></span>
              <input type="checkbox" ${waOn ? "checked" : ""} onchange="localStorage.setItem('ar_notif_wa',this.checked?'1':'0')" />
            </label>
            <label style="display:flex;justify-content:space-between;align-items:center;padding:12px;border:1px solid #e2e8f0;border-radius:10px;cursor:pointer;">
              <span><strong>Email Invoices &amp; Promotions</strong><div style="font-size:12px;color:#64748b;">Receive official Bill of Supply PDFs &amp; seasonal offers via Email</div></span>
              <input type="checkbox" ${emOn ? "checked" : ""} onchange="localStorage.setItem('ar_notif_em',this.checked?'1':'0')" />
            </label>
          </div>
        `);
      });
    }

    function getLoggedUser() {
      try {
        return window.LK && window.LK.getUser ? window.LK.getUser() : JSON.parse(localStorage.getItem("ar_vision_user") || "null");
      } catch { return null; }
    }

    function openAccModal(title, htmlBody) {
      let m = document.getElementById("mc-account-submodal");
      if (!m) {
        m = document.createElement("div");
        m.id = "mc-account-submodal";
        m.className = "mc-acc-modal-backdrop";
        m.innerHTML = `<div class="mc-acc-modal-box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 id="mc-acc-m-title" style="margin:0;font-size:18px;"></h3><button type="button" id="mc-acc-m-close" style="border:0;background:none;font-size:20px;cursor:pointer;color:inherit;">✕</button></div><div id="mc-acc-m-body"></div></div>`;
        document.body.appendChild(m);
        document.getElementById("mc-acc-m-close").onclick = () => m.classList.remove("open");
        m.onclick = (ev) => { if (ev.target === m) m.classList.remove("open"); };
      }
      document.getElementById("mc-acc-m-title").textContent = title;
      document.getElementById("mc-acc-m-body").innerHTML = htmlBody;
      m.classList.add("open");
    }

    if (loginBtn) {
      loginBtn.onclick = function (e) {
        e.stopPropagation();
        const u = getLoggedUser();
        if (u && u.loggedIn && accDropdown) {
          if (moreDropdown) moreDropdown.classList.remove("open");
          const sub = document.getElementById("mc-acc-user-sub");
          if (sub) sub.textContent = u.name || u.email || u.username || "Customer";
          accDropdown.classList.toggle("open");
        } else if (window.LK && window.LK.openAuthModal) {
          window.LK.openAuthModal();
        }
      };
    }

    document.addEventListener("click", function (e) {
      if (accDropdown && accWrap && !accWrap.contains(e.target)) {
        accDropdown.classList.remove("open");
      }
      if (moreDropdown && moreWrap && !moreWrap.contains(e.target)) {
        moreDropdown.classList.remove("open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (accDropdown) accDropdown.classList.remove("open");
        if (moreDropdown) moreDropdown.classList.remove("open");
      }
    });

    if (accDropdown) {
      accDropdown.addEventListener("click", function (e) {
        const item = e.target.closest(".mc-acc-item[data-acc-act]");
        if (!item) return;
        const act = item.getAttribute("data-acc-act");
        accDropdown.classList.remove("open");
        const u = getLoggedUser() || {};
        if (act === "profile") {
          if (window.LK && window.LK.openAuthModal) window.LK.openAuthModal("profile");
        } else if (act === "orders") {
          window.location.href = "/orders";
        } else if (act === "coupons") {
          window.location.href = "/offers";
        } else if (act === "plus") {
          window.location.href = "/gold";
        } else if (act === "wishlist") {
          window.location.href = "/wishlist";
        } else if (act === "supercoin") {
          const pts = Number(localStorage.getItem("ar_vision_coins") || 150);
          openAccModal("AR Vision Coins", `<div style="padding:14px;background:#fef7f0;border:1px solid #fed7aa;border-radius:12px;margin-bottom:12px;"><div style="font-size:12px;color:#9a3412;font-weight:700;">AVAILABLE COINS</div><div style="font-size:28px;font-weight:800;color:#c2410c;">⚡ ${pts} Coins</div><div style="font-size:12px;color:#7c2d12;margin-top:4px;">Earn 50 Coins on every eyewear order &amp; redeem at checkout.</div></div><a href="/eyeglasses" style="display:inline-block;padding:9px 16px;background:#0f172a;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;font-size:13px;">Shop Eyewear →</a>`);
        } else if (act === "wallet") {
          const bal = Number(localStorage.getItem("ar_vision_wallet") || 0);
          openAccModal("Saved Cards & Wallet", `<div style="padding:14px;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:12px;"><div style="font-size:12px;color:#64748b;font-weight:700;">AR VISION WALLET BALANCE</div><div style="font-size:26px;font-weight:800;">₹${bal.toLocaleString("en-IN")}</div></div><p style="font-size:13px;color:#64748b;">UPI, Cards, NetBanking &amp; Cash on Delivery are supported securely at checkout.</p>`);
        } else if (act === "addresses") {
          let addrs = [];
          try { addrs = JSON.parse(localStorage.getItem("ar_vision_saved_addresses") || "[]"); } catch {}
          openAccModal("Saved Addresses", `
            <div id="mc-addr-list" style="display:grid;gap:8px;margin-bottom:12px;">${addrs.length ? addrs.map((a, i) => `<div style="padding:10px;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;display:flex;justify-content:space-between;gap:8px;"><span>${a}</span><button type="button" onclick="let s=JSON.parse(localStorage.getItem('ar_vision_saved_addresses')||'[]');s.splice(${i},1);localStorage.setItem('ar_vision_saved_addresses',JSON.stringify(s));this.parentElement.remove();" style="border:0;background:none;color:#dc2626;cursor:pointer;font-weight:700;">✕</button></div>`).join("") : "<div style='font-size:13px;color:#64748b;'>No saved addresses yet.</div>"}</div>
            <div style="display:flex;gap:8px;"><input id="mc-new-addr" type="text" placeholder="Enter full address & PIN code..." style="flex:1;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" /><button type="button" onclick="const v=document.getElementById('mc-new-addr').value.trim();if(!v)return;const s=JSON.parse(localStorage.getItem('ar_vision_saved_addresses')||'[]');s.push(v);localStorage.setItem('ar_vision_saved_addresses',JSON.stringify(s));document.getElementById('mc-acc-m-close').click();" style="padding:9px 14px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">Save</button></div>
          `);
        } else if (act === "giftcards") {
          openAccModal("Gift Cards & Vouchers", `<p style="font-size:13px;margin-top:0;">Have an AR VISION Gift Card or Promo Code? Apply it directly on the Cart / Checkout page.</p><div style="display:flex;gap:8px;"><input id="mc-gc-code" type="text" placeholder="Enter Gift Card / Coupon Code" style="flex:1;padding:9px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" /><button type="button" onclick="const c=document.getElementById('mc-gc-code').value.trim();if(c){localStorage.setItem('ar_vision_coupon',c);window.location.href='/cart';}" style="padding:9px 14px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">Apply in Cart</button></div>`);
        } else if (act === "notifications") {
          openAccModal("Notifications", `<div style="display:grid;gap:10px;font-size:13px;"><div style="padding:10px;border:1px solid #e2e8f0;border-radius:8px;"><strong>Welcome to AR VISION Eye Care</strong><div style="color:#64748b;font-size:12px;margin-top:2px;">Order updates, optical prescriptions &amp; invoices are sent automatically to ${u.mobile || "your WhatsApp"} and ${u.email || "your Email"}.</div></div><div style="padding:10px;border:1px solid #e2e8f0;border-radius:8px;"><strong>New Year Lens Event</strong><div style="color:#64748b;font-size:12px;margin-top:2px;">20% Off All Prescription Lenses &amp; Free Shipping over ₹999.</div></div></div>`);
        } else if (act === "logout") {
          fetch("/api/public/customer-auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "logout", customer_id: u.id || null, username: u.username || u.name || "", full_name: u.name || "" }),
          }).catch(() => {});
          if (window.LK && window.LK.setUser) window.LK.setUser({ loggedIn: false });
          else localStorage.removeItem("ar_vision_user");
          syncEditorialAuth();
          if (window.LK && window.LK.toast) window.LK.toast("Signed out successfully");
        }
      });
    }

    function syncEditorialAuth() {
      const btn = document.getElementById("fk-login-btn");
      const lbl = document.getElementById("fk-login-lbl");
      const av = document.getElementById("fk-login-avatar");
      const sv = document.getElementById("fk-login-svg");
      const mobLbl = document.querySelector("#arv-mob-account-btn span:last-child");
      let u = null;
      try {
        u = window.LK && window.LK.getUser ? window.LK.getUser() : JSON.parse(localStorage.getItem("ar_vision_user") || "null");
      } catch { }
      const isLogged = !!(u && u.loggedIn);
      if (lbl) {
        if (isLogged) {
          lbl.style.display = "none";
          if (btn) btn.title = u.name || u.username || "Account";
          const g = String(u.gender || "").toLowerCase();
          const targetSrc = g === "female" ? "/public/images/avatar-female.jpg" : "/public/images/avatar-male.jpg";
          if (av && sv) {
            if (!av.getAttribute("src") || !av.getAttribute("src").endsWith(targetSrc)) av.src = targetSrc;
            av.style.display = "inline-block";
            sv.style.display = "none";
          }
        } else {
          lbl.style.display = "";
          lbl.textContent = "Login";
          if (btn) btn.title = "Account";
          if (av && sv) {
            av.style.display = "none";
            sv.style.display = "inline-block";
          }
        }
      }
      if (mobLbl) mobLbl.textContent = isLogged ? (u.name || u.username || "Account") : "Account";
      if (isLogged && typeof window._arvPendingAction === "function") {
        const pending = window._arvPendingAction;
        window._arvPendingAction = null;
        setTimeout(pending, 200);
      }
    }

    syncEditorialAuth();
    setInterval(syncEditorialAuth, 600);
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
        if (window.ARVNotifyAnim) {
          window.ARVNotifyAnim.show("payment", "Payment Successful!", "Your payment has been verified and receipt is ready.", 5500);
        }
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
              <a href="/api/public/invoice?order_number=${encodeURIComponent(r.order_number)}&download=1" target="_blank"
                 class="arv-btn-orange" style="text-decoration:none;background:#131A26;">
                Download / Print Bill Invoice
              </a>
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

  window.ARVNotifyAnim = {
    show(type, title, subtitle, durationMs) {
      const ms = Math.min(Math.max(Number(durationMs) || 4500, 3000), 5000);
      if (!document.getElementById("arv-notify-anim-style")) {
        const st = document.createElement("style");
        st.id = "arv-notify-anim-style";
        st.textContent = `
          @keyframes arvAnimPopIn {
            from { opacity: 0; transform: scale(0.92); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes arvMailRise {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes arvProgressShrink {
            from { width: 100%; }
            to { width: 0%; }
          }
          .arv-anim-backdrop {
            position: fixed;
            inset: 0;
            z-index: 25000;
            background: rgba(19, 26, 38, 0.58);
            backdrop-filter: blur(5px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
          }
          .arv-anim-modal {
            position: relative;
            width: 360px;
            max-width: 92vw;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 18px;
            box-shadow: 0 24px 60px rgba(19, 26, 38, 0.28);
            padding: 28px 24px 24px;
            text-align: center;
            animation: arvAnimPopIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            overflow: hidden;
            font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          }
          body.mc-dark .arv-anim-modal {
            background: #171E29;
            border-color: #263142;
            color: #F3F4F6;
          }
          .arv-anim-close {
            position: absolute;
            top: 10px;
            right: 12px;
            background: #F1F5F9;
            border: 0;
            width: 26px;
            height: 26px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 14px;
            color: #475569;
          }
          .arv-anim-illus {
            width: 96px;
            height: 96px;
            margin: 0 auto 14px;
            animation: arvMailRise 2s ease-in-out infinite;
          }
          .arv-anim-title {
            margin: 0 0 6px;
            font-size: 18px;
            font-weight: 800;
            color: #131A26;
          }
          body.mc-dark .arv-anim-title { color: #F3F4F6; }
          .arv-anim-sub {
            margin: 0;
            font-size: 13.5px;
            line-height: 1.5;
            color: #475569;
          }
          body.mc-dark .arv-anim-sub { color: #CBD5E1; }
          .arv-anim-bar {
            position: absolute;
            left: 0;
            bottom: 0;
            height: 4px;
            background: linear-gradient(90deg, #6366F1, #8C5835);
            animation: arvProgressShrink ${ms}ms linear forwards;
          }
        `;
        document.head.appendChild(st);
      }

      const old = document.getElementById("arv-notify-anim-backdrop");
      if (old) old.remove();

      const svgs = {
        otp: `<svg class="arv-anim-illus" viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#EEF2FF"/>
          <rect x="20" y="34" width="56" height="38" rx="6" fill="#818CF8" stroke="#1E293B" stroke-width="2"/>
          <rect x="27" y="18" width="42" height="30" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <line x1="34" y1="27" x2="62" y2="27" stroke="#6366F1" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="34" y1="34" x2="56" y2="34" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 38L48 56L76 38" stroke="#1E293B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="76" cy="22" r="4" fill="#F43F5E"/>
        </svg>`,
        order: `<svg class="arv-anim-illus" viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#EEF2FF"/>
          <rect x="24" y="32" width="48" height="40" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <path d="M24 44H72" stroke="#1E293B" stroke-width="2"/>
          <path d="M36 32V44M60 32V44" stroke="#6366F1" stroke-width="2"/>
          <circle cx="68" cy="66" r="12" fill="#6366F1" stroke="#1E293B" stroke-width="2"/>
          <path d="M63 66L66.5 69.5L73.5 62.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
        payment: `<svg class="arv-anim-illus" viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#EEF2FF"/>
          <path d="M48 18L72 28V46C72 61 61.5 72.5 48 78C34.5 72.5 24 61 24 46V28L48 18Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <circle cx="48" cy="48" r="14" fill="#818CF8" stroke="#1E293B" stroke-width="2"/>
          <path d="M42 48L46 52L55 43" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
        upload: `<svg class="arv-anim-illus" viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" fill="#EEF2FF"/>
          <path d="M30 22H56L68 34V74H30V22Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
          <path d="M56 22V34H68" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="49" cy="52" r="12" fill="#818CF8" stroke="#1E293B" stroke-width="2"/>
          <path d="M49 57V46M44 51L49 46L54 51" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
      };

      const backdrop = document.createElement("div");
      backdrop.id = "arv-notify-anim-backdrop";
      backdrop.className = "arv-anim-backdrop";
      backdrop.innerHTML = `
        <div id="arv-notify-anim-modal" class="arv-anim-modal" role="dialog" aria-modal="true">
          ${svgs[type] || svgs.otp}
          <h3 class="arv-anim-title">${title || "Success"}</h3>
          <p class="arv-anim-sub">${subtitle || ""}</p>
          <div class="arv-anim-bar"></div>
        </div>
      `;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.appendChild(backdrop);

      const closeAnim = () => {
        if (backdrop.parentNode) backdrop.remove();
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      };
      setTimeout(closeAnim, ms);
    },
  };

  function mountFirstVisitLoginArrow() {
    if (window.location.pathname.startsWith("/admin")) return;
    if (!document.getElementById("arv-anim-style")) {
      const st = document.createElement("style");
      st.id = "arv-anim-style";
      st.textContent = `
        @keyframes arvLoopFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes arvDrawLoop {
          from { stroke-dashoffset: 260; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes arvSparklePulse {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.9; }
          50% { transform: scale(1.22) rotate(12deg); opacity: 1; }
        }
        #arv-login-pointer {
          position: fixed;
          top: 96px;
          right: 110px;
          z-index: 10020;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          pointer-events: auto;
          animation: arvLoopFloat 2.2s ease-in-out infinite;
        }
        #arv-login-pointer svg.arv-curly-arrow {
          width: 78px;
          height: 78px;
          overflow: visible;
          margin-right: 18px;
          margin-bottom: -6px;
        }
        #arv-login-pointer .arv-curly-path {
          stroke: #131A26;
          stroke-width: 2;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 260;
          animation: arvDrawLoop 1.2s ease forwards;
        }
        body.mc-dark #arv-login-pointer .arv-curly-path {
          stroke: #F3F4F6;
        }
        #arv-login-pointer .arv-sparkle {
          fill: #8C5835;
          transform-origin: center;
          animation: arvSparklePulse 2s ease-in-out infinite;
        }
        #arv-login-pointer .arv-login-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #131A26;
          color: #FFFFFF;
          padding: 9px 14px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 700;
          box-shadow: 0 10px 26px rgba(19, 26, 38, 0.25);
          cursor: pointer;
          border: 1.5px solid #D6A178;
        }
        #arv-login-pointer .arv-login-pill-close {
          background: rgba(255,255,255,0.16);
          border: 0;
          color: #FFFFFF;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          font-size: 12px;
          line-height: 1;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 900px) {
          #arv-login-pointer {
            top: auto;
            bottom: 76px;
            right: 12px;
          }
          #arv-login-pointer svg.arv-curly-arrow {
            transform: rotate(180deg);
            margin-bottom: 0;
            margin-top: -4px;
            order: 2;
          }
        }
        html { scroll-behavior: smooth; }
        .arv-reveal-ready {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .arv-reveal-ready.arv-reveal-in {
          opacity: 1;
          transform: translateY(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .arv-reveal-ready { opacity: 1; transform: none; transition: none; }
          #arv-login-pointer { animation: none; }
        }
      `;
      document.head.appendChild(st);
    }

    function syncLoginPointer() {
      let u = null;
      try {
        u = window.LK && window.LK.getUser ? window.LK.getUser() : JSON.parse(localStorage.getItem("ar_vision_user") || "null");
      } catch { }
      const isLogged = !!(u && u.loggedIn);
      const dismissed = sessionStorage.getItem("arv_login_guide_dismissed") === "1";
      const chatBox = document.getElementById("lk-live-chat-box");
      const chatOpen = !!(chatBox && chatBox.style.display !== "none" && chatBox.style.display !== "");
      const existing = document.getElementById("arv-login-pointer");
      if (isLogged || dismissed || chatOpen) {
        if (existing) existing.remove();
        return;
      }
      if (existing) {
        const loginBtn = document.getElementById("fk-login-btn");
        if (loginBtn && window.innerWidth > 900) {
          const r = loginBtn.getBoundingClientRect();
          if (r.width > 0) {
            existing.style.top = Math.round(r.bottom + 4) + "px";
            existing.style.right = Math.max(16, Math.round(window.innerWidth - r.right - 12)) + "px";
          }
        }
        return;
      }

      const ptr = document.createElement("div");
      ptr.id = "arv-login-pointer";
      ptr.innerHTML = `
        <svg class="arv-curly-arrow" viewBox="0 0 90 90" aria-hidden="true">
          <path class="arv-curly-path" d="M 16 74 C 42 72, 62 56, 50 42 C 40 31, 24 44, 36 53 C 48 61, 68 38, 66 12" />
          <path class="arv-curly-path" d="M 59 19 L 66 10 L 73 19" />
          <path class="arv-sparkle" d="M 22 20 L 25 26 L 31 29 L 25 32 L 22 38 L 19 32 L 13 29 L 19 26 Z" />
          <circle cx="76" cy="48" r="2.5" fill="#8C5835" />
        </svg>
        <div class="arv-login-pill" id="arv-login-pill-btn">
          <span>Start here: Login / Create Account</span>
          <button type="button" class="arv-login-pill-close" id="arv-login-pill-close" aria-label="Dismiss">&times;</button>
        </div>
      `;
      document.body.appendChild(ptr);

      const loginBtn = document.getElementById("fk-login-btn");
      if (loginBtn && window.innerWidth > 900) {
        const r = loginBtn.getBoundingClientRect();
        if (r.width > 0) {
          ptr.style.top = Math.round(r.bottom + 4) + "px";
          ptr.style.right = Math.max(16, Math.round(window.innerWidth - r.right - 12)) + "px";
        }
      }

      document.getElementById("arv-login-pill-btn").onclick = function (e) {
        if (e.target && e.target.id === "arv-login-pill-close") {
          sessionStorage.setItem("arv_login_guide_dismissed", "1");
          ptr.remove();
          return;
        }
        if (window.LK && window.LK.openAuthModal) {
          window.LK.openAuthModal();
        }
      };
    }

    syncLoginPointer();
    setInterval(syncLoginPointer, 700);
  }

  let _arvRevealObserver = null;
  function revealVisibleFallback() {
    const vh = window.innerHeight || 800;
    document.querySelectorAll(".arv-reveal-ready:not(.arv-reveal-in)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top <= vh * 0.96 && r.bottom >= -40) {
        el.classList.add("arv-reveal-in");
        if (_arvRevealObserver) _arvRevealObserver.unobserve(el);
      }
    });
  }

  function initScrollRevealAnimations() {
    const targets = document.querySelectorAll(
      ".mc-section, .mc-cat-card, .mc-prod-card, .mc-story-grid, .mc-review-card, .mc-horizon-banner, .lk-product-card, .lk-faq-item"
    );
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("arv-reveal-in"));
      return;
    }
    if (!_arvRevealObserver) {
      _arvRevealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("arv-reveal-in");
              _arvRevealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -16px 0px" }
      );
      window.addEventListener("scroll", revealVisibleFallback, { passive: true });
      if ("MutationObserver" in window && document.body) {
        let mutTimer = null;
        new MutationObserver(() => {
          clearTimeout(mutTimer);
          mutTimer = setTimeout(initScrollRevealAnimations, 120);
        }).observe(document.body, { childList: true, subtree: true });
      }
    }
    targets.forEach((el, idx) => {
      if (el.classList.contains("arv-reveal-ready")) return;
      el.classList.add("arv-reveal-ready");
      el.style.transitionDelay = Math.min((idx % 6) * 50, 250) + "ms";
      _arvRevealObserver.observe(el);
    });
    revealVisibleFallback();
  }

  window.ARVShowNotAllowed = function (reason, goHome) {
    if (document.getElementById("arv-not-allowed-overlay")) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const ov = document.createElement("div");
    ov.id = "arv-not-allowed-overlay";
    ov.style.cssText =
      "position:fixed;inset:0;z-index:30000;background:#FAFAFA;color:#1E293B;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
    ov.innerHTML = `
      <h1 style="margin:0 0 18px;font-size:clamp(36px,6vw,54px);font-weight:900;letter-spacing:-0.02em;color:#1F2937;">Not allowed</h1>
      <svg width="260" height="220" viewBox="0 0 260 220" fill="none" aria-hidden="true" style="max-width:75vw;height:auto;margin-bottom:14px;">
        <ellipse cx="130" cy="196" rx="112" ry="12" fill="#F1F5F9"/>
        <ellipse cx="130" cy="196" rx="76" ry="7" fill="#E2E8F0"/>
        <path d="M98 112L86 194M162 112L174 194M116 112L130 194" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="64" y="106" width="110" height="7" rx="3.5" fill="#1E293B"/>
        <path d="M68 62H118L125 104H75L68 62Z" fill="#FECDD3" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M75 104H125" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
        <path d="M162 46C162 38 168 33 175 33C182 33 187 38 187 45C187 52 182 58 175 58C168 58 162 53 162 46Z" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M162 42C162 33 170 28 179 29C186 30 190 36 189 44C185 41 178 39 162 42Z" fill="#1E293B"/>
        <path d="M156 76C156 64 166 57 178 57C190 57 198 66 198 80L193 106H160L156 76Z" fill="#F43F5E" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M157 74L138 66L134 55" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M160 106L144 134L154 176" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M188 106L180 144L170 184" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="172" y="128" width="28" height="8" rx="4" fill="#1E293B"/>
        <line x1="186" y1="136" x2="186" y2="192" stroke="#1E293B" stroke-width="3"/>
        <line x1="174" y1="192" x2="198" y2="192" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M136 22C136 15 142 11 148 11C154 11 159 15 159 21C159 26 153 28 150 32V36" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M136 22C136 15 142 11 148 11C154 11 159 15 159 21C159 26 153 28 150 32V36" stroke="#F43F5E" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="150" cy="43" r="2.8" fill="#F43F5E" stroke="#1E293B" stroke-width="1.5"/>
      </svg>
      <div style="font-size:26px;font-weight:500;color:#111827;margin-bottom:6px;">Oops,</div>
      <div style="font-size:15px;color:#6B7280;margin-bottom:22px;max-width:380px;">${reason || "Session timed out due to no response."}</div>
      <button type="button" id="arv-not-allowed-back" style="background:#10B981;color:#FFFFFF;border:0;border-radius:6px;padding:11px 24px;font-size:14.5px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(16,185,129,0.28);">Go Back</button>
    `;
    document.body.appendChild(ov);
    document.getElementById("arv-not-allowed-back").onclick = function () {
      ov.remove();
      document.body.style.overflow = prevOverflow;
      if (goHome) {
        window.location.href = "/";
      }
    };
  };

  function initInactivityGuard() {
    if (window.location.pathname.startsWith("/admin")) return;
    const IDLE_LIMIT_MS = 10 * 60 * 1000; // 10 minutes without user response
    let idleTimer = null;
    const resetIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        window.ARVShowNotAllowed("Session timed out due to inactivity.", false);
      }, IDLE_LIMIT_MS);
    };
    ["mousemove", "keydown", "click", "scroll", "touchstart"].forEach((ev) => {
      window.addEventListener(ev, resetIdle, { passive: true });
    });
    resetIdle();
  }

  function startUpgrades() {
    initScheduledHeroAndTrust();
    mountFirstVisitLoginArrow();
    initScrollRevealAnimations();
    initInactivityGuard();
    setTimeout(initScrollRevealAnimations, 600);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startUpgrades);
  } else {
    startUpgrades();
  }
})();
