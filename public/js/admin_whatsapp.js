(function () {
  "use strict";

  function getHeaders() {
    const token = localStorage.getItem("ar_vision_admin_token") || localStorage.getItem("ar_admin_token") || "";
    return {
      "Content-Type": "application/json",
      "Authorization": token ? "Bearer " + token : "",
      "X-Admin-Token": token,
    };
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isSuperAdmin() {
    try {
      const u = JSON.parse(localStorage.getItem("ar_admin_user") || "null");
      return !!(u && (u.role === "Super Admin" || u.is_primary_owner));
    } catch {
      return false;
    }
  }

  function normPhone(p) {
    const d = String(p || "").replace(/\D/g, "");
    return d.length > 10 ? d.slice(-10) : d;
  }

  let buildeskOrders = [];

  function mountSections() {
    const nav = document.querySelector(".sidebar-nav");
    const autoTab = document.getElementById("tab-automations");
    const panelContainer = autoTab ? autoTab.parentNode : (document.querySelector(".admin-main") || document.querySelector("main") || document.body);
    if (!nav || !panelContainer || !autoTab) return;

    if (!document.querySelector('[data-tab="tab-whatsapp-crm"]')) {
      const autoBtn = nav.querySelector('[data-tab="tab-automations"]');
      const waBtn = document.createElement("button");
      waBtn.className = "nav-btn";
      waBtn.setAttribute("data-tab", "tab-whatsapp-crm");
      waBtn.innerHTML = `<span class="nav-icon">💬</span><span class="nav-label">WhatsApp CRM</span>`;

      const bdBtn = document.createElement("button");
      bdBtn.className = "nav-btn";
      bdBtn.setAttribute("data-tab", "tab-buildesk");
      bdBtn.innerHTML = `<span class="nav-icon">🧾</span><span class="nav-label">Buildesk</span>`;

      if (autoBtn && autoBtn.parentNode) {
        autoBtn.parentNode.insertBefore(bdBtn, autoBtn.nextSibling);
        autoBtn.parentNode.insertBefore(waBtn, autoBtn.nextSibling);
      } else {
        nav.appendChild(waBtn);
        nav.appendChild(bdBtn);
      }

      [waBtn, bdBtn].forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
          document.querySelectorAll(".tab-pane, .tab-panel").forEach((p) => p.classList.remove("active"));
          btn.classList.add("active");
          const targetId = btn.getAttribute("data-tab");
          const panel = document.getElementById(targetId);
          if (panel) panel.classList.add("active");
          if (targetId === "tab-whatsapp-crm") loadWaStatus();
          if (targetId === "tab-buildesk") loadBuildeskOrders();
        });
      });
    }

    if (!document.getElementById("tab-whatsapp-crm")) {
      const waPanel = document.createElement("section");
      waPanel.id = "tab-whatsapp-crm";
      waPanel.className = "tab-pane";
      waPanel.innerHTML = `
        <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:22px;color:#0f172a;">WhatsApp CRM &amp; Automation Control Center</h2>
            <p style="margin:4px 0 0;color:#64748b;font-size:13px;">Turn WhatsApp Automation CRM ON or OFF in real time, inspect Buildesk &amp; order details sent to customer WhatsApp numbers, and manage gateway settings.</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span id="wa-adm-status-pill" style="padding:6px 14px;border-radius:999px;font-size:12px;font-weight:700;background:#f1f5f9;color:#475569;">Checking...</span>
            <button id="wa-adm-refresh-btn" class="btn-secondary" style="padding:8px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:600;">↻ Refresh</button>
          </div>
        </div>

        <div id="wa-master-switch-card" style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px 22px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;box-shadow:0 1px 3px rgba(15,23,42,0.04);">
          <div style="display:flex;align-items:center;gap:14px;">
            <div id="wa-master-dot" style="width:14px;height:14px;border-radius:50%;background:#94a3b8;flex-shrink:0;"></div>
            <div>
              <div style="font-size:16px;font-weight:800;color:#0f172a;">WhatsApp Automation CRM — Real-Time Switch</div>
              <div id="wa-master-desc" style="font-size:13px;color:#64748b;margin-top:2px;">Loading current WhatsApp CRM state...</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span id="wa-master-state-badge" style="padding:6px 14px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:0.03em;background:#f1f5f9;color:#475569;">LOADING</span>
            <button id="wa-master-on-btn" style="padding:9px 16px;border:0;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;background:#16a34a;color:#fff;">Turn ON</button>
            <button id="wa-master-off-btn" style="padding:9px 16px;border:0;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;background:#dc2626;color:#fff;">Turn OFF</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:20px;">
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
            <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">6-Digit OTPs</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-top:4px;">Signup &amp; Login Verification</div>
          </div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
            <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Order Details</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-top:4px;">Product Image, Link &amp; Power</div>
          </div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
            <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">COD Auto Flow</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-top:4px;">YES / NO Order Confirmation</div>
          </div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
            <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Buildesk Invoices</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-top:4px;">Auto PDF Bill to WhatsApp</div>
          </div>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;margin-bottom:24px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;font-size:16px;color:#0f172a;">Connected Customer CRM — Send Offers &amp; Updates (WhatsApp + Email)</h3>
              <p style="margin:2px 0 0;font-size:12px;color:#64748b;">Send festive offers, discounts, and store updates directly to customers' WhatsApp mobile numbers and Email IDs.</p>
            </div>
            <button id="crm-open-email-tab" style="padding:7px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12px;font-weight:700;cursor:pointer;">✉ Open Email CRM</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:12px;">
            <div style="display:grid;gap:9px;">
              <input id="crm-bc-subj" type="text" placeholder="Offer / Update Subject (e.g. New Year 20% Off Eyewear!)" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />
              <input id="crm-bc-coupon" type="text" placeholder="Offer / Coupon Code (optional, e.g. ARVISION20)" style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />
              <textarea id="crm-bc-msg" rows="3" placeholder="Write your offer or customer update message..." style="padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;"></textarea>
              <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
                <label style="font-size:12.5px;font-weight:600;"><input type="checkbox" id="crm-ch-wa" checked /> Send to WhatsApp Number</label>
                <label style="font-size:12.5px;font-weight:600;"><input type="checkbox" id="crm-ch-em" checked /> Send to Email ID</label>
                <button id="crm-bc-send-btn" style="padding:9px 16px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:700;font-size:12.5px;cursor:pointer;">Send to Selected Customers</button>
              </div>
              <div id="crm-bc-res" style="font-size:12px;font-weight:600;"></div>
            </div>
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px;max-height:220px;overflow-y:auto;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <label style="font-size:12px;font-weight:700;"><input type="checkbox" id="crm-sel-all" checked /> Select All Customers</label>
                <span id="crm-contacts-count" style="font-size:11px;color:#64748b;">0 contacts</span>
              </div>
              <table style="width:100%;border-collapse:collapse;font-size:12px;">
                <tbody id="crm-contacts-body"><tr><td style="padding:8px;color:#64748b;">Loading CRM contacts...</td></tr></tbody>
              </table>
            </div>
          </div>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;margin-bottom:24px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;font-size:16px;color:#0f172a;">Buildesk &amp; Order Details Sent to Customer WhatsApp Numbers</h3>
              <p style="margin:2px 0 0;font-size:12px;color:#64748b;">Every customer order, Bill of Supply invoice, and its WhatsApp dispatch status.</p>
            </div>
            <input id="wa-orders-search" type="text" placeholder="Search order, customer or WhatsApp number..." style="min-width:230px;padding:8px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />
          </div>
          <div id="wa-orders-toast" style="display:none;margin-bottom:10px;padding:9px 12px;border-radius:8px;font-size:12px;font-weight:600;"></div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <thead>
                <tr style="text-align:left;border-bottom:1px solid #e2e8f0;color:#64748b;">
                  <th style="padding:8px;">Invoice / Order No.</th>
                  <th style="padding:8px;">Customer &amp; WhatsApp No.</th>
                  <th style="padding:8px;">Order Details &amp; Amount</th>
                  <th style="padding:8px;">Payment</th>
                  <th style="padding:8px;">WhatsApp CRM Status</th>
                  <th style="padding:8px;">Buildesk &amp; WhatsApp Actions</th>
                </tr>
              </thead>
              <tbody id="wa-orders-body">
                <tr><td colspan="6" style="padding:14px;color:#64748b;">Loading order &amp; Buildesk details...</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;margin-bottom:24px;">
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;">
            <h3 style="margin:0 0 12px;font-size:16px;color:#0f172a;">OpenWA Gateway Configuration</h3>
            <div style="display:grid;gap:12px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:#0f172a;">
                <input type="checkbox" id="wa-adm-enabled" />
                Enable WhatsApp CRM Automation
              </label>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:4px;">OpenWA Server URL</label>
                <input id="wa-adm-url" type="text" placeholder="https://whatsapp-automation-kcjm.onrender.com" style="width:100%;padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;box-sizing:border-box;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:4px;">Session ID</label>
                <input id="wa-adm-session" type="text" placeholder="f4c6526f-e8d6-4a80-aae5-ba757b7fa1d7" style="width:100%;padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;box-sizing:border-box;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:4px;">API Key <span id="wa-adm-key-preview" style="color:#64748b;font-weight:400;"></span></label>
                <input id="wa-adm-key" type="password" placeholder="Leave blank to keep existing key" style="width:100%;padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;box-sizing:border-box;" />
              </div>
              <button id="wa-adm-save-btn" style="padding:10px 16px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">Save Gateway Settings</button>
              <div id="wa-adm-save-msg" style="font-size:12px;color:#059669;"></div>
            </div>
          </div>

          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;">
            <h3 style="margin:0 0 12px;font-size:16px;color:#0f172a;">Send Test WhatsApp Message</h3>
            <div style="display:grid;gap:12px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:4px;">Recipient Phone (with country code)</label>
                <input id="wa-adm-test-phone" type="text" placeholder="e.g. 919876543210" style="width:100%;padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;box-sizing:border-box;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#475569;margin-bottom:4px;">Message</label>
                <textarea id="wa-adm-test-msg" rows="3" style="width:100%;padding:9px 11px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;box-sizing:border-box;">Hello from AR VISION Eye Care! Your WhatsApp CRM is live.</textarea>
              </div>
              <button id="wa-adm-test-btn" style="padding:10px 16px;background:#16a34a;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">Send Test Message</button>
              <div id="wa-adm-test-msg-res" style="font-size:12px;color:#475569;"></div>
            </div>
          </div>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;font-size:16px;color:#0f172a;">WhatsApp CRM Delivery Logs</h3>
            <span style="font-size:12px;color:#64748b;">Latest 40 messages, images &amp; PDFs sent to customers</span>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <thead>
                <tr style="text-align:left;border-bottom:1px solid #e2e8f0;color:#64748b;">
                  <th style="padding:8px;">Time</th>
                  <th style="padding:8px;">Phone</th>
                  <th style="padding:8px;">Event</th>
                  <th style="padding:8px;">Status</th>
                  <th style="padding:8px;">Details</th>
                </tr>
              </thead>
              <tbody id="wa-adm-logs-body">
                <tr><td colspan="5" style="padding:14px;color:#64748b;">Loading logs...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
      panelContainer.appendChild(waPanel);
      bindWaEvents();
    }

    if (!document.getElementById("tab-buildesk")) {
      const bdPanel = document.createElement("section");
      bdPanel.id = "tab-buildesk";
      bdPanel.className = "tab-pane";
      bdPanel.innerHTML = `
        <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:22px;color:#0f172a;">Buildesk — Billing &amp; Invoice Desk</h2>
            <p style="margin:4px 0 0;color:#64748b;font-size:13px;">Manage AR VISION Eye Care Bill of Supply invoices, download PDF bills, and dispatch invoices to WhatsApp or Email.</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button id="bd-refresh-btn" class="btn-secondary" style="padding:8px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:600;">↻ Refresh Invoices</button>
          </div>
        </div>

        <div id="bd-kpis" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
            <div style="font-size:12px;font-weight:600;color:#64748b;">Total Invoices</div>
            <div id="bd-kpi-count" style="font-size:24px;font-weight:800;color:#0f172a;margin-top:4px;">0</div>
          </div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
            <div style="font-size:12px;font-weight:600;color:#64748b;">Total Billed Amount</div>
            <div id="bd-kpi-total" style="font-size:24px;font-weight:800;color:#0f172a;margin-top:4px;">₹0</div>
          </div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
            <div style="font-size:12px;font-weight:600;color:#64748b;">Paid Invoices</div>
            <div id="bd-kpi-paid" style="font-size:24px;font-weight:800;color:#16a34a;margin-top:4px;">0</div>
          </div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
            <div style="font-size:12px;font-weight:600;color:#64748b;">Pending / COD</div>
            <div id="bd-kpi-pending" style="font-size:24px;font-weight:800;color:#d97706;margin-top:4px;">0</div>
          </div>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <input id="bd-search-input" type="text" placeholder="Search by Invoice / Order No., Customer Name, Phone or Email..." style="flex:1;min-width:240px;padding:10px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;" />
          <div style="display:flex;gap:8px;align-items:center;">
            <input id="bd-quick-order" type="text" placeholder="Quick Invoice No. (e.g. ORD-...)" style="width:200px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;" />
            <button id="bd-quick-view" style="padding:10px 14px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">View Bill</button>
            <button id="bd-quick-pdf" style="padding:10px 14px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;">PDF</button>
          </div>
        </div>

        <div id="bd-action-toast" style="display:none;margin-bottom:14px;padding:10px 14px;border-radius:10px;font-size:13px;font-weight:600;"></div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;">
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <thead>
                <tr style="text-align:left;border-bottom:1px solid #e2e8f0;color:#64748b;">
                  <th style="padding:10px 8px;">Invoice / Order No.</th>
                  <th style="padding:10px 8px;">Customer</th>
                  <th style="padding:10px 8px;">Phone / Email</th>
                  <th style="padding:10px 8px;">Amount</th>
                  <th style="padding:10px 8px;">Payment</th>
                  <th style="padding:10px 8px;">Date</th>
                  <th style="padding:10px 8px;">Bill Actions</th>
                </tr>
              </thead>
              <tbody id="bd-orders-body">
                <tr><td colspan="7" style="padding:16px;color:#64748b;">Loading invoices...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
      panelContainer.appendChild(bdPanel);
      bindBuildeskEvents();
    }
  }

  function updateMasterSwitchUI(enabled) {
    const dot = document.getElementById("wa-master-dot");
    const desc = document.getElementById("wa-master-desc");
    const badge = document.getElementById("wa-master-state-badge");
    const onBtn = document.getElementById("wa-master-on-btn");
    const offBtn = document.getElementById("wa-master-off-btn");
    const chk = document.getElementById("wa-adm-enabled");
    if (chk) chk.checked = !!enabled;
    const superAdmin = isSuperAdmin();
    if (enabled) {
      if (dot) dot.style.background = "#16a34a";
      if (badge) {
        badge.textContent = "LIVE / ON";
        badge.style.background = "#dcfce7";
        badge.style.color = "#166534";
      }
      if (desc) desc.textContent = "WhatsApp Automation CRM is ON. OTPs, order details, COD prompts & Buildesk PDF bills are sending in real time.";
    } else {
      if (dot) dot.style.background = "#dc2626";
      if (badge) {
        badge.textContent = "PAUSED / OFF";
        badge.style.background = "#fee2e2";
        badge.style.color = "#991b1b";
      }
      if (desc) desc.textContent = "WhatsApp Automation CRM is OFF. Automated WhatsApp dispatches are paused until turned ON.";
    }
    [onBtn, offBtn].forEach((b) => {
      if (!b) return;
      if (!superAdmin) {
        b.disabled = true;
        b.style.opacity = "0.55";
        b.title = "Only the Main Administrator (Super Admin) can toggle WhatsApp CRM.";
      } else {
        b.disabled = false;
        b.style.opacity = "1";
        b.title = "";
      }
    });
    if (onBtn && superAdmin) onBtn.style.opacity = enabled ? "0.5" : "1";
    if (offBtn && superAdmin) offBtn.style.opacity = enabled ? "1" : "0.5";
  }

  let waCachedLogs = [];

  function renderWaOrdersTable(filterText) {
    const tbody = document.getElementById("wa-orders-body");
    if (!tbody) return;
    const q = (filterText || "").trim().toLowerCase();
    const list = buildeskOrders.filter((o) => {
      if (!q) return true;
      return (
        String(o.order_number || "").toLowerCase().includes(q) ||
        String(o.customer_name || "").toLowerCase().includes(q) ||
        String(o.phone || "").toLowerCase().includes(q) ||
        String(o.customer_email || "").toLowerCase().includes(q)
      );
    });
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="padding:14px;color:#64748b;">No orders found.</td></tr>`;
      return;
    }
    tbody.innerHTML = list
      .map((o) => {
        const ord = esc(o.order_number);
        const amt = Math.round(Number(o.total_amount || 0));
        const pStatus = String(o.payment_status || o.status || "Pending");
        const isPaid = /paid|success|completed/i.test(pStatus);
        const phoneKey = normPhone(o.phone);
        const matchedLogs = phoneKey
          ? waCachedLogs.filter((l) => normPhone(l.phone) === phoneKey)
          : [];
        const sentCount = matchedLogs.filter((l) => l.status === "sent").length;
        const latestEvt = matchedLogs.length ? matchedLogs[0].event_type : "";
        let itemSummary = "Eyewear Order";
        try {
          const items = typeof o.items_json === "string" ? JSON.parse(o.items_json) : (o.items || []);
          if (Array.isArray(items) && items.length) {
            itemSummary = items.map((it) => `${it.name || it.title || "Frame"} x${it.qty || 1}`).join(", ");
          }
        } catch {}
        return `<tr style="border-bottom:1px solid #f1f5f9;">
          <td style="padding:9px 8px;font-weight:700;color:#0f172a;">${ord}<div style="font-size:11px;font-weight:400;color:#64748b;">${esc((o.created_at || "").slice(0, 10))}</div></td>
          <td style="padding:9px 8px;"><div style="font-weight:600;">${esc(o.customer_name || "Guest")}</div><div style="font-size:12px;color:#0f172a;">📱 ${esc(o.phone || "—")}</div></td>
          <td style="padding:9px 8px;"><div style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(itemSummary)}">${esc(itemSummary)}</div><div style="font-weight:700;color:#0f172a;">₹${amt.toLocaleString("en-IN")}</div></td>
          <td style="padding:9px 8px;"><span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:${isPaid ? "#dcfce7" : "#fef3c7"};color:${isPaid ? "#166534" : "#92400e"};">${esc(pStatus)}</span></td>
          <td style="padding:9px 8px;">${
            sentCount > 0
              ? `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:#dcfce7;color:#166534;">✓ ${sentCount} sent (${esc(latestEvt)})</span>`
              : `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:#f1f5f9;color:#475569;">Not dispatched</span>`
          }</td>
          <td style="padding:9px 8px;white-space:nowrap;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <a href="/api/public/invoice?order_number=${encodeURIComponent(o.order_number || "")}" target="_blank" style="padding:5px 9px;background:#0f172a;color:#fff;border-radius:6px;font-size:11px;font-weight:600;text-decoration:none;">View Bill</a>
              <a href="/api/public/invoice?order_number=${encodeURIComponent(o.order_number || "")}&format=pdf" target="_blank" style="padding:5px 9px;background:#2563eb;color:#fff;border-radius:6px;font-size:11px;font-weight:600;text-decoration:none;">PDF</a>
              <button data-wa-resend="${ord}" style="padding:5px 9px;background:#16a34a;color:#fff;border:0;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Send WA Bill</button>
            </div>
          </td>
        </tr>`;
      })
      .join("");
  }

  let crmContacts = [];

  async function loadWaStatus() {
    try {
      const [waResp, ordResp, crmResp] = await Promise.all([
        fetch("/api/admin/whatsapp/status", { headers: getHeaders() }),
        fetch("/api/admin/orders", { headers: getHeaders() }),
        fetch("/api/admin/crm/contacts", { headers: getHeaders() }),
      ]);
      const d = await waResp.json();
      const od = await ordResp.json().catch(() => ({}));
      const cd = await crmResp.json().catch(() => ({}));
      if (od && od.ok) {
        buildeskOrders = od.orders || [];
      }
      if (cd && cd.ok) {
        crmContacts = cd.contacts || [];
        const cBody = document.getElementById("crm-contacts-body");
        const cCnt = document.getElementById("crm-contacts-count");
        if (cCnt) cCnt.textContent = `${crmContacts.length} contacts`;
        if (cBody) {
          cBody.innerHTML = crmContacts.map((c, idx) => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:5px;"><input type="checkbox" class="crm-c-chk" data-cidx="${idx}" checked /></td>
              <td style="padding:5px;font-weight:600;">${esc(c.name)}</td>
              <td style="padding:5px;color:#0f172a;">📱 ${esc(c.whatsapp_number || "—")}</td>
              <td style="padding:5px;color:#64748b;">✉ ${esc(c.email || "—")}</td>
            </tr>
          `).join("") || `<tr><td colspan="4" style="padding:8px;color:#64748b;">No CRM contacts yet.</td></tr>`;
        }
      }
      if (!d.ok) return;
      const cfg = d.config || {};
      const gw = d.gateway || {};
      waCachedLogs = d.logs || [];

      updateMasterSwitchUI(!!cfg.enabled);
      const urlEl = document.getElementById("wa-adm-url");
      const sesEl = document.getElementById("wa-adm-session");
      const prevEl = document.getElementById("wa-adm-key-preview");
      if (urlEl) urlEl.value = cfg.api_url || "";
      if (sesEl) sesEl.value = cfg.session_id || "";
      if (prevEl) prevEl.textContent = cfg.api_key_preview ? `(current: ${cfg.api_key_preview})` : "";

      const pill = document.getElementById("wa-adm-status-pill");
      if (pill) {
        const ready = gw.status === "ready";
        pill.textContent = ready
          ? `● Gateway Connected (${gw.phone || gw.name || "Ready"})`
          : `○ Gateway: ${gw.status || "disconnected"}${gw.error ? " — " + gw.error : ""}`;
        pill.style.background = ready ? "#dcfce7" : "#fee2e2";
        pill.style.color = ready ? "#166534" : "#991b1b";
      }

      renderWaOrdersTable(document.getElementById("wa-orders-search")?.value || "");

      const tbody = document.getElementById("wa-adm-logs-body");
      if (tbody) {
        const logs = waCachedLogs;
        if (!logs.length) {
          tbody.innerHTML = `<tr><td colspan="5" style="padding:14px;color:#64748b;">No WhatsApp messages logged yet.</td></tr>`;
        } else {
          tbody.innerHTML = logs
            .map((l) => {
              const ok = l.status === "sent";
              return `<tr style="border-bottom:1px solid #f1f5f9;">
                <td style="padding:8px;white-space:nowrap;color:#64748b;">${esc((l.created_at || "").slice(0, 19).replace("T", " "))}</td>
                <td style="padding:8px;font-weight:600;">${esc(l.phone)}</td>
                <td style="padding:8px;">${esc(l.event_type)}</td>
                <td style="padding:8px;"><span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${ok ? "#dcfce7" : "#fee2e2"};color:${ok ? "#166534" : "#991b1b"};">${esc(l.status)}</span></td>
                <td style="padding:8px;color:#475569;max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(l.message)}">${esc(l.message)}</td>
              </tr>`;
            })
            .join("");
        }
      }
    } catch (e) {
      console.error("WA CRM status error", e);
    }
  }

  async function setWaAutomationState(enabled) {
    try {
      const r = await fetch("/api/admin/whatsapp/toggle", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ enabled }),
      });
      const d = await r.json();
      if (d.ok) {
        updateMasterSwitchUI(!!d.enabled);
        const msg = document.getElementById("wa-adm-save-msg");
        if (msg) {
          msg.style.color = d.enabled ? "#059669" : "#dc2626";
          msg.textContent = `WhatsApp Automation CRM turned ${d.enabled ? "ON" : "OFF"} in real time.`;
        }
      } else {
        alert(d.error || "Unable to update WhatsApp CRM");
      }
    } catch {
      alert("Network error toggling WhatsApp CRM");
    }
  }

  function bindWaEvents() {
    document.getElementById("wa-adm-refresh-btn")?.addEventListener("click", loadWaStatus);
    document.getElementById("crm-open-email-tab")?.addEventListener("click", () => {
      document.querySelector('.sidebar-nav .nav-btn[data-tab="tab-email-marketing"]')?.click();
    });
    document.getElementById("crm-sel-all")?.addEventListener("change", (e) => {
      document.querySelectorAll(".crm-c-chk").forEach((c) => { c.checked = !!e.target.checked; });
    });
    document.getElementById("crm-bc-send-btn")?.addEventListener("click", async () => {
      const resEl = document.getElementById("crm-bc-res");
      const msg = document.getElementById("crm-bc-msg")?.value.trim();
      if (!msg) { if (resEl) { resEl.style.color = "#dc2626"; resEl.textContent = "Please write an offer or update message."; } return; }
      const ch = [];
      if (document.getElementById("crm-ch-wa")?.checked) ch.push("whatsapp");
      if (document.getElementById("crm-ch-em")?.checked) ch.push("email");
      const recipients = Array.from(document.querySelectorAll(".crm-c-chk:checked")).map((c) => crmContacts[Number(c.getAttribute("data-cidx"))]).filter(Boolean);
      if (!recipients.length || !ch.length) { if (resEl) { resEl.style.color = "#dc2626"; resEl.textContent = "Select at least one customer and channel."; } return; }
      if (resEl) { resEl.style.color = "#475569"; resEl.textContent = "Sending to WhatsApp CRM & Email CRM..."; }
      const r = await fetch("/api/admin/crm/broadcast", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          subject: document.getElementById("crm-bc-subj")?.value.trim() || "Special Offer from AR VISION Eye Care",
          coupon_code: document.getElementById("crm-bc-coupon")?.value.trim() || "",
          message: msg,
          channels: ch,
          recipients,
        }),
      });
      const d = await r.json();
      if (resEl) {
        resEl.style.color = d.ok ? "#059669" : "#dc2626";
        resEl.textContent = d.ok ? `Sent! WhatsApp queued: ${d.whatsapp_queued}, Emails delivered: ${d.email_sent}` : (d.error || "Broadcast failed");
      }
      loadWaStatus();
    });
    document.getElementById("wa-master-on-btn")?.addEventListener("click", () => setWaAutomationState(true));
    document.getElementById("wa-master-off-btn")?.addEventListener("click", () => setWaAutomationState(false));
    document.getElementById("wa-orders-search")?.addEventListener("input", (e) => {
      renderWaOrdersTable(e.target.value);
    });

    document.getElementById("wa-orders-body")?.addEventListener("click", async (e) => {
      const btn = e.target.closest("button[data-wa-resend]");
      if (!btn) return;
      const ord = btn.getAttribute("data-wa-resend");
      btn.disabled = true;
      btn.textContent = "Sending...";
      const toast = document.getElementById("wa-orders-toast");
      try {
        const r = await fetch("/api/admin/buildesk/resend-invoice", {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify({ order_number: ord, channel: "whatsapp" }),
        });
        const d = await r.json();
        if (toast) {
          toast.style.display = "block";
          toast.style.background = d.ok && d.whatsapp_sent ? "#dcfce7" : "#fee2e2";
          toast.style.color = d.ok && d.whatsapp_sent ? "#166534" : "#991b1b";
          toast.textContent = d.ok && d.whatsapp_sent
            ? `Buildesk PDF Bill for ${ord} sent to customer WhatsApp!`
            : `Could not send WhatsApp bill for ${ord}: ${d.whatsapp_error || d.error || "gateway off or phone missing"}`;
        }
        loadWaStatus();
      } catch {
        if (toast) {
          toast.style.display = "block";
          toast.style.background = "#fee2e2";
          toast.style.color = "#991b1b";
          toast.textContent = "Network error sending WhatsApp bill.";
        }
      } finally {
        btn.disabled = false;
        btn.textContent = "Send WA Bill";
      }
    });

    document.getElementById("wa-adm-save-btn")?.addEventListener("click", async () => {
      const msg = document.getElementById("wa-adm-save-msg");
      if (msg) msg.textContent = "Saving...";
      const payload = {
        enabled: !!document.getElementById("wa-adm-enabled")?.checked,
        api_url: document.getElementById("wa-adm-url")?.value.trim(),
        session_id: document.getElementById("wa-adm-session")?.value.trim(),
        api_key: document.getElementById("wa-adm-key")?.value.trim(),
      };
      const r = await fetch("/api/admin/whatsapp/config", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
      });
      const d = await r.json();
      if (msg) {
        msg.style.color = d.ok ? "#059669" : "#dc2626";
        msg.textContent = d.ok ? "Saved successfully!" : d.error || "Failed to save";
      }
      loadWaStatus();
    });

    document.getElementById("wa-adm-test-btn")?.addEventListener("click", async () => {
      const resEl = document.getElementById("wa-adm-test-msg-res");
      if (resEl) resEl.textContent = "Sending...";
      const r = await fetch("/api/admin/whatsapp/test", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          phone: document.getElementById("wa-adm-test-phone")?.value.trim(),
          message: document.getElementById("wa-adm-test-msg")?.value.trim(),
        }),
      });
      const d = await r.json();
      if (resEl) {
        resEl.style.color = d.ok ? "#059669" : "#dc2626";
        resEl.textContent = d.ok ? "Sent to WhatsApp!" : d.error || "Send failed";
      }
      loadWaStatus();
    });
  }

  function showBuildeskToast(text, ok) {
    const el = document.getElementById("bd-action-toast");
    if (!el) return;
    el.style.display = "block";
    el.style.background = ok ? "#dcfce7" : "#fee2e2";
    el.style.color = ok ? "#166534" : "#991b1b";
    el.textContent = text;
    setTimeout(() => {
      el.style.display = "none";
    }, 5000);
  }

  function renderBuildeskTable(filterText) {
    const tbody = document.getElementById("bd-orders-body");
    if (!tbody) return;
    const q = (filterText || "").trim().toLowerCase();
    const list = buildeskOrders.filter((o) => {
      if (!q) return true;
      return (
        String(o.order_number || "").toLowerCase().includes(q) ||
        String(o.customer_name || "").toLowerCase().includes(q) ||
        String(o.phone || "").toLowerCase().includes(q) ||
        String(o.customer_email || "").toLowerCase().includes(q) ||
        String(o.payment_status || "").toLowerCase().includes(q)
      );
    });

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="padding:16px;color:#64748b;">No matching invoices found.</td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map((o) => {
        const ord = esc(o.order_number);
        const amt = Math.round(Number(o.total_amount || 0));
        const pStatus = String(o.payment_status || o.status || "Pending");
        const isPaid = /paid|success|completed/i.test(pStatus);
        return `<tr style="border-bottom:1px solid #f1f5f9;">
          <td style="padding:10px 8px;font-weight:700;color:#0f172a;">${ord}</td>
          <td style="padding:10px 8px;font-weight:600;">${esc(o.customer_name || "Guest")}</td>
          <td style="padding:10px 8px;color:#475569;font-size:12px;">
            <div>${esc(o.phone || "—")}</div>
            <div style="color:#64748b;">${esc(o.customer_email || "—")}</div>
          </td>
          <td style="padding:10px 8px;font-weight:700;">₹${amt.toLocaleString("en-IN")}</td>
          <td style="padding:10px 8px;">
            <span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:${isPaid ? "#dcfce7" : "#fef3c7"};color:${isPaid ? "#166534" : "#92400e"};">${esc(pStatus)}</span>
          </td>
          <td style="padding:10px 8px;color:#64748b;white-space:nowrap;">${esc((o.created_at || "").slice(0, 10))}</td>
          <td style="padding:10px 8px;white-space:nowrap;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <a href="/api/public/invoice?order_number=${encodeURIComponent(o.order_number || "")}" target="_blank" style="padding:5px 9px;background:#0f172a;color:#fff;border-radius:6px;font-size:11px;font-weight:600;text-decoration:none;">View Bill</a>
              <a href="/api/public/invoice?order_number=${encodeURIComponent(o.order_number || "")}&format=pdf" target="_blank" style="padding:5px 9px;background:#2563eb;color:#fff;border-radius:6px;font-size:11px;font-weight:600;text-decoration:none;">PDF</a>
              <button data-bd-resend="${ord}" data-ch="whatsapp" style="padding:5px 9px;background:#16a34a;color:#fff;border:0;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">WA Bill</button>
              <button data-bd-resend="${ord}" data-ch="email" style="padding:5px 9px;background:#7c3aed;color:#fff;border:0;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">Email Bill</button>
            </div>
          </td>
        </tr>`;
      })
      .join("");
  }

  async function loadBuildeskOrders() {
    try {
      const r = await fetch("/api/admin/orders", { headers: getHeaders() });
      const d = await r.json();
      if (!d.ok) return;
      buildeskOrders = d.orders || [];

      const totalAmt = buildeskOrders.reduce((s, o) => s + Number(o.total_amount || 0), 0);
      const paidCnt = buildeskOrders.filter((o) => /paid|success|completed/i.test(String(o.payment_status || ""))).length;
      const pendCnt = buildeskOrders.length - paidCnt;

      const cEl = document.getElementById("bd-kpi-count");
      const tEl = document.getElementById("bd-kpi-total");
      const pEl = document.getElementById("bd-kpi-paid");
      const dEl = document.getElementById("bd-kpi-pending");
      if (cEl) cEl.textContent = String(buildeskOrders.length);
      if (tEl) tEl.textContent = "₹" + Math.round(totalAmt).toLocaleString("en-IN");
      if (pEl) pEl.textContent = String(paidCnt);
      if (dEl) dEl.textContent = String(pendCnt);

      renderBuildeskTable(document.getElementById("bd-search-input")?.value || "");
    } catch (e) {
      console.error("Buildesk load error", e);
    }
  }

  function bindBuildeskEvents() {
    document.getElementById("bd-refresh-btn")?.addEventListener("click", loadBuildeskOrders);
    document.getElementById("bd-search-input")?.addEventListener("input", (e) => {
      renderBuildeskTable(e.target.value);
    });
    document.getElementById("bd-quick-view")?.addEventListener("click", () => {
      const ord = document.getElementById("bd-quick-order")?.value.trim();
      if (!ord) return alert("Enter an Order / Invoice No.");
      window.open("/api/public/invoice?order_number=" + encodeURIComponent(ord), "_blank");
    });
    document.getElementById("bd-quick-pdf")?.addEventListener("click", () => {
      const ord = document.getElementById("bd-quick-order")?.value.trim();
      if (!ord) return alert("Enter an Order / Invoice No.");
      window.open("/api/public/invoice?order_number=" + encodeURIComponent(ord) + "&format=pdf", "_blank");
    });
    document.getElementById("bd-orders-body")?.addEventListener("click", async (e) => {
      const btn = e.target.closest("button[data-bd-resend]");
      if (!btn) return;
      const ord = btn.getAttribute("data-bd-resend");
      const ch = btn.getAttribute("data-ch") || "both";
      btn.disabled = true;
      const orig = btn.textContent;
      btn.textContent = "Sending...";
      try {
        const r = await fetch("/api/admin/buildesk/resend-invoice", {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify({ order_number: ord, channel: ch }),
        });
        const d = await r.json();
        if (d.ok) {
          const ok = ch === "whatsapp" ? d.whatsapp_sent : d.email_sent;
          showBuildeskToast(
            ok
              ? `Invoice ${ord} sent via ${ch.toUpperCase()} successfully!`
              : `Invoice ${ord} dispatch issue: ${d.whatsapp_error || "recipient missing or gateway paused"}`,
            !!ok
          );
        } else {
          showBuildeskToast(d.error || "Failed to send invoice", false);
        }
      } catch {
        showBuildeskToast("Network error sending invoice", false);
      } finally {
        btn.disabled = false;
        btn.textContent = orig;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSections);
  } else {
    mountSections();
  }
})();
