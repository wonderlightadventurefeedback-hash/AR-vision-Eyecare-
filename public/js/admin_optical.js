(function () {
  "use strict";

  const OPTICAL_ORDER_STAGES = [
    "Order Placed",
    "Payment Verified",
    "Prescription Verification",
    "Lens Processing",
    "Frame and Lens Assembly",
    "Quality Check",
    "Packed",
    "Shipped",
    "Delivered",
  ];

  const RX_STATUSES = ["Pending", "Under Review", "Verified", "Rejected", "Correction Required"];

  let _optCfg = null;
  let _prods = [];
  let _rxList = [];
  let _orders = [];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function authHeaders() {
    const t = localStorage.getItem("ar_admin_token") || "";
    return {
      "Content-Type": "application/json",
      Authorization: t ? "Bearer " + t : "",
      "X-Admin-Token": t,
    };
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

  async function loadOpticalAdmin() {
    try {
      const [r1, r2, r3] = await Promise.all([
        fetch("/api/admin/optical-config", { headers: authHeaders(), cache: "no-store" }),
        fetch("/api/admin/prescriptions", { headers: authHeaders(), cache: "no-store" }),
        fetch("/api/admin/orders", { headers: authHeaders(), cache: "no-store" }),
      ]);
      const d1 = await r1.json();
      if (d1 && d1.ok) {
        _optCfg = d1.config;
        _prods = d1.products || [];
        renderOpticalConfig();
        renderProductOverrideEditor();
      }
      const d2 = await r2.json();
      if (d2 && d2.ok) {
        _rxList = d2.prescriptions || [];
        renderRxList();
      }
      const d3 = await r3.json();
      if (d3 && d3.ok) {
        _orders = d3.orders || [];
        renderOpticalOrders();
      }
    } catch {}
  }

  function renderOpticalConfig() {
    if (!_optCfg) return;
    document.getElementById("aopt-enabled").checked = Boolean(_optCfg.customization_enabled);
    const eye = _optCfg.eye_testing || {};
    document.getElementById("aopt-eye-enabled").checked = Boolean(eye.enabled);
    document.getElementById("aopt-eye-slots").value = (eye.time_slots || []).join(", ");

    const fo = _optCfg.frame_options || {};
    document.getElementById("aopt-frame-shapes").value = (fo.shapes || []).join(", ");
    document.getElementById("aopt-frame-colours").value = (fo.colours || []).join(", ");
    document.getElementById("aopt-frame-materials").value = (fo.materials || []).join(", ");
    document.getElementById("aopt-frame-sizes").value = (fo.sizes || []).join(", ");

    const renderPriceTable = (containerId, list, groupKey, flagKey) => {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = (list || [])
        .map(
          (it, idx) => `
          <tr>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><strong>${esc(it.name)}</strong></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <input type="number" class="form-control aopt-price" data-group="${groupKey}" data-idx="${idx}" value="${Number(it.price || 0)}" style="width:110px;" />
            </td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <label style="display:flex;align-items:center;gap:6px;font-size:12px;">
                <input type="checkbox" class="aopt-flag" data-group="${groupKey}" data-flag="${flagKey}" data-idx="${idx}" ${it[flagKey] !== false ? "checked" : ""} /> Active
              </label>
            </td>
          </tr>`
        )
        .join("");
    };

    renderPriceTable("aopt-lt-body", _optCfg.lens_types, "lens_types", "enabled");
    renderPriceTable("aopt-idx-body", _optCfg.lens_indices, "lens_indices", "available");
    renderPriceTable("aopt-coat-body", _optCfg.lens_coatings, "lens_coatings", "enabled");
    renderPriceTable("aopt-col-body", _optCfg.lens_colours, "lens_colours", "enabled");
    renderPriceTable("aopt-srv-body", _optCfg.optical_services, "optical_services", "enabled");
  }

  function renderProductOverrideEditor() {
    const sel = document.getElementById("aopt-prod-select");
    if (!sel) return;
    if (!sel.options.length || sel.options.length !== _prods.length) {
      sel.innerHTML = _prods.map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${esc(p.id)})</option>`).join("");
    }
    const pid = sel.value || (_prods[0] && _prods[0].id) || "";
    const ov = ((_optCfg && _optCfg.product_overrides) || {})[pid] || {};
    const disChk = document.getElementById("aopt-prod-disable");
    if (disChk) disChk.checked = Boolean(ov.disable_customization);

    const ltWrap = document.getElementById("aopt-prod-lt-list");
    if (ltWrap && _optCfg) {
      const disLt = new Set(ov.disabled_lens_types || []);
      ltWrap.innerHTML = (_optCfg.lens_types || [])
        .map(
          (lt) => `
          <label style="display:inline-flex;align-items:center;gap:5px;font-size:12px;background:#f9fafb;border:1px solid #e5e7eb;padding:4px 8px;border-radius:6px;">
            <input type="checkbox" class="aopt-prod-lt-allow" value="${esc(lt.id)}" ${!disLt.has(lt.id) ? "checked" : ""} /> ${esc(lt.name)}
          </label>`
        )
        .join("");
    }
  }

  function renderRxList() {
    const tb = document.getElementById("aopt-rx-body");
    if (!tb) return;
    if (!_rxList.length) {
      tb.innerHTML = '<tr><td colspan="7" style="padding:12px;color:#6b7280;">No prescriptions recorded yet.</td></tr>';
      return;
    }
    tb.innerHTML = _rxList
      .map((r) => {
        const detail =
          r.entry_mode === "upload"
            ? `<button type="button" class="btn btn-outline btn-sm" onclick="window._aoptOpenRx('${esc(r.prescription_ref)}')">View File (${esc(r.file_name)})</button>`
            : `<code>${esc(String(r.manual_json || "").slice(0, 80))}</code>`;
        const curSt = r.status || "Pending";
        const opts = RX_STATUSES.map((s) => `<option value="${s}" ${curSt === s ? "selected" : ""}>${s}</option>`).join("");
        return `
          <tr>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><code>${esc(r.prescription_ref)}</code></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(r.order_number || "In Cart")}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(r.lens_type)}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${detail}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <select id="rx-st-${esc(r.prescription_ref)}" class="form-control" style="min-width:140px;">${opts}</select>
            </td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <input id="rx-note-${esc(r.prescription_ref)}" class="form-control" value="${esc(r.review_notes || "")}" placeholder="Verification note" style="min-width:140px;" />
            </td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <button type="button" class="btn btn-gold btn-sm" onclick="window._aoptSaveRxStatus('${esc(r.prescription_ref)}')">Save</button>
            </td>
          </tr>`;
      })
      .join("");
  }

  function renderOpticalOrders() {
    const tb = document.getElementById("aopt-orders-body");
    if (!tb) return;
    if (!_orders.length) {
      tb.innerHTML = '<tr><td colspan="6" style="padding:12px;color:#6b7280;">No orders found.</td></tr>';
      return;
    }
    tb.innerHTML = _orders
      .slice(0, 50)
      .map((ord) => {
        let items = [];
        try {
          items = JSON.parse(ord.items_json || "[]");
        } catch {}
        const itemSummary = items
          .map((it) => {
            const cs = it.customization_summary;
            if (!cs) return `${esc(it.name)} (${esc(it.lensType || "Standard")}) ×${it.qty || 1}`;
            return `<strong>${esc(it.name)}</strong> ×${it.qty || 1}<br><small style="color:#4b5563;">Frame: ${esc(cs.frame)} | Lens: ${esc(cs.lens_type)} ${esc(cs.index)} | Coatings: ${esc((cs.coatings || []).join(", ") || "Standard")} | Rx: ${esc(cs.prescription_ref || "N/A")}</small>`;
          })
          .join("<hr style='margin:4px 0;border:none;border-top:1px dashed #e5e7eb;'/>");
        const curSt = ord.status || "Order Placed";
        const allStages = Array.from(new Set([...OPTICAL_ORDER_STAGES, curSt]));
        return `
          <tr>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><strong>${esc(ord.order_number)}</strong><br><small>${esc(ord.created_at)}</small></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${esc(ord.customer_name)}<br><small>${esc(ord.phone || ord.email || "")}</small></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">${itemSummary || "—"}</td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;"><strong>₹${Number(ord.total_amount || 0).toLocaleString("en-IN")}</strong><br><small>${esc(ord.payment_method || "")}</small></td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <select id="ord-st-${ord.id}" class="form-control" style="min-width:170px;">
                ${allStages.map((st) => `<option value="${esc(st)}" ${curSt === st ? "selected" : ""}>${esc(st)}</option>`).join("")}
              </select>
            </td>
            <td style="padding:8px;border-top:1px solid #e5e7eb;">
              <button type="button" class="btn btn-gold btn-sm" onclick="window._aoptUpdateOrderStatus(${ord.id})">Update</button>
            </td>
          </tr>`;
      })
      .join("");
  }

  window._aoptOpenRx = async function (ref) {
    const res = await fetch("/api/admin/prescription-file?ref=" + encodeURIComponent(ref), { headers: authHeaders() });
    if (!res.ok) {
      alert("Unable to load prescription file.");
      return;
    }
    const blob = await res.blob();
    window.open(URL.createObjectURL(blob), "_blank");
  };

  window._aoptSaveRxStatus = async function (ref) {
    const status = document.getElementById("rx-st-" + ref).value;
    const review_notes = document.getElementById("rx-note-" + ref).value.trim();
    const res = await fetch("/api/admin/prescription-status", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ prescription_ref: ref, status, review_notes }),
    });
    const d = await res.json();
    const msg = document.getElementById("aopt-msg");
    if (d && d.ok) {
      msg.textContent = `Prescription ${ref} updated to "${status}".`;
      msg.style.color = "#166534";
    } else {
      msg.textContent = (d && d.error) || "Failed to update prescription status.";
      msg.style.color = "#b91c1c";
    }
  };

  window._aoptUpdateOrderStatus = async function (orderId) {
    const status = document.getElementById("ord-st-" + orderId).value;
    const res = await fetch("/api/admin/orders", {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ id: orderId, status }),
    });
    const d = await res.json();
    const msg = document.getElementById("aopt-msg");
    if (d && d.ok) {
      msg.textContent = `Order #${orderId} status updated to "${status}".`;
      msg.style.color = "#166534";
    } else {
      msg.textContent = (d && d.error) || "Failed to update order status.";
      msg.style.color = "#b91c1c";
    }
  };

  function collectConfigFromUI() {
    if (!_optCfg) return null;
    _optCfg.customization_enabled = document.getElementById("aopt-enabled").checked;
    _optCfg.eye_testing = _optCfg.eye_testing || {};
    _optCfg.eye_testing.enabled = document.getElementById("aopt-eye-enabled").checked;
    _optCfg.eye_testing.time_slots = document.getElementById("aopt-eye-slots").value.split(",").map((s) => s.trim()).filter(Boolean);

    const csv = (id) => document.getElementById(id).value.split(",").map((s) => s.trim()).filter(Boolean);
    _optCfg.frame_options = {
      shapes: csv("aopt-frame-shapes"),
      colours: csv("aopt-frame-colours"),
      materials: csv("aopt-frame-materials"),
      sizes: csv("aopt-frame-sizes"),
    };

    document.querySelectorAll(".aopt-price").forEach((inp) => {
      const grp = inp.getAttribute("data-group");
      const idx = Number(inp.getAttribute("data-idx"));
      if (_optCfg[grp] && _optCfg[grp][idx]) _optCfg[grp][idx].price = Math.max(0, Number(inp.value || 0));
    });
    document.querySelectorAll(".aopt-flag").forEach((cb) => {
      const grp = cb.getAttribute("data-group");
      const flg = cb.getAttribute("data-flag");
      const idx = Number(cb.getAttribute("data-idx"));
      if (_optCfg[grp] && _optCfg[grp][idx]) _optCfg[grp][idx][flg] = cb.checked;
    });

    const pid = document.getElementById("aopt-prod-select").value;
    if (pid) {
      _optCfg.product_overrides = _optCfg.product_overrides || {};
      const disabledLts = [];
      document.querySelectorAll(".aopt-prod-lt-allow").forEach((cb) => {
        if (!cb.checked) disabledLts.push(cb.value);
      });
      _optCfg.product_overrides[pid] = {
        disable_customization: document.getElementById("aopt-prod-disable").checked,
        disabled_lens_types: disabledLts,
      };
    }
    return _optCfg;
  }

  function initAdminOptical() {
    const sidebarNav = document.querySelector(".sidebar-nav") || document.querySelector("aside nav");
    const mainContent = document.querySelector(".main-content") || document.querySelector("main");
    if (!sidebarNav || !mainContent || document.getElementById("tab-arv-optical")) return;

    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.setAttribute("data-tab", "tab-arv-optical");
    btn.innerHTML = `<span class="nav-icon">👓</span><span class="nav-label">Optical &amp; Lens Config</span>`;
    sidebarNav.appendChild(btn);

    const sec = document.createElement("section");
    sec.id = "tab-arv-optical";
    sec.className = "tab-panel";
    sec.style.display = "none";
    sec.innerHTML = `
      <div style="padding:20px;max-width:1320px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <h2 style="margin:0 0 4px;">Optical Customization, Frame, Prescription &amp; Order Control Center</h2>
            <p style="margin:0;color:#666;font-size:13px;">Manage frame options, lens types, indices, coatings, colours, per-product compatibility, protected prescriptions, and the 9-step optical order workflow.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="aopt-refresh-btn">↻ Refresh</button>
            <button type="button" class="btn btn-outline btn-sm" id="aopt-draft-btn">Save Draft</button>
            <a href="/eyeglasses" target="_blank" class="btn btn-outline btn-sm">Preview Storefront ↗</a>
            <button type="button" class="btn btn-gold" id="aopt-save-btn">Publish Optical Settings</button>
          </div>
        </div>
        <span id="aopt-msg" style="font-size:13px;font-weight:700;display:block;margin-bottom:10px;"></span>

        <!-- Global + Frame Management -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;margin-bottom:18px;">
          <div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin-bottom:14px;">
            <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;"><input type="checkbox" id="aopt-enabled" /> Enable Eyewear Customization Flow</label>
            <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;"><input type="checkbox" id="aopt-eye-enabled" /> Enable Eye-Testing Booking (when active stores exist)</label>
            <div style="flex:1;min-width:240px;">
              <label style="font-size:11.5px;font-weight:700;">Eye-Test Time Slots</label>
              <input id="aopt-eye-slots" class="form-control" />
            </div>
          </div>
          <h3 style="margin:0 0 10px;font-size:15px;">Frame Management (Global Options)</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
            <div><label style="font-size:11.5px;font-weight:700;">Frame Shapes</label><input id="aopt-frame-shapes" class="form-control" /></div>
            <div><label style="font-size:11.5px;font-weight:700;">Frame Colours</label><input id="aopt-frame-colours" class="form-control" /></div>
            <div><label style="font-size:11.5px;font-weight:700;">Frame Materials</label><input id="aopt-frame-materials" class="form-control" /></div>
            <div><label style="font-size:11.5px;font-weight:700;">Frame Sizes</label><input id="aopt-frame-sizes" class="form-control" /></div>
          </div>
        </div>

        <!-- Per-Product Compatibility -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;margin-bottom:18px;">
          <h3 style="margin:0 0 10px;font-size:15px;">Per-Product Customization &amp; Compatibility</h3>
          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:10px;">
            <select id="aopt-prod-select" class="form-control" style="max-width:360px;"></select>
            <label style="display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;"><input type="checkbox" id="aopt-prod-disable" /> Disable Customization for this Product</label>
          </div>
          <div id="aopt-prod-lt-list" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:16px;margin-bottom:20px;">
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;">
            <h3 style="margin:0 0 10px;font-size:15px;">Lens Types &amp; Pricing</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;"><tbody id="aopt-lt-body"></tbody></table>
          </div>
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;">
            <h3 style="margin:0 0 10px;font-size:15px;">Lens Materials &amp; Indices</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;"><tbody id="aopt-idx-body"></tbody></table>
          </div>
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;">
            <h3 style="margin:0 0 10px;font-size:15px;">Lens Coatings &amp; Features</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;"><tbody id="aopt-coat-body"></tbody></table>
          </div>
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;">
            <h3 style="margin:0 0 10px;font-size:15px;">Lens Colours &amp; Accessories</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;"><tbody id="aopt-col-body"></tbody></table>
            <h4 style="margin:14px 0 8px;font-size:14px;">Additional Services</h4>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;"><tbody id="aopt-srv-body"></tbody></table>
          </div>
        </div>

        <!-- Optical Orders 9-Step Workflow -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;margin-bottom:20px;">
          <h3 style="margin:0 0 10px;font-size:15px;">Optical Orders &amp; 9-Step Processing Workflow</h3>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
              <thead>
                <tr style="background:#f9fafb;">
                  <th style="padding:8px;">Order</th>
                  <th style="padding:8px;">Customer</th>
                  <th style="padding:8px;">Customized Items &amp; Rx</th>
                  <th style="padding:8px;">Total</th>
                  <th style="padding:8px;">Optical Stage</th>
                  <th style="padding:8px;">Action</th>
                </tr>
              </thead>
              <tbody id="aopt-orders-body"></tbody>
            </table>
          </div>
        </div>

        <!-- Prescription Verification Queue -->
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:16px;">
          <h3 style="margin:0 0 10px;font-size:15px;">Protected Prescription Verification Queue</h3>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
              <thead>
                <tr style="background:#f9fafb;">
                  <th style="padding:8px;">Rx Ref</th>
                  <th style="padding:8px;">Order</th>
                  <th style="padding:8px;">Lens Type</th>
                  <th style="padding:8px;">Details / File</th>
                  <th style="padding:8px;">Verification Status</th>
                  <th style="padding:8px;">Review Notes</th>
                  <th style="padding:8px;">Action</th>
                </tr>
              </thead>
              <tbody id="aopt-rx-body"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    mainContent.appendChild(sec);

    btn.addEventListener("click", () => {
      activateTab("tab-arv-optical");
      loadOpticalAdmin();
    });
    document.getElementById("aopt-refresh-btn").onclick = loadOpticalAdmin;
    document.getElementById("aopt-prod-select").onchange = renderProductOverrideEditor;

    async function saveMode(mode) {
      const cfg = collectConfigFromUI();
      if (!cfg) return;
      const res = await fetch("/api/admin/optical-config", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ ...cfg, _mode: mode }),
      });
      const d = await res.json();
      const msg = document.getElementById("aopt-msg");
      if (d && d.ok) {
        msg.textContent = mode === "draft" ? "Optical draft saved!" : "Optical customization settings published!";
        msg.style.color = "#166534";
      } else {
        msg.textContent = (d && d.error) || "Failed to save optical settings.";
        msg.style.color = "#b91c1c";
      }
    }

    document.getElementById("aopt-draft-btn").onclick = () => saveMode("draft");
    document.getElementById("aopt-save-btn").onclick = () => saveMode("publish");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdminOptical);
  } else {
    initAdminOptical();
  }
})();
