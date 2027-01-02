(function () {
  "use strict";

  const TAB_PERMS = {
    "tab-dashboard": ["dashboard.view"],
    "tab-catalog": ["products.view", "catalog.manage"],
    "tab-orders": ["orders.view", "shipping.manage", "finance.view"],
    "tab-appointments": ["customers.view", "support.manage", "catalog.manage"],
    "tab-customer-intel": ["customers.view", "crm.view"],
    "tab-users": ["__super_admin__"],
    "tab-finance": ["finance.view", "payments.view"],
    "tab-shipping": ["shipping.view", "shipping.manage"],
    "tab-support": ["crm.view", "support.manage"],
    "tab-stores-coupons": ["offers.view", "ads.manage", "cms.edit"],
    "tab-email-marketing": ["email.view", "email.manage"],
    "tab-loyalty": ["customers.manage", "offers.view"],
    "tab-ai-kb": ["ai.manage"],
    "tab-ai-chats": ["crm.view", "support.manage", "ai.manage"],
    "tab-ai-analytics": ["analytics.view", "ai.manage"],
    "tab-ai-bi": ["analytics.view", "ai.manage"],
    "tab-automations": ["email.manage", "notifications.view"],
    "tab-whatsapp-crm": ["__super_admin__", "notifications.view"],
    "tab-buildesk": ["billing_desk.view", "orders.view", "payments.view", "finance.view"],
    "tab-cms-pages": ["homepage.view", "cms.edit"],
    "tab-homepage": ["homepage.view", "cms.edit"],
    "tab-media": ["media.manage", "products.view", "banners.view"],
    "tab-ads": ["banners.view", "ads.manage"],
    "tab-versions": ["homepage.publish", "cms.publish"],
    "tab-analytics": ["analytics.view", "reviews.view"],
    "tab-backups": ["__super_admin__"],
    "tab-settings": ["settings.manage", "settings.view"],
    "tab-privacy": ["settings.manage", "__super_admin__"],
    "tab-optical": ["frames.view", "lenses.view", "prescriptions.view", "catalog.manage"],
  };

  function authHeaders() {
    const t = localStorage.getItem("ar_vision_admin_token") || localStorage.getItem("ar_admin_token") || "";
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

  function getCurrentAdmin() {
    if (window.__ARV_ADMIN_USER__) return window.__ARV_ADMIN_USER__;
    if (typeof STATE !== "undefined" && STATE && STATE.admin) return STATE.admin;
    try {
      return JSON.parse(localStorage.getItem("ar_admin_user") || "null");
    } catch {
      return null;
    }
  }

  function discoverPortalSections() {
    const out = [];
    const seen = new Set();
    document.querySelectorAll(".sidebar-nav .nav-btn[data-tab]").forEach((btn) => {
      const id = btn.getAttribute("data-tab");
      if (!id || seen.has(id)) return;
      seen.add(id);
      const lblEl = btn.querySelector(".nav-label");
      const label = (lblEl ? lblEl.textContent : btn.textContent || id).replace(/\s+/g, " ").trim();
      out.push({ id, label, perms: TAB_PERMS[id] || [`section.${id}`] });
    });
    return out;
  }

  function getUserSections(u) {
    try {
      const arr = JSON.parse(u.assigned_sections_json || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function getUserPerms(u) {
    try {
      const arr = u.permissions || JSON.parse(u.permissions_json || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function isUserAssignedToSection(u, sec) {
    if (!u || u.role === "Super Admin") return false;
    const secs = getUserSections(u);
    const perms = new Set(getUserPerms(u));
    if (secs.includes(sec.id) || perms.has(`section.${sec.id}`)) return true;
    const reqList = sec.perms || [];
    if (!reqList.length || reqList.includes("__super_admin__")) return false;
    return reqList.some((p) => perms.has(p));
  }

  function hasAnyPerm(admin, reqList, tabId) {
    if (!admin) return false;
    if (admin.role === "Super Admin") return true;
    const secs = Array.isArray(admin.assigned_sections) ? admin.assigned_sections : getUserSections(admin);
    const perms = new Set(getUserPerms(admin));
    if (tabId && (secs.includes(tabId) || perms.has(`section.${tabId}`))) return true;
    if (!reqList || !reqList.length) return true;
    if (reqList.includes("__super_admin__")) return false;
    return reqList.some((p) => perms.has(p));
  }

  function enforceSidebarVisibility() {
    const admin = getCurrentAdmin();
    if (!admin) return;
    let firstAllowed = null;
    let activeAllowed = true;
    document.querySelectorAll(".sidebar-nav .nav-btn[data-tab]").forEach((btn) => {
      const tabId = btn.getAttribute("data-tab");
      const allowed = hasAnyPerm(admin, TAB_PERMS[tabId], tabId);
      btn.style.display = allowed ? "" : "none";
      if (allowed && !firstAllowed) firstAllowed = tabId;
      if (btn.classList.contains("active") && !allowed) activeAllowed = false;
    });
    if (!activeAllowed && firstAllowed) {
      const targetBtn = document.querySelector(`.sidebar-nav .nav-btn[data-tab="${firstAllowed}"]`);
      if (targetBtn) targetBtn.click();
    }
  }

  function enhanceLoginScreen() {
    const pwInput = document.getElementById("login-password");
    if (pwInput && !document.getElementById("rbac-pw-toggle")) {
      const wrap = pwInput.parentElement;
      if (wrap) {
        wrap.style.position = "relative";
        const tog = document.createElement("button");
        tog.type = "button";
        tog.id = "rbac-pw-toggle";
        tog.textContent = "Show";
        tog.style.cssText = "position:absolute;right:10px;bottom:10px;background:none;border:0;color:#475569;font-size:12px;font-weight:700;cursor:pointer;";
        tog.onclick = () => {
          pwInput.type = pwInput.type === "password" ? "text" : "password";
          tog.textContent = pwInput.type === "password" ? "Show" : "Hide";
        };
        wrap.appendChild(tog);
      }
    }

    const loginBtn = document.getElementById("btn-login-submit") || document.querySelector("#login-screen button[type='submit'], #login-screen .btn-gold");
    if (loginBtn && !document.getElementById("rbac-forgot-link")) {
      const fLink = document.createElement("button");
      fLink.type = "button";
      fLink.id = "rbac-forgot-link";
      fLink.textContent = "Forgot Password?";
      fLink.style.cssText = "display:block;margin:10px auto 0;background:none;border:0;color:#64748b;font-size:12.5px;font-weight:600;text-decoration:underline;cursor:pointer;";
      fLink.onclick = async () => {
        const email = prompt("Enter your Admin Email or Username to receive a password reset link:");
        if (!email) return;
        const r = await fetch("/api/admin/forgot-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        });
        const d = await r.json();
        alert(d.message || "Reset instructions sent if account exists.");
      };
      loginBtn.parentElement.appendChild(fLink);
    }

    const qs = new URLSearchParams(window.location.search);
    const invTok = qs.get("invite");
    const rstTok = qs.get("reset");
    if ((invTok || rstTok) && !document.getElementById("rbac-token-modal")) {
      const isInv = !!invTok;
      const modal = document.createElement("div");
      modal.id = "rbac-token-modal";
      modal.style.cssText = "position:fixed;inset:0;z-index:25000;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:16px;";
      modal.innerHTML = `
        <div style="background:#fff;border-radius:16px;max-width:420px;width:100%;padding:28px;box-shadow:0 24px 60px rgba(0,0,0,0.28);">
          <h2 style="margin:0 0 6px;font-size:20px;color:#131A26;">${isInv ? "Activate Staff Account" : "Reset Admin Password"}</h2>
          <p style="margin:0 0 16px;font-size:13px;color:#64748b;">Create a strong password (minimum 6 characters).</p>
          <input type="password" id="rbac-tok-pw1" class="form-control" placeholder="New Password" style="margin-bottom:10px;width:100%;" />
          <input type="password" id="rbac-tok-pw2" class="form-control" placeholder="Confirm Password" style="margin-bottom:14px;width:100%;" />
          <div id="rbac-tok-msg" style="font-size:12.5px;margin-bottom:10px;"></div>
          <button type="button" id="rbac-tok-submit" class="btn btn-gold" style="width:100%;">${isInv ? "Activate & Save Password" : "Update Password"}</button>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById("rbac-tok-submit").onclick = async () => {
        const p1 = document.getElementById("rbac-tok-pw1").value;
        const p2 = document.getElementById("rbac-tok-pw2").value;
        const msg = document.getElementById("rbac-tok-msg");
        if (p1.length < 6 || p1 !== p2) {
          msg.style.color = "#dc2626";
          msg.textContent = "Passwords must match and be at least 6 characters.";
          return;
        }
        const endpoint = isInv ? "/api/admin/accept-invite" : "/api/admin/reset-password";
        const r = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: invTok || rstTok, password: p1 }),
        });
        const d = await r.json();
        if (d.ok) {
          alert(d.message || "Success! You can now log in.");
          window.location.href = "/admin";
        } else {
          msg.style.color = "#dc2626";
          msg.textContent = d.error || "Invalid or expired link.";
        }
      };
    }
  }

  let _rbacData = { users: [], roles: [], modules: [], logs: [] };

  async function loadRbacCenter() {
    const panel = document.getElementById("tab-users");
    if (!panel) return;
    let admin = getCurrentAdmin();
    if (admin && admin.role && admin.role !== "Super Admin") {
      panel.innerHTML = `<div class="card" style="padding:32px;text-align:center;"><h3>403 — Access Restricted</h3><p>Only the primary Super Admin can manage staff accounts and permissions.</p></div>`;
      return;
    }

    const [uResp, aResp] = await Promise.all([
      fetch("/api/admin/users", { headers: authHeaders(), cache: "no-store" }),
      fetch("/api/admin/rbac/audit", { headers: authHeaders(), cache: "no-store" }),
    ]);
    if (uResp.status === 403) {
      panel.innerHTML = `<div class="card" style="padding:32px;text-align:center;"><h3>403 — Access Restricted</h3><p>Only the primary Super Admin can manage staff accounts and permissions.</p></div>`;
      return;
    }
    const uRes = await uResp.json().catch(() => ({}));
    const aRes = await aResp.json().catch(() => ({}));
    if (!uRes.ok) {
      panel.innerHTML = `<div class="card" style="padding:32px;text-align:center;"><h3>Unable to Load Employee Management</h3><p>${esc(uRes.error || "Please refresh or sign in again.")}</p></div>`;
      return;
    }
    _rbacData.users = uRes.users || [];
    _rbacData.roles = uRes.roles || [];
    _rbacData.modules = uRes.modules || [];
    _rbacData.logs = aRes.logs || [];

    renderRbacCenter(panel);
  }

  let _empStatusFilter = "all";
  let _empSearch = "";

  function renderRbacCenter(panel) {
    const filteredUsers = _rbacData.users.filter((u) => {
      const st = u.status || "active";
      if (_empStatusFilter === "pending" && st !== "pending_invitation") return false;
      if (_empStatusFilter === "active" && st !== "active") return false;
      if (_empStatusFilter === "suspended" && st !== "suspended" && st !== "inactive") return false;
      if (_empSearch) {
        const q = _empSearch.toLowerCase();
        const hay = `${u.employee_code || ""} ${u.full_name || ""} ${u.email || ""} ${u.username || ""} ${u.department || ""} ${u.designation || ""} ${u.role || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    panel.innerHTML = `
      <div class="card" style="padding:22px;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h2 style="margin:0 0 4px;font-size:20px;">Employee &amp; Sub-Admin Management</h2>
            <p style="margin:0;color:#64748b;font-size:13px;">Create individual employee accounts, assign departments, custom roles &amp; section-wise permissions, send official email invitations, or audit activity.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="rbac-open-roles-btn">🛡️ Manage Custom Roles</button>
            <button type="button" class="btn btn-gold" id="rbac-add-staff-btn">+ Add New Employee</button>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn ${_empStatusFilter === "all" ? "btn-gold" : "btn-outline"}" style="padding:5px 12px;font-size:12px;" data-emp-flt="all">All Employees (${_rbacData.users.length})</button>
            <button type="button" class="btn ${_empStatusFilter === "pending" ? "btn-gold" : "btn-outline"}" style="padding:5px 12px;font-size:12px;" data-emp-flt="pending">Pending Invitations</button>
            <button type="button" class="btn ${_empStatusFilter === "active" ? "btn-gold" : "btn-outline"}" style="padding:5px 12px;font-size:12px;" data-emp-flt="active">Active</button>
            <button type="button" class="btn ${_empStatusFilter === "suspended" ? "btn-gold" : "btn-outline"}" style="padding:5px 12px;font-size:12px;" data-emp-flt="suspended">Suspended / Inactive</button>
          </div>
          <input type="search" id="rbac-emp-search" class="form-control" style="max-width:240px;" placeholder="Search employee, email, dept..." value="${esc(_empSearch)}" />
        </div>
        <div style="overflow-x:auto;">
          <table class="data-table" style="width:100%;border-collapse:collapse;">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Employee Name &amp; Email</th>
                <th>Department / Designation</th>
                <th>Role</th>
                <th>Permissions</th>
                <th>Account Status</th>
                <th>Invitation</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filteredUsers
                .map((u) => {
                  let pCount = 0;
                  try {
                    pCount = JSON.parse(u.permissions_json || "[]").length;
                  } catch {}
                  const st = u.status || "active";
                  const stBg = st === "active" ? "#DCFCE7" : st === "pending_invitation" ? "#FEF3C7" : "#FEE2E2";
                  const stCol = st === "active" ? "#166534" : st === "pending_invitation" ? "#92400E" : "#991B1B";
                  const invSt = u.invite_status || (st === "active" ? "activated" : "pending");
                  const invBg = invSt === "sent" || invSt === "activated" ? "#ECFDF5" : invSt === "failed" ? "#FEF2F2" : "#F1F5F9";
                  const invCol = invSt === "sent" || invSt === "activated" ? "#065F46" : invSt === "failed" ? "#B91C1C" : "#475569";
                  return `
                  <tr>
                    <td><code>${esc(u.employee_code || ("ARV-EMP-" + String(u.id).padStart(4, "0")))}</code></td>
                    <td>
                      <strong>${esc(u.full_name || u.username)}</strong>
                      ${u.is_primary_owner ? '<span style="background:#131A26;color:#fff;font-size:10px;padding:2px 6px;border-radius:4px;margin-left:4px;">OWNER</span>' : ""}
                      <div style="font-size:12px;color:#64748b;">${esc(u.email || u.username)}</div>
                    </td>
                    <td>${esc(u.department || "General")}<div style="font-size:11.5px;color:#64748b;">${esc(u.designation || "")}</div></td>
                    <td><strong>${esc(u.role)}</strong></td>
                    <td>${u.role === "Super Admin" ? "Full Access" : `${pCount} perms`}</td>
                    <td><span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:${stBg};color:${stCol};">${esc(st)}</span></td>
                    <td><span style="padding:3px 8px;border-radius:999px;font-size:11px;font-weight:600;background:${invBg};color:${invCol};" title="${esc(u.invite_error || u.invite_sent_at || "")}">${esc(invSt)}</span></td>
                    <td style="font-size:12px;">${esc(u.last_login || "Never")}</td>
                    <td>
                      <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;" data-edit-staff="${u.id}">Edit / Perms</button>
                        ${!u.is_primary_owner ? `
                          ${st === "pending_invitation" || invSt === "failed" ? `<button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;" data-resend-staff="${u.id}">Resend Invite</button>` : ""}
                          <button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;" data-toggle-staff="${u.id}" data-cur-st="${esc(st)}">${st === "active" ? "Suspend" : "Activate"}</button>
                          <button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;" data-revoke-staff="${u.id}">Revoke</button>
                          <button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;color:#dc2626;" data-del-staff="${u.id}">Delete</button>
                        ` : ""}
                      </div>
                    </td>
                  </tr>`;
                })
                .join("") || '<tr><td colspan="9" style="text-align:center;color:#64748b;padding:18px;">No matching employees found</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="padding:22px;margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0 0 4px;font-size:18px;">Dynamic Admin Portal Section-Wise Sub-Admin Assignments</h3>
            <p style="margin:0;color:#64748b;font-size:12.5px;">Automatically discovered from your live Admin Portal sidebar (${discoverPortalSections().length} sections). Assign or remove employees per section.</p>
          </div>
        </div>
        <div style="overflow-x:auto;max-height:420px;">
          <table class="data-table" style="width:100%;border-collapse:collapse;">
            <thead>
              <tr>
                <th>Admin Portal Section</th>
                <th>Status</th>
                <th>Assigned Employees / Sub-Admins</th>
                <th>Assign Sub-Admin</th>
              </tr>
            </thead>
            <tbody>
              ${(() => {
                const staffOnly = _rbacData.users.filter((x) => !x.is_primary_owner && x.role !== "Super Admin");
                return discoverPortalSections().map((sec) => {
                  const assigned = staffOnly.filter((u) => isUserAssignedToSection(u, sec));
                  const unassignedStaff = staffOnly.filter((u) => !assigned.some((a) => a.id === u.id));
                  return `
                    <tr>
                      <td><strong>${esc(sec.label)}</strong><div style="font-size:11px;color:#64748b;"><code>${esc(sec.id)}</code></div></td>
                      <td>${assigned.length
                        ? `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:#DCFCE7;color:#166534;">Assigned (${assigned.length})</span>`
                        : `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:#FEF3C7;color:#92400E;">Unassigned</span>`}</td>
                      <td>
                        ${assigned.length
                          ? assigned.map((a) => `
                            <div style="display:inline-flex;align-items:center;gap:6px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:4px 8px;margin:2px;font-size:12px;">
                              <span><strong>${esc(a.full_name || a.username)}</strong> (${esc(a.email || a.username)}) • ${esc(a.role)} [${esc(a.status || "active")}]</span>
                              <button type="button" data-unassign-sec="${esc(sec.id)}" data-unassign-emp="${a.id}" data-sec-label="${esc(sec.label)}" style="border:0;background:none;color:#dc2626;cursor:pointer;font-weight:700;" title="Remove from section">✕</button>
                            </div>`).join("")
                          : '<span style="color:#64748b;font-size:12px;">No Sub-Admin Assigned</span>'}
                      </td>
                      <td>
                        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                          ${unassignedStaff.length ? `
                            <select class="form-control" data-sec-sel="${esc(sec.id)}" style="padding:4px 8px;font-size:12px;max-width:170px;">
                              <option value="">Select Employee...</option>
                              ${unassignedStaff.map((s) => `<option value="${s.id}">${esc(s.full_name || s.username)}</option>`).join("")}
                            </select>
                            <button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;" data-assign-sec="${esc(sec.id)}" data-sec-label="${esc(sec.label)}">Assign</button>
                          ` : ""}
                          <button type="button" class="btn btn-outline" style="padding:4px 8px;font-size:11.5px;" data-new-for-sec="${esc(sec.id)}">+ New</button>
                        </div>
                      </td>
                    </tr>`;
                }).join("");
              })()}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="padding:22px;">
        <h3 style="margin:0 0 12px;font-size:17px;">Admin Security &amp; Activity Audit Logs</h3>
        <div style="overflow-x:auto;max-height:320px;">
          <table class="data-table" style="width:100%;border-collapse:collapse;">
            <thead>
              <tr><th>Time</th><th>Admin</th><th>Action</th><th>Module</th><th>Target</th><th>Summary</th></tr>
            </thead>
            <tbody>
              ${_rbacData.logs
                .map(
                  (l) => `
                <tr>
                  <td style="font-size:11.5px;white-space:nowrap;">${esc(l.created_at)}</td>
                  <td><strong>${esc(l.admin_username)}</strong></td>
                  <td><span style="font-size:11.5px;font-weight:700;">${esc(l.action)}</span></td>
                  <td>${esc(l.entity_type)}</td>
                  <td>${esc(l.entity_id)}</td>
                  <td style="font-size:12px;">${esc(l.details)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    panel.querySelector("#rbac-add-staff-btn").onclick = () => openStaffModal(null);
    panel.querySelector("#rbac-open-roles-btn").onclick = openRolesModal;
    panel.querySelectorAll("[data-new-for-sec]").forEach((b) => {
      b.onclick = () => openStaffModal(null, b.getAttribute("data-new-for-sec"));
    });
    panel.querySelectorAll("[data-assign-sec]").forEach((b) => {
      b.onclick = async () => {
        const secId = b.getAttribute("data-assign-sec");
        const secLabel = b.getAttribute("data-sec-label") || secId;
        const sel = panel.querySelector(`[data-sec-sel="${secId}"]`);
        const empId = Number(sel && sel.value);
        if (!empId) return alert("Please select an employee first.");
        await fetch("/api/admin/rbac/assign-section", {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ section_id: secId, section_label: secLabel, employee_id: empId, action: "assign", section_perms: TAB_PERMS[secId] || [] }),
        });
        loadRbacCenter();
      };
    });
    panel.querySelectorAll("[data-unassign-sec]").forEach((b) => {
      b.onclick = async () => {
        const secId = b.getAttribute("data-unassign-sec");
        const empId = Number(b.getAttribute("data-unassign-emp"));
        const secLabel = b.getAttribute("data-sec-label") || secId;
        await fetch("/api/admin/rbac/assign-section", {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ section_id: secId, section_label: secLabel, employee_id: empId, action: "remove", section_perms: TAB_PERMS[secId] || [] }),
        });
        loadRbacCenter();
      };
    });
    panel.querySelectorAll("[data-emp-flt]").forEach((b) => {
      b.onclick = () => { _empStatusFilter = b.getAttribute("data-emp-flt"); renderRbacCenter(panel); };
    });
    const srchEl = panel.querySelector("#rbac-emp-search");
    if (srchEl) {
      srchEl.oninput = (e) => { _empSearch = e.target.value; renderRbacCenter(panel); };
    }
    panel.querySelectorAll("[data-resend-staff]").forEach((b) => {
      b.onclick = async () => {
        const uid = Number(b.getAttribute("data-resend-staff"));
        const res = await fetch("/api/admin/rbac/staff-status", { method: "POST", headers: authHeaders(), body: JSON.stringify({ id: uid, action: "resend_invite" }) });
        const d = await res.json();
        alert(d.invite_sent ? "Invitation email sent successfully!" : ("Invite link generated, but email failed: " + (d.invite_error || "Check email settings")));
        loadRbacCenter();
      };
    });
    panel.querySelectorAll("[data-edit-staff]").forEach((b) => {
      b.onclick = () => openStaffModal(_rbacData.users.find((x) => x.id === Number(b.getAttribute("data-edit-staff"))));
    });
    panel.querySelectorAll("[data-toggle-staff]").forEach((b) => {
      b.onclick = async () => {
        const uid = Number(b.getAttribute("data-toggle-staff"));
        const cur = b.getAttribute("data-cur-st");
        const act = cur === "active" ? "suspend" : "activate";
        if (!confirm(`Are you sure you want to ${act} this staff account?`)) return;
        await fetch("/api/admin/rbac/staff-status", { method: "POST", headers: authHeaders(), body: JSON.stringify({ id: uid, action: act }) });
        loadRbacCenter();
      };
    });
    panel.querySelectorAll("[data-revoke-staff]").forEach((b) => {
      b.onclick = async () => {
        const uid = Number(b.getAttribute("data-revoke-staff"));
        await fetch("/api/admin/rbac/staff-status", { method: "POST", headers: authHeaders(), body: JSON.stringify({ id: uid, action: "revoke_sessions" }) });
        alert("All active sessions for this staff member have been revoked.");
      };
    });
    panel.querySelectorAll("[data-del-staff]").forEach((b) => {
      b.onclick = async () => {
        const uid = Number(b.getAttribute("data-del-staff"));
        if (!confirm("Permanently delete this staff account?")) return;
        await fetch("/api/admin/users", { method: "DELETE", headers: authHeaders(), body: JSON.stringify({ id: uid }) });
        loadRbacCenter();
      };
    });
  }

  function buildMatrixHtml(selectedPerms) {
    const pset = new Set(selectedPerms || []);
    const allActs = ["view", "create", "edit", "delete", "publish", "approve", "export", "settings"];
    return `
      <div style="display:flex;gap:8px;margin-bottom:8px;">
        <button type="button" class="btn btn-outline" id="rbac-mat-all" style="padding:4px 10px;font-size:12px;">Select All</button>
        <button type="button" class="btn btn-outline" id="rbac-mat-clear" style="padding:4px 10px;font-size:12px;">Clear All</button>
      </div>
      <div style="overflow-x:auto;max-height:280px;border:1px solid #e2e8f0;border-radius:8px;">
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead style="background:#f8fafc;position:sticky;top:0;">
            <tr>
              <th style="text-align:left;padding:8px;">Module</th>
              ${allActs.map((a) => `<th style="padding:6px;text-transform:capitalize;">${a}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${_rbacData.modules
              .map(
                (m) => `
              <tr style="border-top:1px solid #f1f5f9;">
                <td style="padding:7px 8px;font-weight:700;">${esc(m.label)}</td>
                ${allActs
                  .map((a) =>
                    m.actions.includes(a)
                      ? `<td style="text-align:center;padding:6px;"><input type="checkbox" class="rbac-perm-chk" value="${m.key}.${a}" ${pset.has(`${m.key}.${a}`) ? "checked" : ""} /></td>`
                      : `<td style="text-align:center;color:#cbd5e1;">&mdash;</td>`
                  )
                  .join("")}
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function openStaffModal(staff, preselectSectionId) {
    const isEdit = !!staff;
    let initPerms = [];
    let initSecs = [];
    try {
      initPerms = staff ? JSON.parse(staff.permissions_json || "[]") : JSON.parse((_rbacData.roles[0] || {}).permissions_json || "[]");
      initSecs = staff ? getUserSections(staff) : (preselectSectionId ? [preselectSectionId] : []);
    } catch {}
    const secSet = new Set(initSecs);
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;inset:0;z-index:26000;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;padding:16px;";
    wrap.innerHTML = `
      <div style="background:#fff;border-radius:16px;max-width:860px;width:100%;max-height:92vh;overflow-y:auto;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,0.28);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="margin:0;">${isEdit ? "Edit Employee &amp; Permissions" : "Add New Employee / Sub-Admin"}</h3>
          <button type="button" id="rbac-st-close" style="background:none;border:0;font-size:22px;cursor:pointer;">&times;</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-bottom:12px;">
          <input id="rbac-st-code" class="form-control" disabled value="${esc(staff?.employee_code || "Auto-generated (ARV-EMP-XXXX)")}" title="Employee ID" />
          <input id="rbac-st-name" class="form-control" placeholder="Employee Full Name *" value="${esc(staff?.full_name || "")}" />
          <input id="rbac-st-email" class="form-control" placeholder="Employee Email Address *" value="${esc(staff?.email || "")}" />
          <input id="rbac-st-user" class="form-control" placeholder="Login Username (defaults to email)" value="${esc(staff?.username || "")}" />
          <input id="rbac-st-dept" list="rbac-dept-list" class="form-control" placeholder="Department *" value="${esc(staff?.department || "Product Management")}" />
          <datalist id="rbac-dept-list">
            <option value="Product Management"></option><option value="Inventory Management"></option><option value="Order Management"></option><option value="Optical Department"></option><option value="Billing Department"></option><option value="CRM Department"></option><option value="Customer Support"></option><option value="Marketing Department"></option><option value="Accounts Department"></option><option value="Shipping Department"></option><option value="Website Management"></option>
          </datalist>
          <input id="rbac-st-desig" list="rbac-desig-list" class="form-control" placeholder="Designation *" value="${esc(staff?.designation || "Product Manager")}" />
          <datalist id="rbac-desig-list">
            <option value="Product Manager"></option><option value="Product Upload Executive"></option><option value="Inventory Manager"></option><option value="Billing Executive"></option><option value="Optical Specialist"></option><option value="CRM Executive"></option><option value="Customer Support Executive"></option><option value="Marketing Executive"></option><option value="Order Processing Executive"></option><option value="Accounts Executive"></option>
          </datalist>
          <input id="rbac-st-phone" class="form-control" placeholder="Mobile Number" value="${esc(staff?.phone || "")}" />
          <input id="rbac-st-jdate" type="date" class="form-control" value="${esc(staff?.joining_date || new Date().toISOString().slice(0, 10))}" title="Joining Date" />
          <select id="rbac-st-role" class="form-control" ${staff?.is_primary_owner ? "disabled" : ""}>
            ${staff?.role === "Super Admin" ? '<option value="Super Admin" selected>Super Admin</option>' : ""}
            ${_rbacData.roles.map((r) => `<option value="${esc(r.name)}" ${staff?.role === r.name ? "selected" : ""}>${esc(r.name)}</option>`).join("")}
          </select>
          <input id="rbac-st-pass" type="password" class="form-control" placeholder="${isEdit ? "New Password (leave blank to keep)" : "Leave blank to email secure invite link"}" />
        </div>
        <div style="margin-bottom:12px;">
          <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Actual Admin Portal Sections (Discovered Automatically)</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:6px;padding:10px;border:1px solid #e2e8f0;border-radius:10px;max-height:170px;overflow-y:auto;">
            ${discoverPortalSections().map((sec) => `
              <label style="display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
                <input type="checkbox" class="rbac-sec-chk" value="${esc(sec.id)}" ${secSet.has(sec.id) ? "checked" : ""} />
                <span>${esc(sec.label)}</span>
              </label>
            `).join("")}
          </div>
        </div>
        <div style="margin-bottom:12px;">
          <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Module &amp; Action Permission Matrix</div>
          ${buildMatrixHtml(initPerms)}
        </div>
        <div id="rbac-st-msg" style="font-size:12.5px;margin-bottom:10px;"></div>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" class="btn btn-outline" id="rbac-st-cancel">Cancel</button>
          <button type="button" class="btn btn-gold" id="rbac-st-save">${isEdit ? "Save Employee &amp; Permissions" : "Save Employee &amp; Send Invitation"}</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    wrap.querySelector("#rbac-st-close").onclick = close;
    wrap.querySelector("#rbac-st-cancel").onclick = close;
    wrap.querySelector("#rbac-mat-all").onclick = () => wrap.querySelectorAll(".rbac-perm-chk").forEach((c) => (c.checked = true));
    wrap.querySelector("#rbac-mat-clear").onclick = () => wrap.querySelectorAll(".rbac-perm-chk").forEach((c) => (c.checked = false));
    wrap.querySelector("#rbac-st-role").onchange = (e) => {
      const r = _rbacData.roles.find((x) => x.name === e.target.value);
      if (!r) return;
      let rp = [];
      try { rp = JSON.parse(r.permissions_json || "[]"); } catch {}
      const rset = new Set(rp);
      wrap.querySelectorAll(".rbac-perm-chk").forEach((c) => { c.checked = rset.has(c.value); });
    };
    wrap.querySelector("#rbac-st-save").onclick = async () => {
      const perms = Array.from(wrap.querySelectorAll(".rbac-perm-chk:checked")).map((c) => c.value);
      const assigned_sections = Array.from(wrap.querySelectorAll(".rbac-sec-chk:checked")).map((c) => c.value);
      assigned_sections.forEach((secId) => {
        (TAB_PERMS[secId] || []).forEach((p) => {
          if (p !== "__super_admin__" && !perms.includes(p)) perms.push(p);
        });
      });
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          id: staff?.id || null,
          full_name: wrap.querySelector("#rbac-st-name").value.trim(),
          email: wrap.querySelector("#rbac-st-email").value.trim(),
          username: wrap.querySelector("#rbac-st-user").value.trim() || wrap.querySelector("#rbac-st-email").value.trim(),
          department: wrap.querySelector("#rbac-st-dept").value.trim(),
          designation: wrap.querySelector("#rbac-st-desig").value.trim(),
          phone: wrap.querySelector("#rbac-st-phone").value.trim(),
          joining_date: wrap.querySelector("#rbac-st-jdate").value,
          role: wrap.querySelector("#rbac-st-role").value,
          password: wrap.querySelector("#rbac-st-pass").value,
          permissions: perms,
          assigned_sections: assigned_sections,
        }),
      });
      const d = await res.json();
      if (!d.ok) {
        wrap.querySelector("#rbac-st-msg").style.color = "#dc2626";
        wrap.querySelector("#rbac-st-msg").textContent = d.error || "Save failed";
        return;
      }
      close();
      loadRbacCenter();
    };
  }

  function openRolesModal() {
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;inset:0;z-index:26000;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;padding:16px;";
    wrap.innerHTML = `
      <div style="background:#fff;border-radius:16px;max-width:820px;width:100%;max-height:92vh;overflow-y:auto;padding:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="margin:0;">Create / Edit Custom Role</h3>
          <button type="button" id="rbac-rl-close" style="background:none;border:0;font-size:22px;cursor:pointer;">&times;</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
          <input id="rbac-rl-name" class="form-control" placeholder="Role Name (e.g. Store Supervisor)" />
          <input id="rbac-rl-desc" class="form-control" placeholder="Role Description" />
        </div>
        ${buildMatrixHtml([])}
        <label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;">
          <input type="checkbox" id="rbac-rl-apply" checked />
          <span>Update permissions for all existing staff assigned to this role</span>
        </label>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
          <button type="button" class="btn btn-outline" id="rbac-rl-cancel">Close</button>
          <button type="button" class="btn btn-gold" id="rbac-rl-save">Save Custom Role</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    wrap.querySelector("#rbac-rl-close").onclick = close;
    wrap.querySelector("#rbac-rl-cancel").onclick = close;
    wrap.querySelector("#rbac-mat-all").onclick = () => wrap.querySelectorAll(".rbac-perm-chk").forEach((c) => (c.checked = true));
    wrap.querySelector("#rbac-mat-clear").onclick = () => wrap.querySelectorAll(".rbac-perm-chk").forEach((c) => (c.checked = false));
    wrap.querySelector("#rbac-rl-save").onclick = async () => {
      const perms = Array.from(wrap.querySelectorAll(".rbac-perm-chk:checked")).map((c) => c.value);
      const res = await fetch("/api/admin/rbac/roles", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          name: wrap.querySelector("#rbac-rl-name").value.trim(),
          description: wrap.querySelector("#rbac-rl-desc").value.trim(),
          permissions: perms,
          apply_to_staff: wrap.querySelector("#rbac-rl-apply").checked,
        }),
      });
      const d = await res.json();
      if (!d.ok) return alert(d.error || "Failed to save role");
      close();
      loadRbacCenter();
    };
  }

  function initRbacAdmin() {
    enhanceLoginScreen();
    enforceSidebarVisibility();
    setInterval(enforceSidebarVisibility, 1200);
    const usersNav = document.querySelector('.sidebar-nav .nav-btn[data-tab="tab-users"]');
    if (usersNav) {
      usersNav.addEventListener("click", () => setTimeout(loadRbacCenter, 80));
    }
  }

  window.initRbacAdmin = initRbacAdmin;
  window.loadRbacCenter = loadRbacCenter;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRbacAdmin);
  } else {
    initRbacAdmin();
  }
})();
