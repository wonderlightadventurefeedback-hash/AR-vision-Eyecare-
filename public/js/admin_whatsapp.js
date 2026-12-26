(function () {
  "use strict";

  function authHeaders() {
    const t = localStorage.getItem("ar_admin_token") || "";
    return {
      "Content-Type": "application/json",
      Authorization: t ? "Bearer " + t : "",
      "X-Admin-Token": t,
    };
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function activateWaTab() {
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.style.display = p.id === "tab-whatsapp" ? "block" : "none";
      p.classList.toggle("active", p.id === "tab-whatsapp");
    });
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === "tab-whatsapp");
    });
    const titleEl = document.getElementById("topbar-title");
    if (titleEl) titleEl.textContent = "WhatsApp & Invoice Control";
    loadWaStatus();
  }

  async function loadWaStatus() {
    const statusBox = document.getElementById("wa-adm-live-status");
    const logsBody = document.getElementById("wa-adm-logs-body");
    if (statusBox) statusBox.textContent = "Checking OpenWA gateway...";
    try {
      const res = await fetch("/api/admin/whatsapp/status", { headers: authHeaders() });
      const data = await res.json();
      if (!data.ok) {
        if (statusBox) statusBox.innerHTML = `<span style="color:#dc2626;font-weight:700;">Error: ${esc(data.error || "Unauthorized")}</span>`;
        return;
      }
      const cfg = data.config || {};
      const enEl = document.getElementById("wa-adm-enabled");
      const urlEl = document.getElementById("wa-adm-url");
      const sidEl = document.getElementById("wa-adm-sid");
      const keyHint = document.getElementById("wa-adm-key-hint");
      if (enEl) enEl.checked = !!cfg.enabled;
      if (urlEl) urlEl.value = cfg.api_url || "";
      if (sidEl) sidEl.value = cfg.session_id || "";
      if (keyHint) keyHint.textContent = cfg.api_key_preview ? `Current key: ${cfg.api_key_preview}` : "No key configured";

      const gw = data.gateway || {};
      if (statusBox) {
        const isReady = gw.status === "ready";
        statusBox.innerHTML = `
          <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;background:${isReady ? "#DCFCE7" : "#FEE2E2"};color:${isReady ? "#166534" : "#991B1B"};">
            ${isReady ? "● CONNECTED (READY)" : "● " + esc(String(gw.status || "UNREACHABLE").toUpperCase())}
          </span>
          ${gw.phone ? `<span style="margin-left:10px;font-size:13px;color:#334155;">WhatsApp: <strong>+${esc(gw.phone)}</strong> (${esc(gw.name || "")})</span>` : ""}
          ${gw.error ? `<div style="margin-top:4px;font-size:12px;color:#dc2626;">${esc(gw.error)}</div>` : ""}
        `;
      }

      if (logsBody) {
        const logs = data.logs || [];
        logsBody.innerHTML = logs.length
          ? logs
              .map(
                (l) => `
              <tr>
                <td>#${esc(l.id)}</td>
                <td>+${esc(l.phone)}</td>
                <td><span style="font-weight:700;">${esc(l.event_type)}</span></td>
                <td><span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${l.status === "sent" ? "#DCFCE7" : "#FEF3C7"};color:${l.status === "sent" ? "#166534" : "#92400E"};">${esc(l.status)}</span></td>
                <td style="max-width:340px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(l.message)}">${esc(l.message)}</td>
                <td>${esc(l.created_at)}</td>
              </tr>`
              )
              .join("")
          : '<tr><td colspan="6" style="text-align:center;color:#64748b;padding:18px;">No WhatsApp messages logged yet.</td></tr>';
      }
    } catch (e) {
      if (statusBox) statusBox.textContent = "Failed to load WhatsApp status.";
    }
  }

  function mountWaAdminModule() {
    const nav = document.querySelector(".sidebar-nav");
    const main = document.querySelector(".main-content") || document.querySelector("main");
    if (!nav || !main || document.getElementById("tab-whatsapp")) return;

    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.setAttribute("data-tab", "tab-whatsapp");
    btn.innerHTML = '<span class="nav-icon">📱</span><span class="nav-label">WhatsApp &amp; Invoices</span>';
    btn.onclick = activateWaTab;
    const autoBtn = nav.querySelector('[data-tab="tab-automations"]');
    if (autoBtn && autoBtn.parentNode) {
      autoBtn.parentNode.insertBefore(btn, autoBtn.nextSibling);
    } else {
      nav.appendChild(btn);
    }

    const sec = document.createElement("section");
    sec.id = "tab-whatsapp";
    sec.className = "tab-panel";
    sec.style.display = "none";
    sec.innerHTML = `
      <div class="card" style="padding:22px;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h2 style="margin:0 0 4px;font-size:20px;">WhatsApp Automation Control Center</h2>
            <p style="margin:0;color:#64748b;font-size:13px;">Manage OpenWA gateway, 6-digit OTPs, order images/links, COD confirmation, and PDF bill invoices.</p>
          </div>
          <button type="button" class="btn btn-outline" id="wa-adm-refresh-btn">↻ Refresh Status</button>
        </div>
        <div id="wa-adm-live-status" style="padding:12px 14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;margin-bottom:16px;">Loading...</div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">
          <div class="form-group">
            <label class="form-label" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input type="checkbox" id="wa-adm-enabled" />
              <span>Enable WhatsApp Automation (OTP, Orders &amp; Invoices)</span>
            </label>
          </div>
          <div class="form-group">
            <label class="form-label">OpenWA Gateway URL</label>
            <input type="text" id="wa-adm-url" class="form-control" placeholder="https://whatsapp-automation-kcjm.onrender.com" />
          </div>
          <div class="form-group">
            <label class="form-label">OpenWA Session ID</label>
            <input type="text" id="wa-adm-sid" class="form-control" placeholder="Session UUID" />
          </div>
          <div class="form-group">
            <label class="form-label">OpenWA API Key (Leave blank to keep existing)</label>
            <input type="password" id="wa-adm-key" class="form-control" placeholder="Enter new API key if rotating" />
            <small id="wa-adm-key-hint" style="color:#64748b;"></small>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;gap:10px;align-items:center;">
          <button type="button" class="btn btn-gold" id="wa-adm-save-btn">💾 Save WhatsApp Settings</button>
          <span id="wa-adm-save-msg" style="font-size:13px;font-weight:600;"></span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;margin-bottom:18px;">
        <div class="card" style="padding:20px;">
          <h3 style="margin:0 0 10px;font-size:16px;">Send Test WhatsApp Message</h3>
          <div class="form-group">
            <label class="form-label">Customer Mobile Number</label>
            <input type="text" id="wa-adm-test-phone" class="form-control" placeholder="10-digit mobile e.g. 7735909354" />
          </div>
          <div class="form-group">
            <label class="form-label">Test Message</label>
            <input type="text" id="wa-adm-test-msg" class="form-control" value="AR VISION Eye Care: WhatsApp automation test successful." />
          </div>
          <button type="button" class="btn btn-outline" id="wa-adm-test-btn">Send Test Message</button>
          <span id="wa-adm-test-res" style="margin-left:10px;font-size:12.5px;font-weight:700;"></span>
        </div>

        <div class="card" style="padding:20px;">
          <h3 style="margin:0 0 10px;font-size:16px;">Customer Bill Invoice Lookup</h3>
          <div class="form-group">
            <label class="form-label">Order / Invoice Number</label>
            <input type="text" id="wa-adm-inv-ord" class="form-control" placeholder="e.g. ARV-1234567" />
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="wa-adm-inv-view">View / Print Bill</button>
            <button type="button" class="btn btn-gold" id="wa-adm-inv-pdf">⬇ Download PDF Invoice</button>
          </div>
        </div>
      </div>

      <div class="card" style="padding:20px;">
        <h3 style="margin:0 0 12px;font-size:16px;">Recent WhatsApp Delivery Logs</h3>
        <div style="overflow-x:auto;">
          <table class="data-table" style="width:100%;border-collapse:collapse;">
            <thead>
              <tr>
                <th>ID</th>
                <th>Phone</th>
                <th>Event</th>
                <th>Status</th>
                <th>Message Preview</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody id="wa-adm-logs-body">
              <tr><td colspan="6" style="text-align:center;color:#64748b;">Loading...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
    main.appendChild(sec);

    document.getElementById("wa-adm-refresh-btn").onclick = loadWaStatus;
    document.getElementById("wa-adm-save-btn").onclick = async () => {
      const msgEl = document.getElementById("wa-adm-save-msg");
      msgEl.textContent = "Saving...";
      const res = await fetch("/api/admin/whatsapp/config", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          enabled: document.getElementById("wa-adm-enabled").checked,
          api_url: document.getElementById("wa-adm-url").value.trim(),
          session_id: document.getElementById("wa-adm-sid").value.trim(),
          api_key: document.getElementById("wa-adm-key").value.trim(),
        }),
      });
      const data = await res.json();
      msgEl.textContent = data.ok ? "✓ Settings saved!" : (data.error || "Save failed");
      msgEl.style.color = data.ok ? "#166534" : "#dc2626";
      document.getElementById("wa-adm-key").value = "";
      loadWaStatus();
    };

    document.getElementById("wa-adm-test-btn").onclick = async () => {
      const resEl = document.getElementById("wa-adm-test-res");
      resEl.textContent = "Sending...";
      const res = await fetch("/api/admin/whatsapp/test", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          phone: document.getElementById("wa-adm-test-phone").value.trim(),
          message: document.getElementById("wa-adm-test-msg").value.trim(),
        }),
      });
      const data = await res.json();
      resEl.textContent = data.ok ? "✓ Sent!" : `Failed (${data.status || data.error || "error"})`;
      resEl.style.color = data.ok ? "#166534" : "#dc2626";
      loadWaStatus();
    };

    document.getElementById("wa-adm-inv-view").onclick = () => {
      const ord = document.getElementById("wa-adm-inv-ord").value.trim();
      if (ord) window.open("/api/public/invoice?order_number=" + encodeURIComponent(ord), "_blank");
    };
    document.getElementById("wa-adm-inv-pdf").onclick = () => {
      const ord = document.getElementById("wa-adm-inv-ord").value.trim();
      if (ord) window.open("/api/public/invoice?order_number=" + encodeURIComponent(ord) + "&format=pdf", "_blank");
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountWaAdminModule);
  } else {
    mountWaAdminModule();
  }
})();
