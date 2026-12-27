(function () {
  // Lenskart Companion Runtime Engine - Fully Active Interactivity
  const CART_KEY = "lk_cart_items";
  const WISH_KEY = "lk_wishlist_items";
  const USER_KEY = "lk_user_profile";

  window.LK = {
    getCart() {
      try {
        return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      } catch (e) {
        return [];
      }
    },
    saveCart(items) {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
      window.LK.updateBadges();
      window.dispatchEvent(new CustomEvent("lk_cart_updated", { detail: items }));
      // Sync live cart for Abandoned Cart Recovery in Admin Portal
      try {
        const u = window.LK.getUser();
        const sess = sessionStorage.getItem("ar_vision_session_id") || localStorage.getItem("ar_vision_visitor_id") || "guest-cart";
        fetch("/api/public/cart-sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            session_id: sess,
            customer_id: u && u.loggedIn ? (u.id || null) : null,
            customer_name: u && u.loggedIn ? (u.name || "Customer") : "Guest Shopper",
            email: u && u.loggedIn ? (u.email || "") : "",
            phone: u && u.loggedIn ? (u.phone || "") : "",
            items: items || [],
          }),
        }).catch(() => { });
      } catch (e) { }
    },
    addToCart(product, lensType = "Zero Power Blue Light") {
      const hasStockProp = product && product.stock !== undefined && product.stock !== null;
      const availStock = hasStockProp ? Math.max(0, Number(product.stock)) : 99;
      if (availStock <= 0) {
        window.LK.toast(`Sorry, "${product.name}" is currently Out of Stock!`);
        return false;
      }
      const cart = window.LK.getCart();
      const totalForProd = cart
        .filter((i) => i.id === product.id)
        .reduce((sum, i) => sum + (i.qty || 1), 0);
      if (totalForProd + 1 > availStock) {
        window.LK.toast(`Only ${availStock} unit(s) of "${product.name}" available in stock!`);
        return false;
      }
      const existing = cart.find(
        (i) => i.id === product.id && i.lensType === lensType
      );
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
        existing.stock = availStock;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          lensType: lensType,
          stock: availStock,
          qty: 1,
        });
      }
      window.LK.saveCart(cart);
      window.LK.toast(`Added "${product.name}" to Cart! 🛒`);
      return true;
    },
    removeFromCart(id, lensType) {
      let cart = window.LK.getCart();
      cart = cart.filter((i) => !(i.id === id && i.lensType === lensType));
      window.LK.saveCart(cart);
      window.LK.toast("Item removed from Cart");
    },
    updateCartQty(id, lensType, delta, maxStock) {
      let cart = window.LK.getCart();
      const item = cart.find((i) => i.id === id && i.lensType === lensType);
      if (item) {
        if (delta > 0 && typeof maxStock === "number") {
          if (maxStock <= 0) {
            window.LK.toast(`"${item.name}" is currently Out of Stock!`);
            return false;
          }
          const totalForProd = cart
            .filter((i) => i.id === id)
            .reduce((sum, i) => sum + (i.qty || 1), 0);
          if (totalForProd + delta > maxStock) {
            window.LK.toast(`Only ${maxStock} unit(s) of "${item.name}" available in stock!`);
            return false;
          }
        }
        item.qty = (item.qty || 1) + delta;
        if (item.qty <= 0) {
          return window.LK.removeFromCart(id, lensType);
        }
      }
      window.LK.saveCart(cart);
      return true;
    },
    getWishlist() {
      try {
        return JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
      } catch (e) {
        return [];
      }
    },
    toggleWishlist(product) {
      let wish = window.LK.getWishlist();
      const idx = wish.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        wish.splice(idx, 1);
        window.LK.toast(`Removed from Wishlist`);
      } else {
        wish.push({
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
        });
        window.LK.toast(`Saved to Wishlist! ❤️`);
      }
      localStorage.setItem(WISH_KEY, JSON.stringify(wish));
      window.LK.updateBadges();
      window.dispatchEvent(new CustomEvent("lk_wishlist_updated", { detail: wish }));
      return idx < 0;
    },
    getUser() {
      try {
        return JSON.parse(localStorage.getItem(USER_KEY) || '{"loggedIn":false}');
      } catch (e) {
        return { loggedIn: false };
      }
    },
    setUser(user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      window.LK.updateUserUI();
    },
    toast(msg) {
      let container = document.getElementById("lk-toast-container");
      if (!container) {
        container = document.createElement("div");
        container.id = "lk-toast-container";
        container.className = "lk-toast-container";
        document.body.appendChild(container);
      }
      const toast = document.createElement("div");
      toast.className = "lk-toast";
      toast.innerHTML = `<span>${msg}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    },
    updateBadges() {
      const cartCount = window.LK.getCart().reduce(
        (sum, item) => sum + (item.qty || 1),
        0
      );
      const wishCount = window.LK.getWishlist().length;

      document.querySelectorAll("[data-analytics-target-id='cart']").forEach((el) => {
        let badge = el.querySelector(".lk-badge-counter");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "lk-badge-counter";
          badge.style.cssText =
            "background:#e53935;color:white;font-size:11px;font-weight:700;border-radius:10px;padding:1px 6px;margin-left:4px;display:inline-block;vertical-align:middle;";
          el.appendChild(badge);
        }
        badge.textContent = cartCount;
        badge.style.display = cartCount > 0 ? "inline-block" : "none";
      });

      document.querySelectorAll("[data-analytics-target-id='wishlist']").forEach((el) => {
        let badge = el.querySelector(".lk-badge-counter");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "lk-badge-counter";
          badge.style.cssText =
            "background:#0B4635;color:white;font-size:11px;font-weight:700;border-radius:10px;padding:1px 6px;margin-left:4px;display:inline-block;vertical-align:middle;";
          el.appendChild(badge);
        }
        badge.textContent = wishCount;
        badge.style.display = wishCount > 0 ? "inline-block" : "none";
      });

      const floatBadge = document.getElementById("lk-float-cart-count");
      if (floatBadge) {
        floatBadge.textContent = cartCount;
        floatBadge.style.display = cartCount > 0 ? "inline-block" : "none";
      }
    },
    updateUserUI() {
      const user = window.LK.getUser();
      const trigger = document.getElementById("desktop-home-account-trigger");
      if (trigger && user.loggedIn) {
        trigger.title = `Logged in as ${user.name || user.phone}`;
        trigger.style.color = "#14805E";
      }
    },
  };

  // Ensure AR Vision Eye Care logo in navbar & reload all images from local server
  function reloadAllWebsiteImages() {
    const domains = [
      "https://static5.lenskart.com",
      "https://static1.lenskart.com",
      "https://static.lenskart.com",
      "https://assets.lenskart.com",
      "https://static-web-prod.lenskart.com"
    ];
    document.querySelectorAll("img").forEach((img) => {
      let src = img.getAttribute("src") || "";
      domains.forEach((d) => {
        if (src.startsWith(d)) {
          src = src.replace("https://", "/");
          img.setAttribute("src", src);
        }
      });
      if (img.hasAttribute("srcset") || img.hasAttribute("srcSet")) {
        img.removeAttribute("srcset");
        img.removeAttribute("srcSet");
      }
      if (img.getAttribute("loading") === "lazy") {
        img.setAttribute("loading", "eager");
      }
      if (img.getAttribute("data-revealed") === "false") {
        img.setAttribute("data-revealed", "true");
      }
      img.style.opacity = "1";
      img.style.visibility = "visible";

      if (!img.dataset.lkFallbackBound) {
        img.dataset.lkFallbackBound = "1";
        img.addEventListener("error", function () {
          if (!this.dataset.lkRetried) {
            this.dataset.lkRetried = "1";
            this.src = "/static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/aviator.jpg";
          }
        });
      }
      // If image already finished loading with 0 width (failed earlier), force reload
      if (img.complete && img.naturalWidth === 0 && src && !src.includes("facebook.com/tr")) {
        const cleanSrc = src.split("?")[0];
        img.src = cleanSrc + "?reload=" + Date.now();
      }
    });

    document.querySelectorAll("video, source").forEach((v) => {
      let vsrc = v.getAttribute("src") || "";
      domains.forEach((d) => {
        if (vsrc.startsWith(d)) {
          v.setAttribute("src", vsrc.replace("https://", "/"));
        }
      });
    });
  }

  function replaceLenskartTextInDOM() {
    // Remove any metadata tags injected dynamically by Next.js hydration
    const metas = document.querySelectorAll('meta, script[type="application/ld+json"], link[rel="canonical"], link[rel="alternate"], link[rel="manifest"], link[rel="apple-touch-icon"]');
    if (metas.length > 0) {
      metas.forEach((el) => el.remove());
    }

    if (document.title && /lenskart/i.test(document.title)) {
      document.title = document.title
        .replace(/Lenskart\.com®?/gi, "AR Vision Eye Care")
        .replace(/LENSKART/g, "AR VISION EYE CARE")
        .replace(/Lenskart/gi, "AR Vision Eye Care");
    }
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentNode && node.parentNode.nodeName;
      if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "NOSCRIPT") continue;
      const val = node.nodeValue;
      if (val && /lenskart/i.test(val)) {
        node.nodeValue = val
          .replace(/Lenskart\.com®?/gi, "AR Vision Eye Care")
          .replace(/LENSKART/g, "AR VISION EYE CARE")
          .replace(/Lenskart/gi, "AR Vision Eye Care");
      }
    }
  }

  function apply3DCrystalIcons() {
    // Clean solid monochrome icons are used across the website (purple 3D crystal icons disabled).
    return;
  }

  function ensureARVisionLogo() {
    replaceLenskartTextInDOM();
    const anchors = document.querySelectorAll(
      'a[data-analytics-target-id="logo"], a[data-analytics-target-name="Lenskart"], a[data-analytics-target-name="AR Vision Eye Care"], .sc-37933dc4-2 a, .lgGWdq'
    );
    anchors.forEach((a) => {
      const hasSvg = a.querySelector("svg");
      const hasImg = a.querySelector(".ar-vision-logo-img");
      if (hasSvg || !hasImg) {
        a.setAttribute("aria-label", "AR Vision Eye Care");
        a.setAttribute("data-analytics-target-name", "AR Vision Eye Care");
        a.classList.add("ar-vision-logo-link");
        if (a.parentElement) {
          a.parentElement.style.mixBlendMode = "normal";
        }
        a.innerHTML = '<img src="/public/images/ar-vision-logo.png?v=12" alt="AR Vision Eye Care" class="ar-vision-logo-img">';
      }
    });
    // Keep "Our Stores / Come See Us." banner locked to AR Vision Eye Care's real store photo
    const storeBannerImg = document.querySelector('section[data-analytics-section="services"] img');
    if (storeBannerImg && storeBannerImg.getAttribute("src") !== "/public/images/ar-vision-storefront.jpg?v=1") {
      storeBannerImg.setAttribute("src", "/public/images/ar-vision-storefront.jpg?v=1");
      storeBannerImg.setAttribute("alt", "AR Vision Eye Care Store");
      storeBannerImg.removeAttribute("srcset");
    }
    apply3DCrystalIcons();
  }
  ensureARVisionLogo();
  reloadAllWebsiteImages();

  // Wire up all page components on DOM load
  document.addEventListener("DOMContentLoaded", () => {
    ensureARVisionLogo();
    reloadAllWebsiteImages();
    setInterval(() => {
      ensureARVisionLogo();
      reloadAllWebsiteImages();
    }, 600);
    try {
      const obs = new MutationObserver(() => {
        ensureARVisionLogo();
        reloadAllWebsiteImages();
      });
      obs.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) { }
    window.LK.updateBadges();
    window.LK.updateUserUI();

    // 1. Ensure Floating Cart button exists
    if (!document.getElementById("lk-floating-cart-btn")) {
      const floatBtn = document.createElement("a");
      floatBtn.id = "lk-floating-cart-btn";
      floatBtn.href = "/cart";
      floatBtn.className = "lk-floating-cart";
      floatBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <span>View Cart</span>
        <span id="lk-float-cart-count" class="lk-floating-badge">0</span>
      `;
      document.body.appendChild(floatBtn);
      window.LK.updateBadges();
    }

    // 2. Setup Search Dialog
    let searchDialog = document.getElementById("lk-search-modal");
    if (!searchDialog) {
      searchDialog = document.createElement("div");
      searchDialog.id = "lk-search-modal";
      searchDialog.className = "lk-modal-backdrop";
      searchDialog.innerHTML = `
        <div class="lk-modal-box lk-search-box">
          <button class="lk-modal-close" id="lk-search-close">&times;</button>
          <div class="lk-search-input-wrap">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B4635" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" id="lk-search-input" class="lk-search-input" placeholder="Search Eyeglasses, Sunglasses, Brands (e.g. Vincent Chase, Aviator)..." autocomplete="off" autofocus />
          </div>
          <div id="lk-search-suggestions" class="lk-search-results">
            <div style="padding:12px;color:#64748b;font-size:13px;font-weight:600;">TRENDING SEARCHES</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 16px 12px;">
              <a href="/eyeglasses.html" style="background:#f1f5f9;padding:6px 12px;border-radius:16px;text-decoration:none;color:#0B4635;font-size:13px;font-weight:600;">Eyeglasses</a>
              <a href="/sunglasses.html" style="background:#f1f5f9;padding:6px 12px;border-radius:16px;text-decoration:none;color:#0B4635;font-size:13px;font-weight:600;">Sunglasses</a>
              <a href="/eyeglasses.html?brand=Vincent+Chase" style="background:#f1f5f9;padding:6px 12px;border-radius:16px;text-decoration:none;color:#0B4635;font-size:13px;font-weight:600;">Vincent Chase</a>
              <a href="/eyeglasses.html?brand=John+Jacobs" style="background:#f1f5f9;padding:6px 12px;border-radius:16px;text-decoration:none;color:#0B4635;font-size:13px;font-weight:600;">John Jacobs</a>
              <a href="/eyeglasses.html?shape=Round" style="background:#f1f5f9;padding:6px 12px;border-radius:16px;text-decoration:none;color:#0B4635;font-size:13px;font-weight:600;">Round Frames</a>
              <a href="/eyeglasses.html?gender=Kids" style="background:#f1f5f9;padding:6px 12px;border-radius:16px;text-decoration:none;color:#0B4635;font-size:13px;font-weight:600;">Kids Glasses</a>
            </div>
            <div id="lk-live-search-items"></div>
          </div>
        </div>
      `;
      document.body.appendChild(searchDialog);

      document.getElementById("lk-search-close").onclick = () => searchDialog.classList.remove("open");
      searchDialog.onclick = (e) => {
        if (e.target === searchDialog) searchDialog.classList.remove("open");
      };

      const searchInput = document.getElementById("lk-search-input");
      const liveItemsContainer = document.getElementById("lk-live-search-items");

      searchInput.addEventListener("input", async (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (!query) {
          liveItemsContainer.innerHTML = "";
          return;
        }

        try {
          const res = await fetch("/api/products", { cache: "no-store" });
          const products = await res.json();
          const matches = products.filter(
            (p) =>
              p.name.toLowerCase().includes(query) ||
              p.brand.toLowerCase().includes(query) ||
              p.shape.toLowerCase().includes(query) ||
              p.category.toLowerCase().includes(query) ||
              p.gender.toLowerCase().includes(query)
          );

          if (matches.length === 0) {
            liveItemsContainer.innerHTML = `<div style="padding:20px;text-align:center;color:#64748b;">No products found for "${query}"</div>`;
          } else {
            liveItemsContainer.innerHTML = matches
              .map(
                (p) => {
                  const stk = Math.max(0, Number(p.stock ?? 0));
                  const stkTag = stk <= 0
                    ? `<span style="display:inline-block;margin-left:6px;background:#fee2e2;color:#b91c1c;font-size:10px;font-weight:800;padding:2px 7px;border-radius:999px;">OUT OF STOCK</span>`
                    : (stk <= 5 ? `<span style="display:inline-block;margin-left:6px;background:#fef3c7;color:#b45309;font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;">Only ${stk} left</span>` : "");
                  return `
                <a href="/eyeglasses.html?q=${encodeURIComponent(query)}" class="lk-search-item">
                  <img src="${p.image}" alt="${p.name}" style="${stk <= 0 ? 'opacity:0.6;filter:grayscale(40%);' : ''}" />
                  <div style="flex:1;">
                    <div style="font-size:12px;font-weight:700;color:#14805E;">${p.brand}${stkTag}</div>
                    <div style="font-size:14px;font-weight:700;color:#0B4635;">${p.name}</div>
                    <div style="font-size:12px;color:#64748b;">${p.shape} • ${p.gender}</div>
                  </div>
                  <div style="font-weight:800;color:#0B4635;">₹${p.price}</div>
                </a>
              `;
                }
              )
              .join("");
          }
        } catch (err) {
          console.error(err);
        }
      });

      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const query = searchInput.value.trim();
          if (query) {
            window.location.href = `/eyeglasses.html?q=${encodeURIComponent(query)}`;
          }
        }
      });
    }

    // Connect header search buttons
    document.querySelectorAll("button[aria-label='Search'], [data-analytics-target-id='search'], #btn-open-search").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        searchDialog.classList.add("open");
        setTimeout(() => document.getElementById("lk-search-input")?.focus(), 100);
      });
    });

    // 3. Setup Lenskart-Style Sign In & Sign Up Modal
    let authModal = document.getElementById("lk-auth-modal");
    if (!authModal) {
      authModal = document.createElement("div");
      authModal.id = "lk-auth-modal";
      authModal.className = "lk-modal-backdrop";
      authModal.innerHTML = `
        <div class="lk-modal-box lk-auth-card">
          <button type="button" class="lk-auth-close-btn" id="lk-auth-close" aria-label="Close">&times;</button>
          <div class="lk-auth-banner">
            <img src="/public/images/arvision-auth-3d.jpg" onerror="this.src='/static5.lenskart.com/media/uploads/desktop-home/new-assets/trending/masaba-x-john-jacobs.jpg'" alt="AR Vision Eye Care" class="lk-auth-banner-bg" />
          </div>

          <div class="lk-auth-right-pane">
            <div class="lk-auth-brand-top">
              <img src="/public/images/ar-vision-logo.png" alt="AR Vision" style="height:24px;border-radius:4px;" />
              <span>AR VISION</span>
            </div>

          <div class="lk-auth-tabs" id="lk-auth-tabs-bar">
            <button type="button" class="lk-auth-tab active" id="lk-tab-signin">Sign In</button>
            <button type="button" class="lk-auth-tab" id="lk-tab-signup">Create an Account</button>
          </div>

          <div class="lk-auth-content">
            <!-- VIEW 1: SIGN IN (Username & Password) -->
            <div id="lk-view-signin">
              <h2 class="lk-auth-heading">Sign In</h2>
              <div class="lk-input-group">
                <input type="text" id="lk-login-username" class="lk-input-field" placeholder="User Name *" />
              </div>

              <div class="lk-input-group" style="display:flex;align-items:center;">
                <input type="password" id="lk-login-password" class="lk-input-field" placeholder="Password *" style="padding-right:64px;" />
                <button type="button" id="lk-toggle-login-pass" style="position:absolute;right:12px;background:none;border:none;color:#0B4635;font-weight:700;font-size:12px;cursor:pointer;">Show</button>
              </div>

              <label class="lk-wa-row">
                <input type="checkbox" id="lk-signin-wa" checked />
                <span>Get updates on WhatsApp</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366" style="flex-shrink:0;"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
              </label>

              <button type="button" id="lk-auth-submit" class="lk-pill-submit">Sign In</button>

              <div class="lk-auth-social-divider">or log in with</div>
              <div class="lk-auth-social-icons">
                <button type="button" class="lk-auth-social-tile" title="Google" onclick="window.LK.toast('Sign in with your verified AR Vision account!')">G</button>
                <button type="button" class="lk-auth-social-tile" title="Microsoft" onclick="window.LK.toast('Sign in with your verified AR Vision account!')">⊞</button>
                <button type="button" class="lk-auth-social-tile" title="Phone" onclick="window.LK.toast('Sign in with your verified AR Vision account!')">☎</button>
              </div>

              <div class="lk-auth-switch-row">
                New member?
                <button type="button" class="lk-auth-switch-link" id="lk-goto-signup">Create an Account</button>
              </div>
            </div>

            <!-- VIEW 2: CREATE AN ACCOUNT / SIGN UP (Lenskart Theme) -->
            <div id="lk-view-signup" style="display:none;">
              <h2 class="lk-auth-heading">Create an Account</h2>
              <div class="lk-input-row-2">
                <div class="lk-input-group">
                  <input type="text" id="lk-reg-fname" class="lk-input-field" placeholder="First Name *" />
                </div>
                <div class="lk-input-group">
                  <input type="text" id="lk-reg-lname" class="lk-input-field" placeholder="Last Name" />
                </div>
              </div>

              <div class="lk-input-group">
                <input type="text" id="lk-reg-username" class="lk-input-field" placeholder="User Name *" />
              </div>

              <div class="lk-input-group">
                <select id="lk-reg-gender" class="lk-input-field" aria-label="Gender" style="cursor:pointer;">
                  <option value="">Select Gender *</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div class="lk-input-row-2">
                <div class="lk-input-group">
                  <input type="email" id="lk-reg-email" class="lk-input-field" placeholder="Email Address *" />
                </div>
                <div class="lk-input-group">
                  <input type="tel" id="lk-reg-mobile" class="lk-input-field" placeholder="Mobile Number *" maxlength="15" />
                </div>
              </div>

              <div class="lk-input-group" style="display:flex;align-items:center;">
                <input type="password" id="lk-reg-pass" class="lk-input-field" placeholder="Password *" style="padding-right:64px;" />
                <button type="button" id="lk-toggle-pass" style="position:absolute;right:12px;background:none;border:none;color:#0B4635;font-weight:700;font-size:12px;cursor:pointer;">Show</button>
              </div>

              <div style="margin-bottom:8px;">
                <button type="button" id="lk-toggle-referral" style="background:none;border:none;padding:0;color:#0B4635;font-size:12.5px;font-weight:700;text-decoration:underline;cursor:pointer;">Got a Referral Code? (Optional)</button>
                <div id="lk-referral-box" style="display:none;margin-top:8px;">
                  <input type="text" id="lk-reg-referral" class="lk-input-field" placeholder="Enter Referral Code" />
                </div>
              </div>

              <label class="lk-wa-row" style="margin:10px 0 8px;">
                <input type="checkbox" id="lk-signup-wa" checked />
                <span>Get updates on WhatsApp</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366" style="flex-shrink:0;"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771z"/></svg>
              </label>

              <label class="lk-wa-row" style="margin:0 0 12px;">
                <input type="checkbox" id="lk-signup-marketing-consent" />
                <span style="font-size:12.5px;">I consent to receive promotional offers &amp; eyewear campaigns from AR Vision Eye Care (unsubscribe anytime)</span>
              </label>

              <div style="font-size:11.5px;color:#64748b;margin-bottom:14px;">
                By creating this account, you agree to our <span style="color:#0B4635;text-decoration:underline;font-weight:600;">Privacy Policy</span>
              </div>

              <button type="button" id="lk-reg-submit" class="lk-pill-submit">Verify Mail &amp; WhatsApp (Send OTPs)</button>

              <div id="lk-email-otp-box" class="arv-otp-glass-modal" style="display:none;">
                <h2 class="arv-otp-title">Verify Email &amp;<br/>WhatsApp OTPs</h2>
                <p class="arv-otp-sub" style="margin-bottom:6px;">
                  1. 6-digit Email OTP sent to<br/>
                  <strong id="lk-reg-otp-email-label"></strong>
                </p>

                <div class="arv-otp-capsules" id="lk-reg-otp-capsules" style="margin-bottom:14px;">
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap" aria-label="Email Digit 1" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap" aria-label="Email Digit 2" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap" aria-label="Email Digit 3" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap" aria-label="Email Digit 4" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap" aria-label="Email Digit 5" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap" aria-label="Email Digit 6" />
                </div>

                <p class="arv-otp-sub" style="margin-bottom:6px;">
                  2. 6-digit WhatsApp OTP sent to<br/>
                  <strong id="lk-reg-otp-mobile-label"></strong>
                </p>

                <div class="arv-otp-capsules" id="lk-reg-wa-otp-capsules">
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap arv-wa-otp-cap" aria-label="WhatsApp Digit 1" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap arv-wa-otp-cap" aria-label="WhatsApp Digit 2" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap arv-wa-otp-cap" aria-label="WhatsApp Digit 3" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap arv-wa-otp-cap" aria-label="WhatsApp Digit 4" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap arv-wa-otp-cap" aria-label="WhatsApp Digit 5" />
                  <input type="text" inputmode="numeric" maxlength="1" class="arv-otp-cap arv-wa-otp-cap" aria-label="WhatsApp Digit 6" />
                </div>

                <div id="lk-reg-otp-status" class="arv-otp-status"></div>

                <button type="button" id="lk-reg-verify-otp-btn" class="arv-otp-verify-btn">Verify Both OTPs &amp; Create Account</button>

                <div class="arv-otp-footer-links">
                  <button type="button" id="lk-reg-resend-btn" class="arv-otp-resend">Didn't receive code? Click to Resend</button>
                  <button type="button" id="lk-reg-back-btn" class="arv-otp-back">← Go back to Sign Up</button>
                </div>
              </div>

              <div class="lk-auth-social-divider">or sign up with</div>
              <div class="lk-auth-social-icons">
                <button type="button" class="lk-auth-social-tile" title="Google" onclick="window.LK.toast('Enter your email above to verify with 6-digit OTP!')">G</button>
                <button type="button" class="lk-auth-social-tile" title="Microsoft" onclick="window.LK.toast('Enter your email above to verify with 6-digit OTP!')">⊞</button>
                <button type="button" class="lk-auth-social-tile" title="Phone" onclick="window.LK.toast('Enter your email above to verify with 6-digit OTP!')">☎</button>
              </div>

              <div class="lk-auth-switch-row">
                Have an account?
                <button type="button" class="lk-auth-switch-link" id="lk-goto-signin">Log in</button>
              </div>
            </div>

            <!-- VIEW 3: OTP VERIFICATION -->
            <div id="lk-view-otp" style="display:none;text-align:center;">
              <h2 class="lk-auth-heading" style="text-align:center;margin-bottom:6px;">Verify OTP</h2>
              <p style="margin:0 0 12px 0;font-size:13.5px;color:#4A635A;">
                Sent to <strong id="lk-otp-target-label" style="color:#0B4635;">+91 98765 43210</strong>
                <button type="button" id="lk-otp-change" class="lk-auth-switch-link" style="font-size:12.5px;">Change</button>
              </p>
              <div style="background:#E8F7F0;color:#0B6E4F;font-size:12.5px;font-weight:700;padding:8px 12px;border-radius:8px;margin-bottom:10px;">
                Demo OTP Sent! Enter <strong>1234</strong> below
              </div>
              <div class="lk-otp-grid">
                <input type="text" class="lk-otp-digit" maxlength="1" value="1" />
                <input type="text" class="lk-otp-digit" maxlength="1" value="2" />
                <input type="text" class="lk-otp-digit" maxlength="1" value="3" />
                <input type="text" class="lk-otp-digit" maxlength="1" value="4" />
              </div>
              <button type="button" id="lk-auth-verify" class="lk-pill-submit">Verify &amp; Continue</button>
              <div class="lk-auth-switch-row">
                Didn't receive code?
                <button type="button" id="lk-otp-resend" class="lk-auth-switch-link">Resend OTP</button>
              </div>
            </div>

            <!-- VIEW 4: LOGGED-IN ACCOUNT PROFILE VIEW -->
            <div id="lk-view-profile" style="display:none;">
              <div style="display:flex;align-items:center;gap:14px;padding:12px 14px;background:#F3E9D2;border-radius:12px;margin-bottom:16px;">
                <div style="width:46px;height:46px;border-radius:50%;background:#0B4635;color:#F5B700;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;" id="lk-prof-avatar">A</div>
                <div style="flex:1;">
                  <div style="font-size:16px;font-weight:800;color:#3A004D;" id="lk-prof-name">Customer</div>
                  <div style="font-size:12.5px;color:#7A5C75;" id="lk-prof-phone">+91 98765 43210</div>
                </div>
                <div style="text-align:right;">
                  <span id="lk-prof-level-badge" style="display:inline-block;background:linear-gradient(135deg,#3A004D,#8B4F67);color:#F5EEF2;font-size:11px;font-weight:800;padding:5px 11px;border-radius:12px;">🥉 BRONZE</span>
                  <div id="lk-prof-orders-count" style="font-size:10.5px;color:#7A5C75;font-weight:700;margin-top:3px;">0 Orders</div>
                </div>
              </div>

              <div style="background:#F5EEF2;border:1px solid #D5B9CC;border-radius:12px;padding:14px;margin-bottom:14px;">
                <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:10px;">
                  <strong style="font-size:14px;color:#3A004D;">AR Vision Membership (Every Order Off)</strong>
                  <span id="lk-prof-active-plan" style="font-size:13px;font-weight:800;color:#166534;">No Active Plan</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
                  <button type="button" class="lk-mem-tier-btn" data-plan="500" style="padding:10px 8px;border-radius:10px;border:1px solid #D5B9CC;background:#fff;cursor:pointer;text-align:center;">
                    <div style="font-size:15px;font-weight:800;color:#3A004D;">₹500</div>
                    <div style="font-size:12.5px;font-weight:700;color:#8B4F67;">2% OFF</div>
                  </button>
                  <button type="button" class="lk-mem-tier-btn" data-plan="1000" style="padding:10px 8px;border-radius:10px;border:1px solid #D5B9CC;background:#fff;cursor:pointer;text-align:center;">
                    <div style="font-size:15px;font-weight:800;color:#3A004D;">₹1,000</div>
                    <div style="font-size:12.5px;font-weight:700;color:#8B4F67;">10% OFF</div>
                  </button>
                  <button type="button" class="lk-mem-tier-btn" data-plan="2000" style="padding:10px 8px;border-radius:10px;border:1.5px solid #3A004D;background:#fff;cursor:pointer;text-align:center;">
                    <div style="font-size:15px;font-weight:800;color:#3A004D;">₹2,000</div>
                    <div style="font-size:12.5px;font-weight:800;color:#166534;">20% FLAT</div>
                  </button>
                </div>

                <div id="lk-mem-pay-box" style="display:none;margin-top:12px;padding:12px;border-radius:10px;background:#fff;border:1px solid #D5B9CC;">
                  <div id="lk-mem-pay-title" style="font-size:13.5px;font-weight:800;color:#3A004D;margin-bottom:8px;"></div>
                  <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
                    <select id="lk-mem-pay-method" style="flex:1;height:38px;border-radius:8px;border:1px solid #D5B9CC;padding:0 10px;font-size:13px;">
                      <option value="PhonePe QR">PhonePe / UPI QR</option>
                      <option value="Razorpay">Razorpay (UPI / Card / NetBanking)</option>
                    </select>
                    <button type="button" id="lk-mem-gen-qr-btn" style="height:38px;padding:0 16px;border-radius:8px;border:none;background:#8B4F67;color:#fff;font-size:13px;font-weight:700;white-space:nowrap;cursor:pointer;">Generate QR</button>
                  </div>
                  <div id="lk-mem-qr-box" style="display:none;text-align:center;padding:10px;border-radius:8px;background:#F5EEF2;border:1px dashed #8B4F67;margin-top:8px;">
                    <img id="lk-mem-qr-img" src="" alt="Membership Payment QR" style="width:136px;height:136px;margin:0 auto 6px;border-radius:8px;background:#fff;padding:4px;" />
                    <div id="lk-mem-qr-note" style="font-size:11px;color:#3A004D;font-weight:700;margin-bottom:8px;"></div>
                    <button type="button" id="lk-mem-pay-confirm-btn" style="width:100%;height:36px;border-radius:999px;border:none;background:#166534;color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;">✓ Payment Done — Activate &amp; Send Code</button>
                  </div>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
                <a href="/cart" style="text-decoration:none;padding:12px;border:1px solid #E2D5B8;border-radius:10px;background:#ffffff;color:#0B4635;font-weight:700;font-size:13px;display:flex;align-items:center;gap:8px;">My Orders &amp; Cart</a>
                <a href="/wishlist" style="text-decoration:none;padding:12px;border:1px solid #E2D5B8;border-radius:10px;background:#ffffff;color:#0B4635;font-weight:700;font-size:13px;display:flex;align-items:center;gap:8px;">❤️ Saved Wishlist</a>
                <a href="/HTO" style="text-decoration:none;padding:12px;border:1px solid #E2D5B8;border-radius:10px;background:#ffffff;color:#0B4635;font-weight:700;font-size:13px;display:flex;align-items:center;gap:8px;">🏠 Home Eye Test</a>
                <a href="/stores" style="text-decoration:none;padding:12px;border:1px solid #E2D5B8;border-radius:10px;background:#ffffff;color:#0B4635;font-weight:700;font-size:13px;display:flex;align-items:center;gap:8px;">📍 Nearby Stores</a>
              </div>

              <div style="display:flex;gap:10px;">
                <button type="button" id="lk-prof-switch" class="lk-btn-secondary" style="flex:1;border-radius:999px;padding:11px;">Switch Account</button>
                <button type="button" id="lk-prof-logout" class="lk-pill-submit" style="flex:1;padding:11px;background:#D9262A;">Sign Out</button>
              </div>
            </div>
          </div>
          </div>
        </div>
      `;
      document.body.appendChild(authModal);

      let pendingUser = { name: "Customer", phone: "+91 98765 43210", email: "" };

      async function loadCustomerRankAndMembership() {
        const u = window.LK.getUser ? window.LK.getUser() : null;
        if (!u || !u.loggedIn) return;
        try {
          const qs = `customer_id=${encodeURIComponent(u.id || "")}&email=${encodeURIComponent(u.email || "")}`;
          const res = await fetch(`/api/public/customer-membership?${qs}`);
          const data = await res.json();
          if (!data || !data.ok) return;
          const lvl = data.level || {};
          const badgeEl = document.getElementById("lk-prof-level-badge");
          const cntEl = document.getElementById("lk-prof-orders-count");
          const planEl = document.getElementById("lk-prof-active-plan");
          if (badgeEl) badgeEl.textContent = lvl.badge || "🥉 Bronze";
          if (cntEl) cntEl.textContent = `${lvl.orders || 0} Orders`;
          if (data.membership) {
            localStorage.setItem("ar_vision_membership", JSON.stringify(data.membership));
            const codeTxt = data.membership.membership_code ? ` · Code: ${data.membership.membership_code}` : "";
            if (planEl) planEl.textContent = `₹${data.membership.plan_price} (${data.membership.discount_pct}% OFF)${codeTxt}`;
          } else {
            localStorage.removeItem("ar_vision_membership");
            if (planEl) planEl.textContent = "Select a plan below";
          }
        } catch { }
      }

      let _selectedMembershipPlan = 0;
      let _pendingMembershipGatewayOrderId = "";
      authModal.querySelectorAll(".lk-mem-tier-btn").forEach((btn) => {
        btn.onclick = () => {
          _selectedMembershipPlan = Number(btn.getAttribute("data-plan"));
          const payBox = document.getElementById("lk-mem-pay-box");
          const qrBox = document.getElementById("lk-mem-qr-box");
          const payTitle = document.getElementById("lk-mem-pay-title");
          const genBtn = document.getElementById("lk-mem-gen-qr-btn");
          const pct = _selectedMembershipPlan === 2000 ? 20 : _selectedMembershipPlan === 1000 ? 10 : 2;
          if (payBox) payBox.style.display = "block";
          if (qrBox) qrBox.style.display = "none";
          if (payTitle) payTitle.textContent = `Pay ₹${_selectedMembershipPlan.toLocaleString("en-IN")} for ${pct}% OFF Membership`;
          if (genBtn) genBtn.textContent = `Pay ₹${_selectedMembershipPlan.toLocaleString("en-IN")} (QR)`;
        };
      });

      const genQrBtn = document.getElementById("lk-mem-gen-qr-btn");
      if (genQrBtn) {
        genQrBtn.onclick = async () => {
          if (!_selectedMembershipPlan) return;
          const method = document.getElementById("lk-mem-pay-method")?.value || "PhonePe QR";
          genQrBtn.disabled = true;
          genQrBtn.textContent = "Generating QR...";
          try {
            const ordRes = await fetch("/api/public/payment/create-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ amount: _selectedMembershipPlan }),
            });
            const ordData = await ordRes.json();
            _pendingMembershipGatewayOrderId = ordData.gateway_order_id || ("ARV-MEM-" + Date.now());
            const upiUri = `upi://pay?pa=infoarvisioneyecare@okicici&pn=AR%20Vision%20Eye%20Care&am=${_selectedMembershipPlan}&cu=INR&tn=${encodeURIComponent(_pendingMembershipGatewayOrderId)}`;
            const qrImg = document.getElementById("lk-mem-qr-img");
            const qrNote = document.getElementById("lk-mem-qr-note");
            const qrBox = document.getElementById("lk-mem-qr-box");
            if (qrImg) {
              qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
            }
            if (qrNote) {
              qrNote.textContent = `Scan via ${method} to pay exactly ₹${_selectedMembershipPlan.toLocaleString("en-IN")} (Order: ${_pendingMembershipGatewayOrderId})`;
            }
            if (qrBox) qrBox.style.display = "block";
          } catch {
            window.LK.toast("Could not generate QR right now.");
          } finally {
            genQrBtn.disabled = false;
            genQrBtn.textContent = `Pay ₹${_selectedMembershipPlan.toLocaleString("en-IN")} (QR)`;
          }
        };
      }

      const memPayConfirmBtn = document.getElementById("lk-mem-pay-confirm-btn");
      if (memPayConfirmBtn) {
        memPayConfirmBtn.onclick = async () => {
          const u = window.LK.getUser ? window.LK.getUser() : null;
          if (!u || !u.loggedIn || !_selectedMembershipPlan) return;
          const method = document.getElementById("lk-mem-pay-method")?.value || "PhonePe QR";
          memPayConfirmBtn.disabled = true;
          memPayConfirmBtn.textContent = "Verifying & Activating...";
          try {
            const res = await fetch("/api/public/customer-membership", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                customer_id: u.id || null,
                email: u.email || "",
                plan_price: _selectedMembershipPlan,
                payment_method: method,
                gateway_order_id: _pendingMembershipGatewayOrderId,
              }),
            });
            const data = await res.json();
            if (data && data.ok) {
              const payBox = document.getElementById("lk-mem-pay-box");
              if (payBox) payBox.style.display = "none";
              await loadCustomerRankAndMembership();
              window.LK.toast(`Payment ₹${_selectedMembershipPlan} successful! Code ${data.membership?.membership_code} sent to your email (${data.membership?.discount_pct}% OFF).`);
            }
          } catch {
            window.LK.toast("Membership verification failed. Please try again.");
          } finally {
            memPayConfirmBtn.disabled = false;
            memPayConfirmBtn.textContent = "✓ Payment Done — Activate & Send Code";
          }
        };
      }

      function showAuthView(viewName) {
        const tabsBar = document.getElementById("lk-auth-tabs-bar");
        const vSignin = document.getElementById("lk-view-signin");
        const vSignup = document.getElementById("lk-view-signup");
        const vOtp = document.getElementById("lk-view-otp");
        const vProfile = document.getElementById("lk-view-profile");
        const tSignin = document.getElementById("lk-tab-signin");
        const tSignup = document.getElementById("lk-tab-signup");

        vSignin.style.display = viewName === "signin" ? "block" : "none";
        vSignup.style.display = viewName === "signup" ? "block" : "none";
        vOtp.style.display = viewName === "otp" ? "block" : "none";
        vProfile.style.display = viewName === "profile" ? "block" : "none";
        if (viewName === "profile") {
          loadCustomerRankAndMembership();
        }

        if (viewName === "signin" || viewName === "signup") {
          tabsBar.style.display = "grid";
          tSignin.classList.toggle("active", viewName === "signin");
          tSignup.classList.toggle("active", viewName === "signup");
        } else {
          tabsBar.style.display = "none";
        }
      }

      window.LK.openAuthModal = function (preferredTab) {
        const user = window.LK.getUser();
        if (user && user.loggedIn && !preferredTab) {
          document.getElementById("lk-prof-name").textContent = user.name || "AR Vision Eye Care Member";
          document.getElementById("lk-prof-phone").textContent = user.phone || user.email || "+91 98765 43210";
          document.getElementById("lk-prof-avatar").textContent = (user.name || "L")[0].toUpperCase();
          showAuthView("profile");
        } else {
          showAuthView(preferredTab === "signup" ? "signup" : "signin");
        }
        authModal.classList.add("open");
      };

      document.getElementById("lk-auth-close").onclick = () => authModal.classList.remove("open");
      authModal.onclick = (e) => {
        if (e.target === authModal) authModal.classList.remove("open");
      };

      document.getElementById("lk-tab-signin").onclick = () => showAuthView("signin");
      document.getElementById("lk-tab-signup").onclick = () => showAuthView("signup");
      document.getElementById("lk-goto-signup").onclick = () => showAuthView("signup");
      document.getElementById("lk-goto-signin").onclick = () => showAuthView("signin");
      document.getElementById("lk-otp-change").onclick = () => showAuthView("signin");

      document.getElementById("lk-toggle-login-pass").onclick = function () {
        const passInput = document.getElementById("lk-login-password");
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        this.textContent = isPass ? "Hide" : "Show";
      };

      document.getElementById("lk-toggle-pass").onclick = function () {
        const passInput = document.getElementById("lk-reg-pass");
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        this.textContent = isPass ? "Hide" : "Show";
      };

      document.getElementById("lk-toggle-referral").onclick = () => {
        const box = document.getElementById("lk-referral-box");
        box.style.display = box.style.display === "none" ? "block" : "none";
      };

      function notifyAdminRealtime(eventType, payload) {
        try {
          if (typeof BroadcastChannel !== "undefined") {
            const ch = new BroadcastChannel("ar_vision_inventory_sync");
            ch.postMessage({ type: eventType, payload: payload || {}, ts: Date.now() });
            ch.close();
          }
          localStorage.setItem("ar_vision_inventory_sync_ts", String(Date.now()));
        } catch (e) { }
      }

      const ARVSupabaseAuth = (function () {
        let cfg = {
          url: window.NEXT_PUBLIC_SUPABASE_URL || "https://utmmkjicpkhsufzmfrjv.supabase.co",
          key: window.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_X6KstapO2rGEjh3cicNhJQ_LQ1lJV8j",
        };
        fetch("/api/public/supabase-config", { cache: "no-store" })
          .then((r) => r.json())
          .then((d) => {
            if (d && d.url && d.publishable_key) {
              cfg.url = d.url;
              cfg.key = d.publishable_key;
            }
          })
          .catch(() => {});

        async function callAuth(path, body, bearer) {
          const headers = {
            "Content-Type": "application/json",
            "apikey": cfg.key,
          };
          if (bearer) headers["Authorization"] = "Bearer " + bearer;
          const res = await fetch(cfg.url.replace(/\/+$/, "") + "/auth/v1" + path, {
            method: "POST",
            headers,
            body: body ? JSON.stringify(body) : undefined,
          });
          const data = await res.json().catch(() => ({}));
          return { ok: res.ok, status: res.status, data };
        }

        function saveSession(data) {
          if (!data || !data.access_token) return;
          try {
            localStorage.setItem("ar_vision_supabase_session", JSON.stringify({
              access_token: data.access_token,
              refresh_token: data.refresh_token || "",
              user: data.user || null,
              saved_at: Date.now(),
            }));
          } catch {}
        }

        return {
          async signUp(email, password, metadata) {
            if (!email || !password) return { ok: false };
            const r = await callAuth("/signup", { email, password, data: metadata || {} });
            if (r.ok && r.data) saveSession(r.data);
            return r;
          },
          async signIn(email, password) {
            if (!email || !password) return { ok: false };
            const r = await callAuth("/token?grant_type=password", { email, password });
            if (r.ok && r.data) saveSession(r.data);
            return r;
          },
          async signOut() {
            try {
              const raw = localStorage.getItem("ar_vision_supabase_session");
              const s = raw ? JSON.parse(raw) : null;
              if (s && s.access_token) {
                await callAuth("/logout", null, s.access_token);
              }
            } catch {}
            try { localStorage.removeItem("ar_vision_supabase_session"); } catch {}
          },
        };
      })();
      window.ARVSupabaseAuth = ARVSupabaseAuth;

      document.getElementById("lk-auth-submit").onclick = async () => {
        const uname = document.getElementById("lk-login-username").value.trim();
        const upass = document.getElementById("lk-login-password").value.trim();
        if (!uname || !upass) {
          return window.LK.toast("Please enter both User Name and Password");
        }
        const waOpt = document.getElementById("lk-signin-wa")?.checked ?? true;
        try {
          let sbUid = "";
          if (uname.includes("@")) {
            const sbRes = await ARVSupabaseAuth.signIn(uname, upass).catch(() => null);
            if (sbRes && sbRes.ok && sbRes.data && sbRes.data.user) {
              sbUid = sbRes.data.user.id || "";
            }
          }
          const res = await fetch("/api/public/customer-auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: uname,
              full_name: uname,
              email: uname.includes("@") ? uname : "",
              supabase_uid: sbUid,
              visitor_id: localStorage.getItem("ar_vision_visitor_id") || "",
              whatsapp_optin: waOpt,
            }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            return window.LK.toast(data.error || "Sign in failed. Please contact support.");
          }
          const cust = data.customer || {};
          window.LK.setUser({
            loggedIn: true,
            id: cust.id || null,
            username: cust.username || uname,
            name: cust.full_name || uname,
            gender: (cust.gender || "").toLowerCase(),
            phone: cust.mobile || ("@" + uname.toLowerCase().replace(/\s+/g, "")),
            email: cust.email || (uname.includes("@") ? uname : ""),
          });
          notifyAdminRealtime(data.is_new ? "customer_registered" : "customer_login", cust);
          authModal.classList.remove("open");
          window.LK.toast(`Welcome back, ${cust.full_name || uname}! Signed in successfully `);
        } catch (e) {
          window.LK.toast("Unable to sign in right now. Please try again.");
        }
      };

      const otpCapInputs = authModal.querySelectorAll("#lk-reg-otp-capsules .arv-otp-cap");
      const waOtpCapInputs = authModal.querySelectorAll("#lk-reg-wa-otp-capsules .arv-otp-cap");
      let otpCountdownTimer = null;

      function startOtpCountdown() {
        const resendBtn = document.getElementById("lk-reg-resend-btn");
        if (!resendBtn) return;
        let secs = 30;
        clearInterval(otpCountdownTimer);
        resendBtn.disabled = true;
        resendBtn.textContent = `Didn't receive code? Resend in 00:${String(secs).padStart(2, "0")}`;
        otpCountdownTimer = setInterval(() => {
          secs -= 1;
          if (secs <= 0) {
            clearInterval(otpCountdownTimer);
            resendBtn.disabled = false;
            resendBtn.textContent = "Didn't receive code? Click to Resend";
          } else {
            resendBtn.textContent = `Didn't receive code? Resend in 00:${String(secs).padStart(2, "0")}`;
          }
        }, 1000);
      }

      function bindOtpCaps(inputs) {
        inputs.forEach((inp, idx) => {
          inp.addEventListener("input", () => {
            inp.value = inp.value.replace(/\D/g, "").slice(0, 1);
            if (inp.value && idx < inputs.length - 1) {
              inputs[idx + 1].focus();
            }
          });
          inp.addEventListener("keydown", (e) => {
            if (e.key === "Backspace" && !inp.value && idx > 0) {
              inputs[idx - 1].focus();
            }
          });
          inp.addEventListener("paste", (e) => {
            const text = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "");
            if (text.length >= 6) {
              e.preventDefault();
              inputs.forEach((box, i) => {
                box.value = text[i] || "";
              });
              inputs[5].focus();
            }
          });
        });
      }
      bindOtpCaps(otpCapInputs);
      bindOtpCaps(waOtpCapInputs);

      document.getElementById("lk-reg-submit").onclick = async () => {
        const fname = document.getElementById("lk-reg-fname").value.trim();
        const lname = document.getElementById("lk-reg-lname").value.trim();
        const uname = document.getElementById("lk-reg-username").value.trim();
        const email = document.getElementById("lk-reg-email").value.trim();
        const mobile = (document.getElementById("lk-reg-mobile")?.value || "").trim();
        const gender = (document.getElementById("lk-reg-gender")?.value || "").trim().toLowerCase();
        const pass = document.getElementById("lk-reg-pass").value.trim();
        if (!fname || !uname || !email || !mobile || !gender || !pass) {
          return window.LK.toast("Please fill in First Name, User Name, Gender, Email, Mobile Number, and Password");
        }
        const displayName = (fname + " " + lname).trim() || uname;
        const waOpt = document.getElementById("lk-signup-wa")?.checked ?? true;
        const mktConsent = document.getElementById("lk-signup-marketing-consent")?.checked ?? false;
        const btn = document.getElementById("lk-reg-submit");
        const otpBox = document.getElementById("lk-email-otp-box");
        const otpStatus = document.getElementById("lk-reg-otp-status");
        const emailLbl = document.getElementById("lk-reg-otp-email-label");
        btn.disabled = true;
        btn.textContent = "Sending 6-Digit OTP...";
        try {
          const res = await fetch("/api/public/signup-send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: uname,
              full_name: displayName,
              email: email,
              mobile: mobile,
              gender: gender,
              visitor_id: localStorage.getItem("ar_vision_visitor_id") || "",
              privacy_consent: true,
              marketing_consent: mktConsent,
              whatsapp_optin: waOpt,
            }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            btn.disabled = false;
            btn.textContent = "Verify Mail & Send 6-Digit OTP";
            return window.LK.toast(data.error || "Could not send verification OTP.");
          }
          const mobileLbl = document.getElementById("lk-reg-otp-mobile-label");
          const waWrap = document.getElementById("lk-reg-wa-otp-capsules");
          const waSub = waWrap ? waWrap.previousElementSibling : null;
          window._arvOtpToken = data.otp_token || "";
          window._arvRequireWaOtp = !!data.require_wa_otp;
          if (emailLbl) emailLbl.textContent = email;
          if (mobileLbl) mobileLbl.textContent = mobile;
          if (waWrap) waWrap.style.display = window._arvRequireWaOtp ? "flex" : "none";
          if (waSub) waSub.style.display = window._arvRequireWaOtp ? "block" : "none";
          if (otpBox) otpBox.style.display = "flex";
          if (otpStatus) {
            otpStatus.innerHTML = "";
          }
          otpCapInputs.forEach((b) => (b.value = ""));
          waOtpCapInputs.forEach((b) => (b.value = ""));
          setTimeout(() => otpCapInputs[0] && otpCapInputs[0].focus(), 80);
          startOtpCountdown();
          btn.disabled = false;
          btn.textContent = "Verify Mail & WhatsApp (Send OTPs)";
          if (window.ARVNotifyAnim) {
            window.ARVNotifyAnim.show("otp", "OTPs Sent to Email & WhatsApp", "Check your Email Inbox for the Email OTP and WhatsApp for the Number OTP.", 4500);
          }
          window.LK.toast(data.message || "6-digit OTP sent! Please check your Inbox and Spam folder.");
        } catch (e) {
          btn.disabled = false;
          btn.textContent = "Verify Mail & Send 6-Digit OTP";
          window.LK.toast("Network error while sending verification OTP.");
        }
      };

      const resendOtpBtn = document.getElementById("lk-reg-resend-btn");
      if (resendOtpBtn) {
        resendOtpBtn.onclick = () => document.getElementById("lk-reg-submit").click();
      }
      const backOtpBtn = document.getElementById("lk-reg-back-btn");
      if (backOtpBtn) {
        backOtpBtn.onclick = () => {
          const otpBox = document.getElementById("lk-email-otp-box");
          if (otpBox) otpBox.style.display = "none";
          clearInterval(otpCountdownTimer);
        };
      }

      const verifyEmailOtpBtn = document.getElementById("lk-reg-verify-otp-btn");
      if (verifyEmailOtpBtn) {
        verifyEmailOtpBtn.onclick = async () => {
          const fname = document.getElementById("lk-reg-fname").value.trim();
          const lname = document.getElementById("lk-reg-lname").value.trim();
          const uname = document.getElementById("lk-reg-username").value.trim();
          const email = document.getElementById("lk-reg-email").value.trim();
          const mobile = (document.getElementById("lk-reg-mobile")?.value || "").trim();
          const gender = (document.getElementById("lk-reg-gender")?.value || "").trim().toLowerCase();
          const otp = Array.from(otpCapInputs).map((i) => i.value.trim()).join("");
          const waOtp = Array.from(waOtpCapInputs).map((i) => i.value.trim()).join("");
          const otpStatus = document.getElementById("lk-reg-otp-status");
          const displayName = (fname + " " + lname).trim() || uname;
          if (!/^\d{6}$/.test(otp) || (window._arvRequireWaOtp && !/^\d{6}$/.test(waOtp))) {
            if (otpStatus) {
              otpStatus.innerHTML = `<span class="arv-otp-err">✕ Enter ${window._arvRequireWaOtp ? "both 6-digit Email OTP &amp; WhatsApp OTP" : "the 6-digit Email OTP"}</span>`;
            }
            return window.LK.toast(window._arvRequireWaOtp ? "Please enter both 6-digit Email OTP and WhatsApp OTP." : "Please enter the 6-digit Email OTP.");
          }
          try {
            const res = await fetch("/api/public/signup-verify-otp", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: email,
                otp: otp,
                wa_otp: waOtp,
                otp_token: window._arvOtpToken || "",
                username: uname,
                full_name: displayName,
                mobile: mobile,
                gender: gender,
                visitor_id: localStorage.getItem("ar_vision_visitor_id") || "",
              }),
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
              if (otpStatus) {
                otpStatus.innerHTML = `<span class="arv-otp-err">✕ ${data.error || "Incorrect OTP"}</span>`;
              }
              return window.LK.toast(data.error || "Incorrect OTP. Email not verified.");
            }
            if (otpStatus) {
              otpStatus.innerHTML = `<span class="arv-otp-matched">✓ Passcode matched</span>`;
            }
            clearInterval(otpCountdownTimer);
            const regPass = (document.getElementById("lk-reg-pass")?.value || "").trim();
            if (email && regPass) {
              ARVSupabaseAuth.signUp(email, regPass, {
                full_name: displayName,
                username: uname,
                mobile: mobile,
                gender: gender,
              }).catch(() => {});
            }
            const cust = data.customer || {};
            window.LK.setUser({
              loggedIn: true,
              id: cust.id || null,
              username: cust.username || uname,
              name: displayName,
              gender: (cust.gender || gender || "").toLowerCase(),
              phone: mobile || ("@" + uname),
              email: email,
            });
            notifyAdminRealtime("customer_registered", cust);
            setTimeout(() => {
              const otpBox = document.getElementById("lk-email-otp-box");
              if (otpBox) otpBox.style.display = "none";
              authModal.classList.remove("open");
              window.LK.toast(`Email verified! Welcome to AR VISION, ${displayName} `);
            }, 650);
          } catch (e) {
            window.LK.toast("Network error while verifying OTP.");
          }
        };
      }

      document.getElementById("lk-otp-resend").onclick = () => {
        window.LK.toast("Fresh OTP 1234 sent to your mobile & WhatsApp! 📲");
      };

      const otpInputs = authModal.querySelectorAll(".lk-otp-digit");
      otpInputs.forEach((inp, idx) => {
        inp.addEventListener("input", () => {
          if (inp.value.length === 1 && idx < otpInputs.length - 1) {
            otpInputs[idx + 1].focus();
          }
        });
      });

      document.getElementById("lk-auth-verify").onclick = () => {
        const otp = Array.from(otpInputs).map((i) => i.value.trim()).join("");
        if (otp.length > 0) {
          window.LK.setUser({
            loggedIn: true,
            name: pendingUser.name || "AR Vision Member",
            phone: pendingUser.phone || "+91 98765 43210",
            email: pendingUser.email || "",
          });
          authModal.classList.remove("open");
          window.LK.toast(`Welcome, ${pendingUser.name}! Signed in successfully `);
        } else {
          window.LK.toast("Please enter the 4-digit OTP (1234)");
        }
      };

      document.getElementById("lk-prof-switch").onclick = () => showAuthView("signin");
      document.getElementById("lk-prof-logout").onclick = () => {
        const currUser = window.LK.getUser();
        if (currUser && currUser.loggedIn) {
          fetch("/api/public/customer-auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "logout",
              customer_id: currUser.id || null,
              username: currUser.username || currUser.name || "",
              full_name: currUser.name || "",
            }),
          }).then(() => notifyAdminRealtime("customer_logout", {})).catch(() => { });
        }
        ARVSupabaseAuth.signOut().catch(() => {});
        window.LK.setUser({ loggedIn: false });
        authModal.classList.remove("open");
        window.LK.toast("Signed out successfully");
      };
    }

    // Use capture-phase delegation so clicking Account anywhere (even after Next.js React hydration) opens the modal!
    document.addEventListener(
      "click",
      (e) => {
        const trigger = e.target.closest(
          '#desktop-home-account-trigger, [data-analytics-target-id="account"], button[aria-label="Account"], .kNJlzc, .kTnovr button, [data-lk-auth-trigger]'
        );
        if (trigger) {
          e.preventDefault();
          e.stopPropagation();
          if (window.LK && window.LK.openAuthModal) {
            window.LK.openAuthModal();
          }
        }
      },
      true
    );

    // 4. Hero Carousel Active Controls (Video Play/Pause, Mute/Unmute, Slides Prev/Next)
    const heroVideo = document.querySelector("section[data-analytics-section='hero'] video");
    const pauseBtn = document.querySelector("button[data-analytics-target-id='video-pause'], button[aria-label='Pause video']");
    const muteBtn = document.querySelector("button[data-analytics-target-id='unmute'], button[aria-label='Unmute video']");
    const prevSlideBtn = document.querySelector("button[data-analytics-target-id='previous'], button[aria-label='Previous slide']");
    const nextSlideBtn = document.querySelector("button[data-analytics-target-id='next'], button[aria-label='Next slide']");
    const slideStatusSpan = document.querySelector("span[class*='kxcbnG']");
    const heroExploreLink = document.querySelector("a[data-analytics-target-id='slide-1']");

    const heroSlides = [
      {
        id: "slide-1",
        title: "Explore collection",
        label: "Showing slide 1 of 3: Shantnu & Nikhil Campaign",
        videoSrc: "/static.lenskart.com/media/uploads/s-n-mainfilm-website-final.mp4",
        href: "/eyewear/promotion/john-jacobs-x-shantnu-nikhil.html"
      },
      {
        id: "slide-2",
        title: "Explore Masaba x JJ",
        label: "Showing slide 2 of 3: Masaba x John Jacobs",
        videoSrc: "",
        imgSrc: "/static5.lenskart.com/media/uploads/desktop-home/new-assets/trending/masaba-x-john-jacobs.jpg",
        href: "/eyeglasses.html?brand=John+Jacobs"
      },
      {
        id: "slide-3",
        title: "Explore Hustlr Z",
        label: "Showing slide 3 of 3: Hustlr Gen-Z Collection",
        videoSrc: "",
        imgSrc: "/static5.lenskart.com/media/uploads/desktop-home/new-assets/frame-your-story/hustlr-z.jpg",
        href: "/eyeglasses.html?brand=Hustlr"
      }
    ];
    let currentHeroIndex = 0;

    function applyHeroSlide(idx) {
      currentHeroIndex = (idx + heroSlides.length) % heroSlides.length;
      const slide = heroSlides[currentHeroIndex];
      if (slideStatusSpan) slideStatusSpan.textContent = slide.label;
      if (heroExploreLink) {
        heroExploreLink.setAttribute("href", slide.href);
        const labelSpan = heroExploreLink.querySelector("[data-slot='label']");
        if (labelSpan) labelSpan.textContent = slide.title;
      }
      if (heroVideo) {
        if (slide.videoSrc) {
          heroVideo.src = slide.videoSrc;
          heroVideo.style.display = "block";
          heroVideo.play().catch(() => { });
        } else {
          heroVideo.pause();
          heroVideo.style.display = "none";
          let heroImg = document.getElementById("hero-slide-img");
          if (!heroImg) {
            heroImg = document.createElement("img");
            heroImg.id = "hero-slide-img";
            heroImg.style.cssText = "position:absolute;width:100%;height:100%;top:0;left:0;object-fit:cover;";
            heroVideo.parentElement.appendChild(heroImg);
          }
          heroImg.src = slide.imgSrc;
          heroImg.style.display = "block";
        }
      }
      const heroImg = document.getElementById("hero-slide-img");
      if (heroImg && slide.videoSrc) {
        heroImg.style.display = "none";
      }
    }

    if (pauseBtn && heroVideo) {
      pauseBtn.addEventListener("click", () => {
        if (heroVideo.paused) {
          heroVideo.play();
          pauseBtn.setAttribute("aria-label", "Pause video");
          window.LK.toast("Video Playing ▶️");
        } else {
          heroVideo.pause();
          pauseBtn.setAttribute("aria-label", "Play video");
          window.LK.toast("Video Paused ⏸️");
        }
      });
    }

    if (muteBtn && heroVideo) {
      muteBtn.addEventListener("click", () => {
        heroVideo.muted = !heroVideo.muted;
        muteBtn.setAttribute("aria-label", heroVideo.muted ? "Unmute video" : "Mute video");
        window.LK.toast(heroVideo.muted ? "Video Muted 🔇" : "Video Unmuted 🔊");
      });
    }

    if (nextSlideBtn) {
      nextSlideBtn.addEventListener("click", () => {
        applyHeroSlide(currentHeroIndex + 1);
      });
    }
    if (prevSlideBtn) {
      prevSlideBtn.addEventListener("click", () => {
        applyHeroSlide(currentHeroIndex - 1);
      });
    }

    // 5. Category Tabs Active Switcher (Eyeglasses, Sunglasses, Special Power, Contact Lenses)
    const categoryData = {
      "eyeglasses": {
        title: "Eyeglasses",
        desc: "Explore eyeglasses for every mood and moment, from timeless classics to bold designs that express your style.",
        heroImg: "https://static5.lenskart.com/media/uploads/desktop-home/category/eyeglasses-hero.png",
        ctaHref: "/eyeglasses.html",
        cards: [
          { title: "Men Eyeglasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/category/men-eyeglasses.png", href: "/eyeglasses.html?gender=Men" },
          { title: "Women Eyeglasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/category/women-eyeglasses.png", href: "/eyeglasses.html?gender=Women" },
          { title: "Kids Eyeglasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/category/kids-eyeglasses.png", href: "/eyeglasses.html?gender=Kids" }
        ]
      },
      "sunglasses": {
        title: "Sunglasses",
        desc: "Step into the sun with high-protection polarized and 100% UV-block sunglasses engineered for style and clarity.",
        heroImg: "https://static5.lenskart.com/media/uploads/desktop-home/trending/campaign-banner.png",
        ctaHref: "/sunglasses.html",
        cards: [
          { title: "Men Sunglasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/aviator.jpg", href: "/sunglasses.html?gender=Men" },
          { title: "Women Sunglasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/trending/masaba-x-john-jacobs.jpg", href: "/sunglasses.html?gender=Women" },
          { title: "Polarized Sunnies", img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/clubmaster.jpg", href: "/sunglasses.html?shape=Clubmaster" }
        ]
      },
      "special-power": {
        title: "Special Power & Blue Light",
        desc: "Zero-power computer glasses and progressive lenses engineered to eliminate digital eye strain and headache.",
        heroImg: "https://static1.lenskart.com/media/desktop/img/May22/computer-glasses.jpg",
        ctaHref: "/eyeglasses.html?category=screen",
        cards: [
          { title: "Blue-Cut Screen Glasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/round.jpg", href: "/eyeglasses.html?shape=Round" },
          { title: "Progressive Lenses", img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/rectangle.jpg", href: "/eyeglasses.html?shape=Rectangle" },
          { title: "Reading Glasses", img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/square.jpg", href: "/eyeglasses.html?shape=Square" }
        ]
      },
      "contact-lenses": {
        title: "Contact Lenses",
        desc: "Experience all-day hydration with breathable daily, monthly, and toric contact lenses with Class II UV ray filtration.",
        heroImg: "https://static1.lenskart.com/media/desktop/img/May22/glasses.jpg",
        ctaHref: "/contact-lenses",
        cards: [
          { title: "Daily Disposables", img: "https://static1.lenskart.com/media/desktop/img/May22/glasses.jpg", href: "/contact-lenses" },
          { title: "Monthly Toric Lenses", img: "https://static5.lenskart.com/media/uploads/desktop-home/category/eyeglasses-hero.png", href: "/contact-lenses" },
          { title: "Color Lenses", img: "https://static5.lenskart.com/media/uploads/desktop-home/category/women-eyeglasses.png", href: "/contact-lenses" }
        ]
      }
    };

    const catSection = document.querySelector("section[data-analytics-section='category']");
    if (catSection) {
      const catTabs = catSection.querySelectorAll("button[role='tab']");
      const catHeading = catSection.querySelector("h3");
      const catDesc = catSection.querySelector(".dWeSVA p, .dWeSVA");
      const catHeroImg = catSection.querySelector(".hRwJOl img");
      const catExploreBtn = catSection.querySelector("a[data-analytics-target-id='eyeglasses-cta']");
      const catCards = catSection.querySelectorAll(".jPuZrD a");

      catTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          catTabs.forEach((t) => {
            t.setAttribute("aria-selected", "false");
            t.style.borderBottom = "none";
            t.style.fontWeight = "400";
          });
          tab.setAttribute("aria-selected", "true");
          tab.style.borderBottom = "3px solid #14805E";
          tab.style.fontWeight = "700";

          const tabId = tab.getAttribute("data-tab-id");
          const data = categoryData[tabId];
          if (!data) return;

          if (catHeading) catHeading.textContent = data.title;
          if (catDesc) catDesc.textContent = data.desc;
          if (catHeroImg) catHeroImg.src = data.heroImg;
          if (catExploreBtn) {
            catExploreBtn.setAttribute("href", data.ctaHref);
            const slot = catExploreBtn.querySelector("[data-slot='label']");
            if (slot) slot.textContent = `Explore ${data.title}`;
          }

          if (catCards && catCards.length >= 3 && data.cards) {
            data.cards.forEach((c, idx) => {
              if (catCards[idx]) {
                catCards[idx].setAttribute("href", c.href);
                const titleP = catCards[idx].querySelector("p:first-of-type, .kDAnln");
                if (titleP) titleP.textContent = c.title;
                const img = catCards[idx].querySelector("img");
                if (img) img.src = c.img;
              }
            });
          }
        });
      });
    }

    // 6. Shapes Section Tabs & Scroll Left/Right Buttons
    const shapesSection = document.querySelector("section[data-analytics-section='shapes']");
    if (shapesSection) {
      const shapeTabs = shapesSection.querySelectorAll("button[role='tab']");
      const shapesContainer = shapesSection.querySelector(".hasMJe, [class*='hasMJe']");
      const scrollLeftBtn = shapesSection.querySelector("button[aria-label='Scroll shapes left']");
      const scrollRightBtn = shapesSection.querySelector("button[aria-label='Scroll shapes right']");

      if (scrollLeftBtn && shapesContainer) {
        scrollLeftBtn.addEventListener("click", () => {
          shapesContainer.scrollBy({ left: -320, behavior: "smooth" });
        });
      }
      if (scrollRightBtn && shapesContainer) {
        scrollRightBtn.addEventListener("click", () => {
          shapesContainer.scrollBy({ left: 320, behavior: "smooth" });
        });
      }

      shapeTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          shapeTabs.forEach((t) => {
            t.setAttribute("aria-selected", "false");
            t.style.fontWeight = "400";
            t.style.color = "#0B4635";
          });
          tab.setAttribute("aria-selected", "true");
          tab.style.fontWeight = "700";
          tab.style.color = "#14805E";

          const tabId = tab.getAttribute("data-tab-id");
          const isSun = tabId === "sunglasses";
          const shapeLinks = shapesSection.querySelectorAll("a");
          shapeLinks.forEach((link) => {
            const currentHref = link.getAttribute("href") || "";
            if (isSun) {
              link.setAttribute("href", currentHref.replace("eyeglasses", "sunglasses"));
            } else {
              link.setAttribute("href", currentHref.replace("sunglasses", "eyeglasses"));
            }
          });
        });
      });
    }

    // 7. Materials Buttons Switcher
    const matSection = document.querySelector("section[data-analytics-section='materials']");
    if (matSection) {
      const matButtons = matSection.querySelectorAll("button");
      const matImg = matSection.querySelector("img");
      const matLink = matSection.querySelector("a");

      const matData = {
        "acetate": {
          name: "Acetate",
          img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/materials/acetate.jpg",
          href: "/eyeglasses.html?material=Acetate"
        },
        "metal": {
          name: "Metal",
          img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/rectangle.jpg",
          href: "/eyeglasses.html?material=Metal"
        },
        "titanium": {
          name: "Titanium",
          img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/house-of-brands/owndays.jpg",
          href: "/eyeglasses.html?material=Titanium"
        },
        "tr90": {
          name: "TR90",
          img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/round.jpg",
          href: "/eyeglasses.html?material=TR90"
        },
        "stainless-steel": {
          name: "Stainless Steel",
          img: "https://static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/aviator.jpg",
          href: "/eyeglasses.html?material=Stainless+Steel"
        }
      };

      matButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          matButtons.forEach((b) => {
            b.style.borderColor = "#e2e8f0";
            b.style.background = "transparent";
          });
          btn.style.borderColor = "#14805E";
          btn.style.background = "rgba(0, 186, 198, 0.08)";

          const targetId = btn.getAttribute("data-analytics-target-id");
          const d = matData[targetId];
          if (!d) return;

          if (matImg) matImg.src = d.img;
          if (matLink) {
            matLink.setAttribute("href", d.href);
            matLink.textContent = `Explore ${d.name} frames →`;
          }
        });
      });
    }

    // 8. Cookie Settings Modal
    const cookieBtn = document.querySelector("button[data-analytics-target-id='cookie-settings']");
    if (cookieBtn) {
      let cookieModal = document.getElementById("lk-cookie-modal");
      if (!cookieModal) {
        cookieModal = document.createElement("div");
        cookieModal.id = "lk-cookie-modal";
        cookieModal.className = "lk-modal-backdrop";
        cookieModal.innerHTML = `
          <div class="lk-modal-box" style="max-width:500px;">
            <button class="lk-modal-close" id="lk-cookie-close">&times;</button>
            <div class="lk-modal-body">
              <h2 style="margin:0 0 8px 0;color:#0B4635;">Cookie Preferences 🍪</h2>
              <p style="margin:0 0 20px 0;color:#64748b;font-size:13px;">Manage your privacy and personalization preferences.</p>
              
              <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:24px;">
                <label style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#f8fafc;border-radius:8px;">
                  <div>
                    <div style="font-weight:700;color:#0B4635;font-size:14px;">Strictly Necessary Cookies</div>
                    <div style="font-size:12px;color:#64748b;">Required for cart, login, and site navigation.</div>
                  </div>
                  <input type="checkbox" checked disabled />
                </label>
                <label style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#f8fafc;border-radius:8px;">
                  <div>
                    <div style="font-weight:700;color:#0B4635;font-size:14px;">Analytics & Performance</div>
                    <div style="font-size:12px;color:#64748b;">Helps us measure and improve performance.</div>
                  </div>
                  <input type="checkbox" checked id="chk-perf" />
                </label>
                <label style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#f8fafc;border-radius:8px;">
                  <div>
                    <div style="font-weight:700;color:#0B4635;font-size:14px;">Personalized Recommendations</div>
                    <div style="font-size:12px;color:#64748b;">Curates eyewear recommendations for you.</div>
                  </div>
                  <input type="checkbox" checked id="chk-recom" />
                </label>
              </div>

              <button id="btn-save-cookies" class="lk-btn-primary" style="width:100%;padding:12px;font-size:15px;border-radius:8px;">Save Preferences</button>
            </div>
          </div>
        `;
        document.body.appendChild(cookieModal);

        document.getElementById("lk-cookie-close").onclick = () => cookieModal.classList.remove("open");
        cookieModal.onclick = (e) => {
          if (e.target === cookieModal) cookieModal.classList.remove("open");
        };

        document.getElementById("btn-save-cookies").onclick = () => {
          cookieModal.classList.remove("open");
          window.LK.toast("Preferences saved successfully! ✅");
        };
      }

      cookieBtn.addEventListener("click", () => {
        cookieModal.classList.add("open");
      });
    }

    // 9. Map and hook all links on homepage to actionable workable URLs
    document.querySelectorAll("a").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;

      if (href === "/stores" || href.includes("stores")) {
        link.setAttribute("href", "/stores");
      } else if (href === "/cart") {
        link.setAttribute("href", "/cart");
      } else if (href === "/wishlist") {
        link.setAttribute("href", "/wishlist");
      } else if (href === "/HTO" || href.includes("try-at-home") || href.includes("HTO")) {
        link.setAttribute("href", "/HTO");
      } else if (href === "/offers" || href.includes("promotion") || href.includes("coupon")) {
        link.setAttribute("href", "/offers");
      } else if (href === "/contact-lenses" || href.includes("contact-lenses")) {
        link.setAttribute("href", "/contact-lenses");
      } else if (href.includes("gfaq") || href.includes("faq") || href.includes("warranty") || href.includes("guide")) {
        link.setAttribute("href", "/gfaq");
      }
      // Gender filters
      else if (href.includes("men-eyeglasses")) {
        link.setAttribute("href", "/eyeglasses.html?gender=Men");
      } else if (href.includes("women-eyeglasses")) {
        link.setAttribute("href", "/eyeglasses.html?gender=Women");
      } else if (href.includes("kids-eyeglasses") || href.includes("children")) {
        link.setAttribute("href", "/eyeglasses.html?gender=Kids");
      }
      // Shapes
      else if (href.includes("square")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Square");
      } else if (href.includes("rectangle")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Rectangle");
      } else if (href.includes("round")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Round");
      } else if (href.includes("cat-eye") || href.includes("cateye")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Cat+Eye");
      } else if (href.includes("aviator")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Aviator");
      } else if (href.includes("geometric")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Geometric");
      } else if (href.includes("clubmaster")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Clubmaster");
      }
      // Brands
      else if (href.includes("vincent-chase")) {
        link.setAttribute("href", "/eyeglasses.html?brand=Vincent+Chase");
      } else if (href.includes("john-jacobs")) {
        link.setAttribute("href", "/eyeglasses.html?brand=John+Jacobs");
      } else if (href.includes("lenskart-air")) {
        link.setAttribute("href", "/eyeglasses.html?brand=AR+Vision+Air");
      } else if (href.includes("hustlr")) {
        link.setAttribute("href", "/eyeglasses.html?brand=Hustlr");
      } else if (href.includes("owndays")) {
        link.setAttribute("href", "/eyeglasses.html?brand=Owndays");
      } else if (href.includes("meller")) {
        link.setAttribute("href", "/sunglasses.html?brand=Vincent+Chase");
      } else if (href.includes("devil-wears-prada")) {
        link.setAttribute("href", "/eyeglasses.html?shape=Cat+Eye");
      }
    });

    // ========================================================================
    // 7. LIVE CMS, MEDIA REPLACER, AD MANAGER & TELEMETRY SYNC ENGINE
    // ========================================================================
    const VISITOR_KEY = "ar_vision_visitor_id";
    const VISIT_COUNT_KEY = "ar_vision_visit_count";
    const SESSION_KEY = "ar_vision_session_id";
    let visitorId = localStorage.getItem(VISITOR_KEY);
    if (!visitorId) {
      visitorId = "vis-" + Math.random().toString(36).substring(2, 10) + "-" + Date.now().toString(36);
      localStorage.setItem(VISITOR_KEY, visitorId);
    }
    let sessionId = sessionStorage.getItem(SESSION_KEY);
    let visitCount = parseInt(localStorage.getItem(VISIT_COUNT_KEY) || "0", 10);
    if (!sessionId) {
      sessionId = "sess-" + Math.random().toString(36).substring(2, 10) + "-" + Date.now().toString(36);
      sessionStorage.setItem(SESSION_KEY, sessionId);
      visitCount = visitCount + 1;
      localStorage.setItem(VISIT_COUNT_KEY, String(visitCount));
    }
    const isReturningVisitor = visitCount > 1;

    // Track real page view (ONLY after Analytics consent is granted)
    const activeUser = window.LK.getUser();
    function sendConsentGatedPageView() {
      if (!window.ARVConsent || !window.ARVConsent.hasConsent("analytics")) return;
      fetch("/api/public/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: "page_view",
          page_path: window.location.pathname || "/",
          visitor_id: visitorId,
          customer_id: activeUser && activeUser.loggedIn ? (activeUser.id || null) : null,
          username: activeUser && activeUser.loggedIn ? (activeUser.username || activeUser.name || "") : "",
          referrer: document.referrer || "Direct",
          meta: {
            session_id: sessionId,
            visit_count: visitCount,
            is_returning: isReturningVisitor,
          },
        }),
      }).then(() => {
        try {
          if (typeof BroadcastChannel !== "undefined") {
            const ch = new BroadcastChannel("ar_vision_inventory_sync");
            ch.postMessage({ type: "page_view", page: window.location.pathname || "/", ts: Date.now() });
            ch.close();
          }
        } catch (e) { }
      }).catch(() => { });
    }
    if (window.ARVConsent && window.ARVConsent.hasConsent("analytics")) {
      sendConsentGatedPageView();
    } else {
      window.addEventListener("arv:consent-updated", (e) => {
        if (e && e.detail && e.detail.categories && e.detail.categories.analytics) {
          sendConsentGatedPageView();
        }
      }, { once: true });
    }

    // Unified Customer Intelligence Activity Tracker (gated on Analytics consent)
    window.LK.trackActivity = function (eventType, details = {}) {
      if (!window.ARVConsent || !window.ARVConsent.hasConsent("analytics")) return;
      const u = window.LK.getUser();
      const payload = {
        event_type: eventType,
        page_path: details.page_path || window.location.pathname || "/",
        visitor_id: visitorId,
        session_id: sessionId,
        customer_id: u && u.loggedIn ? (u.id || null) : null,
        username: u && u.loggedIn ? (u.username || u.name || "") : "",
        product_id: details.product_id || "",
        product_name: details.product_name || "",
        category: details.category || "",
        duration_seconds: details.duration_seconds || 0,
        meta: details.meta || {},
      };
      const bodyStr = JSON.stringify(payload);
      if (details.useBeacon && navigator.sendBeacon) {
        try {
          navigator.sendBeacon("/api/public/customer-activity", new Blob([bodyStr], { type: "application/json" }));
        } catch (e) { }
      } else {
        fetch("/api/public/customer-activity", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: bodyStr,
        }).then(() => {
          try {
            if (typeof BroadcastChannel !== "undefined") {
              const ch = new BroadcastChannel("ar_vision_inventory_sync");
              ch.postMessage({ type: "customer_activity", eventType, ts: Date.now() });
              ch.close();
            }
          } catch (e) { }
        }).catch(() => { });
      }
    };

    // Track page dwell time when leaving page
    const _pageEnterTs = Date.now();
    let _pageDwellSent = false;
    function sendPageDwell() {
      if (_pageDwellSent) return;
      const secs = Math.round((Date.now() - _pageEnterTs) / 1000);
      if (secs >= 2) {
        _pageDwellSent = true;
        window.LK.trackActivity("page_dwell", { duration_seconds: secs, useBeacon: true });
      }
    }
    window.addEventListener("pagehide", sendPageDwell);
    window.addEventListener("beforeunload", sendPageDwell);

    // Legacy privacy bar replaced by full Cookie Consent Management System (privacy_consent.js)

    // Floating AI-Powered Live Chatbot & Smart Customer Support Widget
    if (!document.getElementById("lk-live-chat-fab")) {
      if (!document.getElementById("arv-bot-anim-style")) {
        const bst = document.createElement("style");
        bst.id = "arv-bot-anim-style";
        bst.textContent = `
          @keyframes arvBotFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-3px) rotate(-1.5deg); }
          }
          @keyframes arvBotBlink {
            0%, 44%, 50%, 92%, 100% { transform: scaleY(1); }
            47%, 95% { transform: scaleY(0.1); }
          }
          @keyframes arvBotLook {
            0%, 20%, 100% { transform: translateX(0px); }
            35%, 50% { transform: translateX(-2px); }
            65%, 80% { transform: translateX(2px); }
          }
          #lk-live-chat-fab,
          #lk-live-chat-fab:hover {
            background: transparent !important;
            background-image: none !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            width: 108px !important;
            height: 108px !important;
            min-width: 0 !important;
            border-radius: 0 !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
          #lk-live-chat-box {
            bottom: 136px !important;
            right: 22px !important;
            max-height: calc(100vh - 235px) !important;
            z-index: 10030 !important;
          }
          @media (max-width: 900px) {
            #lk-live-chat-fab {
              bottom: calc(74px + env(safe-area-inset-bottom)) !important;
              right: 12px !important;
              width: 76px !important;
              height: 76px !important;
            }
            #lk-live-chat-fab svg {
              width: 76px !important;
              height: 76px !important;
            }
            #lk-live-chat-box {
              bottom: calc(154px + env(safe-area-inset-bottom)) !important;
              right: 12px !important;
              max-height: calc(100vh - 230px) !important;
            }
          }
          .arv-bot-svg {
            animation: arvBotFloat 2.8s ease-in-out infinite;
            flex-shrink: 0;
            filter: drop-shadow(0 8px 16px rgba(15, 23, 42, 0.28));
          }
          .arv-bot-eyes-move {
            animation: arvBotLook 5.5s ease-in-out infinite;
          }
          .arv-bot-eye {
            transform-box: fill-box;
            transform-origin: center;
            animation: arvBotBlink 4s ease-in-out infinite;
          }
        `;
        document.head.appendChild(bst);
      }

      const botSvg = `
        <svg class="arv-bot-svg" width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="arvBotShell" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#E2E8F0"/>
              <stop offset="55%" stop-color="#94A3B8"/>
              <stop offset="100%" stop-color="#475569"/>
            </linearGradient>
            <radialGradient id="arvBotScreen" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stop-color="#334155"/>
              <stop offset="70%" stop-color="#1E293B"/>
              <stop offset="100%" stop-color="#0F172A"/>
            </radialGradient>
          </defs>
          <path d="M32 6C16 6 6 16 6 33C6 48 15 56 32 56C49 56 58 48 58 33C58 16 48 6 32 6Z" fill="url(#arvBotShell)" stroke="#CBD5E1" stroke-width="1.5"/>
          <path d="M32 10C18.5 10 10.5 18.5 10.5 33C10.5 45.5 18 51.5 32 51.5C46 51.5 53.5 45.5 53.5 33C53.5 18.5 45.5 10 32 10Z" fill="url(#arvBotScreen)" stroke="#475569" stroke-width="1.2"/>
          <path d="M38 14C44 15.5 48 19.5 49.5 25" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.72"/>
          <g class="arv-bot-eyes-move">
            <rect class="arv-bot-eye" x="21" y="25" width="7.5" height="10.5" rx="2" fill="#F8FAFC"/>
            <rect class="arv-bot-eye" x="35.5" y="25" width="7.5" height="10.5" rx="2" fill="#F8FAFC"/>
          </g>
        </svg>
      `;

      const botSvgFab = botSvg.replace('width="32" height="32"', 'width="108" height="108"');
      const fab = document.createElement("button");
      fab.id = "lk-live-chat-fab";
      fab.title = "AR Vision AI Assistant & Live Support";
      fab.setAttribute("aria-label", "AR Vision AI Assistant");
      fab.style.cssText = "position:fixed;bottom:22px;right:22px;z-index:9980;background:transparent;border:none;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;";
      fab.innerHTML = botSvgFab;
      document.body.appendChild(fab);

      const chatBox = document.createElement("div");
      chatBox.id = "lk-live-chat-box";
      chatBox.style.cssText = "display:none;position:fixed;bottom:136px;right:22px;width:390px;max-width:94vw;max-height:calc(100vh - 235px);z-index:10030;background:#fff;border:1px solid #E7E0D8;border-radius:16px;overflow:hidden;box-shadow:0 22px 52px rgba(19,26,38,0.24);font-family:inherit;flex-direction:column;";
      chatBox.innerHTML = `
        <div style="background:#131A26;color:#ffffff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;">
            ${botSvg}
            <div style="min-width:0;">
              <strong id="lk-ai-bot-title" style="color:#ffffff;font-size:14px;display:block;">AR Vision AI Assistant</strong>
              <div id="lk-ai-status-sub" style="font-size:11px;opacity:0.9;">AI Online 24/7 • Live Inventory</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <select id="lk-ai-lang" title="Chat Language" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);border-radius:6px;padding:3px 5px;font-size:11px;font-weight:700;cursor:pointer;">
              <option value="auto" style="color:#111;">Auto</option>
              <option value="en" style="color:#111;">EN</option>
              <option value="hi" style="color:#111;">हिंदी</option>
            </select>
            <button id="lk-ai-human-btn" title="Connect to Human Support Agent" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:6px;padding:3px 7px;font-size:11px;font-weight:700;cursor:pointer;">Human</button>
            <button id="lk-chat-close" style="background:none;border:none;color:#ffffff;font-size:20px;line-height:1;cursor:pointer;padding:0 2px;">&times;</button>
          </div>
        </div>
        <div id="lk-chat-msgs" style="flex:1 1 auto;min-height:140px;max-height:260px;overflow-y:auto;padding:12px;background:#FAF8F5;display:flex;flex-direction:column;gap:9px;font-size:13px;"></div>
        <div id="lk-ai-quick-chips" class="ar-ai-chips"></div>
        <div id="lk-ai-rate-bar" style="display:none;padding:6px 12px;background:#fefce8;border-top:1px solid #fde68a;font-size:11.5px;align-items:center;justify-content:space-between;color:#713f12;">
          <span>Rate this AI support:</span>
          <span id="lk-ai-stars">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="ar-ai-star-btn" data-star="${n}" title="${n} Star">⭐</button>`).join("")}</span>
        </div>
        <div style="display:flex;gap:6px;padding:10px;background:#fff;border-top:1px solid #e9d5ff;">
          <input id="lk-chat-input" type="text" placeholder="Ask about prices, stock, sunglasses, orders..." style="flex:1;padding:9px 11px;border:1.5px solid #d8b4fe;border-radius:10px;font-size:13px;outline:none;color:#1e1b4b;" />
          <button id="lk-chat-send" style="background:linear-gradient(135deg,#7e22ce,#581c87);color:#ffffff;border:none;border-radius:10px;padding:9px 14px;font-weight:800;font-size:13px;cursor:pointer;">Send</button>
        </div>
      `;
      document.body.appendChild(chatBox);

      let aiCfg = {
        enabled: true,
        bot_name: "AR Vision AI Assistant",
        welcome_message_en: "Hello! 👋 I'm the AR Vision AI Shopping Assistant. Ask me about products, live prices, stock, discounts, delivery, or your orders!",
        welcome_message_hi: "नमस्ते! 👋 मैं AR Vision AI असिस्टेंट हूँ। आप मुझसे चश्मे, सनग्लासेस, कीमत, स्टॉक या ऑर्डर के बारे में पूछ सकते हैं!",
        quick_prompts: [
          "Show me products under ₹2,000",
          "Which sunglasses are in stock?",
          "Are there any discounts available?",
          "Delivery & return policy",
          "Track my order status",
        ],
      };
      let lastRenderedCount = -1;
      let isSendingAi = false;
      let ratedChat = false;

      function formatAiMarkdown(txt) {
        return String(txt || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/`([^`]+)`/g, '<code style="background:rgba(126,34,206,0.12);padding:1px 5px;border-radius:4px;font-size:11.5px;color:#581c87;">$1</code>')
          .replace(/(\/(?:eyeglasses\.html|sunglasses\.html|contact-lenses|offers|stores|HTO|cart|wishlist))/g, '<a href="$1" style="color:#7e22ce;font-weight:700;text-decoration:underline;">$1</a>')
          .replace(/\n/g, "<br>");
      }

      function renderProductCardsHtml(products) {
        if (!Array.isArray(products) || !products.length) return "";
        return `<div class="ar-ai-prod-list">${products.map((p) => {
          const inStock = Number(p.stock || 0) > 0;
          const stockBadge = inStock
            ? `<span style="background:#dcfce7;color:#166534;font-size:10px;font-weight:800;padding:2px 6px;border-radius:999px;">✅ ${p.stock} in stock</span>`
            : `<span style="background:#fee2e2;color:#991b1b;font-size:10px;font-weight:800;padding:2px 6px;border-radius:999px;">❌ Out of Stock</span>`;
          const discBadge = p.discount_pct > 0
            ? `<span style="background:#f3e8ff;color:#7e22ce;font-size:10px;font-weight:800;padding:2px 5px;border-radius:5px;">${p.discount_pct}% OFF</span>`
            : "";
          const mrpHtml = p.mrp && p.mrp > p.price
            ? `<span style="text-decoration:line-through;color:#94a3b8;font-size:11px;">₹${Number(p.mrp).toLocaleString()}</span>`
            : "";
          const encodedProd = encodeURIComponent(JSON.stringify(p));
          return `
            <div class="ar-ai-prod-card">
              <img src="${p.image || '/public/images/ar-vision-logo.png'}" alt="${(p.name || '').replace(/"/g, '')}" />
              <div class="ar-ai-prod-info">
                <div class="ar-ai-prod-name" title="${(p.name || '').replace(/"/g, '')}">${p.name}</div>
                <div class="ar-ai-prod-specs">${p.brand || ''} ${p.specs ? '• ' + p.specs : ''}</div>
                <div class="ar-ai-prod-price">
                  <strong style="color:#581c87;font-size:13px;">₹${Number(p.price || 0).toLocaleString()}</strong>
                  ${mrpHtml}
                  ${discBadge}
                  ${stockBadge}
                </div>
                <div class="ar-ai-prod-actions">
                  <a href="${p.url || '/eyeglasses.html'}" class="ar-ai-btn-view">View Details ↗</a>
                  <button type="button" class="ar-ai-btn-cart" data-ai-prod="${encodedProd}" ${inStock ? "" : "disabled"}>${inStock ? "+ Add to Cart" : "Unavailable"}</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}</div>`;
      }

      async function loadAiConfig() {
        try {
          const r = await fetch("/api/public/ai-chat/config");
          const d = await r.json();
          if (d && d.ok) {
            aiCfg = d;
            const titleEl = document.getElementById("lk-ai-bot-title");
            if (titleEl) titleEl.textContent = d.bot_name || "AR Vision AI Assistant";
            if (!d.enabled) {
              const subEl = document.getElementById("lk-ai-status-sub");
              if (subEl) subEl.textContent = "Human Support Desk";
            }
            const chipsBox = document.getElementById("lk-ai-quick-chips");
            if (chipsBox && Array.isArray(d.quick_prompts)) {
              chipsBox.innerHTML = d.quick_prompts.slice(0, 5).map((q) =>
                `<button type="button" class="ar-ai-chip" data-prompt="${q.replace(/"/g, "&quot;")}">${q}</button>`
              ).join("");
              chipsBox.querySelectorAll(".ar-ai-chip").forEach((btn) => {
                btn.onclick = () => {
                  document.getElementById("lk-chat-input").value = btn.getAttribute("data-prompt") || "";
                  sendSiteChat();
                };
              });
            }
          }
        } catch (e) { }
      }
      loadAiConfig();

      function renderMessages(messages, session) {
        const box = document.getElementById("lk-chat-msgs");
        const subEl = document.getElementById("lk-ai-status-sub");
        const rateBar = document.getElementById("lk-ai-rate-bar");
        if (!box) return;

        if (session && subEl) {
          if (session.status === "human_takeover") {
            subEl.textContent = `Human Agent Active (${session.assigned_agent || "Support"})`;
          } else if (session.status === "human_escalated") {
            subEl.textContent = `Escalated (${session.escalated_ticket_no || "Ticket Open"})`;
          } else if (session.status === "resolved") {
            subEl.textContent = "Resolved • Ask anything anytime";
          } else {
            subEl.textContent = aiCfg.enabled ? "AI Online 24/7 • Live Inventory" : "Human Support Desk";
          }
        }

        if (rateBar && messages && messages.length >= 2 && !ratedChat && !(session && session.satisfaction_rating)) {
          rateBar.style.display = "flex";
        } else if (rateBar && (ratedChat || (session && session.satisfaction_rating))) {
          rateBar.style.display = "none";
        }

        if (!messages || !messages.length) {
          const langSel = (document.getElementById("lk-ai-lang") || {}).value || "auto";
          const welcome = langSel === "hi" ? aiCfg.welcome_message_hi : aiCfg.welcome_message_en;
          box.innerHTML = `
            <div style="align-self:flex-start;max-width:90%;background:#ffffff;color:#1e1b4b;border:1px solid #e9d5ff;padding:10px 12px;border-radius:14px 14px 14px 4px;box-shadow:0 2px 8px rgba(88,28,135,0.06);">
              <div style="font-size:10.5px;font-weight:800;color:#7e22ce;margin-bottom:4px;">${aiCfg.bot_name || "AR Vision AI Assistant"}</div>
              <div>${formatAiMarkdown(welcome)}</div>
            </div>
          `;
          return;
        }

        box.innerHTML = messages.map((m) => {
          const isCust = m.sender_role === "customer";
          const isSys = m.sender_role === "system";
          const isAdmin = m.sender_role === "admin";
          if (isSys) {
            return `<div style="align-self:center;text-align:center;font-size:11.5px;background:#f3e8ff;color:#581c87;border:1px solid #d8b4fe;padding:6px 10px;border-radius:10px;max-width:92%;">${formatAiMarkdown(m.message)}</div>`;
          }
          const badge = isCust ? "You" : (isAdmin ? `${m.sender_name || "Human Support"}` : `${m.sender_name || aiCfg.bot_name}`);
          const bg = isCust ? "linear-gradient(135deg,#7e22ce,#581c87)" : (isAdmin ? "#ecfdf5" : "#ffffff");
          const fg = isCust ? "#ffffff" : "#1e1b4b";
          const brd = isCust ? "transparent" : (isAdmin ? "#6ee7b7" : "#e9d5ff");
          const radius = isCust ? "14px 14px 4px 14px" : "14px 14px 14px 4px";
          return `
            <div style="align-self:${isCust ? "flex-end" : "flex-start"};max-width:${isCust ? "84%" : "94%"};background:${bg};color:${fg};border:1px solid ${brd};padding:9px 12px;border-radius:${radius};box-shadow:0 2px 8px rgba(15,23,42,0.06);line-height:1.45;">
              <div style="font-size:10px;font-weight:800;opacity:${isCust ? "0.82" : "0.75"};margin-bottom:3px;color:${isCust ? "#f3e8ff" : (isAdmin ? "#047857" : "#7e22ce")};">${badge}</div>
              <div>${formatAiMarkdown(m.message)}</div>
              ${renderProductCardsHtml(m.products)}
            </div>
          `;
        }).join("");

        // Wire in-chat Add-to-Cart buttons
        box.querySelectorAll(".ar-ai-btn-cart").forEach((btn) => {
          btn.onclick = () => {
            try {
              const p = JSON.parse(decodeURIComponent(btn.getAttribute("data-ai-prod") || ""));
              window.LK.addToCart(p, "Frame Only");
            } catch (e) { }
          };
        });
        box.scrollTop = box.scrollHeight;
      }

      async function pollSiteChat(force = false) {
        if (chatBox.style.display === "none" || isSendingAi) return;
        try {
          const r = await fetch(`/api/public/ai-chat/history?session_id=${encodeURIComponent(sessionId)}`);
          const d = await r.json();
          if (d && d.ok) {
            const count = (d.messages || []).length;
            if (force || count !== lastRenderedCount) {
              lastRenderedCount = count;
              renderMessages(d.messages || [], d.session);
            }
          }
        } catch (e) { }
      }

      async function sendSiteChat() {
        const inp = document.getElementById("lk-chat-input");
        const message = (inp.value || "").trim();
        if (!message || isSendingAi) return;
        const u = window.LK.getUser();
        const langSel = (document.getElementById("lk-ai-lang") || {}).value || "auto";
        inp.value = "";
        isSendingAi = true;

        // Instant optimistic typing indicator
        const box = document.getElementById("lk-chat-msgs");
        if (box) {
          const typing = document.createElement("div");
          typing.id = "lk-ai-typing";
          typing.style.cssText = "align-self:flex-start;background:#ffffff;border:1px solid #e9d5ff;padding:8px 12px;border-radius:12px;font-size:12px;color:#7e22ce;font-weight:700;";
          typing.textContent = "Checking live catalog & inventory...";
          box.appendChild(typing);
          box.scrollTop = box.scrollHeight;
        }

        try {
          await fetch("/api/public/ai-chat/message", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              session_id: sessionId,
              customer_id: u && u.loggedIn ? (u.id || null) : null,
              customer_name: u && u.loggedIn ? (u.name || u.full_name || "Customer") : "Website Visitor",
              email: u && u.loggedIn ? (u.email || "") : "",
              phone: u && u.loggedIn ? (u.mobile || u.phone || "") : "",
              language: langSel,
              message,
            }),
          });
        } catch (e) { }
        isSendingAi = false;
        await pollSiteChat(true);
      }

      document.getElementById("lk-ai-human-btn").onclick = async () => {
        const u = window.LK.getUser();
        try {
          const eresp = await fetch("/api/public/ai-chat/escalate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              session_id: sessionId,
              customer_id: u && u.loggedIn ? (u.id || null) : null,
              customer_name: u && u.loggedIn ? (u.name || "Customer") : "Website Visitor",
              email: u && u.loggedIn ? (u.email || "") : "",
              phone: u && u.loggedIn ? (u.mobile || "") : "",
              reason: "Customer requested human support representative",
            }),
          });
          const edata = await eresp.json().catch(() => ({}));
          if (edata && edata.ticket_no && u && u.loggedIn && u.email && window.ARVNotifyAnim) {
            window.ARVNotifyAnim.show("otp", "Ticket ID Sent to Your Mail", `Ticket ${edata.ticket_no} has been sent to ${u.email}. Check your inbox.`, 4500);
          }
        } catch { }
        await pollSiteChat(true);
      };

      document.querySelectorAll("#lk-ai-stars .ar-ai-star-btn").forEach((btn) => {
        btn.onclick = async () => {
          const stars = parseInt(btn.getAttribute("data-star") || "5", 10);
          ratedChat = true;
          await fetch("/api/public/ai-chat/rate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_id: sessionId, rating: stars }),
          }).catch(() => { });
          const rateBar = document.getElementById("lk-ai-rate-bar");
          if (rateBar) rateBar.innerHTML = `<span style="color:#166534;font-weight:700;">✅ Thank you for rating us ${stars}/5 ⭐!</span>`;
          setTimeout(() => { if (rateBar) rateBar.style.display = "none"; }, 2800);
        };
      });

      fab.onclick = () => {
        const open = chatBox.style.display === "none";
        chatBox.style.display = open ? "flex" : "none";
        if (open) {
          pollSiteChat(true);
          setTimeout(() => { const i = document.getElementById("lk-chat-input"); if (i) i.focus(); }, 100);
        }
      };
      document.getElementById("lk-chat-close").onclick = () => { chatBox.style.display = "none"; };
      document.getElementById("lk-chat-send").onclick = sendSiteChat;
      document.getElementById("lk-chat-input").addEventListener("keydown", (e) => { if (e.key === "Enter") sendSiteChat(); });
      setInterval(() => pollSiteChat(false), 3500);
    }

    window.LK.trackAdEvent = function (adId, type, destUrl) {
      if (window.ARVConsent && window.ARVConsent.hasConsent("marketing")) {
        fetch("/api/public/ad-event", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ad_id: adId,
            type: type,
            page_path: window.location.pathname || "/",
            visitor_id: visitorId,
          }),
        }).catch(() => { });
      }
      if (type === "click" && destUrl) {
        window.location.href = destUrl;
      }
    };

    async function syncLiveCmsAndAds() {
      try {
        const isPreview = window.location.search.includes("cms_preview=1");
        const res = await fetch("/api/public/cms-live" + (isPreview ? "?preview=1" : ""));
        const data = await res.json();
        if (!data || !data.ok) return;

        const cfg = data.config || {};
        const mediaMap = data.mediaOverrides || {};
        const altMap = data.altOverrides || {};
        window._LK_CMS_MEDIA_MAP = mediaMap;
        window._LK_CMS_ALT_MAP = altMap;
        window._LK_CMS_CONFIG = cfg;

        // 1. Preview Mode Indicator Banner
        if (isPreview && !document.getElementById("lk-cms-preview-pill")) {
          const pill = document.createElement("div");
          pill.id = "lk-cms-preview-pill";
          pill.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:99999;background:#F5B700;color:#06261C;padding:8px 16px;border-radius:999px;font-weight:800;font-size:12.5px;box-shadow:0 8px 25px rgba(0,0,0,0.4);";
          pill.innerHTML = '👁️ CMS DRAFT PREVIEW MODE • <a href="/admin" style="color:#06261C;text-decoration:underline;">Back to Admin</a>';
          document.body.appendChild(pill);
        }

        // 2. Maintenance Mode Overlay / Banner
        if (cfg.maintenanceMode && !document.getElementById("lk-maint-banner")) {
          const mb = document.createElement("div");
          mb.id = "lk-maint-banner";
          mb.style.cssText = "background:linear-gradient(90deg,#D9262A,#991B1B);color:#fff;padding:12px 24px;text-align:center;font-weight:700;font-size:14px;position:relative;z-index:9998;";
          mb.innerHTML = `🚧 ${cfg.maintenanceMessage || "Scheduled maintenance in progress."} <a href="/admin" style="color:#F5B700;margin-left:10px;text-decoration:underline;">Admin Login</a>`;
          document.body.prepend(mb);
        }

        // 3. Apply Live Theme Colors
        if (cfg.theme) {
          const th = cfg.theme;
          const root = document.documentElement;
          if (th.bgCream) root.style.setProperty("--lk-bg", th.bgCream);
          if (th.primaryEmerald) root.style.setProperty("--lk-navy", th.primaryEmerald);
          if (th.darkEmerald) root.style.setProperty("--lk-navy-dark", th.darkEmerald);
          if (th.accentTeal) root.style.setProperty("--lk-teal", th.accentTeal);
          if (th.accentGold) root.style.setProperty("--lk-gold", th.accentGold);

          let dynStyle = document.getElementById("lk-cms-dynamic-theme");
          if (!dynStyle) {
            dynStyle = document.createElement("style");
            dynStyle.id = "lk-cms-dynamic-theme";
            document.head.appendChild(dynStyle);
          }
          dynStyle.textContent = `
            html, body, #__next, main#main-content { background-color: ${th.bgCream || '#FAF4E4'} !important; }
            header#header, header[data-analytics-section="header"], .iqmsvF { background: transparent !important; background-color: transparent !important; background-image: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-bottom: none !important; box-shadow: none !important; }
            header#header.lk-header-scrolled, header[data-analytics-section="header"].lk-header-scrolled, .iqmsvF.lk-header-scrolled { background: ${th.darkEmerald || '#06261C'} !important; background-color: ${th.darkEmerald || '#06261C'} !important; background-image: linear-gradient(90deg, ${th.darkEmerald || '#06261C'} 0%, ${th.primaryEmerald || '#0B4635'} 50%, ${th.darkEmerald || '#06261C'} 100%) !important; border-bottom: 2px solid ${th.accentGold || '#F5B700'} !important; }
            .dCJlle, .hGVYWZ, .kRZWPg { background: linear-gradient(180deg, ${th.bgCream || '#FAF4E4'} 0%, ${th.bgSecondary || '#F3E8D0'} 100%) !important; }
            .jIupjo, .hLulyu, .ecYlxC { background: linear-gradient(180deg, ${th.bgSecondary || '#F3E8D0'} 0%, ${th.bgCream || '#FAF4E4'} 100%) !important; }
            section[data-analytics-section="category"] h2, section[data-analytics-section="shapes"] h2, section[data-analytics-section="frame-your-story"] h2, section[data-analytics-section="house-of-brands"] h2, section[data-analytics-section="influencers"] h2 { color: ${th.primaryEmerald || '#0B4635'} !important; }
          `;

          // Keep navbar transparent over hero video, solid emerald only after scrolling past hero
          if (!window._lkScrollHeaderBound) {
            window._lkScrollHeaderBound = true;
            const updateHeaderScroll = () => {
              const hdr = document.querySelector("header#header, header[data-analytics-section='header'], .iqmsvF");
              const hero = document.querySelector("section[data-analytics-section='hero']");
              if (!hdr) return;
              const threshold = hero ? Math.max(260, hero.offsetHeight - 90) : 450;
              if (window.scrollY > threshold) {
                hdr.classList.add("lk-header-scrolled");
              } else {
                hdr.classList.remove("lk-header-scrolled");
              }
            };
            window.addEventListener("scroll", updateHeaderScroll, { passive: true });
            updateHeaderScroll();
          }
        }

        // 4. Apply Logo Override
        if (cfg.logoUrl) {
          document.querySelectorAll(".ar-vision-logo-img, .lk-logo img").forEach((img) => {
            if (img.getAttribute("src") !== cfg.logoUrl) {
              img.setAttribute("src", cfg.logoUrl);
            }
          });
        }

        // 5. Apply Hero Section Overrides on Homepage
        if (cfg.hero) {
          const h = cfg.hero;
          const heroVid = document.querySelector("section[data-analytics-section='hero'] video");
          if (heroVid && h.videoUrl && heroVid.getAttribute("src") !== h.videoUrl) {
            heroVid.setAttribute("src", h.videoUrl);
          }
          const heroCta = document.querySelector("section[data-analytics-section='hero'] a[data-analytics-target-id='slide-1']");
          if (heroCta) {
            const lbl = heroCta.querySelector("[data-slot='label']") || heroCta;
            if (h.ctaText) lbl.textContent = h.ctaText;
            if (h.ctaHref) heroCta.setAttribute("href", h.ctaHref);
          }
          const statusSpan = document.querySelector("span[class*='kxcbnG']");
          if (statusSpan && h.headline) {
            statusSpan.textContent = h.headline;
          }
        }

        // 6. Apply Homepage Sections Visibility, Order, Headings & Backgrounds
        if (Array.isArray(cfg.sections)) {
          const hasCustomOrder = cfg.sections.some((sec, idx) => sec.order && Number(sec.order) !== idx + 1);
          const desktopHome = document.getElementById("desktop-home");
          if (hasCustomOrder && desktopHome) {
            desktopHome.style.display = "flex";
            desktopHome.style.flexDirection = "column";
          }
          cfg.sections.forEach((sec) => {
            const el = document.querySelector(sec.selector || `[data-analytics-section='${sec.id}']`);
            if (!el) return;
            el.style.display = sec.visible === false ? "none" : "";
            if (hasCustomOrder && sec.order) {
              el.style.order = String(sec.order);
              el.style.width = "100%";
              el.style.flexShrink = "0";
            }
            if (sec.bgColor && sec.id !== "hero") {
              el.style.background = sec.bgColor;
            }
            // Preserve compact artwork-aligned section headings (prevents long admin labels from overlapping banner photos/faces)
            const h2 = el.querySelector("h2");
            if (h2 && !h2.dataset.cmsOriginal) {
              h2.dataset.cmsOriginal = h2.textContent;
            }
          });
        }

        // 7. Apply Navigation Menu Overrides
        if (Array.isArray(cfg.navigation) && cfg.navigation.length > 0) {
          const homeNav = document.querySelector("header#header nav[aria-label='Main']");
          if (homeNav) {
            const sampleLink = homeNav.querySelector("a");
            const linkClass = sampleLink ? sampleLink.className : "sc-37933dc4-5 TUUag";
            homeNav.innerHTML = cfg.navigation
              .filter((n) => n.visible !== false)
              .map((n) => `<a href="${n.href}" class="${linkClass}">${n.label}</a>`)
              .join("");
          }
        }

        // 8. Apply Footer Overrides
        if (cfg.footer) {
          const footerEl = document.querySelector("footer[data-analytics-section='footer']");
          if (footerEl) {
            const fh2 = footerEl.querySelector("h2, h1");
            if (fh2 && cfg.footer.heading) fh2.textContent = cfg.footer.heading;
            const fp = footerEl.querySelector("p");
            if (fp && cfg.footer.description) fp.textContent = cfg.footer.description;
          }
        }

        // 9. Apply Media Replacements & Alt Text Overrides Live
        applyLiveMediaOverrides(mediaMap, altMap, cfg.textOverrides || {});

        // 10. Render Active Advertisements for Current Page & Device
        renderLiveAdvertisements(data.ads || []);
      } catch (err) {
        console.error("CMS Live Sync error:", err);
      }
    }

    function applyLiveMediaOverrides(mediaMap, altMap, textOverrides) {
      if (!mediaMap) return;
      document.querySelectorAll("img, video, source").forEach((el) => {
        const rawSrc = (el.getAttribute("src") || "").split("?")[0];
        if (!rawSrc) return;
        if (mediaMap[rawSrc] && el.getAttribute("src") !== mediaMap[rawSrc]) {
          el.setAttribute("src", mediaMap[rawSrc]);
        }
        if (altMap && altMap[rawSrc] && el.tagName === "IMG") {
          el.setAttribute("alt", altMap[rawSrc]);
        }
      });

      const entries = Object.entries(textOverrides || {});
      if (entries.length > 0 && document.body) {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
          const ptag = node.parentNode && node.parentNode.nodeName;
          if (ptag === "SCRIPT" || ptag === "STYLE") continue;
          let v = node.nodeValue;
          if (!v) continue;
          entries.forEach(([oldTxt, newTxt]) => {
            if (oldTxt && v.includes(oldTxt)) {
              v = v.split(oldTxt).join(newTxt);
            }
          });
          if (v !== node.nodeValue) node.nodeValue = v;
        }
      }
    }

    function renderLiveAdvertisements(ads) {
      if (!Array.isArray(ads) || ads.length === 0) return;
      const path = window.location.pathname || "/";
      const isHome = path === "/" || path === "/index.html";
      const isCatalog = path.includes("eyeglasses") || path.includes("sunglasses") || path.includes("contact-lenses");
      const isOffers = path.includes("cart") || path.includes("offers");
      const isMobile = window.innerWidth < 768;
      const currentDevice = isMobile ? "Mobile" : "Desktop";

      const matchingAds = ads.filter((ad) => {
        if (ad.target_devices && ad.target_devices !== "all" && ad.target_devices !== currentDevice) return false;
        if (ad.target_pages === "home" && !isHome) return false;
        if (ad.target_pages === "catalog" && !isCatalog) return false;
        if (ad.target_pages === "offers" && !isOffers) return false;
        return true;
      });

      if (matchingAds.length === 0) return;

      // Remove any old inline/banner ad slots if present
      document.querySelectorAll("[id^='lk-live-ad-']").forEach((el) => el.remove());

      // Pick the primary active ad to display in the centered square box
      const ad = matchingAds[0];
      const slotId = `lk-live-ad-square-modal`;
      if (document.getElementById(slotId)) return;

      const isVideo = (ad.creative_type === "video") || (ad.creative_url && ad.creative_url.toLowerCase().endsWith(".mp4"));

      const overlay = document.createElement("div");
      overlay.id = slotId;
      overlay.style.cssText = "position:fixed;inset:0;z-index:9990;background:rgba(4,20,15,0.62);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:20px;animation:lkFadeIn 0.22s ease;";
      overlay.innerHTML = `
        <div style="position:relative;width:420px;height:420px;max-width:92vw;max-height:92vw;aspect-ratio:1/1;border-radius:18px;overflow:hidden;background:#072A20;border:2.5px solid #F5B700;box-shadow:0 28px 70px rgba(0,0,0,0.65);display:flex;flex-direction:column;justify-content:flex-end;">
          <!-- Ad Image or Video filling the Square Box -->
          ${isVideo
          ? `<video src="${ad.creative_url}" autoplay muted loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;cursor:pointer;" onclick="window.LK.trackAdEvent(${ad.id},'click','${ad.destination_url}')"></video>`
          : `<img src="${ad.creative_url}" alt="${ad.headline}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;cursor:pointer;" onclick="window.LK.trackAdEvent(${ad.id},'click','${ad.destination_url}')" />`
        }

          <!-- Upper-Right Corner Cross (Close) Button -->
          <button
            type="button"
            id="lk-square-ad-close"
            aria-label="Close Advertisement"
            title="Close Advertisement"
            style="position:absolute;top:12px;right:12px;z-index:10;width:36px;height:36px;border-radius:50%;border:2px solid #F5B700;background:rgba(6,38,28,0.92);color:#ffffff;font-size:20px;font-weight:800;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.45);transition:transform 0.15s ease,background 0.15s ease;"
            onmouseover="this.style.transform='scale(1.1)';this.style.background='#D9262A';"
            onmouseout="this.style.transform='scale(1)';this.style.background='rgba(6,38,28,0.92)';"
          >&times;</button>

          <!-- Sponsored Pill at Upper-Left -->
          <div style="position:absolute;top:14px;left:14px;z-index:5;background:rgba(6,38,28,0.88);border:1px solid rgba(245,183,0,0.6);color:#F5B700;font-size:10.5px;font-weight:800;padding:4px 10px;border-radius:999px;text-transform:uppercase;letter-spacing:0.5px;">
            📢 ${ad.advertiser_name || 'Sponsored'}
          </div>

          <!-- Bottom Content Overlay inside the Square Box -->
          <div style="position:relative;z-index:5;padding:22px 20px 18px;background:linear-gradient(180deg,rgba(6,38,28,0) 0%,rgba(6,38,28,0.88) 38%,rgba(6,38,28,0.98) 100%);text-align:center;color:#FAF4E4;">
            <h3 style="margin:0 0 6px 0;font-size:18px;font-weight:800;color:#ffffff;line-height:1.25;">${ad.headline}</h3>
            ${ad.subtext ? `<p style="margin:0 0 12px 0;font-size:12.5px;color:#d1fae5;line-height:1.35;">${ad.subtext}</p>` : ''}
            <button
              type="button"
              onclick="window.LK.trackAdEvent(${ad.id},'click','${ad.destination_url}')"
              style="background:linear-gradient(90deg,#F5B700 0%,#ffd54f 100%);color:#06261C;border:none;padding:10px 22px;border-radius:999px;font-weight:800;font-size:13.5px;cursor:pointer;box-shadow:0 6px 16px rgba(245,183,0,0.35);"
            >${ad.cta_text || 'Shop Offer →'}</button>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);
      window.LK.trackAdEvent(ad.id, "impression");

      // Clicking the cross button or backdrop removes the ad from the website immediately
      const closeBtn = document.getElementById("lk-square-ad-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          overlay.remove();
        });
      }
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
          overlay.remove();
        }
      });
    }

    syncLiveCmsAndAds();
    setInterval(() => {
      if (window._LK_CMS_MEDIA_MAP) {
        applyLiveMediaOverrides(window._LK_CMS_MEDIA_MAP, window._LK_CMS_ALT_MAP, (window._LK_CMS_CONFIG && window._LK_CMS_CONFIG.textOverrides) || {});
      }
    }, 1000);
  });
})();
