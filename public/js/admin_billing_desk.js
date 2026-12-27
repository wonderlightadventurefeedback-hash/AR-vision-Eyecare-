(function () {
  "use strict";

  function getHeaders() {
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

  function hasPerm(perm) {
    try {
      const u = JSON.parse(localStorage.getItem("ar_admin_user") || "null");
      if (!u) return false;
      if (u.role === "Super Admin" || u.is_primary_owner) return true;
      return (u.permissions || []).includes(perm);
    } catch {
      return false;
    }
  }

  let bdConfig = null;
  let bdProducts = [];
  let bdInvoices = [];
  let bdCartItems = [];
  let bdSelectedProd = null;
  let bdSelLensType = "single_vision";
  let bdSelLensIndex = "index_150";
  let bdSelLensColour = "clear";
  let bdPayManuallyEdited = false;
  let bdTplUpload = { bg: "", logo: "" };

  const DEFAULT_OPTICAL_FALLBACK = {
    frame_options: {
      shapes: ["Round", "Rectangle", "Square", "Oval", "Cat-eye", "Aviator", "Geometric"],
      colours: ["Black", "Brown", "Transparent", "Gold", "Silver", "Blue"],
      materials: ["Metal", "Plastic", "Acetate", "TR90", "Titanium"],
      sizes: ["Small", "Medium", "Large"],
    },
    lens_types: [
      { id: "single_vision", name: "Single Vision", description: "For customers requiring one prescription power, such as distance or reading vision.", price: 500, requires_prescription: true, enabled: true },
      { id: "zero_power", name: "Zero Power", description: "Non-prescription lenses for fashion, UV protection, or everyday screen comfort.", price: 0, requires_prescription: false, enabled: true },
      { id: "bifocal", name: "Bifocal", description: "For customers with both distance and near vision requirements with distinct zones.", price: 1000, requires_prescription: true, enabled: true },
      { id: "progressive", name: "Progressive", description: "For customers requiring multiple vision zones without a visible dividing line.", price: 1500, requires_prescription: true, enabled: true },
      { id: "reading", name: "Reading Lenses", description: "Dedicated near-vision correction for reading and close-up work.", price: 600, requires_prescription: true, enabled: true },
      { id: "computer", name: "Computer Lenses", description: "Lenses designed for computer and digital screen use (optional power or zero power).", price: 400, requires_prescription: false, enabled: true },
      { id: "frame_only", name: "Frame Only", description: "Receive the frame with demo lenses only (no prescription fitting).", price: 0, requires_prescription: false, enabled: true },
    ],
    lens_indices: [
      { id: "index_150", name: "Standard Index 1.50 (CR-39)", thickness_category: "Standard thickness", description: "Suitable for low prescriptions and everyday optical clarity.", price: 0, available: true },
      { id: "index_156", name: "Mid-Index 1.56", thickness_category: "Moderately thinner profile", description: "Balanced lightweight lens option for mild to moderate powers.", price: 300, available: true },
      { id: "index_160", name: "High-Index 1.60", thickness_category: "Thinner & lighter profile", description: "Recommended for moderate prescriptions and rimless/half-rim frames.", price: 800, available: true },
      { id: "index_167", name: "High-Index 1.67", thickness_category: "Slim high-index profile", description: "Designed to reduce edge thickness for stronger prescriptions.", price: 1500, available: true },
      { id: "index_174", name: "Ultra-High-Index 1.74", thickness_category: "Ultra-thin profile", description: "Our slimmest high-index lens material for strong prescriptions.", price: 2400, available: true },
      { id: "polycarbonate", name: "Polycarbonate (Impact-Resistant)", thickness_category: "Lightweight impact-resistant", description: "Durable, shatter-resistant material suited for active lifestyles and kids.", price: 500, available: true },
    ],
    lens_coatings: [
      { id: "anti_reflective", name: "Anti-Reflective Coating", description: "Reduces surface reflections on front and back lens surfaces.", price: 250, enabled: true },
      { id: "blue_light", name: "Blue-Light Filtering", description: "Filters a portion of high-energy visible blue light from digital screens.", price: 350, enabled: true },
      { id: "uv_protection", name: "UV Protection", description: "Helps shield eyes from UVA and UVB rays outdoors.", price: 150, enabled: true },
      { id: "scratch_resistant", name: "Scratch-Resistant Coating", description: "Hard-coat surface layer to resist minor everyday abrasions.", price: 200, enabled: true },
      { id: "photochromic", name: "Photochromic / Transition Lenses", description: "Lenses that darken automatically when exposed to outdoor UV light and clear indoors.", price: 1200, enabled: true },
      { id: "polarized", name: "Polarized Lenses", description: "Filters intense horizontal reflected glare from water, roads, and glass.", price: 1100, enabled: true },
      { id: "tinted", name: "Tinted Lenses", description: "Custom sun-tint shading in selected colour tones.", price: 450, enabled: true },
      { id: "mirror", name: "Mirror Coating", description: "Reflective outer finish layered over tinted or polarized lenses.", price: 500, enabled: true },
      { id: "hydrophobic", name: "Hydrophobic Coating", description: "Water-repellent top layer so raindrops bead and roll off easily.", price: 250, enabled: true },
      { id: "oleophobic", name: "Oleophobic Coating", description: "Smudge- and fingerprint-resistant surface treatment.", price: 250, enabled: true },
    ],
    lens_colours: [
      { id: "clear", name: "Clear", hex: "#F8FAFC", price: 0, enabled: true },
      { id: "grey", name: "Smoke Grey", hex: "#64748B", price: 200, enabled: true },
      { id: "brown", name: "Warm Brown", hex: "#92400E", price: 200, enabled: true },
      { id: "green", name: "G-15 Green", hex: "#166534", price: 200, enabled: true },
      { id: "blue", name: "Ocean Blue", hex: "#1D4ED8", price: 250, enabled: true },
    ],
    optical_services: [
      { id: "rx_fitting", name: "Precision Prescription Lens Fitting", price: 0, included: true, enabled: true },
      { id: "frame_adjust", name: "Pre-Dispatch Frame Alignment Check", price: 0, included: true, enabled: true },
      { id: "case_cloth", name: "Hard Protective Case & Microfiber Cloth", price: 0, included: true, enabled: true },
      { id: "silicone_nosepads", name: "Extra Soft Silicone Nose Pads Set", price: 99, included: false, enabled: true },
      { id: "anti_fog_kit", name: "Anti-Fog Lens Cleaner Spray + Cloth Kit", price: 199, included: false, enabled: true },
    ],
  };

  function mountBillingDesk() {
    const navBtn = document.querySelector('.sidebar-nav .nav-btn[data-tab="tab-buildesk"]');
    if (navBtn) {
      const lbl = navBtn.querySelector(".nav-label");
      if (lbl) lbl.textContent = "Optical Billing Desk";
      navBtn.addEventListener("click", () => {
        initBillingDesk();
      });
    }
    const panel = document.getElementById("tab-buildesk");
    if (!panel) return;
    panel.innerHTML = buildShellHTML();
    bindShellEvents();
    populatePosSelectors();
  }

  function buildShellHTML() {
    return `
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
        <div>
          <h2 style="margin:0;font-size:22px;color:#0f172a;">OPTICAL BILLING DESK &amp; POS</h2>
          <p style="margin:4px 0 0;color:#64748b;font-size:13px;">Retail billing counter connected to AR VISION catalogue, optical lenses, prescriptions, inventory, WhatsApp CRM &amp; Email.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="obd-nav-dash" style="padding:9px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;font-size:13px;">📊 Dashboard &amp; History</button>
          <button id="obd-nav-pos" style="padding:9px 14px;border-radius:8px;border:0;background:#16a34a;color:#fff;font-weight:700;cursor:pointer;font-size:13px;">+ Create New Bill</button>
          <button id="obd-nav-tpl" style="padding:9px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer;font-size:13px;">🧾 Invoice Template</button>
        </div>
      </div>

      <div id="obd-toast" style="display:none;margin-bottom:14px;padding:11px 14px;border-radius:10px;font-size:13px;font-weight:600;"></div>

      <!-- VIEW 1: DASHBOARD & HISTORY -->
      <div id="obd-view-dash">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px;">
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:700;color:#64748b;">TODAY'S BILLS</div><div id="obd-kpi-today-bills" style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">0</div></div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:700;color:#64748b;">TODAY'S SALES</div><div id="obd-kpi-today-sales" style="font-size:22px;font-weight:800;color:#16a34a;margin-top:4px;">₹0</div></div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:700;color:#64748b;">TOTAL PAID</div><div id="obd-kpi-paid" style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">₹0</div></div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:700;color:#64748b;">PENDING BALANCE</div><div id="obd-kpi-pending" style="font-size:22px;font-weight:800;color:#d97706;margin-top:4px;">₹0</div></div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:700;color:#64748b;">TOTAL INVOICES</div><div id="obd-kpi-total" style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">0</div></div>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:700;color:#64748b;">CANCELLED</div><div id="obd-kpi-cancelled" style="font-size:22px;font-weight:800;color:#dc2626;margin-top:4px;">0</div></div>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;margin-bottom:16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <input id="obd-f-q" type="text" placeholder="Search Invoice No., Customer, Phone or Product..." style="flex:1;min-width:210px;padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;" />
          <select id="obd-f-status" style="padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;">
            <option value="">All Invoice Status</option>
            <option value="Completed">Completed</option>
            <option value="Draft">Drafts</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Refunded">Refunded</option>
          </select>
          <select id="obd-f-pay" style="padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;">
            <option value="">All Payment Status</option>
            <option value="Paid">Paid</option>
            <option value="Partial">Partially Paid</option>
            <option value="Unpaid">Pending / Unpaid</option>
            <option value="Refunded">Refunded</option>
          </select>
          <input id="obd-f-from" type="date" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;" />
          <input id="obd-f-to" type="date" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;" />
          <button id="obd-f-apply" style="padding:9px 14px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:600;cursor:pointer;font-size:13px;">Filter</button>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
              <thead>
                <tr style="text-align:left;border-bottom:1px solid #e2e8f0;color:#64748b;">
                  <th style="padding:9px 6px;">Invoice No.</th>
                  <th style="padding:9px 6px;">Customer &amp; Phone</th>
                  <th style="padding:9px 6px;">Product(s)</th>
                  <th style="padding:9px 6px;">Total / Paid / Bal</th>
                  <th style="padding:9px 6px;">Payment</th>
                  <th style="padding:9px 6px;">Status</th>
                  <th style="padding:9px 6px;">WA / Email Delivery</th>
                  <th style="padding:9px 6px;">Actions</th>
                </tr>
              </thead>
              <tbody id="obd-inv-tbody">
                <tr><td colspan="8" style="padding:14px;color:#64748b;">Loading invoices...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- VIEW 2: CREATE NEW BILL (POS) -->
      <div id="obd-view-pos" style="display:none;">
        <div style="display:grid;grid-template-columns:1.55fr 1fr;gap:18px;align-items:start;">
          <!-- LEFT COLUMN: CUSTOMER, PRODUCT, FRAME, LENS, RX, SERVICES -->
          <div style="display:grid;gap:16px;">
            <!-- 1. CUSTOMER -->
            <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                <h3 style="margin:0;font-size:15px;color:#0f172a;">1. Customer Information</h3>
                <div style="display:flex;gap:6px;">
                  <input id="obd-cust-search" type="text" placeholder="Search existing customer (name/phone/email)..." style="width:250px;padding:7px 10px;border:1px solid #cbd5e1;border-radius:7px;font-size:12px;" />
                  <button id="obd-cust-search-btn" style="padding:7px 11px;background:#0f172a;color:#fff;border:0;border-radius:7px;font-size:12px;font-weight:600;cursor:pointer;">Find</button>
                </div>
              </div>
              <div id="obd-cust-results" style="display:none;margin-bottom:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px;max-height:140px;overflow-y:auto;"></div>
              <input id="obd-c-id" type="hidden" value="0" />
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Full Name *</label><input id="obd-c-name" type="text" placeholder="Customer Full Name" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">WhatsApp Number *</label><input id="obd-c-wa" type="text" placeholder="e.g. 9876543210" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Mobile Number</label><input id="obd-c-mob" type="text" placeholder="Same as WhatsApp if blank" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Email Address</label><input id="obd-c-email" type="email" placeholder="customer@email.com" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div style="grid-column:1 / -1;"><label style="font-size:11px;font-weight:700;color:#475569;">Full Address</label><input id="obd-c-addr" type="text" placeholder="Street, Area, Landmark" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">City</label><input id="obd-c-city" type="text" placeholder="City" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">State</label><input id="obd-c-state" type="text" placeholder="State" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">PIN Code</label><input id="obd-c-pin" type="text" placeholder="PIN Code" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Customer Notes</label><input id="obd-c-notes" type="text" placeholder="Optional notes" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
              </div>
            </div>

            <!-- 2. PRODUCT SELECTION FROM WEBSITE CATALOGUE -->
            <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <h3 style="margin:0;font-size:15px;color:#0f172a;">2. Product Selection (All Website Products)</h3>
                <span id="obd-prod-count" style="font-size:11.5px;font-weight:700;color:#1e4e79;background:#eff6ff;padding:3px 10px;border-radius:999px;">0 products</span>
              </div>
              <input id="obd-prod-search" type="text" placeholder="Search all website products by Name, SKU, Category or Brand..." style="width:100%;padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;margin-bottom:10px;box-sizing:border-box;" />
              <div id="obd-prod-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;max-height:280px;overflow-y:auto;"></div>
              <div id="obd-selected-prod-box" style="display:none;margin-top:12px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;"></div>
            </div>

            <!-- 3. FRAME, LENS TYPE & OPTICAL FEATURES -->
            <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">
              <h3 style="margin:0 0 12px;font-size:15px;color:#0f172a;">3. Frame, Lens Type &amp; Optical Features</h3>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-bottom:14px;">
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Frame Shape</label><select id="obd-fr-shape" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;"></select></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Frame Colour</label><select id="obd-fr-colour" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;"></select></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Frame Material</label><select id="obd-fr-mat" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;"></select></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Frame Size</label><select id="obd-fr-size" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;"></select></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Qty</label><input id="obd-fr-qty" type="number" min="1" value="1" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Frame Price (₹)</label><input id="obd-fr-price" type="number" min="0" value="0" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
              </div>

              <div style="border-top:1px solid #e2e8f0;padding-top:14px;margin-bottom:16px;">
                <div style="font-size:14px;font-weight:800;color:#0f172a;margin-bottom:2px;">1. What type of lenses does the customer need?</div>
                <div style="font-size:12px;color:#64748b;margin-bottom:10px;">Prescription fields below adjust automatically based on your choice.</div>
                <div id="obd-lens-type-cards" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:10px;"></div>
              </div>

              <div style="border-top:1px solid #e2e8f0;padding-top:14px;margin-bottom:16px;">
                <div style="font-size:14px;font-weight:800;color:#0f172a;margin-bottom:8px;">2. Select your preferred lens material &amp; thickness</div>
                <div id="obd-lens-index-cards" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:10px;"></div>
              </div>

              <div style="border-top:1px solid #e2e8f0;padding-top:14px;margin-bottom:16px;">
                <div style="font-size:14px;font-weight:800;color:#0f172a;margin-bottom:8px;">3. Lens Features &amp; Coatings (Select multiple compatible options)</div>
                <div id="obd-coatings-box" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:10px;"></div>
              </div>

              <div style="border-top:1px solid #e2e8f0;padding-top:14px;margin-bottom:16px;">
                <div style="font-size:13.5px;font-weight:800;color:#0f172a;margin-bottom:8px;">Lens Colour Selection</div>
                <div id="obd-lens-colour-box" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
              </div>

              <div style="border-top:1px solid #e2e8f0;padding-top:14px;margin-bottom:14px;">
                <div style="font-size:13.5px;font-weight:800;color:#0f172a;margin-bottom:8px;">Additional Optical Requirements &amp; Accessories</div>
                <div id="obd-opt-services-box" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
                <button id="obd-add-item-btn" style="padding:11px 18px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;">+ Add Configured Item to Bill</button>
                <span id="obd-live-config-price" style="font-size:13px;font-weight:800;color:#1e4e79;background:#eff6ff;padding:7px 12px;border-radius:8px;">Configured Item Total: ₹0</span>
              </div>
            </div>

            <!-- 4. PRESCRIPTION (OD / OS) -->
            <div id="obd-rx-section" style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <h3 style="margin:0;font-size:15px;color:#0f172a;">4. Eye Prescription (OD Right &amp; OS Left)</h3>
                <span id="obd-rx-badge" style="font-size:11px;font-weight:700;color:#64748b;">Optional for Zero Power / Frame Only</span>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:10px;">
                <div style="background:#f8fafc;padding:10px;border-radius:8px;border:1px solid #e2e8f0;">
                  <div style="font-size:12px;font-weight:800;color:#1e4e79;margin-bottom:8px;">RIGHT EYE (OD)</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input id="obd-od-sph" type="text" placeholder="SPH (e.g. -1.25)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                    <input id="obd-od-cyl" type="text" placeholder="CYL (e.g. -0.50)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                    <input id="obd-od-axis" type="text" placeholder="AXIS (1-180)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                    <input id="obd-od-add" type="text" placeholder="ADD (e.g. +1.50)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                  </div>
                </div>
                <div style="background:#f8fafc;padding:10px;border-radius:8px;border:1px solid #e2e8f0;">
                  <div style="font-size:12px;font-weight:800;color:#1e4e79;margin-bottom:8px;">LEFT EYE (OS)</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                    <input id="obd-os-sph" type="text" placeholder="SPH (e.g. -1.00)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                    <input id="obd-os-cyl" type="text" placeholder="CYL (e.g. -0.25)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                    <input id="obd-os-axis" type="text" placeholder="AXIS (1-180)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                    <input id="obd-os-add" type="text" placeholder="ADD (e.g. +1.50)" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                  </div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;">
                <select id="obd-pd-type" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;"><option value="Single PD">Single PD</option><option value="Dual PD">Dual PD</option></select>
                <input id="obd-pd" type="text" placeholder="PD (mm) e.g. 62" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                <input id="obd-rx-date" type="date" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
                <input id="obd-rx-doc" type="text" placeholder="Optometrist Name" style="padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;" />
              </div>
            </div>

            <!-- 5. ADDITIONAL SERVICES -->
            <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">
              <h3 style="margin:0 0 10px;font-size:15px;color:#0f172a;">5. Additional Optical Services &amp; Accessories</h3>
              <div id="obd-services-box" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
            </div>
          </div>

          <!-- RIGHT COLUMN: LIVE BILLING SUMMARY & PAYMENT -->
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:18px;position:sticky;top:16px;">
            <h3 style="margin:0 0 12px;font-size:16px;color:#0f172a;">Live Bill Summary &amp; Payment</h3>
            <div id="obd-cart-list" style="display:grid;gap:8px;margin-bottom:12px;max-height:240px;overflow-y:auto;">
              <div style="font-size:12px;color:#64748b;padding:10px;background:#f8fafc;border-radius:8px;">No items added yet. Select a product &amp; click "+ Add Configured Item to Bill".</div>
            </div>

            <div style="border-top:1px solid #e2e8f0;padding-top:12px;display:grid;gap:8px;font-size:13px;">
              <div style="display:flex;justify-content:space-between;"><span>Subtotal</span><strong id="obd-sum-sub">₹0</strong></div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Discount (₹)</span>
                <input id="obd-disc-amt" type="number" min="0" value="0" style="width:100px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;text-align:right;" />
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Tax (%)</span>
                <input id="obd-tax-rate" type="number" min="0" step="0.5" value="0" style="width:100px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;text-align:right;" />
              </div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#475569;"><span>Calculated Tax</span><span id="obd-sum-tax">₹0</span></div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Shipping (₹)</span>
                <input id="obd-ship-amt" type="number" min="0" value="0" style="width:100px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;text-align:right;" />
              </div>
              <div style="display:flex;justify-content:space-between;padding:8px 0;border-top:2px solid #0f172a;border-bottom:1px solid #e2e8f0;font-size:16px;font-weight:800;color:#0f172a;">
                <span>Grand Total</span><span id="obd-sum-grand">₹0</span>
              </div>
            </div>

            <div style="margin-top:12px;display:grid;gap:8px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Payment Method</label><select id="obd-pay-method" style="width:100%;padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;"><option>Cash</option><option>UPI</option><option>Card</option><option>Bank Transfer</option><option>Online Gateway</option></select></div>
                <div><label style="font-size:11px;font-weight:700;color:#475569;">Amount Received (₹)</label><input id="obd-pay-amt" type="number" min="0" value="0" style="width:100%;padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;box-sizing:border-box;" /></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#d97706;">
                <span>Balance Due</span><span id="obd-sum-bal">₹0</span>
              </div>
              <input id="obd-pay-ref" type="text" placeholder="UPI / Card Transaction Reference (optional)" style="width:100%;padding:7px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;box-sizing:border-box;" />
              <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#0f172a;">
                <input id="obd-send-notif" type="checkbox" checked />
                Auto-send Invoice PDF to Customer WhatsApp &amp; Email
              </label>
            </div>

            <div style="display:grid;gap:8px;margin-top:14px;">
              <button id="obd-preview-btn" style="padding:11px;background:#1e4e79;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;">👁 Preview &amp; Submit Bill</button>
              <button id="obd-draft-btn" style="padding:9px;background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;font-weight:600;cursor:pointer;font-size:12px;">Save as Draft</button>
            </div>

            <div id="obd-delivery-result" style="display:none;margin-top:14px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-size:12.5px;"></div>
          </div>
        </div>
      </div>

      <!-- VIEW 3: INVOICE TEMPLATE MANAGEMENT -->
      <div id="obd-view-tpl" style="display:none;">
        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:20px;max-width:860px;">
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a;">Invoice Template Management</h3>
          <p style="margin:0 0 16px;font-size:13px;color:#64748b;">Upload your own invoice background/template image and business logo, and configure dynamic fields placed onto generated A4/PDF bills.</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Business Name</label><input id="obd-tpl-bname" type="text" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Header / GST Label</label><input id="obd-tpl-gst" type="text" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Business Phone</label><input id="obd-tpl-phone" type="text" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Business Email</label><input id="obd-tpl-email" type="text" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div style="grid-column:1 / -1;"><label style="font-size:11px;font-weight:700;color:#475569;">Business Address</label><input id="obd-tpl-addr" type="text" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Default Tax (%)</label><input id="obd-tpl-tax" type="number" step="0.5" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Footer / Signatory Text</label><input id="obd-tpl-footer" type="text" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:13px;box-sizing:border-box;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Upload Business Logo (PNG/JPG)</label><input id="obd-tpl-logo-file" type="file" accept="image/png,image/jpeg" style="width:100%;font-size:12px;" /></div>
            <div><label style="font-size:11px;font-weight:700;color:#475569;">Upload Template Background (PNG/JPG)</label><input id="obd-tpl-bg-file" type="file" accept="image/png,image/jpeg" style="width:100%;font-size:12px;" /></div>
            <div style="grid-column:1 / -1;"><label style="font-size:11px;font-weight:700;color:#475569;">Terms &amp; Conditions</label><textarea id="obd-tpl-terms" rows="5" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:7px;font-size:12.5px;box-sizing:border-box;"></textarea></div>
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;">
            <button id="obd-tpl-save" style="padding:10px 18px;background:#0f172a;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer;">Save Invoice Template</button>
          </div>
        </div>
      </div>

      <!-- PREVIEW MODAL -->
      <div id="obd-preview-modal" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.55);z-index:9999;align-items:center;justify-content:center;padding:16px;">
        <div style="background:#fff;border-radius:14px;max-width:680px;width:100%;max-height:90vh;overflow-y:auto;padding:22px;">
          <h3 style="margin:0 0 10px;color:#0f172a;">Confirm Optical Bill Preview</h3>
          <div id="obd-preview-body" style="font-size:13px;color:#334155;line-height:1.55;"></div>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button id="obd-preview-edit" style="padding:9px 16px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;font-weight:600;cursor:pointer;">← Edit Bill</button>
            <button id="obd-preview-submit" style="padding:9px 18px;background:#16a34a;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer;">✓ Complete Bill &amp; Send Invoice</button>
          </div>
        </div>
      </div>
    `;
  }

  function showToast(msg, ok) {
    const el = document.getElementById("obd-toast");
    if (!el) return;
    el.style.display = "block";
    el.style.background = ok ? "#dcfce7" : "#fee2e2";
    el.style.color = ok ? "#166534" : "#991b1b";
    el.textContent = msg;
    setTimeout(() => { el.style.display = "none"; }, 5500);
  }

  function switchView(v) {
    ["dash", "pos", "tpl"].forEach((k) => {
      const el = document.getElementById("obd-view-" + k);
      if (el) el.style.display = k === v ? "block" : "none";
    });
    if (v === "dash") loadDashboard();
    if (v === "pos") refreshWebsiteProducts();
    if (v === "tpl") loadTemplateForm();
  }

  async function refreshWebsiteProducts() {
    try {
      const [cfgRes, prodRes] = await Promise.all([
        fetch("/api/admin/billing/config", { headers: getHeaders() }).catch(() => null),
        fetch("/api/products", { cache: "no-store" }).catch(() => null),
      ]);
      if (cfgRes) {
        const cfgData = await cfgRes.json().catch(() => null);
        if (cfgData && cfgData.ok) {
          bdConfig = cfgData.config;
        }
      }
      if (!bdConfig) {
        const pubRes = await fetch("/api/public/optical-config", { cache: "no-store" }).catch(() => null);
        const pubData = pubRes ? await pubRes.json().catch(() => null) : null;
        if (pubData && pubData.ok) {
          bdConfig = {
            optical: {
              frame_options: pubData.frame_variants || DEFAULT_OPTICAL_FALLBACK.frame_options,
              lens_types: pubData.lens_types || DEFAULT_OPTICAL_FALLBACK.lens_types,
              lens_indices: pubData.lens_indices || DEFAULT_OPTICAL_FALLBACK.lens_indices,
              lens_coatings: pubData.lens_coatings || DEFAULT_OPTICAL_FALLBACK.lens_coatings,
              lens_colours: pubData.lens_colours || DEFAULT_OPTICAL_FALLBACK.lens_colours,
              optical_services: pubData.optical_services || DEFAULT_OPTICAL_FALLBACK.optical_services,
            },
            services: [],
            template: {},
          };
        }
      }
      if (!bdConfig) {
        bdConfig = { optical: DEFAULT_OPTICAL_FALLBACK, services: [], template: {} };
      }
      populatePosSelectors();
      if (prodRes) {
        const liveProds = await prodRes.json().catch(() => null);
        if (Array.isArray(liveProds)) {
          bdProducts = liveProds;
        }
      }
      renderProductCatalog(document.getElementById("obd-prod-search")?.value || "");
    } catch (e) {
      console.error("Failed to refresh website products", e);
    }
  }

  async function initBillingDesk() {
    await loadDashboard();
  }

  async function loadDashboard() {
    try {
      const [cfgRes, invRes] = await Promise.all([
        fetch("/api/admin/billing/config", { headers: getHeaders() }),
        fetch("/api/admin/billing/invoices", { headers: getHeaders() }),
      ]);
      const cfgData = await cfgRes.json();
      const invData = await invRes.json();
      if (cfgData.ok) {
        bdConfig = cfgData.config;
        bdProducts = cfgData.products || [];
        const s = cfgData.stats || {};
        document.getElementById("obd-kpi-today-bills").textContent = s.today_bills || 0;
        document.getElementById("obd-kpi-today-sales").textContent = "₹" + Math.round(s.today_sales || 0).toLocaleString("en-IN");
        document.getElementById("obd-kpi-paid").textContent = "₹" + Math.round(s.total_paid || 0).toLocaleString("en-IN");
        document.getElementById("obd-kpi-pending").textContent = "₹" + Math.round(s.pending_amount || 0).toLocaleString("en-IN");
        document.getElementById("obd-kpi-total").textContent = s.total_invoices || 0;
        document.getElementById("obd-kpi-cancelled").textContent = s.cancelled_bills || 0;
        populatePosSelectors();
      }
      if (invData.ok) {
        bdInvoices = invData.invoices || [];
        renderInvoicesTable();
      }
    } catch (e) {
      console.error("Billing Desk init error", e);
    }
  }

  function renderInvoicesTable() {
    const tbody = document.getElementById("obd-inv-tbody");
    if (!tbody) return;
    if (!bdInvoices.length) {
      tbody.innerHTML = `<tr><td colspan="8" style="padding:16px;color:#64748b;">No optical billing invoices yet. Click "+ Create New Bill" to start billing.</td></tr>`;
      return;
    }
    tbody.innerHTML = bdInvoices.map((inv) => {
      let itemsTxt = "Optical Order";
      try {
        const arr = JSON.parse(inv.items_json || "[]");
        if (arr.length) itemsTxt = arr.map((x) => `${x.name} x${x.qty}`).join(", ");
      } catch {}
      const waBadge = inv.whatsapp_status === "Sent" ? "#dcfce7;color:#166534" : (inv.whatsapp_status === "Failed" ? "#fee2e2;color:#991b1b" : "#f1f5f9;color:#475569");
      const emBadge = inv.email_status === "Sent" ? "#dcfce7;color:#166534" : (inv.email_status === "Failed" ? "#fee2e2;color:#991b1b" : "#f1f5f9;color:#475569");
      const invNo = esc(inv.invoice_number);
      return `<tr style="border-bottom:1px solid #f1f5f9;">
        <td style="padding:9px 6px;font-weight:700;">${invNo}<div style="font-size:11px;font-weight:400;color:#64748b;">${esc((inv.created_at || "").slice(0, 10))}</div></td>
        <td style="padding:9px 6px;"><div style="font-weight:600;">${esc(inv.customer_name)}</div><div style="font-size:11px;color:#475569;">📱 ${esc(inv.whatsapp_number)}</div></td>
        <td style="padding:9px 6px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(itemsTxt)}">${esc(itemsTxt)}</td>
        <td style="padding:9px 6px;"><strong>₹${Math.round(inv.grand_total).toLocaleString("en-IN")}</strong><div style="font-size:11px;color:#64748b;">Paid: ₹${Math.round(inv.amount_paid)} | Bal: ₹${Math.round(inv.balance_due)}</div></td>
        <td style="padding:9px 6px;">${esc(inv.payment_status)}<div style="font-size:11px;color:#64748b;">${esc(inv.payment_method)}</div></td>
        <td style="padding:9px 6px;"><strong>${esc(inv.invoice_status)}</strong></td>
        <td style="padding:9px 6px;">
          <span style="padding:2px 6px;border-radius:999px;font-size:10.5px;font-weight:700;background:${waBadge}">WA: ${esc(inv.whatsapp_status)}</span>
          <span style="padding:2px 6px;border-radius:999px;font-size:10.5px;font-weight:700;background:${emBadge}">EM: ${esc(inv.email_status)}</span>
        </td>
        <td style="padding:9px 6px;white-space:nowrap;">
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            <a href="/api/admin/billing/invoices/${encodeURIComponent(inv.invoice_number)}/view" target="_blank" style="padding:4px 7px;background:#0f172a;color:#fff;border-radius:5px;font-size:11px;text-decoration:none;">View</a>
            <a href="/api/admin/billing/invoices/${encodeURIComponent(inv.invoice_number)}/pdf" target="_blank" style="padding:4px 7px;background:#2563eb;color:#fff;border-radius:5px;font-size:11px;text-decoration:none;">PDF</a>
            <button data-obd-resend="${invNo}" data-ch="whatsapp" style="padding:4px 7px;background:#16a34a;color:#fff;border:0;border-radius:5px;font-size:11px;cursor:pointer;">WA</button>
            <button data-obd-resend="${invNo}" data-ch="email" style="padding:4px 7px;background:#7c3aed;color:#fff;border:0;border-radius:5px;font-size:11px;cursor:pointer;">Email</button>
            <button data-obd-logs="${invNo}" style="padding:4px 7px;background:#475569;color:#fff;border:0;border-radius:5px;font-size:11px;cursor:pointer;">Logs</button>
            ${inv.invoice_status === "Completed" ? `<button data-obd-cancel="${invNo}" style="padding:4px 7px;background:#dc2626;color:#fff;border:0;border-radius:5px;font-size:11px;cursor:pointer;">Cancel</button>` : ""}
          </div>
        </td>
      </tr>`;
    }).join("");
  }

  function populatePosSelectors() {
    const cfg = bdConfig || { optical: DEFAULT_OPTICAL_FALLBACK, services: [], template: {} };
    const opt = (cfg.optical && cfg.optical.lens_types) ? cfg.optical : DEFAULT_OPTICAL_FALLBACK;
    const fo = opt.frame_options || {};
    const fillSel = (id, arr) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = (arr || []).map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
    };
    fillSel("obd-fr-shape", fo.shapes || ["Round", "Rectangle", "Square", "Aviator"]);
    fillSel("obd-fr-colour", fo.colours || ["Black", "Brown", "Gold", "Silver"]);
    fillSel("obd-fr-mat", fo.materials || ["Metal", "Acetate", "TR90", "Titanium"]);
    fillSel("obd-fr-size", fo.sizes || ["Small", "Medium", "Large"]);

    const lensTypes = (opt.lens_types || []).filter((l) => l.enabled !== false);
    const ltBox = document.getElementById("obd-lens-type-cards");
    const syncRxVisibility = () => {
      const curLt = lensTypes.find((l) => l.id === bdSelLensType);
      const rxSec = document.getElementById("obd-rx-section");
      const rxBadge = document.getElementById("obd-rx-badge");
      const noRx = bdSelLensType === "zero_power" || bdSelLensType === "frame_only" || (curLt && curLt.requires_prescription === false && curLt.id !== "computer");
      if (rxSec) rxSec.style.display = noRx ? "none" : "block";
      if (rxBadge) rxBadge.textContent = noRx ? "Skipped for Zero Power / Frame Only" : "Required for selected prescription lens";
    };
    if (ltBox) {
      ltBox.innerHTML = lensTypes.map((l) => {
        const active = l.id === bdSelLensType;
        const priceBadge = l.price > 0 ? `+ ₹${Number(l.price).toLocaleString("en-IN")}` : "Included";
        return `<div data-obd-lt="${esc(l.id)}" style="border:${active ? "2px solid #8b5a2b" : "1px solid #e2e8f0"};background:${active ? "#fef7f0" : "#fff"};border-radius:10px;padding:11px;cursor:pointer;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <strong style="font-size:13px;color:#0f172a;">${esc(l.name)}</strong>
            <span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${active ? "#8b5a2b;color:#fff" : "#eef2ff;color:#1e293b"};">${priceBadge}</span>
          </div>
          <div style="font-size:11px;color:#64748b;line-height:1.4;">${esc(l.description || "")}</div>
        </div>`;
      }).join("");
      ltBox.onclick = (ev) => {
        const card = ev.target.closest("div[data-obd-lt]");
        if (!card) return;
        bdSelLensType = card.getAttribute("data-obd-lt");
        populatePosSelectors();
      };
    }
    syncRxVisibility();

    const lensIndices = (opt.lens_indices || []).filter((i) => i.available !== false);
    const liBox = document.getElementById("obd-lens-index-cards");
    if (liBox) {
      liBox.innerHTML = lensIndices.map((i) => {
        const active = i.id === bdSelLensIndex;
        const priceBadge = i.price > 0 ? `+ ₹${Number(i.price).toLocaleString("en-IN")}` : "Included";
        return `<div data-obd-li="${esc(i.id)}" style="border:${active ? "2px solid #8b5a2b" : "1px solid #e2e8f0"};background:${active ? "#fef7f0" : "#fff"};border-radius:10px;padding:11px;cursor:pointer;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <strong style="font-size:12.5px;color:#0f172a;">${esc(i.name)}</strong>
            <span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${active ? "#8b5a2b;color:#fff" : "#eef2ff;color:#1e293b"};">${priceBadge}</span>
          </div>
          <div style="font-size:11px;color:#64748b;line-height:1.35;"><strong>${esc(i.thickness_category || "")}</strong>${i.description ? " — " + esc(i.description) : ""}</div>
        </div>`;
      }).join("");
      liBox.onclick = (ev) => {
        const card = ev.target.closest("div[data-obd-li]");
        if (!card) return;
        bdSelLensIndex = card.getAttribute("data-obd-li");
        populatePosSelectors();
      };
    }

    const cBox = document.getElementById("obd-coatings-box");
    if (cBox) {
      const checkedCoats = new Set(Array.from(document.querySelectorAll(".obd-coat-chk:checked")).map((c) => c.value));
      cBox.innerHTML = (opt.lens_coatings || []).filter((c) => c.enabled !== false).map((c) =>
        `<label style="display:block;border:1px solid #e2e8f0;border-radius:10px;padding:10px;background:#fff;cursor:pointer;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:#0f172a;">
              <input type="checkbox" class="obd-coat-chk" value="${esc(c.id)}" ${checkedCoats.has(c.id) ? "checked" : ""} /> ${esc(c.name)}
            </span>
            <span style="font-size:11px;font-weight:700;color:#0f172a;">+ ₹${Number(c.price || 0).toLocaleString("en-IN")}</span>
          </div>
          <div style="font-size:11px;color:#64748b;line-height:1.35;">${esc(c.description || "")}</div>
        </label>`
      ).join("");
    }

    const colBox = document.getElementById("obd-lens-colour-box");
    if (colBox) {
      colBox.innerHTML = (opt.lens_colours || []).filter((c) => c.enabled !== false).map((c) => {
        const active = c.id === bdSelLensColour;
        const pTxt = c.price > 0 ? ` (+₹${c.price})` : "";
        return `<button type="button" data-obd-lcol="${esc(c.id)}" style="display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border-radius:8px;border:${active ? "2px solid #8b5a2b" : "1px solid #cbd5e1"};background:${active ? "#fef7f0" : "#fff"};font-size:12px;font-weight:600;cursor:pointer;">
          <span style="width:14px;height:14px;border-radius:50%;background:${esc(c.hex || "#f8fafc")};border:1px solid #94a3b8;display:inline-block;"></span>
          ${esc(c.name)}${pTxt}
        </button>`;
      }).join("");
      colBox.onclick = (ev) => {
        const b = ev.target.closest("button[data-obd-lcol]");
        if (!b) return;
        bdSelLensColour = b.getAttribute("data-obd-lcol");
        populatePosSelectors();
      };
    }

    const optSrvBox = document.getElementById("obd-opt-services-box");
    if (optSrvBox) {
      const checkedOptSrv = new Set(Array.from(document.querySelectorAll(".obd-opt-srv-chk:checked")).map((c) => c.value));
      optSrvBox.innerHTML = (opt.optical_services || []).filter((s) => s.enabled !== false).map((s) => {
        const pTxt = s.price > 0 ? `(+ ₹${s.price})` : "(Included Free)";
        return `<label style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border:1px solid #d97706;border-radius:8px;font-size:12px;font-weight:600;color:#92400e;background:#fffbeb;cursor:pointer;">
          <input type="checkbox" class="obd-opt-srv-chk" value="${esc(s.id)}" ${checkedOptSrv.has(s.id) || s.included ? "checked" : ""} /> ${esc(s.name)} ${pTxt}
        </label>`;
      }).join("");
    }

    const sBox = document.getElementById("obd-services-box");
    if (sBox) {
      sBox.innerHTML = (cfg.services || []).map((s) =>
        `<label style="display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;background:#f8fafc;cursor:pointer;">
          <input type="checkbox" class="obd-srv-chk" value="${esc(s.id)}" /> ${esc(s.name)} (+₹${s.price})
        </label>`
      ).join("");
    }
    const priceInput = document.getElementById("obd-fr-price");
    if (priceInput) priceInput.readOnly = !hasPerm("billing_desk.edit_pricing");
    const taxEl = document.getElementById("obd-tax-rate");
    if (taxEl && cfg.template) taxEl.value = cfg.template.tax_percent || 0;
    renderProductCatalog("");
    updateConfiguredItemPreview();
  }

  function renderProductCatalog(q) {
    const box = document.getElementById("obd-prod-list");
    if (!box) return;
    const query = (q || "").trim().toLowerCase();
    const list = bdProducts.filter((p) => {
      if (!query) return true;
      return `${p.name || ""} ${p.sku || ""} ${p.category || ""} ${p.brand || ""}`.toLowerCase().includes(query);
    });
    const cntEl = document.getElementById("obd-prod-count");
    if (cntEl) cntEl.textContent = `Showing ${list.length} of ${bdProducts.length} website products`;

    box.innerHTML = list.map((p) => {
      const stock = Number(p.stock || 0);
      const oos = stock <= 0;
      return `<div data-obd-prod="${esc(p.id)}" style="border:1px solid #e2e8f0;border-radius:10px;padding:9px;cursor:pointer;display:flex;gap:9px;align-items:center;background:${oos ? "#fef2f2" : "#fff"};">
        <img src="${esc(p.image || "/public/images/ar-vision-logo.png")}" style="width:46px;height:46px;object-fit:cover;border-radius:6px;background:#f1f5f9;" />
        <div style="min-width:0;flex:1;">
          <div style="font-size:12px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.name)}</div>
          <div style="font-size:11px;color:#64748b;">SKU: ${esc(p.sku || "-")} | Stock: <strong style="color:${oos ? "#dc2626" : "#16a34a"}">${stock}</strong></div>
          <div style="font-size:12px;font-weight:800;color:#1e4e79;">₹${Math.round(p.price || 0).toLocaleString("en-IN")}</div>
        </div>
      </div>`;
    }).join("") || `<div style="font-size:12px;color:#64748b;">No matching website products found.</div>`;
  }

  function selectProduct(pid) {
    const p = bdProducts.find((x) => String(x.id) === String(pid));
    if (!p) return;
    if (Number(p.stock || 0) <= 0 && !hasPerm("billing_desk.edit_pricing")) {
      showToast(`Product "${p.name}" is out of stock.`, false);
      return;
    }
    bdSelectedProd = p;
    const box = document.getElementById("obd-selected-prod-box");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `<strong>Selected:</strong> ${esc(p.name)} (${esc(p.brand || "")}, SKU: ${esc(p.sku || "-")}) — ₹${p.price} | Stock: ${p.stock}`;
    }
    const setVal = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
    setVal("obd-fr-shape", p.shape);
    setVal("obd-fr-colour", p.color);
    setVal("obd-fr-mat", p.material);
    setVal("obd-fr-size", p.size);
    const pr = document.getElementById("obd-fr-price");
    if (pr) pr.value = p.price || 0;
    updateConfiguredItemPreview();
  }

  function updateConfiguredItemPreview() {
    const el = document.getElementById("obd-live-config-price");
    if (!el) return;
    const cfg = bdConfig || { optical: DEFAULT_OPTICAL_FALLBACK };
    const opt = (cfg.optical && cfg.optical.lens_types) ? cfg.optical : DEFAULT_OPTICAL_FALLBACK;
    const frPrice = Math.max(0, Number(document.getElementById("obd-fr-price")?.value || 0));
    const qty = Math.max(1, Number(document.getElementById("obd-fr-qty")?.value || 1));
    const ltObj = (opt.lens_types || []).find((l) => l.id === bdSelLensType);
    const liObj = (opt.lens_indices || []).find((i) => i.id === bdSelLensIndex);
    const lcObj = (opt.lens_colours || []).find((c) => c.id === bdSelLensColour);
    let coatsTotal = 0;
    document.querySelectorAll(".obd-coat-chk:checked").forEach((chk) => {
      const c = (opt.lens_coatings || []).find((x) => x.id === chk.value);
      if (c) coatsTotal += Number(c.price || 0);
    });
    let optSrvTotal = 0;
    document.querySelectorAll(".obd-opt-srv-chk:checked").forEach((chk) => {
      const s = (opt.optical_services || []).find((x) => x.id === chk.value);
      if (s) optSrvTotal += Number(s.price || 0);
    });
    const unit = frPrice + Number(ltObj?.price || 0) + Number(liObj?.price || 0) + Number(lcObj?.price || 0) + coatsTotal + optSrvTotal;
    const tot = unit * qty;
    el.textContent = `Configured Item Total: ₹${Math.round(tot).toLocaleString("en-IN")}${qty > 1 ? ` (₹${Math.round(unit)} x ${qty})` : ""}`;
  }

  function computeLocalTotals() {
    const cfg = bdConfig || { optical: DEFAULT_OPTICAL_FALLBACK, services: [] };
    const opt = (cfg.optical && cfg.optical.lens_types) ? cfg.optical : DEFAULT_OPTICAL_FALLBACK;
    let subtotal = 0;
    const itemsOut = bdCartItems.map((it) => {
      const q = Math.max(1, Number(it.qty || 1));
      const frPrice = Math.max(0, Number(it._frame_price != null ? it._frame_price : (it.frame_price_override != null ? it.frame_price_override : 0)));
      const ltObj = (opt.lens_types || []).find((l) => l.id === it.lens_type_id);
      const liObj = (opt.lens_indices || []).find((i) => i.id === it.lens_index_id);
      const lcObj = (opt.lens_colours || []).find((c) => c.id === it.lens_colour_id);
      const lPrice = Number(ltObj ? ltObj.price : (it._lens_price || 0));
      const liPrice = Number(liObj ? liObj.price : (it._lens_index_price || 0));
      const lcPrice = Number(lcObj ? lcObj.price : (it._lens_colour_price || 0));
      let coatsTotal = 0;
      (it.coating_ids || []).forEach((cid) => {
        const c = (opt.lens_coatings || []).find((x) => x.id === cid);
        if (c) coatsTotal += Number(c.price || 0);
      });
      let optSrvTotal = 0;
      (it.optical_service_ids || []).forEach((sid) => {
        const s = (opt.optical_services || []).find((x) => x.id === sid);
        if (s) optSrvTotal += Number(s.price || 0);
      });
      const unit = frPrice + lPrice + liPrice + lcPrice + coatsTotal + optSrvTotal;
      const lineTotal = unit * q;
      subtotal += lineTotal;
      return {
        ...it,
        frame_price: frPrice,
        lens_price: lPrice,
        lens_index_name: liObj ? liObj.name : "1.50",
        lens_index_price: liPrice,
        lens_colour_price: lcPrice,
        coatings_total: coatsTotal,
        optical_services_total: optSrvTotal,
        price: unit,
        line_total: lineTotal,
      };
    });
    document.querySelectorAll(".obd-srv-chk:checked").forEach((chk) => {
      const s = (cfg.services || []).find((x) => x.id === chk.value);
      if (s) subtotal += Number(s.price || 0);
    });
    const disc = Math.min(subtotal, Math.max(0, Number(document.getElementById("obd-disc-amt")?.value || 0)));
    const taxable = Math.max(0, subtotal - disc);
    const taxRate = Math.max(0, Number(document.getElementById("obd-tax-rate")?.value || 0));
    const taxAmt = Math.round(taxable * (taxRate / 100) * 100) / 100;
    const shipAmt = Math.max(0, Number(document.getElementById("obd-ship-amt")?.value || 0));
    const grandTotal = Math.round((taxable + taxAmt + shipAmt) * 100) / 100;
    return {
      items: itemsOut,
      subtotal: Math.round(subtotal * 100) / 100,
      discount_amount: disc,
      tax_rate: taxRate,
      tax_amount: taxAmt,
      shipping_amount: shipAmt,
      grand_total: grandTotal,
    };
  }

  function applyTotalsToDOM(c) {
    document.getElementById("obd-sum-sub").textContent = "₹" + Math.round(c.subtotal || 0).toLocaleString("en-IN");
    const taxEl = document.getElementById("obd-sum-tax");
    if (taxEl) taxEl.textContent = "₹" + Math.round(c.tax_amount || 0).toLocaleString("en-IN");
    document.getElementById("obd-sum-grand").textContent = "₹" + Math.round(c.grand_total || 0).toLocaleString("en-IN");
    const payEl = document.getElementById("obd-pay-amt");
    if (payEl && !bdPayManuallyEdited) {
      payEl.value = Math.round(c.grand_total || 0);
    }
    const bal = Math.max(0, (c.grand_total || 0) - Number(payEl?.value || 0));
    document.getElementById("obd-sum-bal").textContent = "₹" + Math.round(bal).toLocaleString("en-IN");

    const box = document.getElementById("obd-cart-list");
    if (box && Array.isArray(c.items) && c.items.length) {
      box.innerHTML = c.items.map((it, idx) => {
        const extras = Number(it.coatings_total || 0) + Number(it.lens_colour_price || 0) + Number(it.optical_services_total || 0);
        return `<div style="border:1px solid #e2e8f0;border-radius:8px;padding:9px;background:#f8fafc;font-size:12px;display:flex;justify-content:space-between;gap:8px;">
          <div>
            <strong>${esc(it.name)}</strong> x${it.qty} — <strong style="color:#1e4e79;">₹${Math.round(it.line_total || 0).toLocaleString("en-IN")}</strong><br/>
            <span style="color:#475569;font-size:11px;">Frame ₹${Math.round(it.frame_price || 0)} | ${esc(it.lens_type_name)} ₹${Math.round(it.lens_price || 0)} | ${esc(it.lens_index_name || "1.50")} ₹${Math.round(it.lens_index_price || 0)}${extras > 0 ? ` | Features/Col ₹${Math.round(extras)}` : ""}</span>
          </div>
          <button data-obd-rm="${idx}" style="border:0;background:none;color:#dc2626;font-weight:700;cursor:pointer;">✕</button>
        </div>`;
      }).join("");
    }
  }

  async function recalculateServerTotals() {
    const localCalc = computeLocalTotals();
    applyTotalsToDOM(localCalc);
    try {
      const payload = buildOrderPayload("Draft", false);
      const r = await fetch("/api/admin/billing/calculate", { method: "POST", headers: getHeaders(), body: JSON.stringify(payload) });
      const d = await r.json();
      if (d && d.ok && d.calculation) {
        applyTotalsToDOM(d.calculation);
        return d.calculation;
      }
    } catch {}
    return localCalc;
  }

  function renderCartList() {
    const box = document.getElementById("obd-cart-list");
    if (!box) return;
    if (!bdCartItems.length) {
      box.innerHTML = `<div style="font-size:12px;color:#64748b;padding:10px;background:#f8fafc;border-radius:8px;">No items added yet.</div>`;
    } else {
      box.innerHTML = bdCartItems.map((it, idx) => `
        <div style="border:1px solid #e2e8f0;border-radius:8px;padding:9px;background:#f8fafc;font-size:12px;display:flex;justify-content:space-between;gap:8px;">
          <div>
            <strong>${esc(it.name)}</strong> x${it.qty}<br/>
            <span style="color:#475569;">${esc(it.frame_colour)} / ${esc(it.frame_size)} | ${esc(it.lens_type_name)}</span>
          </div>
          <button data-obd-rm="${idx}" style="border:0;background:none;color:#dc2626;font-weight:700;cursor:pointer;">✕</button>
        </div>
      `).join("");
    }
    recalculateServerTotals();
  }

  function buildOrderPayload(status, sendNotif) {
    const srvIds = Array.from(document.querySelectorAll(".obd-srv-chk:checked")).map((c) => c.value);
    return {
      customer_id: Number(document.getElementById("obd-c-id")?.value || 0),
      customer_name: document.getElementById("obd-c-name")?.value.trim(),
      whatsapp_number: document.getElementById("obd-c-wa")?.value.trim(),
      mobile_number: document.getElementById("obd-c-mob")?.value.trim(),
      email: document.getElementById("obd-c-email")?.value.trim(),
      address: document.getElementById("obd-c-addr")?.value.trim(),
      city: document.getElementById("obd-c-city")?.value.trim(),
      state: document.getElementById("obd-c-state")?.value.trim(),
      pincode: document.getElementById("obd-c-pin")?.value.trim(),
      customer_notes: document.getElementById("obd-c-notes")?.value.trim(),
      items: bdCartItems,
      order_service_ids: srvIds,
      prescriptions: {
        od: {
          sph: document.getElementById("obd-od-sph")?.value.trim(),
          cyl: document.getElementById("obd-od-cyl")?.value.trim(),
          axis: document.getElementById("obd-od-axis")?.value.trim(),
          add: document.getElementById("obd-od-add")?.value.trim(),
        },
        os: {
          sph: document.getElementById("obd-os-sph")?.value.trim(),
          cyl: document.getElementById("obd-os-cyl")?.value.trim(),
          axis: document.getElementById("obd-os-axis")?.value.trim(),
          add: document.getElementById("obd-os-add")?.value.trim(),
        },
        pd_type: document.getElementById("obd-pd-type")?.value,
        pd: document.getElementById("obd-pd")?.value.trim(),
        date: document.getElementById("obd-rx-date")?.value,
        optometrist: document.getElementById("obd-rx-doc")?.value.trim(),
      },
      discount_amount: Number(document.getElementById("obd-disc-amt")?.value || 0),
      tax_rate: Number(document.getElementById("obd-tax-rate")?.value || 0),
      shipping_amount: Number(document.getElementById("obd-ship-amt")?.value || 0),
      payment_method: document.getElementById("obd-pay-method")?.value || "Cash",
      amount_paid: Number(document.getElementById("obd-pay-amt")?.value || 0),
      payment_ref: document.getElementById("obd-pay-ref")?.value.trim(),
      invoice_status: status,
      send_notifications: sendNotif,
    };
  }

  async function submitBill(status) {
    const subBtn = document.getElementById("obd-preview-submit");
    const origTxt = subBtn ? subBtn.textContent : "";
    if (subBtn) { subBtn.disabled = true; subBtn.textContent = "⏳ Generating Bill & Sending WhatsApp/Email..."; }
    try {
      const payload = buildOrderPayload(status, !!document.getElementById("obd-send-notif")?.checked);
      const r = await fetch("/api/admin/billing/invoices", { method: "POST", headers: getHeaders(), body: JSON.stringify(payload) });
      const d = await r.json();
      document.getElementById("obd-preview-modal").style.display = "none";
      if (!d.ok) {
        showToast(d.error || "Failed to generate bill", false);
        return;
      }
      const inv = d.invoice;
      const del = d.delivery || {};
      const waSt = del.whatsapp_status || inv.whatsapp_status || "Pending";
      const emSt = del.email_status || inv.email_status || "Pending";
      const waCol = waSt === "Sent" ? "#166534;background:#dcfce7" : (waSt === "Failed" ? "#991b1b;background:#fee2e2" : "#475569;background:#f1f5f9");
      const emCol = emSt === "Sent" ? "#166534;background:#dcfce7" : (emSt === "Failed" ? "#991b1b;background:#fee2e2" : "#475569;background:#f1f5f9");
      showToast(`Bill ${inv.invoice_number} (${inv.invoice_status}) saved! WA: ${waSt} | Email: ${emSt}`, waSt === "Sent" && emSt === "Sent");
      const box = document.getElementById("obd-delivery-result");
      if (box) {
        box.style.display = "block";
        box.innerHTML = `
          <div style="font-weight:800;font-size:13.5px;color:#0f172a;margin-bottom:6px;">Delivery Status Panel — ${esc(inv.invoice_number)}</div>
          <div><strong>Invoice Generation:</strong> ${esc(inv.invoice_status)} &nbsp;|&nbsp; <strong>PDF Storage:</strong> ${del.pdf_saved === false ? "Pending" : "Saved"}</div>
          <div><strong>Payment Status:</strong> ${esc(inv.payment_status)} (Paid ₹${Math.round(inv.amount_paid)} / Bal ₹${Math.round(inv.balance_due)})</div>
          <div style="margin-top:6px;">
            <strong>WhatsApp Delivery:</strong> <span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;color:${waCol};">${esc(waSt)}</span>
            ${del.whatsapp_message_id ? `<span style="font-size:11px;color:#64748b;">(ID: ${esc(del.whatsapp_message_id)})</span>` : ""}
            ${del.whatsapp_error ? `<div style="font-size:11px;color:#b91c1c;margin-top:2px;">WA Error: ${esc(del.whatsapp_error)}</div>` : ""}
          </div>
          <div style="margin-top:4px;">
            <strong>Email Delivery:</strong> <span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;color:${emCol};">${esc(emSt)}</span>
            ${del.email_message_id ? `<span style="font-size:11px;color:#64748b;">(ID: ${esc(del.email_message_id)})</span>` : ""}
            ${del.email_error ? `<div style="font-size:11px;color:#b91c1c;margin-top:2px;">Email Error: ${esc(del.email_error)}</div>` : ""}
          </div>
          <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
            <a href="/api/admin/billing/invoices/${encodeURIComponent(inv.invoice_number)}/view" target="_blank" style="padding:5px 10px;background:#0f172a;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;">Preview / Print</a>
            <a href="/api/admin/billing/invoices/${encodeURIComponent(inv.invoice_number)}/pdf" target="_blank" style="padding:5px 10px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;">Download PDF</a>
            <button type="button" data-obd-panel-resend="whatsapp" data-inv="${esc(inv.invoice_number)}" style="padding:5px 10px;background:#16a34a;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer;">Resend WhatsApp</button>
            <button type="button" data-obd-panel-resend="email" data-inv="${esc(inv.invoice_number)}" style="padding:5px 10px;background:#7c3aed;color:#fff;border:0;border-radius:6px;font-weight:600;cursor:pointer;">Resend Email</button>
          </div>
        `;
        box.onclick = async (ev) => {
          const rb = ev.target.closest("button[data-obd-panel-resend]");
          if (!rb) return;
          const ch = rb.getAttribute("data-obd-panel-resend");
          const invNo = rb.getAttribute("data-inv");
          rb.disabled = true;
          rb.textContent = "Sending...";
          const rr = await fetch(`/api/admin/billing/invoices/${encodeURIComponent(invNo)}/resend`, {
            method: "POST", headers: getHeaders(), body: JSON.stringify({ channel: ch, force: true }),
          });
          const rd = await rr.json();
          rb.disabled = false;
          rb.textContent = ch === "whatsapp" ? "Resend WhatsApp" : "Resend Email";
          const stKey = ch === "whatsapp" ? "whatsapp_status" : "email_status";
          const errKey = ch === "whatsapp" ? "whatsapp_error" : "email_error";
          showToast(rd.ok ? `${ch.toUpperCase()} status: ${rd.delivery?.[stKey]} ${rd.delivery?.[errKey] || ""}` : (rd.error || "Resend failed"), rd.delivery?.[stKey] === "Sent");
          loadDashboard();
        };
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      bdCartItems = [];
      bdPayManuallyEdited = false;
      renderCartList();
      loadDashboard();
    } catch (e) {
      document.getElementById("obd-preview-modal").style.display = "none";
      showToast("Network error submitting bill. Please retry.", false);
    } finally {
      if (subBtn) { subBtn.disabled = false; subBtn.textContent = origTxt; }
    }
  }

  async function loadTemplateForm() {
    const r = await fetch("/api/admin/billing/template", { headers: getHeaders() });
    const d = await r.json();
    if (!d.ok || !d.template) return;
    const t = d.template;
    document.getElementById("obd-tpl-bname").value = t.business_name || "";
    document.getElementById("obd-tpl-gst").value = t.gst_label || "BILL OF SUPPLY";
    document.getElementById("obd-tpl-phone").value = t.business_phone || "";
    document.getElementById("obd-tpl-email").value = t.business_email || "";
    document.getElementById("obd-tpl-addr").value = t.business_address || "";
    document.getElementById("obd-tpl-tax").value = t.tax_percent || 0;
    document.getElementById("obd-tpl-footer").value = t.footer_text || "";
    document.getElementById("obd-tpl-terms").value = t.terms_text || "";
  }

  function bindShellEvents() {
    document.getElementById("obd-nav-dash")?.addEventListener("click", () => switchView("dash"));
    document.getElementById("obd-nav-pos")?.addEventListener("click", () => switchView("pos"));
    document.getElementById("obd-nav-tpl")?.addEventListener("click", () => switchView("tpl"));

    document.getElementById("obd-f-apply")?.addEventListener("click", async () => {
      const p = new URLSearchParams({
        q: document.getElementById("obd-f-q")?.value.trim() || "",
        status: document.getElementById("obd-f-status")?.value || "",
        payment_status: document.getElementById("obd-f-pay")?.value || "",
        date_from: document.getElementById("obd-f-from")?.value || "",
        date_to: document.getElementById("obd-f-to")?.value || "",
      });
      const r = await fetch("/api/admin/billing/invoices?" + p.toString(), { headers: getHeaders() });
      const d = await r.json();
      if (d.ok) { bdInvoices = d.invoices || []; renderInvoicesTable(); }
    });

    document.getElementById("obd-inv-tbody")?.addEventListener("click", async (e) => {
      const rs = e.target.closest("button[data-obd-resend]");
      if (rs) {
        const invNo = rs.getAttribute("data-obd-resend");
        const ch = rs.getAttribute("data-ch");
        rs.disabled = true;
        const r = await fetch(`/api/admin/billing/invoices/${encodeURIComponent(invNo)}/resend`, {
          method: "POST", headers: getHeaders(), body: JSON.stringify({ channel: ch }),
        });
        const d = await r.json();
        showToast(d.ok ? `Resent ${invNo} via ${ch.toUpperCase()}!` : (d.error || "Resend failed"), !!d.ok);
        loadDashboard();
        return;
      }
      const lg = e.target.closest("button[data-obd-logs]");
      if (lg) {
        const invNo = lg.getAttribute("data-obd-logs");
        const r = await fetch(`/api/admin/billing/invoices/${encodeURIComponent(invNo)}/delivery-logs`, { headers: getHeaders() });
        const d = await r.json();
        if (!d.ok) { showToast(d.error || "Unable to load logs", false); return; }
        const pf = d.pdf_file || {};
        const jobLines = (d.jobs || []).map((j) => `${j.channel.toUpperCase()} (${j.recipient || "-"}) -> ${j.status} | Attempts: ${j.attempt_count} | MsgID: ${j.provider_message_id || "-"} ${j.error_message ? "| Error: " + j.error_message : ""}`).join("\n");
        alert(`Delivery Logs for ${invNo}\n\nPDF Storage: ${pf.status || "Saved"} (${pf.filename || "-"}, ${pf.file_size || 0} bytes)\n\n${jobLines || "No delivery jobs yet."}`);
        return;
      }
      const cn = e.target.closest("button[data-obd-cancel]");
      if (cn) {
        const invNo = cn.getAttribute("data-obd-cancel");
        if (!confirm(`Cancel invoice ${invNo} and restore stock?`)) return;
        const r = await fetch(`/api/admin/billing/invoices/${encodeURIComponent(invNo)}/status`, {
          method: "POST", headers: getHeaders(), body: JSON.stringify({ invoice_status: "Cancelled" }),
        });
        const d = await r.json();
        showToast(d.ok ? `Invoice ${invNo} cancelled & stock restored.` : (d.error || "Cancel failed"), !!d.ok);
        loadDashboard();
      }
    });

    document.getElementById("obd-cust-search-btn")?.addEventListener("click", async () => {
      const q = document.getElementById("obd-cust-search")?.value.trim() || "";
      const r = await fetch("/api/admin/billing/customers?q=" + encodeURIComponent(q), { headers: getHeaders() });
      const d = await r.json();
      const box = document.getElementById("obd-cust-results");
      if (!box) return;
      box.style.display = "block";
      const list = d.customers || [];
      box.innerHTML = list.map((c, i) => `<div data-cidx="${i}" style="padding:6px 8px;border-bottom:1px solid #e2e8f0;cursor:pointer;font-size:12px;"><strong>${esc(c.full_name)}</strong> — ${esc(c.whatsapp_number)} (${esc(c.email || "No email")})</div>`).join("") || "No matching customers.";
      box.onclick = (ev) => {
        const row = ev.target.closest("div[data-cidx]");
        if (!row) return;
        const c = list[Number(row.getAttribute("data-cidx"))];
        document.getElementById("obd-c-id").value = c.customer_id || 0;
        document.getElementById("obd-c-name").value = c.full_name || "";
        document.getElementById("obd-c-wa").value = c.whatsapp_number || "";
        document.getElementById("obd-c-mob").value = c.mobile_number || "";
        document.getElementById("obd-c-email").value = c.email || "";
        document.getElementById("obd-c-addr").value = c.address || "";
        document.getElementById("obd-c-city").value = c.city || "";
        document.getElementById("obd-c-pin").value = c.pincode || "";
        box.style.display = "none";
      };
    });

    document.getElementById("obd-prod-search")?.addEventListener("input", (e) => renderProductCatalog(e.target.value));
    document.getElementById("obd-prod-list")?.addEventListener("click", (e) => {
      const card = e.target.closest("div[data-obd-prod]");
      if (card) selectProduct(card.getAttribute("data-obd-prod"));
    });

    document.getElementById("obd-add-item-btn")?.addEventListener("click", () => {
      if (!bdSelectedProd) { showToast("Please select a product from the website catalogue first.", false); return; }
      const opt = (bdConfig && bdConfig.optical) || {};
      const ltObj = (opt.lens_types || []).find((l) => l.id === bdSelLensType);
      const coats = Array.from(document.querySelectorAll(".obd-coat-chk:checked")).map((c) => c.value);
      const optSrvs = Array.from(document.querySelectorAll(".obd-opt-srv-chk:checked")).map((c) => c.value);
      bdCartItems.push({
        product_id: String(bdSelectedProd.id),
        sku: bdSelectedProd.sku || "",
        name: bdSelectedProd.name,
        image: bdSelectedProd.image || "",
        qty: Math.max(1, Number(document.getElementById("obd-fr-qty")?.value || 1)),
        frame_shape: document.getElementById("obd-fr-shape")?.value || "",
        frame_colour: document.getElementById("obd-fr-colour")?.value || "",
        frame_material: document.getElementById("obd-fr-mat")?.value || "",
        frame_size: document.getElementById("obd-fr-size")?.value || "Medium",
        _frame_price: Number(document.getElementById("obd-fr-price")?.value || bdSelectedProd.price || 0),
        frame_price_override: hasPerm("billing_desk.edit_pricing") ? Number(document.getElementById("obd-fr-price")?.value || 0) : undefined,
        lens_type_id: bdSelLensType || "frame_only",
        lens_type_name: ltObj ? ltObj.name : bdSelLensType,
        lens_index_id: bdSelLensIndex || "index_150",
        lens_colour_id: bdSelLensColour || "clear",
        coating_ids: coats,
        optical_service_ids: optSrvs,
      });
      bdPayManuallyEdited = false;
      renderCartList();
    });

    document.getElementById("obd-cart-list")?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-obd-rm]");
      if (btn) {
        bdCartItems.splice(Number(btn.getAttribute("data-obd-rm")), 1);
        renderCartList();
      }
    });

    ["obd-disc-amt", "obd-tax-rate", "obd-ship-amt"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", recalculateServerTotals);
    });
    document.getElementById("obd-pay-amt")?.addEventListener("input", () => {
      bdPayManuallyEdited = true;
      recalculateServerTotals();
    });
    ["obd-fr-qty", "obd-fr-price"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateConfiguredItemPreview);
    });
    ["obd-coatings-box", "obd-opt-services-box"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateConfiguredItemPreview);
    });
    document.getElementById("obd-services-box")?.addEventListener("change", recalculateServerTotals);

    document.getElementById("obd-preview-btn")?.addEventListener("click", async () => {
      if (!document.getElementById("obd-c-name")?.value.trim() || !document.getElementById("obd-c-wa")?.value.trim()) {
        showToast("Customer Full Name and WhatsApp Number are required.", false); return;
      }
      if (!bdCartItems.length) { showToast("Add at least one product to the bill.", false); return; }
      const calc = await recalculateServerTotals();
      if (!calc) return;
      const p = buildOrderPayload("Completed", true);
      document.getElementById("obd-preview-body").innerHTML = `
        <div><strong>Customer:</strong> ${esc(p.customer_name)} | WhatsApp: ${esc(p.whatsapp_number)} | Email: ${esc(p.email || "-")}</div>
        <div style="margin:8px 0;"><strong>Items (${calc.items.length}):</strong><ul style="margin:4px 0 0 18px;">${calc.items.map((i) => `<li>${esc(i.name)} (${esc(i.frame_colour)}/${esc(i.frame_size)}, ${esc(i.lens_type_name)}) x${i.qty} = <strong>₹${Math.round(i.line_total)}</strong></li>`).join("")}</ul></div>
        <div><strong>Prescription:</strong> OD (${esc(p.prescriptions.od.sph || "-")}/${esc(p.prescriptions.od.cyl || "-")}) | OS (${esc(p.prescriptions.os.sph || "-")}/${esc(p.prescriptions.os.cyl || "-")}) | PD: ${esc(p.prescriptions.pd || "-")}</div>
        <div style="margin-top:8px;padding:8px;background:#f8fafc;border-radius:8px;">
          Subtotal: ₹${Math.round(calc.subtotal)} | Discount: -₹${Math.round(calc.discount_amount)} | Tax: ₹${Math.round(calc.tax_amount)} | <strong>Grand Total: ₹${Math.round(calc.grand_total)}</strong> | Paid: ₹${Math.round(p.amount_paid)}
        </div>
      `;
      document.getElementById("obd-preview-modal").style.display = "flex";
    });
    document.getElementById("obd-preview-edit")?.addEventListener("click", () => {
      document.getElementById("obd-preview-modal").style.display = "none";
    });
    document.getElementById("obd-preview-submit")?.addEventListener("click", () => submitBill("Completed"));
    document.getElementById("obd-draft-btn")?.addEventListener("click", () => submitBill("Draft"));

    const readImg = (inputId, key) => {
      document.getElementById(inputId)?.addEventListener("change", (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => { bdTplUpload[key] = r.result; };
        r.readAsDataURL(f);
      });
    };
    readImg("obd-tpl-bg-file", "bg");
    readImg("obd-tpl-logo-file", "logo");

    document.getElementById("obd-tpl-save")?.addEventListener("click", async () => {
      const r = await fetch("/api/admin/billing/template", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          business_name: document.getElementById("obd-tpl-bname")?.value.trim(),
          gst_label: document.getElementById("obd-tpl-gst")?.value.trim(),
          business_phone: document.getElementById("obd-tpl-phone")?.value.trim(),
          business_email: document.getElementById("obd-tpl-email")?.value.trim(),
          business_address: document.getElementById("obd-tpl-addr")?.value.trim(),
          tax_percent: Number(document.getElementById("obd-tpl-tax")?.value || 0),
          footer_text: document.getElementById("obd-tpl-footer")?.value.trim(),
          terms_text: document.getElementById("obd-tpl-terms")?.value || "",
          bg_image_data: bdTplUpload.bg || "",
          logo_image_data: bdTplUpload.logo || "",
        }),
      });
      const d = await r.json();
      showToast(d.ok ? "Invoice template saved!" : (d.error || "Template save failed"), !!d.ok);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBillingDesk);
  } else {
    mountBillingDesk();
  }
})();
