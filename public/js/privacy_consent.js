(function () {
  "use strict";

  const CONSENT_STORAGE_KEY = "ar_vision_consent";
  const VISITOR_STORAGE_KEY = "ar_vision_visitor_id";
  const SESSION_STORAGE_KEY = "ar_vision_session_id";
  const MEMBERSHIP_STORAGE_KEY = "ar_vision_membership";
  const OPTIONAL_TRACKER_ID = "arv-cloudflare-beacon";

  let _config = {
    enabled: true,
    policy_version: "1.0",
    heading: "Your Privacy Matters to Us",
    description:
      "We use cookies and similar technologies to improve your browsing experience, personalize content, analyze website traffic and provide relevant services. You can choose which cookies you allow.",
    accept_all_label: "ACCEPT ALL",
    reject_optional_label: "REJECT OPTIONAL COOKIES",
    customize_label: "CUSTOMIZE COOKIES",
    save_preferences_label: "Save My Preferences",
    categories: [
      {
        key: "necessary",
        title: "Strictly Necessary Cookies",
        purpose: "Required for essential website functionality.",
        examples: [
          "Login sessions",
          "Shopping cart",
          "Security",
          "Checkout functionality",
          "Authentication",
        ],
        locked: true,
        default_enabled: true,
      },
      {
        key: "functional",
        title: "Functional Cookies",
        purpose: "Remember customer preferences.",
        examples: ["Preferred language", "Saved website preferences", "Location preferences, where applicable"],
        locked: false,
        default_enabled: false,
      },
      {
        key: "analytics",
        title: "Analytics Cookies",
        purpose: "Understand website usage and improve performance.",
        examples: ["Page visits", "Website navigation", "Product browsing statistics", "Traffic analytics"],
        locked: false,
        default_enabled: false,
      },
      {
        key: "marketing",
        title: "Marketing Cookies",
        purpose: "Support advertising and promotional personalization.",
        examples: ["Relevant product advertisements", "Promotional campaign measurement", "Advertising performance tracking"],
        locked: false,
        default_enabled: false,
      },
    ],
  };

  let _backdropEl = null;
  let _modalView = "summary"; // summary | customize

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeParse(str) {
    try {
      return JSON.parse(str);
    } catch {
      return null;
    }
  }

  function getSavedConsent() {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const obj = safeParse(raw);
    if (!obj || typeof obj !== "object" || !obj.categories) return null;
    return obj;
  }

  function getOrCreateVisitorId() {
    let vid = localStorage.getItem(VISITOR_STORAGE_KEY);
    if (!vid) {
      vid = "arv_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);
      try {
        localStorage.setItem(VISITOR_STORAGE_KEY, vid);
      } catch {}
    }
    return vid;
  }

  function hasConsent(category) {
    if (category === "necessary") return true;
    const saved = getSavedConsent();
    if (!saved) return false;
    if (String(saved.policy_version || "") !== String(_config.policy_version || "1.0")) {
      return false;
    }
    return Boolean(saved.categories && saved.categories[category]);
  }

  function cleanupOptionalStorage(categories) {
    if (!categories.functional) {
      try {
        localStorage.removeItem(MEMBERSHIP_STORAGE_KEY);
      } catch {}
    }
    if (!categories.analytics) {
      try {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } catch {}
      const beacon = document.getElementById(OPTIONAL_TRACKER_ID);
      if (beacon) beacon.remove();
    }
  }

  function applyConsentState(consentObj) {
    const cats = (consentObj && consentObj.categories) || {
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    };

    cleanupOptionalStorage(cats);

    // Consent-aware optional tracking event for listeners
    try {
      window.dispatchEvent(
        new CustomEvent("arv:consent-updated", {
          detail: { categories: cats, policy_version: _config.policy_version, consent: consentObj },
        })
      );
    } catch {}

    // If analytics consent is granted, allow optional Cloudflare beacon ONLY if explicitly configured
    if (cats.analytics && window._arvDeferredAnalyticsScripts) {
      window._arvDeferredAnalyticsScripts.forEach((fn) => {
        try {
          fn();
        } catch {}
      });
      window._arvDeferredAnalyticsScripts = [];
    }
  }

  async function saveConsent(action, categories) {
    const normalized = {
      necessary: true,
      functional: action === "accept_all" ? true : action === "reject_optional" || action === "withdraw" ? false : Boolean(categories.functional),
      analytics: action === "accept_all" ? true : action === "reject_optional" || action === "withdraw" ? false : Boolean(categories.analytics),
      marketing: action === "accept_all" ? true : action === "reject_optional" || action === "withdraw" ? false : Boolean(categories.marketing),
    };

    const visitorId = getOrCreateVisitorId();
    let userId = null;
    try {
      const u = safeParse(localStorage.getItem("ar_vision_user") || "null");
      if (u && u.id) userId = u.id;
    } catch {}

    const localRecord = {
      consent_id: (getSavedConsent() || {}).consent_id || "",
      visitor_id: visitorId,
      action,
      categories: normalized,
      policy_version: String(_config.policy_version || "1.0"),
      consented_at: new Date().toISOString(),
      withdrawn_at: action === "withdraw" ? new Date().toISOString() : "",
    };

    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(localRecord));
    } catch {}

    // Apply immediately so optional tracking stops or activates right away
    applyConsentState(localRecord);
    closeModal();

    // Persist consent record on backend
    try {
      const res = await fetch("/api/public/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitor_id: visitorId,
          user_id: userId,
          action,
          categories: normalized,
          policy_version: localRecord.policy_version,
        }),
      });
      const data = await res.json();
      if (data && data.ok && data.consent) {
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(data.consent));
      }
    } catch {}
  }

  function ensureModal() {
    if (_backdropEl) return _backdropEl;
    _backdropEl = document.createElement("div");
    _backdropEl.id = "arv-cc-backdrop";
    _backdropEl.className = "arv-cc-backdrop";
    _backdropEl.setAttribute("role", "dialog");
    _backdropEl.setAttribute("aria-modal", "true");
    _backdropEl.setAttribute("aria-labelledby", "arv-cc-heading");
    _backdropEl.hidden = true;
    document.body.appendChild(_backdropEl);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && _backdropEl && !_backdropEl.hidden) {
        const saved = getSavedConsent();
        if (saved && String(saved.policy_version) === String(_config.policy_version)) {
          closeModal();
        }
      }
    });
    return _backdropEl;
  }

  function renderModal() {
    const el = ensureModal();
    const saved = getSavedConsent();
    const versionMatches = saved && String(saved.policy_version || "") === String(_config.policy_version || "1.0");

    if (_modalView === "summary") {
      el.innerHTML = `
        <div class="arv-cc-modal">
          <div class="arv-cc-header">
            <div class="arv-cc-brand">
              <img src="/public/images/ar-vision-logo.png" alt="AR VISION Eye Care" class="arv-cc-logo" />
              <div>
                <div class="arv-cc-brand-name">AR VISION Eye Care</div>
                <span class="arv-cc-version-pill">Policy v${esc(_config.policy_version)}</span>
              </div>
            </div>
            ${
              versionMatches
                ? '<button type="button" class="arv-cc-close" id="arv-cc-close-btn" aria-label="Close cookie preferences">&times;</button>'
                : ""
            }
          </div>
          <div class="arv-cc-body">
            <h2 class="arv-cc-title" id="arv-cc-heading">${esc(_config.heading)}</h2>
            <p class="arv-cc-desc">${esc(_config.description)}</p>
            <div class="arv-cc-links">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/cookie-policy">Cookie Policy</a>
              <button type="button" id="arv-cc-learn-more">Learn More</button>
            </div>
          </div>
          <div class="arv-cc-actions">
            <button type="button" class="arv-cc-btn arv-cc-btn-accept" id="arv-cc-accept">${esc(_config.accept_all_label)}</button>
            <button type="button" class="arv-cc-btn arv-cc-btn-reject" id="arv-cc-reject">${esc(_config.reject_optional_label)}</button>
            <button type="button" class="arv-cc-btn arv-cc-btn-outline" id="arv-cc-customize">${esc(_config.customize_label)}</button>
          </div>
        </div>
      `;
      const closeBtn = el.querySelector("#arv-cc-close-btn");
      if (closeBtn) closeBtn.onclick = closeModal;
      el.querySelector("#arv-cc-accept").onclick = () => saveConsent("accept_all");
      el.querySelector("#arv-cc-reject").onclick = () => saveConsent("reject_optional");
      el.querySelector("#arv-cc-customize").onclick = () => {
        _modalView = "customize";
        renderModal();
      };
      el.querySelector("#arv-cc-learn-more").onclick = () => {
        _modalView = "customize";
        renderModal();
      };
      return;
    }

    // Detailed Customization Panel (Optional toggles NEVER pre-selected when no matching consent exists)
    const cats = Array.isArray(_config.categories) ? _config.categories : [];
    const catHtml = cats
      .map((cat) => {
        const isLocked = Boolean(cat.locked || cat.key === "necessary");
        const checked = isLocked ? true : versionMatches ? Boolean(saved.categories && saved.categories[cat.key]) : false;
        const exList = (Array.isArray(cat.examples) ? cat.examples : [])
          .map((ex) => `<li>${esc(ex)}</li>`)
          .join("");
        return `
          <div class="arv-cc-cat-card">
            <div class="arv-cc-cat-head">
              <h3 class="arv-cc-cat-title">${esc(cat.title)}</h3>
              ${
                isLocked
                  ? '<span class="arv-cc-always-active">Always Active</span>'
                  : `<label class="arv-cc-switch" aria-label="Toggle ${esc(cat.title)}">
                       <input type="checkbox" data-arv-cat="${esc(cat.key)}" ${checked ? "checked" : ""} />
                       <span class="arv-cc-slider"></span>
                     </label>`
              }
            </div>
            <p class="arv-cc-cat-purpose">${esc(cat.purpose)}</p>
            ${exList ? `<ul class="arv-cc-cat-examples">${exList}</ul>` : ""}
          </div>
        `;
      })
      .join("");

    const savedMeta = saved
      ? `<div class="arv-cc-saved-meta">
           <span>Saved: <strong>${esc((saved.action || "").replace(/_/g, " "))}</strong> · v${esc(saved.policy_version || "")}${
             saved.consent_id ? ` · ID: <code>${esc(saved.consent_id)}</code>` : ""
           }</span>
           <button type="button" class="arv-cc-withdraw-btn" id="arv-cc-withdraw">Withdraw Consent</button>
         </div>`
      : "";

    el.innerHTML = `
      <div class="arv-cc-modal">
        <div class="arv-cc-header">
          <div class="arv-cc-brand">
            <img src="/public/images/ar-vision-logo.png" alt="AR VISION Eye Care" class="arv-cc-logo" />
            <div>
              <div class="arv-cc-brand-name">Customize Cookie Preferences</div>
              <span class="arv-cc-version-pill">Policy v${esc(_config.policy_version)}</span>
            </div>
          </div>
          <button type="button" class="arv-cc-close" id="arv-cc-close-btn" aria-label="Close cookie preferences">&times;</button>
        </div>
        <div class="arv-cc-body">
          <p class="arv-cc-desc" style="margin-bottom:12px;">
            Manage your cookie choices by category below. Optional cookies remain off until you enable them and save.
          </p>
          <div class="arv-cc-cats">${catHtml}</div>
          ${savedMeta}
          <div class="arv-cc-links" style="margin-top:14px;margin-bottom:0;">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/cookie-policy">Cookie Policy</a>
          </div>
        </div>
        <div class="arv-cc-actions">
          <button type="button" class="arv-cc-btn arv-cc-btn-outline" id="arv-cc-save">${esc(_config.save_preferences_label)}</button>
          <button type="button" class="arv-cc-btn arv-cc-btn-accept" id="arv-cc-accept">${esc(_config.accept_all_label)}</button>
          <button type="button" class="arv-cc-btn arv-cc-btn-reject" id="arv-cc-reject">${esc(_config.reject_optional_label)}</button>
        </div>
      </div>
    `;

    el.querySelector("#arv-cc-close-btn").onclick = () => {
      if (versionMatches) {
        closeModal();
      } else {
        _modalView = "summary";
        renderModal();
      }
    };
    el.querySelector("#arv-cc-accept").onclick = () => saveConsent("accept_all");
    el.querySelector("#arv-cc-reject").onclick = () => saveConsent("reject_optional");
    el.querySelector("#arv-cc-save").onclick = () => {
      const selected = { necessary: true, functional: false, analytics: false, marketing: false };
      el.querySelectorAll("input[data-arv-cat]").forEach((cb) => {
        selected[cb.getAttribute("data-arv-cat")] = cb.checked;
      });
      saveConsent("customize", selected);
    };
    const wd = el.querySelector("#arv-cc-withdraw");
    if (wd) wd.onclick = () => saveConsent("withdraw");
  }

  function openModal(view) {
    _modalView = view || "summary";
    renderModal();
    const el = ensureModal();
    el.hidden = false;
    const firstBtn = el.querySelector("button");
    if (firstBtn) {
      setTimeout(() => firstBtn.focus(), 40);
    }
  }

  function closeModal() {
    if (_backdropEl) _backdropEl.hidden = true;
  }

  function removeLegacyPrivacyBar() {
    const oldBar = document.getElementById("lk-privacy-bar");
    if (oldBar) oldBar.remove();
  }

  function mountFooterLegalStrip() {
    if (window.location.pathname.startsWith("/admin")) return;
    if (document.getElementById("arv-legal-footer-strip")) return;

    const strip = document.createElement("div");
    strip.id = "arv-legal-footer-strip";
    strip.className = "arv-legal-footer-strip";
    strip.innerHTML = `
      <div class="arv-legal-footer-inner">
        <div class="arv-legal-footer-links" aria-label="Privacy and legal links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/cookie-policy">Cookie Policy</a>
          <button type="button" id="arv-footer-cookie-settings">Cookie Settings</button>
          <a href="/terms-and-conditions">Terms &amp; Conditions</a>
          <a href="/return-refund-policy">Return and Refund Policy</a>
          <a href="/shipping-policy">Shipping Policy</a>
          <a href="/contact-us">Contact Us</a>
        </div>
        <div class="arv-legal-footer-copy">&copy; AR VISION Eye Care</div>
      </div>
    `;

    const existingFooter = document.querySelector("footer");
    if (existingFooter && existingFooter.parentNode) {
      // Wire existing footer LEGAL links so they open our real pages & Cookie Settings panel
      existingFooter.querySelectorAll("a, button").forEach((el) => {
        const label = (el.textContent || "").trim().toLowerCase();
        if (label === "cookie settings") {
          el.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openModal("customize");
          });
        } else if (label === "terms & conditions" && el.tagName === "A") {
          el.setAttribute("href", "/terms-and-conditions");
        } else if (label === "privacy policy" && el.tagName === "A") {
          el.setAttribute("href", "/privacy-policy");
        } else if (label === "disclaimer" && el.tagName === "A") {
          el.setAttribute("href", "/disclaimer");
        }
      });
      existingFooter.insertAdjacentElement("afterend", strip);
    } else {
      document.body.appendChild(strip);
    }
    const btn = strip.querySelector("#arv-footer-cookie-settings");
    if (btn) btn.onclick = () => openModal("customize");
  }

  // Expose public Consent API
  window.ARVConsent = {
    hasConsent,
    getSavedConsent,
    openSettings: () => openModal("customize"),
    openBanner: () => openModal("summary"),
    acceptAll: () => saveConsent("accept_all"),
    rejectOptional: () => saveConsent("reject_optional"),
    withdraw: () => saveConsent("withdraw"),
    runWhenConsented(category, fn) {
      if (hasConsent(category)) {
        try {
          fn();
        } catch {}
        return true;
      }
      if (category === "analytics") {
        window._arvDeferredAnalyticsScripts = window._arvDeferredAnalyticsScripts || [];
        window._arvDeferredAnalyticsScripts.push(fn);
      }
      return false;
    },
  };

  async function init() {
    if (window.location.pathname.startsWith("/admin")) return;

    removeLegacyPrivacyBar();
    mountFooterLegalStrip();
    setTimeout(removeLegacyPrivacyBar, 600);
    setTimeout(mountFooterLegalStrip, 900);

    try {
      const res = await fetch("/api/public/privacy-config", { cache: "no-store" });
      const data = await res.json();
      if (data && data.ok && data.banner) {
        _config = Object.assign({}, _config, data.banner);
      }
    } catch {}

    const saved = getSavedConsent();
    const versionMatches = saved && String(saved.policy_version || "") === String(_config.policy_version || "1.0");

    if (versionMatches) {
      applyConsentState(saved);
    } else {
      // Block optional tracking until consent is explicitly granted
      applyConsentState({
        categories: { necessary: true, functional: false, analytics: false, marketing: false },
      });
      if (_config.enabled !== false) {
        openModal("summary");
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
