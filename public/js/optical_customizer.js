(function () {
  "use strict";

  const STEPS = [
    { key: "frame", label: "1. Frame" },
    { key: "lens", label: "2. Lens Type" },
    { key: "rx", label: "3. Prescription" },
    { key: "features", label: "4. Lens Features" },
    { key: "review", label: "5. Review" },
  ];

  let _backdrop = null;
  let _state = null;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sphOptions(selected) {
    const opts = ['<option value="">Select SPH</option>'];
    for (let v = 8.0; v >= -12.0; v -= 0.25) {
      const lbl = (v > 0 ? "+" : "") + v.toFixed(2);
      opts.push(`<option value="${lbl}" ${String(selected) === lbl ? "selected" : ""}>${lbl}</option>`);
    }
    return opts.join("");
  }

  function cylOptions(selected) {
    const opts = ['<option value="">None / 0.00</option>'];
    for (let v = 4.0; v >= -6.0; v -= 0.25) {
      const lbl = (v > 0 ? "+" : "") + v.toFixed(2);
      opts.push(`<option value="${lbl}" ${String(selected) === lbl ? "selected" : ""}>${lbl}</option>`);
    }
    return opts.join("");
  }

  function addOptions(selected) {
    const opts = ['<option value="">Select ADD</option>'];
    for (let v = 0.75; v <= 3.5; v += 0.25) {
      const lbl = "+" + v.toFixed(2);
      opts.push(`<option value="${lbl}" ${String(selected) === lbl ? "selected" : ""}>${lbl}</option>`);
    }
    return opts.join("");
  }

  function ensureModal() {
    if (_backdrop) return _backdrop;
    _backdrop = document.createElement("div");
    _backdrop.id = "arv-opt-backdrop";
    _backdrop.className = "arv-opt-backdrop";
    _backdrop.setAttribute("role", "dialog");
    _backdrop.setAttribute("aria-modal", "true");
    _backdrop.hidden = true;
    document.body.appendChild(_backdrop);
    return _backdrop;
  }

  function getSelectedLensType() {
    const cfg = _state.config;
    return (cfg.lens_types || []).find((x) => x.id === _state.cust.lens_type_id) || (cfg.lens_types || [])[0];
  }

  function computeTotals() {
    const cfg = _state.config;
    const framePrice = Number(_state.product.price || 0);
    const lt = getSelectedLensType() || { price: 0, id: "zero_power", name: "Zero Power" };
    const isFrameOnly = lt.id === "frame_only";
    const lensPrice = Number(lt.price || 0);

    const idx = !isFrameOnly
      ? (cfg.lens_indices || []).find((x) => x.id === _state.cust.lens_index_id)
      : null;
    const indexPrice = idx ? Number(idx.price || 0) : 0;

    let coatingsPrice = 0;
    const coatingObjs = [];
    if (!isFrameOnly) {
      (_state.cust.coating_ids || []).forEach((cid) => {
        const c = (cfg.lens_coatings || []).find((x) => x.id === cid);
        if (c) {
          coatingsPrice += Number(c.price || 0);
          coatingObjs.push(c);
        }
      });
    }

    const col = !isFrameOnly
      ? (cfg.lens_colours || []).find((x) => x.id === _state.cust.lens_colour_id)
      : null;
    const colourPrice = col ? Number(col.price || 0) : 0;

    let servicesPrice = 0;
    const serviceObjs = [];
    (_state.cust.service_ids || []).forEach((sid) => {
      const sv = (cfg.optical_services || []).find((x) => x.id === sid);
      if (sv) {
        const p = sv.included ? 0 : Number(sv.price || 0);
        servicesPrice += p;
        serviceObjs.push(sv);
      }
    });

    const total = framePrice + lensPrice + indexPrice + coatingsPrice + colourPrice + servicesPrice;
    return {
      framePrice,
      lensPrice,
      indexPrice,
      coatingsPrice,
      colourPrice,
      servicesPrice,
      total,
      lt,
      idx,
      coatingObjs,
      col,
      serviceObjs,
    };
  }

  function shouldSkipRx() {
    const lt = getSelectedLensType();
    if (!lt) return false;
    const nm = String(lt.name || lt.id || "").toLowerCase();
    return !lt.requires_prescription || nm.includes("zero") || lt.id === "frame_only";
  }

  function render() {
    const el = ensureModal();
    const t = computeTotals();
    const skipRx = shouldSkipRx();
    if (STEPS[_state.stepIdx].key === "rx" && skipRx) {
      _state.stepIdx = 3;
    }
    const stepIdx = _state.stepIdx;
    const stepKey = STEPS[stepIdx].key;
    const p = _state.product;
    const cfg = _state.config;
    const fv = cfg.frame_variants || {};

    const stepperHtml = STEPS.map((st, i) => {
      if (st.key === "rx" && skipRx) return "";
      const cls = i === stepIdx ? "active" : i < stepIdx ? "done" : "";
      return `<button type="button" class="arv-opt-step-pill ${cls}" data-go-step="${i}">${st.label}</button>`;
    }).join("");

    let bodyHtml = "";

    // STEP 1: FRAME SELECTION
    if (stepKey === "frame") {
      const shapes = fv.shapes && fv.shapes.length ? fv.shapes : p.shape ? [p.shape] : [];
      const colours = fv.colours && fv.colours.length ? fv.colours : p.color ? [p.color] : [];
      const materials = fv.materials && fv.materials.length ? fv.materials : p.material ? [p.material] : [];
      const sizes = fv.sizes && fv.sizes.length ? fv.sizes : p.size ? [p.size] : ["Medium"];
      const specs = fv.specs || {};

      const renderChips = (label, key, list) => {
        if (!list.length) return "";
        return `
          <div style="margin-bottom:10px;">
            <div style="font-size:12px;font-weight:800;color:#374151;margin-bottom:6px;text-transform:uppercase;">${label}</div>
            <div class="arv-opt-chip-group">
              ${list
                .map(
                  (v) =>
                    `<button type="button" class="arv-opt-chip ${_state.cust[key] === v ? "selected" : ""}" data-chip-key="${key}" data-chip-val="${esc(v)}">${esc(v)}</button>`
                )
                .join("")}
            </div>
          </div>`;
      };

      const specRows = [
        ["Frame Width", specs.frame_width],
        ["Bridge Width", specs.bridge_width],
        ["Temple Length", specs.temple_length],
        ["Weight", specs.weight],
        ["Frame Fit", specs.frame_fit],
      ]
        .filter(([, val]) => val)
        .map(([k, v]) => `<div><strong>${k}:</strong> ${esc(v)}</div>`)
        .join("");

      bodyHtml = `
        <h3 class="arv-opt-heading">Step 1: Confirm Your Frame</h3>
        <p class="arv-opt-sub">Only options actually available for this product are shown below.</p>
        <div class="arv-opt-frame-grid">
          <div class="arv-opt-frame-preview">
            <img src="${esc(p.image || "/public/images/ar-vision-logo.png")}" alt="${esc(p.name)}" />
            <div style="font-size:12px;font-weight:800;color:#FF6B00;margin-top:8px;">${esc(p.brand || "AR VISION")}</div>
            <div style="font-size:15px;font-weight:800;color:#111827;margin:4px 0;">${esc(p.name)}</div>
            <div style="font-size:18px;font-weight:800;color:#111827;">₹${Number(p.price || 0).toLocaleString("en-IN")}</div>
          </div>
          <div>
            ${renderChips("Frame Shape", "frame_shape", shapes)}
            ${renderChips("Frame Colour", "frame_colour", colours)}
            ${renderChips("Frame Material", "frame_material", materials)}
            ${renderChips("Frame Size", "frame_size", sizes)}
            ${
              specRows
                ? `<div style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:10px;padding:12px;font-size:12.5px;display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">${specRows}</div>`
                : ""
            }
          </div>
        </div>
      `;
    }

    // STEP 2: LENS TYPE
    else if (stepKey === "lens") {
      bodyHtml = `
        <h3 class="arv-opt-heading">What type of lenses do you need?</h3>
        <p class="arv-opt-sub">Choose your lens type. Required prescription fields adjust automatically based on your choice.</p>
        <div class="arv-opt-cards">
          ${(cfg.lens_types || [])
            .map((lt) => {
              const sel = _state.cust.lens_type_id === lt.id;
              const pTxt = Number(lt.price || 0) > 0 ? `+ ₹${Number(lt.price).toLocaleString("en-IN")}` : "Included";
              return `
                <button type="button" class="arv-opt-card ${sel ? "selected" : ""}" data-lens-type="${esc(lt.id)}">
                  <div class="arv-opt-card-top">
                    <span class="arv-opt-card-title">${esc(lt.name)}</span>
                    <span class="arv-opt-price-tag">${pTxt}</span>
                  </div>
                  <div class="arv-opt-card-desc">${esc(lt.description)}</div>
                </button>`;
            })
            .join("")}
        </div>
      `;
    }

    // STEP 3: PRESCRIPTION DETAILS
    else if (stepKey === "rx") {
      const lt = getSelectedLensType();
      if (lt && !lt.requires_prescription && lt.id === "frame_only") {
        bodyHtml = `
          <h3 class="arv-opt-heading">Prescription Not Required</h3>
          <p class="arv-opt-sub">You selected <strong>Frame Only</strong>. Click Continue to review your order.</p>
        `;
      } else {
        const rx = _state.cust.prescription;
        const mode = rx.entry_mode || "manual";
        const showAdd = Boolean(lt && lt.requires_add);
        const eyeCfg = cfg.eye_testing || {};

        let modeContent = "";
        if (mode === "manual") {
          const od = rx.manual.od;
          const os = rx.manual.os;
          const isDual = rx.manual.pd_mode === "dual";
          modeContent = `
            <div class="arv-rx-eye-box">
              <h4>Right Eye (OD)</h4>
              <div class="arv-rx-fields">
                <div class="arv-rx-field"><label>SPH (Sphere) *</label><select id="rx-od-sph">${sphOptions(od.sph)}</select></div>
                <div class="arv-rx-field"><label>CYL (Cylinder)</label><select id="rx-od-cyl">${cylOptions(od.cyl)}</select></div>
                <div class="arv-rx-field"><label>AXIS (1–180)</label><input id="rx-od-axis" type="number" min="1" max="180" value="${esc(od.axis)}" placeholder="e.g. 90" /></div>
                ${showAdd ? `<div class="arv-rx-field"><label>ADD (Addition) *</label><select id="rx-od-add">${addOptions(od.add)}</select></div>` : `<div class="arv-rx-field"><label>ADD (Optional)</label><select id="rx-od-add">${addOptions(od.add)}</select></div>`}
              </div>
            </div>

            <div class="arv-rx-eye-box">
              <h4>Left Eye (OS)</h4>
              <div class="arv-rx-fields">
                <div class="arv-rx-field"><label>SPH (Sphere) *</label><select id="rx-os-sph">${sphOptions(os.sph)}</select></div>
                <div class="arv-rx-field"><label>CYL (Cylinder)</label><select id="rx-os-cyl">${cylOptions(os.cyl)}</select></div>
                <div class="arv-rx-field"><label>AXIS (1–180)</label><input id="rx-os-axis" type="number" min="1" max="180" value="${esc(os.axis)}" placeholder="e.g. 90" /></div>
                ${showAdd ? `<div class="arv-rx-field"><label>ADD (Addition) *</label><select id="rx-os-add">${addOptions(os.add)}</select></div>` : `<div class="arv-rx-field"><label>ADD (Optional)</label><select id="rx-os-add">${addOptions(os.add)}</select></div>`}
              </div>
            </div>

            <div class="arv-rx-eye-box">
              <div class="arv-rx-fields">
                <div class="arv-rx-field">
                  <label>PD Type</label>
                  <select id="rx-pd-mode">
                    <option value="single" ${!isDual ? "selected" : ""}>Single PD</option>
                    <option value="dual" ${isDual ? "selected" : ""}>Dual PD (Left/Right)</option>
                  </select>
                </div>
                ${
                  isDual
                    ? `<div class="arv-rx-field"><label>Right PD (mm) *</label><input id="rx-pd-r" type="number" step="0.5" min="24" max="42" value="${esc(rx.manual.pd_right)}" placeholder="e.g. 31.5" /></div>
                       <div class="arv-rx-field"><label>Left PD (mm) *</label><input id="rx-pd-l" type="number" step="0.5" min="24" max="42" value="${esc(rx.manual.pd_left)}" placeholder="e.g. 31.5" /></div>`
                    : `<div class="arv-rx-field"><label>Pupillary Distance (mm) *</label><input id="rx-pd-single" type="number" step="0.5" min="48" max="82" value="${esc(rx.manual.pd)}" placeholder="e.g. 63" /></div>`
                }
                <div class="arv-rx-field"><label>Prescription Date</label><input id="rx-date" type="date" value="${esc(rx.manual.date)}" /></div>
              </div>
              <div style="margin-top:10px;">
                <label style="font-size:11.5px;font-weight:700;color:#374151;display:block;margin-bottom:4px;">Optional Prescription Notes</label>
                <input id="rx-notes" type="text" value="${esc(rx.manual.notes)}" placeholder="Any optometrist note or fitting preference..." style="width:100%;box-sizing:border-box;border:1px solid #D1D5DB;border-radius:8px;padding:8px 10px;font-size:13px;" />
              </div>
            </div>

            <div class="arv-rx-help">
              <strong>Understanding Your Prescription:</strong>
              <strong>SPH</strong> (Sphere) indicates nearsighted (-) or farsighted (+) power.
              <strong>CYL</strong> (Cylinder) and <strong>AXIS</strong> (1°–180°) correct astigmatism.
              <strong>ADD</strong> is extra magnifying power for Bifocal/Progressive lenses.
              <strong>PD</strong> is the distance in millimetres between your pupils.
            </div>
            <div class="arv-rx-safety">
              <strong>Safety Notice:</strong> Enter only values from a valid prescription provided by a qualified eye-care professional. We do not estimate or auto-calculate prescriptions.
            </div>
          `;
        } else if (mode === "upload") {
          const up = rx.upload || {};
          modeContent = `
            <div class="arv-rx-eye-box">
              <h4>Upload Your Prescription (JPG, JPEG, PNG, PDF — Max 5 MB)</h4>
              <input id="rx-file-input" type="file" accept=".jpg,.jpeg,.png,.pdf" style="margin-bottom:10px;" />
              ${
                up.file_name
                  ? `<div style="padding:10px;background:#FFFFFF;border:1px solid #E5E7EB;border-radius:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                       <div>
                         <strong>Uploaded:</strong> ${esc(up.file_name)}
                         ${up.preview_url ? `<div style="margin-top:8px;"><img src="${up.preview_url}" alt="Prescription preview" style="max-height:140px;border-radius:6px;border:1px solid #E5E7EB;" /></div>` : ""}
                       </div>
                       <button type="button" class="arv-opt-btn-sec" id="rx-remove-file">Remove</button>
                     </div>`
                  : `<div style="font-size:12.5px;color:#6B7280;">Your prescription file is stored securely in protected storage and accessible only to authorized personnel.</div>`
              }
            </div>
          `;
        } else {
          const stores = eyeCfg.stores || [];
          if (!eyeCfg.available || stores.length === 0) {
            modeContent = `
              <div class="arv-rx-safety">
                <strong>Eye Examination Booking Currently Unavailable Online:</strong> No active optical examination locations are configured right now. Please enter your prescription manually, upload an existing prescription, or visit <a href="/HTO" style="color:#92400E;font-weight:800;">Home Try-On</a>.
              </div>
            `;
          } else {
            const ex = rx.eye_exam || {};
            modeContent = `
              <div class="arv-rx-eye-box">
                <h4>Arrange an Eye Examination</h4>
                <div class="arv-rx-fields" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr));">
                  <div class="arv-rx-field">
                    <label>Service</label>
                    <select id="rx-exam-svc">${(eyeCfg.services || []).map((s) => `<option value="${esc(s.name)}" ${ex.service === s.name ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select>
                  </div>
                  <div class="arv-rx-field">
                    <label>Store Location</label>
                    <select id="rx-exam-store">${stores.map((s) => `<option value="${esc(s.name)}" ${ex.store === s.name ? "selected" : ""}>${esc(s.name)} (${esc(s.city)})</option>`).join("")}</select>
                  </div>
                  <div class="arv-rx-field">
                    <label>Preferred Date</label>
                    <input id="rx-exam-date" type="date" value="${esc(ex.date)}" />
                  </div>
                  <div class="arv-rx-field">
                    <label>Time Slot</label>
                    <select id="rx-exam-slot">${(eyeCfg.time_slots || []).map((sl) => `<option value="${esc(sl)}" ${ex.slot === sl ? "selected" : ""}>${esc(sl)}</option>`).join("")}</select>
                  </div>
                </div>
                <div class="arv-rx-fields" style="grid-template-columns:1fr 1fr;margin-top:10px;">
                  <div class="arv-rx-field"><label>Contact Name</label><input id="rx-exam-name" type="text" value="${esc(ex.contact_name)}" placeholder="Your name" /></div>
                  <div class="arv-rx-field"><label>Phone Number</label><input id="rx-exam-phone" type="tel" value="${esc(ex.contact_phone)}" placeholder="Mobile number" /></div>
                </div>
              </div>
            `;
          }
        }

        bodyHtml = `
          <h3 class="arv-opt-heading">Do you have your eye prescription?</h3>
          <p class="arv-opt-sub">${
            lt && lt.requires_prescription
              ? `Required for <strong>${esc(lt.name)}</strong>.`
              : `Optional for <strong>${esc(lt ? lt.name : "Zero Power")}</strong> — you may skip or provide details.`
          }</p>
          <div class="arv-rx-tabs">
            <button type="button" class="arv-rx-tab ${mode === "manual" ? "active" : ""}" data-rx-mode="manual">A. Enter Manually</button>
            <button type="button" class="arv-rx-tab ${mode === "upload" ? "active" : ""}" data-rx-mode="upload">B. Upload Prescription</button>
            <button type="button" class="arv-rx-tab ${mode === "eye_exam" ? "active" : ""}" data-rx-mode="eye_exam">C. Arrange Eye Exam</button>
          </div>
          ${modeContent}
        `;
      }
    }

    // STEP 4: LENS MATERIAL, INDEX, COATINGS, COLOUR & SERVICES
    else if (stepKey === "features") {
      const lt = getSelectedLensType();
      if (lt && lt.id === "frame_only") {
        bodyHtml = `
          <h3 class="arv-opt-heading">Additional Optical Accessories</h3>
          <p class="arv-opt-sub">Frame Only selected. Choose any optional accessories below.</p>
        `;
      } else {
        const idxCards = (cfg.lens_indices || [])
          .map((ix) => {
            const sel = _state.cust.lens_index_id === ix.id;
            const pTxt = Number(ix.price || 0) > 0 ? `+ ₹${Number(ix.price).toLocaleString("en-IN")}` : "Included";
            return `
              <button type="button" class="arv-opt-card ${sel ? "selected" : ""}" data-idx-id="${esc(ix.id)}">
                <div class="arv-opt-card-top">
                  <span class="arv-opt-card-title">${esc(ix.name)}</span>
                  <span class="arv-opt-price-tag">${pTxt}</span>
                </div>
                <div class="arv-opt-card-desc"><strong>${esc(ix.thickness_category)}</strong> — ${esc(ix.description)}</div>
              </button>`;
          })
          .join("");

        const chosenCoats = _state.cust.coating_ids || [];
        const coatCards = (cfg.lens_coatings || [])
          .map((c) => {
            const sel = chosenCoats.includes(c.id);
            const incomp = !sel && (c.incompatible_with || []).some((inc) => chosenCoats.includes(inc));
            const pTxt = Number(c.price || 0) > 0 ? `+ ₹${Number(c.price).toLocaleString("en-IN")}` : "Included";
            return `
              <button type="button" class="arv-opt-card ${sel ? "selected" : ""} ${incomp ? "disabled" : ""}" data-coat-id="${esc(c.id)}" ${incomp ? "disabled" : ""}>
                <div class="arv-opt-card-top">
                  <span class="arv-opt-card-title">${esc(c.name)}</span>
                  <span class="arv-opt-price-tag">${pTxt}</span>
                </div>
                <div class="arv-opt-card-desc">${esc(c.description)} <span style="color:#166534;">${esc(c.benefits || "")}</span></div>
              </button>`;
          })
          .join("");

        const hasPhoto = chosenCoats.includes("photochromic");
        const hasTint = chosenCoats.includes("tinted") || chosenCoats.includes("polarized") || (lt && lt.supports_tint);
        const availCols = (cfg.lens_colours || []).filter((col) => {
          if (col.type === "clear") return true;
          if (col.type === "photochromic") return hasPhoto;
          return hasTint && !hasPhoto;
        });

        const colChips = availCols
          .map((col) => {
            const sel = _state.cust.lens_colour_id === col.id;
            const pTxt = Number(col.price || 0) > 0 ? ` (+₹${col.price})` : "";
            return `
              <button type="button" class="arv-opt-chip ${sel ? "selected" : ""}" data-col-id="${esc(col.id)}" style="display:inline-flex;align-items:center;gap:8px;">
                <span class="arv-col-swatch" style="background:${esc(col.hex)};"></span>
                <span>${esc(col.name)}${pTxt}</span>
              </button>`;
          })
          .join("");

        bodyHtml = `
          <h3 class="arv-opt-heading">Select your preferred lens material and thickness</h3>
          <p class="arv-opt-sub">Choose a lens index, compatible coatings, colour, and optical services.</p>
          <div class="arv-opt-cards" style="margin-bottom:20px;">${idxCards}</div>

          <h4 style="margin:0 0 8px;font-size:15px;font-weight:800;">Lens Features &amp; Coatings (Select multiple compatible options)</h4>
          <div class="arv-opt-cards" style="margin-bottom:20px;">${coatCards}</div>

          <h4 style="margin:0 0 8px;font-size:15px;font-weight:800;">Lens Colour Selection</h4>
          <div class="arv-opt-chip-group" style="margin-bottom:18px;">${colChips}</div>
        `;
      }

      const srvHtml = (cfg.optical_services || [])
        .map((sv) => {
          const sel = (_state.cust.service_ids || []).includes(sv.id);
          const pTxt = sv.included ? "Included Free" : `+ ₹${Number(sv.price || 0)}`;
          return `
            <button type="button" class="arv-opt-chip ${sel ? "selected" : ""}" data-srv-id="${esc(sv.id)}" ${sv.included ? "disabled" : ""}>
              ${esc(sv.name)} (${pTxt})
            </button>`;
        })
        .join("");

      bodyHtml += `
        <h4 style="margin:0 0 8px;font-size:15px;font-weight:800;">Additional Optical Requirements &amp; Accessories</h4>
        <div class="arv-opt-chip-group">${srvHtml}</div>
      `;
    }

    // STEP 5: ORDER CUSTOMIZATION SUMMARY
    else if (stepKey === "review") {
      const rx = _state.cust.prescription;
      let rxSummary = "Not required";
      if (t.lt.id !== "frame_only") {
        if (!t.lt.requires_prescription && rx.entry_mode === "manual" && !rx.manual.od.sph) {
          rxSummary = "Zero Power / Non-Prescription";
        } else if (rx.entry_mode === "upload" && rx.upload.file_name) {
          rxSummary = `Uploaded File: ${rx.upload.file_name}`;
        } else if (rx.entry_mode === "eye_exam") {
          rxSummary = `Eye Exam: ${rx.eye_exam.store || "Requested"} (${rx.eye_exam.date || "TBD"} ${rx.eye_exam.slot || ""})`;
        } else if (rx.manual.od.sph || rx.manual.os.sph) {
          const pdTxt = rx.manual.pd_mode === "dual" ? `R:${rx.manual.pd_right} / L:${rx.manual.pd_left}mm` : `${rx.manual.pd}mm`;
          rxSummary = `OD: SPH ${rx.manual.od.sph} CYL ${rx.manual.od.cyl || "0"} | OS: SPH ${rx.manual.os.sph} CYL ${rx.manual.os.cyl || "0"} | PD: ${pdTxt}`;
        }
      }

      bodyHtml = `
        <h3 class="arv-opt-heading">Order Customization Summary</h3>
        <p class="arv-opt-sub">Review your frame, lenses, prescription, and final price before adding to cart.</p>
        <div class="arv-sum-grid">
          <div class="arv-sum-box">
            <div class="arv-sum-row"><span><strong>Frame:</strong> ${esc(p.name)} (${esc(_state.cust.frame_colour || p.color || "Standard")}, ${esc(_state.cust.frame_size || "Medium")})</span><button type="button" class="arv-sum-edit" data-go-step="0">Edit</button></div>
            <div class="arv-sum-row"><span><strong>Lens Type:</strong> ${esc(t.lt.name)}</span><button type="button" class="arv-sum-edit" data-go-step="1">Edit</button></div>
            <div class="arv-sum-row"><span><strong>Prescription:</strong> ${esc(rxSummary)}</span><button type="button" class="arv-sum-edit" data-go-step="2">Edit</button></div>
            <div class="arv-sum-row"><span><strong>Lens Material &amp; Index:</strong> ${esc(t.idx ? t.idx.name : "N/A")}</span><button type="button" class="arv-sum-edit" data-go-step="3">Edit</button></div>
            <div class="arv-sum-row"><span><strong>Coatings:</strong> ${esc(t.coatingObjs.length ? t.coatingObjs.map((c) => c.name).join(", ") : "Standard")}</span><button type="button" class="arv-sum-edit" data-go-step="3">Edit</button></div>
            <div class="arv-sum-row"><span><strong>Lens Colour:</strong> ${esc(t.col ? t.col.name : "Clear")}</span><button type="button" class="arv-sum-edit" data-go-step="3">Edit</button></div>
            <div class="arv-sum-row"><span><strong>Services &amp; Box:</strong> ${esc(t.serviceObjs.map((s) => s.name).join(", "))}</span><button type="button" class="arv-sum-edit" data-go-step="3">Edit</button></div>
          </div>
          <div class="arv-sum-box">
            <h4 style="margin:0 0 10px;font-size:15px;">Price Breakdown</h4>
            <div class="arv-sum-row"><span>Frame Price</span><strong>₹${t.framePrice.toLocaleString("en-IN")}</strong></div>
            <div class="arv-sum-row"><span>Lens Type</span><strong>₹${t.lensPrice.toLocaleString("en-IN")}</strong></div>
            <div class="arv-sum-row"><span>Material &amp; Index</span><strong>₹${t.indexPrice.toLocaleString("en-IN")}</strong></div>
            <div class="arv-sum-row"><span>Features &amp; Coatings</span><strong>₹${t.coatingsPrice.toLocaleString("en-IN")}</strong></div>
            <div class="arv-sum-row"><span>Lens Colour</span><strong>₹${t.colourPrice.toLocaleString("en-IN")}</strong></div>
            <div class="arv-sum-row"><span>Additional Services</span><strong>₹${t.servicesPrice.toLocaleString("en-IN")}</strong></div>
            <div class="arv-sum-row" style="font-size:17px;font-weight:800;border-top:2px solid #E5E7EB;padding-top:10px;margin-top:6px;">
              <span>Final Total</span><strong style="color:#FF6B00;">₹${t.total.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>
      `;
    }

    const isLast = stepIdx === STEPS.length - 1;
    el.innerHTML = `
      <div class="arv-opt-modal">
        <div class="arv-opt-header">
          <div>
            <h2>Customize Your Eyewear — ${esc(p.name)}</h2>
            <small>${esc(p.brand || "AR VISION Eye Care")} • Step ${stepIdx + 1} of ${STEPS.length}</small>
          </div>
          <button type="button" class="arv-opt-close" id="arv-opt-close-btn" aria-label="Close">&times;</button>
        </div>
        <div class="arv-opt-steps">${stepperHtml}</div>
        <div class="arv-opt-body">${bodyHtml}</div>
        <div class="arv-opt-footer">
          <div class="arv-opt-total-live">Total: <strong>₹${t.total.toLocaleString("en-IN")}</strong></div>
          <div class="arv-opt-nav-btns">
            ${stepIdx > 0 ? '<button type="button" class="arv-opt-btn-sec" id="arv-opt-prev">← Back</button>' : ""}
            ${
              isLast
                ? `<button type="button" class="arv-opt-btn-dark" id="arv-opt-add-cart">Add to Cart</button>
                   <button type="button" class="arv-opt-btn-pri" id="arv-opt-checkout">Proceed to Checkout →</button>`
                : '<button type="button" class="arv-opt-btn-pri" id="arv-opt-next">Continue →</button>'
            }
          </div>
        </div>
      </div>
    `;

    wireEvents(el);
  }

  function syncManualRxFromDom() {
    if (!_state || STEPS[_state.stepIdx].key !== "rx") return;
    const rx = _state.cust.prescription;
    if (rx.entry_mode === "manual") {
      const g = (id) => (document.getElementById(id) ? document.getElementById(id).value : "");
      if (document.getElementById("rx-od-sph")) {
        rx.manual.od = { sph: g("rx-od-sph"), cyl: g("rx-od-cyl"), axis: g("rx-od-axis"), add: g("rx-od-add") };
        rx.manual.os = { sph: g("rx-os-sph"), cyl: g("rx-os-cyl"), axis: g("rx-os-axis"), add: g("rx-os-add") };
        rx.manual.pd_mode = g("rx-pd-mode") || "single";
        if (rx.manual.pd_mode === "dual") {
          rx.manual.pd_right = g("rx-pd-r");
          rx.manual.pd_left = g("rx-pd-l");
        } else {
          rx.manual.pd = g("rx-pd-single");
        }
        rx.manual.date = g("rx-date");
        rx.manual.notes = g("rx-notes");
      }
    } else if (rx.entry_mode === "eye_exam") {
      const g = (id) => (document.getElementById(id) ? document.getElementById(id).value : "");
      if (document.getElementById("rx-exam-svc")) {
        rx.eye_exam = {
          service: g("rx-exam-svc"),
          store: g("rx-exam-store"),
          date: g("rx-exam-date"),
          slot: g("rx-exam-slot"),
          contact_name: g("rx-exam-name"),
          contact_phone: g("rx-exam-phone"),
        };
      }
    }
  }

  async function validateAndPersistRx() {
    const lt = getSelectedLensType();
    if (!lt || lt.id === "frame_only") return true;
    const rx = _state.cust.prescription;
    if (!lt.requires_prescription && rx.entry_mode === "manual" && !rx.manual.od.sph && !rx.manual.os.sph) {
      return true; // Optional for Zero Power / Computer Lenses
    }
    if (rx.entry_mode === "upload") {
      if (!rx.upload.prescription_ref) {
        alert("Please upload a prescription file (JPG, PNG, or PDF) or switch to Manual entry.");
        return false;
      }
      return true;
    }
    if (rx.entry_mode === "eye_exam") {
      const stores = (_state.config.eye_testing || {}).stores || [];
      if (!stores.length) {
        alert("Eye examination booking is not available right now. Please enter or upload your prescription.");
        return false;
      }
      if (!rx.eye_exam.date || !rx.eye_exam.contact_phone) {
        alert("Please select a preferred date and enter your phone number.");
        return false;
      }
    }

    const u = window.LK && window.LK.getUser ? window.LK.getUser() : null;
    const res = await fetch("/api/public/prescription-upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_id: u && u.id ? u.id : null,
        product_id: _state.product.id,
        lens_type: lt.name,
        entry_mode: rx.entry_mode,
        manual: rx.manual,
        eye_exam: rx.eye_exam,
      }),
    });
    const data = await res.json();
    if (!data.ok) {
      alert(data.error || "Please check your prescription details.");
      return false;
    }
    _state.cust.prescription_ref = data.prescription_ref;
    return true;
  }

  function saveToCartAndFinish(goToCheckout) {
    const t = computeTotals();
    const p = _state.product;
    const cart = window.LK.getCart();
    const custCopy = JSON.parse(JSON.stringify(_state.cust));
    const lensSummary =
      t.lt.id === "frame_only"
        ? "Frame Only"
        : `${t.lt.name}${t.idx ? " • " + t.idx.index : ""}${t.col ? " • " + t.col.name : ""}`;

    const item = {
      id: p.id,
      name: p.name,
      brand: p.brand || "AR VISION",
      price: t.total,
      base_price: Number(p.price || 0),
      mrp: Number(p.mrp || p.price || 0),
      image: p.image || "/public/images/ar-vision-logo.png",
      lensType: lensSummary,
      qty: _state.editIndex !== null && cart[_state.editIndex] ? cart[_state.editIndex].qty : 1,
      customization: custCopy,
      customization_summary: {
        frame: `${custCopy.frame_colour || p.color || "Standard"} • ${custCopy.frame_size || "Medium"}`,
        lens_type: t.lt.name,
        index: t.idx ? t.idx.name : "",
        coatings: t.coatingObjs.map((c) => c.name),
        colour: t.col ? t.col.name : "Clear",
        services: t.serviceObjs.map((s) => s.name),
        prescription_ref: custCopy.prescription_ref || "",
      },
    };

    if (_state.editIndex !== null && cart[_state.editIndex]) {
      cart[_state.editIndex] = item;
    } else {
      cart.push(item);
    }
    window.LK.saveCart(cart);
    close();
    if (goToCheckout) {
      window.location.href = "/cart?checkout=1";
    } else if (typeof window.renderCart === "function") {
      window.renderCart();
    } else if (window.LK && window.LK.toast) {
      window.LK.toast("Customized eyewear added to Cart!");
    }
  }

  function wireEvents(el) {
    el.querySelector("#arv-opt-close-btn").onclick = close;
    el.querySelectorAll("[data-go-step]").forEach((b) => {
      b.onclick = () => {
        syncManualRxFromDom();
        let nextIdx = Number(b.getAttribute("data-go-step"));
        if (STEPS[nextIdx] && STEPS[nextIdx].key === "rx" && shouldSkipRx()) {
          nextIdx = 3;
        }
        _state.stepIdx = nextIdx;
        render();
      };
    });

    el.querySelectorAll("[data-chip-key]").forEach((b) => {
      b.onclick = () => {
        _state.cust[b.getAttribute("data-chip-key")] = b.getAttribute("data-chip-val");
        render();
      };
    });

    el.querySelectorAll("[data-lens-type]").forEach((b) => {
      b.onclick = () => {
        _state.cust.lens_type_id = b.getAttribute("data-lens-type");
        render();
      };
    });

    el.querySelectorAll("[data-rx-mode]").forEach((b) => {
      b.onclick = () => {
        syncManualRxFromDom();
        _state.cust.prescription.entry_mode = b.getAttribute("data-rx-mode");
        render();
      };
    });

    const pdSel = el.querySelector("#rx-pd-mode");
    if (pdSel) {
      pdSel.onchange = () => {
        syncManualRxFromDom();
        render();
      };
    }

    const fileInp = el.querySelector("#rx-file-input");
    if (fileInp) {
      fileInp.onchange = () => {
        const f = fileInp.files && fileInp.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = async () => {
          const u = window.LK && window.LK.getUser ? window.LK.getUser() : null;
          const res = await fetch("/api/public/prescription-upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              customer_id: u && u.id ? u.id : null,
              product_id: _state.product.id,
              lens_type: (getSelectedLensType() || {}).name || "",
              entry_mode: "upload",
              file_name: f.name,
              file_base64: reader.result,
            }),
          });
          const data = await res.json();
          if (!data.ok) {
            alert(data.error || "Upload failed");
            return;
          }
          _state.cust.prescription.upload = {
            file_name: f.name,
            prescription_ref: data.prescription_ref,
            preview_url: f.type.startsWith("image/") ? reader.result : "",
          };
          if (window.ARVNotifyAnim) {
            window.ARVNotifyAnim.show("upload", "File Uploaded Successfully!", `${f.name} has been securely uploaded.`, 5000);
          }
          _state.cust.prescription_ref = data.prescription_ref;
          render();
        };
        reader.readAsDataURL(f);
      };
    }

    const remBtn = el.querySelector("#rx-remove-file");
    if (remBtn) {
      remBtn.onclick = () => {
        _state.cust.prescription.upload = {};
        _state.cust.prescription_ref = "";
        render();
      };
    }

    el.querySelectorAll("[data-idx-id]").forEach((b) => {
      b.onclick = () => {
        _state.cust.lens_index_id = b.getAttribute("data-idx-id");
        render();
      };
    });

    el.querySelectorAll("[data-coat-id]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-coat-id");
        const arr = _state.cust.coating_ids || [];
        if (arr.includes(id)) {
          _state.cust.coating_ids = arr.filter((x) => x !== id);
        } else {
          _state.cust.coating_ids = [...arr, id];
        }
        render();
      };
    });

    el.querySelectorAll("[data-col-id]").forEach((b) => {
      b.onclick = () => {
        _state.cust.lens_colour_id = b.getAttribute("data-col-id");
        render();
      };
    });

    el.querySelectorAll("[data-srv-id]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-srv-id");
        const arr = _state.cust.service_ids || [];
        if (arr.includes(id)) {
          _state.cust.service_ids = arr.filter((x) => x !== id);
        } else {
          _state.cust.service_ids = [...arr, id];
        }
        render();
      };
    });

    const prevBtn = el.querySelector("#arv-opt-prev");
    if (prevBtn) {
      prevBtn.onclick = () => {
        syncManualRxFromDom();
        let prevIdx = Math.max(0, _state.stepIdx - 1);
        if (STEPS[prevIdx] && STEPS[prevIdx].key === "rx" && shouldSkipRx()) {
          prevIdx = Math.max(0, prevIdx - 1);
        }
        _state.stepIdx = prevIdx;
        render();
      };
    }

    const nextBtn = el.querySelector("#arv-opt-next");
    if (nextBtn) {
      nextBtn.onclick = async () => {
        syncManualRxFromDom();
        if (STEPS[_state.stepIdx].key === "rx" && !shouldSkipRx()) {
          const ok = await validateAndPersistRx();
          if (!ok) return;
        }
        let nextIdx = Math.min(STEPS.length - 1, _state.stepIdx + 1);
        if (STEPS[nextIdx] && STEPS[nextIdx].key === "rx" && shouldSkipRx()) {
          nextIdx = Math.min(STEPS.length - 1, nextIdx + 1);
        }
        _state.stepIdx = nextIdx;
        render();
      };
    }

    const addCartBtn = el.querySelector("#arv-opt-add-cart");
    if (addCartBtn) addCartBtn.onclick = () => saveToCartAndFinish(false);

    const chkBtn = el.querySelector("#arv-opt-checkout");
    if (chkBtn) chkBtn.onclick = () => saveToCartAndFinish(true);
  }

  function close() {
    if (_backdrop) _backdrop.hidden = true;
  }

  async function open(product, existingCust, editIndex) {
    if (!product) return;
    if (Number(product.stock || 0) <= 0) {
      if (window.LK && window.LK.toast) window.LK.toast("This product is currently Out of Stock.");
      return;
    }
    let cfg = null;
    try {
      const r = await fetch(`/api/public/optical-config?product_id=${encodeURIComponent(product.id || "")}`, { cache: "no-store" });
      cfg = await r.json();
    } catch {}
    if (!cfg || !cfg.ok) return;

    const includedSrv = (cfg.optical_services || []).filter((s) => s.included).map((s) => s.id);
    const fv = cfg.frame_variants || {};
    _state = {
      product,
      config: cfg,
      stepIdx: 0,
      editIndex: typeof editIndex === "number" ? editIndex : null,
      cust: existingCust
        ? JSON.parse(JSON.stringify(existingCust))
        : {
            frame_shape: (fv.shapes && fv.shapes[0]) || product.shape || "",
            frame_colour: (fv.colours && fv.colours[0]) || product.color || "",
            frame_material: (fv.materials && fv.materials[0]) || product.material || "",
            frame_size: (fv.sizes && fv.sizes[0]) || product.size || "Medium",
            lens_type_id: (cfg.lens_types[0] && cfg.lens_types[0].id) || "single_vision",
            lens_index_id: (cfg.lens_indices[0] && cfg.lens_indices[0].id) || "index_150",
            coating_ids: [],
            lens_colour_id: "clear",
            service_ids: includedSrv,
            prescription_ref: "",
            prescription: {
              entry_mode: "manual",
              manual: {
                od: { sph: "", cyl: "", axis: "", add: "" },
                os: { sph: "", cyl: "", axis: "", add: "" },
                pd_mode: "single",
                pd: "63",
                pd_right: "",
                pd_left: "",
                date: "",
                notes: "",
              },
              upload: {},
              eye_exam: { service: "", store: "", date: "", slot: "", contact_name: "", contact_phone: "" },
            },
          },
    };
    render();
    ensureModal().hidden = false;
  }

  window.ARVOpticalCustomizer = { open, close };
})();
