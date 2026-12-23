(function () {
  "use strict";

  let _state = {
    banner: null,
    policies: [],
    inventory: [],
    analytics: null,
    records: [],
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function authHeaders() {
    const token = localStorage.getItem("ar_admin_token") || "";
    return {
      "Content-Type": "application/json",
      Authorization: token ? "Bearer " + token : "",
      "X-Admin-Token": token,
    };
  }

  async function apiGet(url) {
    const r = await fetch(url, { headers: authHeaders(), cache: "no-store" });
    return r.json();
  }

  async function apiPost(url, payload) {
    const r = await fetch(url, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    return r.json();
  }

  function showMsg(id, msg, ok) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.style.color = ok ? "#166534" : "#b91c1c";
    el.style.fontWeight = "700";
    setTimeout(() => {
      if (el.textContent === msg) el.textContent = "";
    }, 4500);
  }

  function activateTab(tabId) {
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.style.display = p.id === tabId ? "block" : "none";
      p.classList.toggle("active", p.id === tabId);
    });
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
    });
  }

  function renderAnalytics() {
    const a = _state.analytics || {
      total_visitors: 0,
      accept_all_count: 0,
      reject_optional_count: 0,
      customized_count: 0,
      necessary_only_count: 0,
      distribution: { accept_all_pct: 0, reject_optional_pct: 0, customized_pct: 0, necessary_only_pct: 0 },
    };
    const d = a.distribution || {};
    const el = document.getElementById("apv-analytics-box");
    if (!el) return;
    el.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:16px;">
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;">
          <div style="font-size:12px;color:#6b7280;font-weight:700;">Total Visitors</div>
          <div style="font-size:26px;font-weight:800;color:#111;">${a.total_visitors}</div>
        </div>
        <div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:14px;">
          <div style="font-size:12px;color:#c2410c;font-weight:700;">Accept All</div>
          <div style="font-size:26px;font-weight:800;color:#ea580c;">${a.accept_all_count} <span style="font-size:13px;">(${d.accept_all_pct || 0}%)</span></div>
        </div>
        <div style="background:#f3f4f6;border:1px solid #d1d5db;border-radius:10px;padding:14px;">
          <div style="font-size:12px;color:#374151;font-weight:700;">Reject Optional</div>
          <div style="font-size:26px;font-weight:800;color:#111;">${a.reject_optional_count} <span style="font-size:13px;">(${d.reject_optional_pct || 0}%)</span></div>
        </div>
        <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:14px;">
          <div style="font-size:12px;color:#1d4ed8;font-weight:700;">Customized</div>
          <div style="font-size:26px;font-weight:800;color:#1e40af;">${a.customized_count} <span style="font-size:13px;">(${d.customized_pct || 0}%)</span></div>
        </div>
        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:14px;">
          <div style="font-size:12px;color:#166534;font-weight:700;">Necessary Only</div>
          <div style="font-size:26px;font-weight:800;color:#15803d;">${a.necessary_only_count} <span style="font-size:13px;">(${d.necessary_only_pct || 0}%)</span></div>
        </div>
      </div>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;">
        <div style="font-size:13px;font-weight:800;margin-bottom:8px;">Consent Distribution</div>
        <div style="display:flex;height:18px;border-radius:999px;overflow:hidden;background:#e5e7eb;">
          <div style="width:${d.accept_all_pct || 0}%;background:#ff6b00;" title="Accept All"></div>
          <div style="width:${d.customized_pct || 0}%;background:#2563eb;" title="Customized"></div>
          <div style="width:${d.reject_optional_pct || 0}%;background:#111111;" title="Reject Optional"></div>
        </div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;font-size:12px;margin-top:8px;color:#374151;">
          <span>● <strong style="color:#ff6b00;">Accept All</strong> (${d.accept_all_pct || 0}%)</span>
          <span>● <strong style="color:#2563eb;">Customized</strong> (${d.customized_pct || 0}%)</span>
          <span>● <strong style="color:#111111;">Reject Optional</strong> (${d.reject_optional_pct || 0}%)</span>
        </div>
      </div>
    `;
  }

  function renderBannerForm() {
    const b = _state.banner || {};
    const form = document.getElementById("apv-banner-form");
    if (!form) return;
    form.querySelector("[name=enabled]").checked = b.enabled !== false;
    form.querySelector("[name=policy_version]").value = b.policy_version || "1.0";
    form.querySelector("[name=heading]").value = b.heading || "";
    form.querySelector("[name=description]").value = b.description || "";
    form.querySelector("[name=accept_all_label]").value = b.accept_all_label || "ACCEPT ALL";
    form.querySelector("[name=reject_optional_label]").value = b.reject_optional_label || "REJECT OPTIONAL COOKIES";
    form.querySelector("[name=customize_label]").value = b.customize_label || "CUSTOMIZE COOKIES";
    form.querySelector("[name=save_preferences_label]").value = b.save_preferences_label || "Save My Preferences";

    const catsWrap = document.getElementById("apv-cats-editor");
    if (catsWrap) {
      catsWrap.innerHTML = (b.categories || [])
        .map(
          (cat) => `
            <div data-cat-key="${esc(cat.key)}" style="border:1px solid #e5e7eb;border-radius:10px;padding:12px;background:#fafafa;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="font-size:13px;">${esc(cat.key.toUpperCase())}</strong>
                ${cat.key === "necessary" ? '<span style="font-size:11px;color:#166534;font-weight:700;">Always Active (Locked)</span>' : '<span style="font-size:11px;color:#6b7280;">Optional (Never Pre-Selected)</span>'}
              </div>
              <input class="form-control apv-cat-title" value="${esc(cat.title)}" placeholder="Category title" style="margin-bottom:6px;" />
              <input class="form-control apv-cat-purpose" value="${esc(cat.purpose)}" placeholder="Purpose description" style="margin-bottom:6px;" />
              <textarea class="form-control apv-cat-examples" rows="2" placeholder="One example per line">${esc((cat.examples || []).join("\n"))}</textarea>
            </div>`
        )
        .join("");
    }
  }

  function renderPolicyEditor() {
    const sel = document.getElementById("apv-policy-select");
    if (!sel) return;
    const slug = sel.value || "privacy-policy";
    const p = (_state.policies || []).find((x) => x.slug === slug);
    if (!p) return;
    document.getElementById("apv-policy-title").value = p.title || "";
    document.getElementById("apv-policy-version").value = p.version || "1.0";
    document.getElementById("apv-policy-date").value = p.effective_date || "";
    document.getElementById("apv-policy-html").value = p.draft_html || p.content_html || "";
    const statusEl = document.getElementById("apv-policy-status");
    if (statusEl) statusEl.textContent = "Status: " + String(p.status || "published").toUpperCase() + " · Updated: " + (p.updated_at || "");
  }

  function renderInventory() {
    const tbody = document.getElementById("apv-inventory-body");
    if (!tbody) return;
    const inv = _state.inventory || [];
    if (!inv.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="padding:12px;color:#6b7280;">No inventory entries.</td></tr>';
      return;
    }
    tbody.innerHTML = inv
      .map(
        (it) => `
          <tr>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><strong>${esc(it.name)}</strong><br><small style="color:#6b7280;">${esc(it.technology)} · ${esc(it.provider)}</small></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(it.category)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(it.purpose)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(it.duration)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(it.consent_required)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <button type="button" class="btn btn-outline btn-sm" onclick="window._apvDeleteInv(${it.id})">Delete</button>
            </td>
          </tr>`
      )
      .join("");
  }

  function renderRecords() {
    const tbody = document.getElementById("apv-records-body");
    if (!tbody) return;
    const recs = _state.records || [];
    if (!recs.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="padding:12px;color:#6b7280;">No consent records recorded yet.</td></tr>';
      return;
    }
    tbody.innerHTML = recs
      .map((r) => {
        const cats = [
          r.necessary ? "Necessary" : "",
          r.functional ? "Functional" : "",
          r.analytics ? "Analytics" : "",
          r.marketing ? "Marketing" : "",
        ].filter(Boolean).join(", ");
        return `
          <tr>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><code>${esc(r.consent_id)}</code></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><code>${esc(r.visitor_id)}</code></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(cats)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><strong>${esc(r.action)}</strong></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">v${esc(r.policy_version)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(r.consented_at)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(r.withdrawn_at || "—")}</td>
          </tr>`;
      })
      .join("");
  }

  async function loadAll() {
    try {
      const ov = await apiGet("/api/admin/privacy/overview");
      if (ov && ov.ok) {
        _state.banner = ov.banner;
        _state.policies = ov.policies || [];
        _state.inventory = ov.inventory || [];
        _state.analytics = ov.analytics;
        renderAnalytics();
        renderBannerForm();
        renderPolicyEditor();
        renderInventory();
      }
      const rec = await apiGet("/api/admin/privacy/records?limit=100");
      if (rec && rec.ok) {
        _state.records = rec.records || [];
        renderRecords();
      }
    } catch (e) {
      console.warn("Privacy admin load failed:", e);
    }
  }

  window._apvDeleteInv = async function (id) {
    if (!confirm("Delete this cookie inventory item?")) return;
    const res = await apiPost("/api/admin/privacy/inventory", { action: "delete", id });
    if (res && res.ok) {
      _state.inventory = res.inventory || [];
      renderInventory();
      showMsg("apv-inv-msg", "Inventory item deleted.", true);
    }
  };

  function initAdminPrivacy() {
    const sidebarNav = document.querySelector(".sidebar-nav") || document.querySelector("aside nav");
    const mainContent = document.querySelector(".main-content") || document.querySelector("main");
    if (!sidebarNav || !mainContent || document.getElementById("tab-arv-privacy")) return;

    const navBtn = document.createElement("button");
    navBtn.className = "nav-btn";
    navBtn.setAttribute("data-tab", "tab-arv-privacy");
    navBtn.innerHTML = `<span class="nav-icon">🍪</span><span class="nav-label">Privacy &amp; Cookie Management</span>`;
    sidebarNav.appendChild(navBtn);

    const sec = document.createElement("section");
    sec.id = "tab-arv-privacy";
    sec.className = "tab-panel";
    sec.style.display = "none";
    sec.innerHTML = `
      <div style="padding:20px;max-width:1280px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0 0 4px;">Privacy &amp; Cookie Management</h2>
            <p style="margin:0;color:#666;font-size:13px;">Manage the Cookie Consent popup, Privacy Policy, Cookie Policy, actual cookie inventory, aggregate consent analytics, and consent audit records.</p>
          </div>
          <div style="display:flex;gap:8px;">
            <a href="/privacy-policy" target="_blank" class="btn btn-outline btn-sm">Preview Privacy Policy ↗</a>
            <a href="/cookie-policy" target="_blank" class="btn btn-outline btn-sm">Preview Cookie Policy ↗</a>
            <button type="button" class="btn btn-outline btn-sm" id="apv-refresh-btn">↻ Refresh</button>
          </div>
        </div>

        <h3 style="margin:0 0 10px;font-size:16px;">Consent Analytics (Aggregate &amp; Privacy-Respecting)</h3>
        <div id="apv-analytics-box" style="margin-bottom:22px;"></div>

        <!-- A. Cookie Banner Settings -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;margin-bottom:22px;">
          <h3 style="margin:0 0 12px;font-size:16px;">A. Cookie Banner Settings</h3>
          <form id="apv-banner-form" style="display:flex;flex-direction:column;gap:10px;">
            <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;">
              <input type="checkbox" name="enabled" /> Enable Cookie Consent Popup on Storefront
            </label>
            <div style="display:grid;grid-template-columns:1fr 2fr;gap:10px;">
              <div>
                <label style="font-size:12px;font-weight:700;">Policy Version</label>
                <input name="policy_version" class="form-control" placeholder="1.0" />
              </div>
              <div>
                <label style="font-size:12px;font-weight:700;">Popup Heading</label>
                <input name="heading" class="form-control" />
              </div>
            </div>
            <div>
              <label style="font-size:12px;font-weight:700;">Popup Description</label>
              <textarea name="description" class="form-control" rows="2"></textarea>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">
              <div>
                <label style="font-size:12px;font-weight:700;">Accept All Button</label>
                <input name="accept_all_label" class="form-control" />
              </div>
              <div>
                <label style="font-size:12px;font-weight:700;">Reject Optional Button</label>
                <input name="reject_optional_label" class="form-control" />
              </div>
              <div>
                <label style="font-size:12px;font-weight:700;">Customize Button</label>
                <input name="customize_label" class="form-control" />
              </div>
              <div>
                <label style="font-size:12px;font-weight:700;">Save Preferences Button</label>
                <input name="save_preferences_label" class="form-control" />
              </div>
            </div>
            <div id="apv-cats-editor" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-top:6px;"></div>
            <div style="display:flex;gap:10px;align-items:center;margin-top:8px;">
              <button type="submit" class="btn btn-gold">Publish Banner Settings</button>
              <button type="button" class="btn btn-outline btn-sm" id="apv-preview-popup-btn">Preview Popup</button>
              <span id="apv-banner-msg" style="font-size:13px;"></span>
            </div>
          </form>
        </div>

        <!-- B & C. Privacy Policy & Cookie Policy Management -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;margin-bottom:22px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <h3 style="margin:0;font-size:16px;">B. Privacy Policy &amp; Cookie Policy Management</h3>
            <span id="apv-policy-status" style="font-size:12px;color:#4b5563;font-weight:700;"></span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 140px 160px;gap:10px;margin-bottom:10px;">
            <select id="apv-policy-select" class="form-control">
              <option value="privacy-policy">Privacy Policy (/privacy-policy)</option>
              <option value="cookie-policy">Cookie Policy (/cookie-policy)</option>
              <option value="terms-and-conditions">Terms &amp; Conditions (/terms-and-conditions)</option>
              <option value="disclaimer">Disclaimer (/disclaimer)</option>
              <option value="return-refund-policy">Return &amp; Refund Policy (/return-refund-policy)</option>
              <option value="shipping-policy">Shipping Policy (/shipping-policy)</option>
              <option value="contact-us">Contact Us (/contact-us)</option>
            </select>
            <input id="apv-policy-title" class="form-control" placeholder="Page Title" />
            <input id="apv-policy-version" class="form-control" placeholder="Version (1.0)" />
            <input id="apv-policy-date" type="date" class="form-control" />
          </div>
          <textarea id="apv-policy-html" class="form-control" rows="12" style="font-family:monospace;font-size:12.5px;"></textarea>
          <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="apv-policy-draft-btn">Save Draft</button>
            <button type="button" class="btn btn-outline" id="apv-policy-preview-btn">Preview</button>
            <button type="button" class="btn btn-gold" id="apv-policy-publish-btn">Publish Policy</button>
            <span id="apv-policy-msg" style="font-size:13px;"></span>
          </div>
        </div>

        <!-- Cookie Inventory -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;margin-bottom:22px;">
          <h3 style="margin:0 0 12px;font-size:16px;">C. Actual Cookie &amp; Storage Inventory</h3>
          <form id="apv-inv-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px;">
            <input name="name" placeholder="Cookie/Storage Name" required class="form-control" />
            <select name="category" class="form-control">
              <option value="necessary">Strictly Necessary</option>
              <option value="functional">Functional</option>
              <option value="analytics">Analytics</option>
              <option value="marketing">Marketing</option>
            </select>
            <input name="provider" placeholder="Provider (First-Party / etc.)" class="form-control" />
            <input name="technology" placeholder="Technology (localStorage / etc.)" class="form-control" />
            <input name="duration" placeholder="Duration" class="form-control" />
            <input name="purpose" placeholder="Purpose" required class="form-control" />
            <button type="submit" class="btn btn-gold">+ Add Item</button>
          </form>
          <span id="apv-inv-msg" style="font-size:12.5px;"></span>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
              <thead>
                <tr style="background:#f9fafb;">
                  <th style="padding:8px;">Technology</th>
                  <th style="padding:8px;">Category</th>
                  <th style="padding:8px;">Purpose</th>
                  <th style="padding:8px;">Duration</th>
                  <th style="padding:8px;">Consent</th>
                  <th style="padding:8px;">Action</th>
                </tr>
              </thead>
              <tbody id="apv-inventory-body"></tbody>
            </table>
          </div>
        </div>

        <!-- D. Consent Records -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;">
          <h3 style="margin:0 0 12px;font-size:16px;">D. Consent Records Audit Log</h3>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
              <thead>
                <tr style="background:#f9fafb;">
                  <th style="padding:8px;">Consent ID</th>
                  <th style="padding:8px;">Visitor ID</th>
                  <th style="padding:8px;">Categories</th>
                  <th style="padding:8px;">Action</th>
                  <th style="padding:8px;">Version</th>
                  <th style="padding:8px;">Consented At</th>
                  <th style="padding:8px;">Withdrawn At</th>
                </tr>
              </thead>
              <tbody id="apv-records-body"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    mainContent.appendChild(sec);

    navBtn.addEventListener("click", () => {
      activateTab("tab-arv-privacy");
      loadAll();
    });

    document.getElementById("apv-refresh-btn").onclick = loadAll;
    document.getElementById("apv-policy-select").onchange = renderPolicyEditor;

    document.getElementById("apv-preview-popup-btn").onclick = () => {
      const form = document.getElementById("apv-banner-form");
      const w = window.open("", "_blank", "width=760,height=640");
      if (!w) return;
      w.document.write(
        `<!doctype html><html><head><title>Cookie Popup Preview</title><link rel="stylesheet" href="/public/css/privacy_consent.css?v=1"></head><body style="margin:0;">
         <div class="arv-cc-backdrop"><div class="arv-cc-modal">
           <div class="arv-cc-header"><div class="arv-cc-brand"><img src="/public/images/ar-vision-logo.png" class="arv-cc-logo"/><div class="arv-cc-brand-name">AR VISION Eye Care</div><span class="arv-cc-version-pill">Policy v${esc(form.policy_version.value)}</span></div></div>
           <div class="arv-cc-body"><h2 class="arv-cc-title">${esc(form.heading.value)}</h2><p class="arv-cc-desc">${esc(form.description.value)}</p>
             <div class="arv-cc-links"><a href="/privacy-policy">Privacy Policy</a><a href="/cookie-policy">Cookie Policy</a><a href="#">Learn More</a></div></div>
           <div class="arv-cc-actions">
             <button class="arv-cc-btn arv-cc-btn-accept">${esc(form.accept_all_label.value)}</button>
             <button class="arv-cc-btn arv-cc-btn-reject">${esc(form.reject_optional_label.value)}</button>
             <button class="arv-cc-btn arv-cc-btn-outline">${esc(form.customize_label.value)}</button>
           </div></div></div></body></html>`
      );
      w.document.close();
    };

    document.getElementById("apv-banner-form").onsubmit = async (e) => {
      e.preventDefault();
      const form = e.target;
      const categories = [];
      document.querySelectorAll("#apv-cats-editor > [data-cat-key]").forEach((card) => {
        categories.push({
          key: card.getAttribute("data-cat-key"),
          title: card.querySelector(".apv-cat-title").value.trim(),
          purpose: card.querySelector(".apv-cat-purpose").value.trim(),
          examples: card.querySelector(".apv-cat-examples").value,
        });
      });
      const res = await apiPost("/api/admin/privacy/banner", {
        enabled: form.enabled.checked,
        policy_version: form.policy_version.value.trim(),
        heading: form.heading.value.trim(),
        description: form.description.value.trim(),
        accept_all_label: form.accept_all_label.value.trim(),
        reject_optional_label: form.reject_optional_label.value.trim(),
        customize_label: form.customize_label.value.trim(),
        save_preferences_label: form.save_preferences_label.value.trim(),
        categories,
      });
      if (res && res.ok) {
        _state.banner = res.banner;
        showMsg("apv-banner-msg", "Cookie banner settings published!", true);
      } else {
        showMsg("apv-banner-msg", (res && res.error) || "Failed to save.", false);
      }
    };

    async function submitPolicy(mode) {
      const slug = document.getElementById("apv-policy-select").value;
      const res = await apiPost("/api/admin/privacy/policy", {
        slug,
        mode,
        title: document.getElementById("apv-policy-title").value.trim(),
        version: document.getElementById("apv-policy-version").value.trim(),
        effective_date: document.getElementById("apv-policy-date").value,
        content_html: document.getElementById("apv-policy-html").value,
      });
      if (res && res.ok) {
        showMsg("apv-policy-msg", mode === "publish" ? "Policy published!" : "Draft saved!", true);
        loadAll();
      } else {
        showMsg("apv-policy-msg", (res && res.error) || "Failed to save policy.", false);
      }
    }
    document.getElementById("apv-policy-draft-btn").onclick = () => submitPolicy("draft");
    document.getElementById("apv-policy-publish-btn").onclick = () => submitPolicy("publish");
    document.getElementById("apv-policy-preview-btn").onclick = () => {
      const title = document.getElementById("apv-policy-title").value;
      const html = document.getElementById("apv-policy-html").value;
      const w = window.open("", "_blank", "width=920,height=720");
      if (!w) return;
      w.document.write(`<!doctype html><html><head><title>Preview: ${esc(title)}</title><link rel="stylesheet" href="/public/css/privacy_consent.css?v=1"></head><body class="arv-policy-shell"><main class="arv-policy-card"><h1>${esc(title)}</h1><div class="arv-policy-content">${html}</div></main></body></html>`);
      w.document.close();
    };

    document.getElementById("apv-inv-form").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const res = await apiPost("/api/admin/privacy/inventory", {
        action: "save",
        name: f.name.value.trim(),
        category: f.category.value,
        provider: f.provider.value.trim(),
        technology: f.technology.value.trim(),
        duration: f.duration.value.trim(),
        purpose: f.purpose.value.trim(),
      });
      if (res && res.ok) {
        _state.inventory = res.inventory || [];
        renderInventory();
        f.reset();
        showMsg("apv-inv-msg", "Inventory item added.", true);
      } else {
        showMsg("apv-inv-msg", (res && res.error) || "Failed to add item.", false);
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdminPrivacy);
  } else {
    initAdminPrivacy();
  }
})();
