/* ============================================================================
   AR VISION EYE CARE — AI CHATBOT & SMART SUPPORT AUTOMATION ADMIN MODULE
   Manages:
     19. AI Knowledge Base & Training Center (KB CRUD, PDF/DOCX/TXT/CSV Upload,
         Live Product DB Sync, Unanswered Queue, Answer Approval, Live Tester)
     20. AI Chat & Conversation Management (Live Monitor, Takeover, Transfer,
         Human Reply, Hand Back to AI, Resolve, CSAT Ratings)
     21. AI Analytics Dashboard & Automation Settings (Daily/Weekly/Monthly
         KPIs, Charts, Most Asked/Requested, Conversion Rate, Full Settings)
   ============================================================================ */

const AI_STATE = {
  kb: [],
  docs: [],
  categories: [],
  sessions: [],
  staff: [],
  selectedSessionId: null,
  statusFilter: "all",
  training: { unanswered: [], recent_ai_replies: [] },
  analyticsPeriod: "monthly",
  settings: {},
};

function aiEsc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function aiFmtMd(txt) {
  return aiEsc(txt)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, '<code style="background:rgba(245,183,0,0.16);padding:1px 5px;border-radius:4px;font-size:11px;color:#F5B700;">$1</code>')
    .replace(/\n/g, "<br>");
}

// ============================================================================
// MASTER LOADER (Called from refreshAllData & tab click)
// ============================================================================
async function loadAllAiModules(silent = false) {
  try {
    await Promise.all([
      loadAiKnowledgeBase(),
      loadAiConversations(),
      loadAiTraining(),
      loadAiAnalytics(AI_STATE.analyticsPeriod),
      loadAiSettings(),
    ]);
    if (!silent && typeof showToast === "function") {
      showToast("AI Chatbot & Knowledge modules refreshed", "success");
    }
  } catch (e) {
    console.warn("AI modules load error:", e);
  }
}

// ============================================================================
// 1. AI KNOWLEDGE BASE, DOCUMENT UPLOAD & LIVE PRODUCT DB SYNC
// ============================================================================
async function loadAiKnowledgeBase() {
  const res = await api("/api/admin/ai-kb");
  if (!res || !res.ok) return;
  AI_STATE.kb = res.entries || [];
  AI_STATE.docs = res.uploaded_docs || [];
  AI_STATE.categories = res.categories || [];

  // Populate category filters & modal dropdowns
  const catFilter = document.getElementById("ai-kb-cat-filter");
  const modalCat = document.getElementById("ai-kb-category");
  const uploadCat = document.getElementById("ai-doc-category");
  if (catFilter && catFilter.options.length <= 1) {
    AI_STATE.categories.forEach((c) => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      catFilter.appendChild(o);
    });
  }
  [modalCat, uploadCat].forEach((sel) => {
    if (sel && sel.options.length === 0) {
      AI_STATE.categories.forEach((c) => {
        const o = document.createElement("option");
        o.value = c;
        o.textContent = c;
        sel.appendChild(o);
      });
    }
  });

  // Live Product DB Sync Banner
  const sync = res.live_catalog_sync || {};
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("ai-sync-total", sync.total_products || 0);
  setTxt("ai-sync-instock", sync.in_stock || 0);
  setTxt("ai-sync-oos", sync.out_of_stock || 0);
  setTxt("ai-sync-time", sync.last_checked || "Live");
  setTxt("ai-kb-count-badge", `${AI_STATE.kb.length} Entries`);

  const sampleEl = document.getElementById("ai-sync-sample-tbody");
  if (sampleEl) {
    sampleEl.innerHTML = (sync.sample_products || []).map((p) => `
      <tr>
        <td><div style="display:flex;align-items:center;gap:8px;"><img src="${aiEsc(p.image)}" style="width:38px;height:28px;object-fit:contain;background:#fff;border-radius:5px;padding:2px;" /><strong>${aiEsc(p.name)}</strong></div></td>
        <td>${aiEsc(p.category)}</td>
        <td><strong style="color:var(--adm-gold);">₹${Number(p.price || 0).toLocaleString()}</strong> <span style="font-size:11px;color:var(--adm-muted);text-decoration:line-through;">₹${Number(p.mrp || 0).toLocaleString()}</span></td>
        <td>${p.stock > 0 ? `<span class="badge badge-success">${p.stock} in stock</span>` : `<span class="badge badge-danger">Out of Stock (0)</span>`}</td>
        <td><a href="${aiEsc(p.url)}" target="_blank" style="color:var(--adm-teal);font-size:12px;">Open ↗</a></td>
      </tr>
    `).join("") || '<tr><td colspan="5" style="text-align:center;color:var(--adm-muted);">No products in catalog</td></tr>';
  }

  renderAiKbTable();

  const docsTbody = document.getElementById("ai-docs-tbody");
  if (docsTbody) {
    docsTbody.innerHTML = AI_STATE.docs.map((d) => `
      <tr>
        <td><strong>${aiEsc(d.filename)}</strong></td>
        <td><span class="badge badge-info">${aiEsc((d.file_type || "").toUpperCase())}</span></td>
        <td>${Math.max(1, Math.round((d.file_size || 0) / 1024))} KB</td>
        <td><strong style="color:var(--adm-gold);">${d.extracted_chunks || 0} chunks</strong></td>
        <td><span class="badge badge-success">${aiEsc(d.status || "indexed")}</span></td>
        <td style="font-size:11.5px;color:var(--adm-muted);">${aiEsc(d.created_at)}</td>
      </tr>
    `).join("") || '<tr><td colspan="6" style="text-align:center;color:var(--adm-muted);">No documents uploaded yet. Upload PDF, DOCX, TXT, or CSV files above to train the AI.</td></tr>';
  }
}

function renderAiKbTable() {
  const q = ((document.getElementById("ai-kb-search") || {}).value || "").trim().toLowerCase();
  const cat = ((document.getElementById("ai-kb-cat-filter") || {}).value || "all");
  const tbody = document.getElementById("ai-kb-tbody");
  if (!tbody) return;

  const filtered = AI_STATE.kb.filter((e) => {
    if (cat !== "all" && e.category !== cat) return false;
    if (q && !(`${e.title} ${e.content} ${e.keywords} ${e.category}`.toLowerCase().includes(q))) return false;
    return true;
  });

  tbody.innerHTML = filtered.map((e) => `
    <tr>
      <td><span class="badge badge-gold">${aiEsc(e.category)}</span></td>
      <td>
        <strong>${aiEsc(e.title)}</strong>
        <div style="font-size:11.5px;color:var(--adm-muted);margin-top:3px;max-width:440px;">${aiEsc((e.content || "").slice(0, 150))}${(e.content || "").length > 150 ? "..." : ""}</div>
      </td>
      <td><span class="badge badge-info">${aiEsc(e.source_type || "manual")}</span></td>
      <td>${e.is_active ? '<span class="badge badge-success">Active</span>' : '<span class="badge badge-danger">Disabled</span>'}</td>
      <td style="font-size:11.5px;color:var(--adm-muted);">${aiEsc(e.updated_at || "")}</td>
      <td>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-outline btn-sm" onclick="openAiKbModal(${e.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteAiKbEntry(${e.id})">Delete</button>
        </div>
      </td>
    </tr>
  `).join("") || '<tr><td colspan="6" style="text-align:center;color:var(--adm-muted);">No matching knowledge base entries found.</td></tr>';
}

function openAiKbModal(id = null) {
  const entry = id ? AI_STATE.kb.find((x) => x.id === id) : null;
  document.getElementById("ai-kb-modal-title").textContent = entry ? "Edit AI Knowledge Base Entry" : "Add AI Knowledge Base Entry";
  document.getElementById("ai-kb-id").value = entry ? entry.id : "";
  document.getElementById("ai-kb-category").value = entry ? entry.category : "FAQs";
  document.getElementById("ai-kb-title").value = entry ? entry.title : "";
  document.getElementById("ai-kb-content").value = entry ? entry.content : "";
  document.getElementById("ai-kb-keywords").value = entry ? (entry.keywords || "") : "";
  document.getElementById("ai-kb-lang").value = entry ? (entry.language || "en") : "en";
  document.getElementById("ai-kb-active").checked = entry ? Boolean(entry.is_active) : true;
  openModal("modal-ai-kb");
}

async function saveAiKbEntry() {
  const payload = {
    id: document.getElementById("ai-kb-id").value || null,
    category: document.getElementById("ai-kb-category").value,
    title: document.getElementById("ai-kb-title").value.trim(),
    content: document.getElementById("ai-kb-content").value.trim(),
    keywords: document.getElementById("ai-kb-keywords").value.trim(),
    language: document.getElementById("ai-kb-lang").value,
    is_active: document.getElementById("ai-kb-active").checked,
  };
  if (!payload.title || !payload.content) {
    return showToast("Please enter both Title and Knowledge Content", "error");
  }
  const res = await api("/api/admin/ai-kb", "POST", payload);
  if (res.ok) {
    closeModal("modal-ai-kb");
    showToast("Knowledge Base entry saved — AI updated immediately!", "success");
    await loadAiKnowledgeBase();
  } else {
    showToast(res.error || "Failed to save KB entry", "error");
  }
}

async function deleteAiKbEntry(id) {
  if (!confirm("Delete this Knowledge Base entry?")) return;
  const res = await api("/api/admin/ai-kb", "DELETE", { id });
  if (res.ok) {
    showToast("Knowledge Base entry removed", "success");
    await loadAiKnowledgeBase();
  }
}

async function uploadAiDocument() {
  const inp = document.getElementById("ai-doc-file");
  const file = inp && inp.files && inp.files[0];
  if (!file) return showToast("Choose a PDF, DOCX, TXT, or CSV file first", "error");
  const category = (document.getElementById("ai-doc-category") || {}).value || "Uploaded Document";

  const reader = new FileReader();
  reader.onload = async () => {
    const res = await api("/api/admin/ai-kb/upload", "POST", {
      filename: file.name,
      category,
      data_base64: reader.result,
    });
    if (res.ok) {
      inp.value = "";
      showToast(`Indexed "${res.filename}" into ${res.extracted_chunks} AI knowledge chunks!`, "success");
      await loadAiKnowledgeBase();
    } else {
      showToast(res.error || "Document indexing failed", "error");
    }
  };
  reader.readAsDataURL(file);
}

// ============================================================================
// 2. AI TRAINING & KNOWLEDGE IMPROVEMENT CENTER + LIVE TESTER SANDBOX
// ============================================================================
async function loadAiTraining() {
  const res = await api("/api/admin/ai-training");
  if (!res || !res.ok) return;
  AI_STATE.training = res;

  const uList = res.unanswered || [];
  const pendingCount = uList.filter((u) => u.status === "pending").length;
  const badge = document.getElementById("ai-unanswered-badge");
  if (badge) badge.textContent = `${pendingCount} Pending`;

  const utbody = document.getElementById("ai-unanswered-tbody");
  if (utbody) {
    utbody.innerHTML = uList.map((u) => `
      <tr>
        <td><strong>${aiEsc(u.customer_name || "Visitor")}</strong><div style="font-size:11px;color:var(--adm-muted);">${aiEsc(u.created_at)}</div></td>
        <td><strong style="color:var(--adm-gold);">${aiEsc(u.question)}</strong></td>
        <td>${u.status === "approved" ? '<span class="badge badge-success">Approved → KB</span>' : (u.status === "dismissed" ? '<span class="badge">Dismissed</span>' : '<span class="badge badge-danger">Needs Answer</span>')}</td>
        <td>
          ${u.status === "pending"
            ? `<div style="display:flex;gap:6px;">
                 <button class="btn btn-gold btn-sm" onclick="openApproveTrainingModal(${u.id}, '${encodeURIComponent(u.question)}')">✅ Add Approved Answer</button>
                 <button class="btn btn-outline btn-sm" onclick="dismissUnanswered(${u.id})">Dismiss</button>
               </div>`
            : `<span style="font-size:11.5px;color:var(--adm-muted);">${aiEsc((u.approved_answer || "Resolved").slice(0, 75))}</span>`}
        </td>
      </tr>
    `).join("") || '<tr><td colspan="4" style="text-align:center;color:var(--adm-muted);">🎉 Zero unanswered customer questions right now!</td></tr>';
  }

  const rtbody = document.getElementById("ai-recent-replies-tbody");
  if (rtbody) {
    rtbody.innerHTML = (res.recent_ai_replies || []).slice(0, 15).map((r) => `
      <tr>
        <td style="max-width:220px;"><strong>${aiEsc(r.customer_question || "(greeting)")}</strong></td>
        <td style="max-width:300px;font-size:12px;color:var(--adm-muted);">${aiEsc((r.ai_answer || "").slice(0, 130))}${(r.ai_answer || "").length > 130 ? "..." : ""}</td>
        <td><span class="badge badge-info">${aiEsc(r.intent || "general")}</span></td>
        <td><span class="badge ${(r.confidence || 0) >= 0.7 ? "badge-success" : "badge-danger"}">${Math.round((r.confidence || 0) * 100)}%</span></td>
        <td><button class="btn btn-outline btn-sm" onclick="openApproveTrainingModal(null, '${encodeURIComponent(r.customer_question || "")}')">✏️ Correct &amp; Train</button></td>
      </tr>
    `).join("") || '<tr><td colspan="5" style="text-align:center;color:var(--adm-muted);">No AI conversations recorded yet.</td></tr>';
  }
}

function openApproveTrainingModal(qid, encodedQuestion) {
  document.getElementById("ai-train-qid").value = qid || "";
  document.getElementById("ai-train-question").value = decodeURIComponent(encodedQuestion || "");
  document.getElementById("ai-train-answer").value = "";
  document.getElementById("ai-train-keywords").value = "";
  openModal("modal-ai-train");
}

async function submitApprovedTrainingAnswer() {
  const qid = document.getElementById("ai-train-qid").value || null;
  const question = document.getElementById("ai-train-question").value.trim();
  const approved_answer = document.getElementById("ai-train-answer").value.trim();
  const keywords = document.getElementById("ai-train-keywords").value.trim();
  if (!question || !approved_answer) {
    return showToast("Enter both the Question and the Approved Answer", "error");
  }
  const res = await api("/api/admin/ai-training/approve", "POST", {
    id: qid ? Number(qid) : null,
    question,
    approved_answer,
    keywords,
    category: "Approved Answer",
  });
  if (res.ok) {
    closeModal("modal-ai-train");
    showToast("Approved answer added to AI Knowledge Base! The AI now knows this answer.", "success");
    await Promise.all([loadAiTraining(), loadAiKnowledgeBase()]);
  } else {
    showToast(res.error || "Failed to approve answer", "error");
  }
}

async function dismissUnanswered(id) {
  await api("/api/admin/ai-training/approve", "POST", { id, action: "dismiss" });
  showToast("Marked as dismissed", "info");
  await loadAiTraining();
}

async function runAiSandboxTest() {
  const msg = (document.getElementById("ai-test-input").value || "").trim();
  const lang = (document.getElementById("ai-test-lang") || {}).value || "auto";
  if (!msg) return showToast("Type a sample customer query to test", "error");
  const out = document.getElementById("ai-test-output");
  out.innerHTML = '<div style="color:var(--adm-muted);font-size:13px;">Running live AI query against product catalog &amp; knowledge base...</div>';

  const res = await api("/api/admin/ai-training/test", "POST", { message: msg, language: lang });
  if (!res.ok) {
    out.innerHTML = `<div style="color:#f87171;">Error: ${aiEsc(res.error || "Test failed")}</div>`;
    return;
  }
  const r = res.result || {};
  const prodsHtml = (r.products && r.products.length)
    ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin-top:10px;">
        ${r.products.map((p) => `
          <div style="background:rgba(255,255,255,0.06);border:1px solid var(--adm-border-subtle);border-radius:10px;padding:8px;display:flex;gap:8px;align-items:center;">
            <img src="${aiEsc(p.image)}" style="width:44px;height:34px;object-fit:contain;background:#fff;border-radius:6px;padding:2px;" />
            <div style="min-width:0;">
              <div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${aiEsc(p.name)}</div>
              <div style="font-size:11.5px;color:var(--adm-gold);">₹${Number(p.price).toLocaleString()} • <span style="color:${p.stock > 0 ? "#4ade80" : "#f87171"};">${p.stock} in stock</span></div>
            </div>
          </div>
        `).join("")}
      </div>`
    : "";

  out.innerHTML = `
    <div style="background:rgba(255,255,255,0.04);border:1px solid var(--adm-border);border-radius:12px;padding:12px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="badge badge-gold">Intent: ${aiEsc(r.intent)}</span>
        <span class="badge ${(r.confidence || 0) >= 0.7 ? "badge-success" : "badge-danger"}">Confidence: ${Math.round((r.confidence || 0) * 100)}%</span>
        <span class="badge badge-info">Lang: ${aiEsc((r.language || "en").toUpperCase())}</span>
        <span class="badge">Latency: ${r.response_time_ms || 1} ms</span>
        ${r.is_unanswered ? '<span class="badge badge-danger">Would Escalate to Human</span>' : '<span class="badge badge-success">AI Auto-Resolved</span>'}
      </div>
      <div style="font-size:13.5px;line-height:1.55;color:var(--adm-text);">${aiFmtMd(r.reply || "")}</div>
      ${prodsHtml}
    </div>
  `;
}

// ============================================================================
// 3. AI CHAT & CONVERSATION MANAGEMENT (LIVE MONITOR + HUMAN TAKEOVER)
// ============================================================================
async function loadAiConversations() {
  const res = await api(`/api/admin/ai-conversations?status=${encodeURIComponent(AI_STATE.statusFilter)}`);
  if (!res || !res.ok) return;
  AI_STATE.sessions = res.sessions || [];
  AI_STATE.staff = res.staff || [];

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("ai-conv-total", AI_STATE.sessions.length);
  setTxt("ai-conv-active", res.active_count || 0);
  setTxt("ai-conv-escalated", res.escalated_count || 0);
  const rated = AI_STATE.sessions.filter((s) => s.satisfaction_rating != null);
  const avgR = rated.length ? (rated.reduce((sum, s) => sum + Number(s.satisfaction_rating), 0) / rated.length).toFixed(1) : "—";
  setTxt("ai-conv-csat", rated.length ? `${avgR} / 5 ⭐` : "No ratings yet");

  const repSel = document.getElementById("ai-conv-transfer-rep");
  if (repSel && repSel.options.length === 0) {
    AI_STATE.staff.forEach((st) => {
      const o = document.createElement("option");
      o.value = st.username;
      o.textContent = `${st.full_name} (@${st.username} - ${st.role})`;
      repSel.appendChild(o);
    });
  }

  const listEl = document.getElementById("ai-conv-list");
  if (listEl) {
    listEl.innerHTML = AI_STATE.sessions.map((s) => {
      const sel = s.session_id === AI_STATE.selectedSessionId;
      const stColor = s.status === "human_escalated" ? "#ef4444" : (s.status === "human_takeover" ? "#f59e0b" : (s.status === "resolved" ? "#64748b" : "#10b981"));
      const stLabel = s.status === "human_escalated" ? "ESCALATED" : (s.status === "human_takeover" ? "HUMAN ACTIVE" : (s.status === "resolved" ? "RESOLVED" : "AI ACTIVE"));
      return `
        <div onclick="selectAiConversation('${aiEsc(s.session_id)}')" style="cursor:pointer;padding:10px;border-radius:10px;margin-bottom:7px;border:1px solid ${sel ? "var(--adm-gold)" : "var(--adm-border-subtle)"};background:${sel ? "rgba(245,183,0,0.12)" : "rgba(255,255,255,0.03)"};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <strong style="font-size:13px;">${aiEsc(s.customer_name || "Visitor")}</strong>
            <span style="font-size:10px;font-weight:800;padding:2px 6px;border-radius:999px;background:${stColor};color:#fff;">${stLabel}</span>
          </div>
          <div style="font-size:11.5px;color:var(--adm-muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${aiEsc(s.last_message || "")}</div>
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--adm-muted);margin-top:5px;">
            <span>${s.total_messages || 0} msgs ${s.satisfaction_rating ? `• ⭐${s.satisfaction_rating}` : ""} ${s.escalated_ticket_no ? `• 🎫 ${aiEsc(s.escalated_ticket_no)}` : ""}</span>
            <span>${aiEsc((s.last_active_at || "").slice(11, 16))}</span>
          </div>
        </div>
      `;
    }).join("") || '<div style="text-align:center;color:var(--adm-muted);padding:24px;">No AI chat conversations yet. Open the website and test the AI Assistant!</div>';
  }

  if (AI_STATE.selectedSessionId) {
    renderSelectedAiConversation();
  } else if (AI_STATE.sessions.length > 0) {
    selectAiConversation(AI_STATE.sessions[0].session_id);
  }
}

function setAiConvFilter(status, btn) {
  AI_STATE.statusFilter = status;
  document.querySelectorAll(".ai-conv-filter-btn").forEach((b) => {
    b.classList.toggle("btn-gold", b === btn);
    b.classList.toggle("btn-outline", b !== btn);
  });
  loadAiConversations();
}

function selectAiConversation(sessionId) {
  AI_STATE.selectedSessionId = sessionId;
  renderSelectedAiConversation();
}

function renderSelectedAiConversation() {
  const s = AI_STATE.sessions.find((x) => x.session_id === AI_STATE.selectedSessionId);
  const hdr = document.getElementById("ai-conv-header");
  const msgsBox = document.getElementById("ai-conv-messages");
  if (!s || !hdr || !msgsBox) return;

  hdr.innerHTML = `
    <div>
      <strong style="font-size:14.5px;color:var(--adm-gold);">${aiEsc(s.customer_name || "Website Visitor")}</strong>
      <span style="font-size:11.5px;color:var(--adm-muted);margin-left:8px;">${aiEsc(s.email || s.phone || s.session_id)}</span>
      <div style="font-size:11.5px;color:var(--adm-muted);margin-top:2px;">
        Status: <strong style="color:#fff;">${aiEsc(s.status)}</strong>
        ${s.assigned_agent ? ` • Agent: <strong>@${aiEsc(s.assigned_agent)}</strong>` : ""}
        ${s.escalated_ticket_no ? ` • Ticket: <strong style="color:#f87171;">${aiEsc(s.escalated_ticket_no)}</strong>` : ""}
        ${s.satisfaction_rating ? ` • Rating: <strong style="color:#facc15;">${s.satisfaction_rating}/5 ⭐</strong>` : ""}
        ${s.converted_order_number ? ` • 🛒 Converted Order: <strong style="color:#4ade80;">${aiEsc(s.converted_order_number)}</strong>` : ""}
      </div>
    </div>
  `;

  msgsBox.innerHTML = (s.messages || []).map((m) => {
    const isCust = m.sender_role === "customer";
    const isAdmin = m.sender_role === "admin";
    const isSys = m.sender_role === "system";
    if (isSys) {
      return `<div style="align-self:center;font-size:11.5px;color:var(--adm-gold);background:rgba(245,183,0,0.12);border:1px solid rgba(245,183,0,0.3);padding:5px 10px;border-radius:8px;">${aiFmtMd(m.message)}</div>`;
    }
    const prods = (m.products || []).length
      ? `<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;">${m.products.map((p) => `<span class="badge badge-info">🕶️ ${aiEsc(p.name)} (₹${p.price} • ${p.stock} left)</span>`).join("")}</div>`
      : "";
    return `
      <div style="align-self:${isCust ? "flex-start" : "flex-end"};max-width:85%;background:${isCust ? "rgba(255,255,255,0.07)" : (isAdmin ? "rgba(16,185,129,0.22)" : "rgba(126,34,206,0.28)")};border:1px solid ${isAdmin ? "rgba(16,185,129,0.5)" : "var(--adm-border-subtle)"};padding:9px 12px;border-radius:12px;">
        <div style="font-size:10.5px;color:var(--adm-muted);margin-bottom:3px;display:flex;justify-content:space-between;gap:10px;">
          <span><strong>${isCust ? "Customer" : (isAdmin ? `👤 Human: ${aiEsc(m.sender_name)}` : `🤖 AI (${aiEsc(m.intent || "reply")})`)}</strong></span>
          <span>${m.sender_role === "ai" ? `${Math.round((m.confidence || 0) * 100)}% • ${m.response_time_ms || 0}ms • ` : ""}${aiEsc((m.created_at || "").slice(11, 19))}</span>
        </div>
        <div style="font-size:13px;line-height:1.45;">${aiFmtMd(m.message)}</div>
        ${prods}
      </div>
    `;
  }).join("") || '<div style="color:var(--adm-muted);text-align:center;margin-top:40px;">No messages in this session.</div>';
  msgsBox.scrollTop = msgsBox.scrollHeight;
}

async function aiConvAction(action) {
  if (!AI_STATE.selectedSessionId) return showToast("Select a conversation first", "error");
  const payload = { session_id: AI_STATE.selectedSessionId, action };
  if (action === "transfer") {
    payload.assigned_agent = (document.getElementById("ai-conv-transfer-rep") || {}).value || "";
  } else if (action === "reply") {
    const inp = document.getElementById("ai-conv-reply-input");
    const msg = (inp.value || "").trim();
    if (!msg) return;
    payload.message = msg;
    inp.value = "";
  }
  const res = await api("/api/admin/ai-conversations/action", "POST", payload);
  if (res.ok) {
    showToast(`Action "${action}" applied to conversation`, "success");
    await loadAiConversations();
  } else {
    showToast(res.error || "Action failed", "error");
  }
}

// ============================================================================
// 4. AI ANALYTICS DASHBOARD (DAILY / WEEKLY / MONTHLY)
// ============================================================================
async function loadAiAnalytics(period = "monthly", btn = null) {
  AI_STATE.analyticsPeriod = period;
  if (btn) {
    document.querySelectorAll(".ai-period-btn").forEach((b) => {
      b.classList.toggle("btn-gold", b === btn);
      b.classList.toggle("btn-outline", b !== btn);
    });
  }
  const res = await api(`/api/admin/ai-analytics?period=${encodeURIComponent(period)}`);
  if (!res || !res.ok) return;
  const k = res.kpis || {};
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  setTxt("ai-kpi-convs", k.total_conversations || 0);
  setTxt("ai-kpi-active", `${k.active_conversations || 0} active now`);
  setTxt("ai-kpi-queries", k.total_ai_queries || 0);
  setTxt("ai-kpi-resolved", `${k.resolved_queries || 0} resolved (${k.resolution_rate || 0}%)`);
  setTxt("ai-kpi-esc", k.human_escalations || 0);
  setTxt("ai-kpi-unans", `${k.unanswered_questions || 0} unanswered (${k.pending_unanswered || 0} pending)`);
  setTxt("ai-kpi-resp", `${k.avg_response_time_ms || 0} ms`);
  setTxt("ai-kpi-csat", k.rated_count ? `${k.csat_avg}/5 ⭐` : "N/A");
  setTxt("ai-kpi-csat-sub", `${k.csat_pct || 0}% across ${k.rated_count || 0} ratings`);
  setTxt("ai-kpi-convrate", `${k.conversion_rate || 0}%`);
  setTxt("ai-kpi-conv-sub", `${k.converted_sessions || 0} chat-assisted orders`);

  // Trend bar chart
  const trend = res.trend || [];
  const maxVal = Math.max(4, ...trend.map((t) => Math.max(t.ai_queries || 0, t.conversations || 0)));
  const chartBox = document.getElementById("ai-analytics-trend");
  if (chartBox) {
    chartBox.innerHTML = `
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:6px;padding:12px 4px;border-bottom:1px solid var(--adm-border-subtle);">
        ${trend.map((t) => {
          const hQ = t.ai_queries > 0 ? Math.max(10, Math.round((t.ai_queries / maxVal) * 145)) : 4;
          const hC = t.conversations > 0 ? Math.max(8, Math.round((t.conversations / maxVal) * 145)) : 4;
          return `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
              <div style="height:150px;display:flex;align-items:flex-end;gap:3px;">
                <div title="${t.date}: ${t.conversations} conversations" style="width:11px;height:${hC}px;background:#F5B700;border-radius:3px 3px 0 0;"></div>
                <div title="${t.date}: ${t.ai_queries} AI queries" style="width:11px;height:${hQ}px;background:linear-gradient(180deg,#a855f7,#6b21a8);border-radius:3px 3px 0 0;"></div>
              </div>
              <div style="font-size:10px;color:var(--adm-muted);">${aiEsc(t.label)}</div>
            </div>
          `;
        }).join("")}
      </div>
      <div style="display:flex;gap:14px;font-size:11.5px;color:var(--adm-muted);margin-top:8px;">
        <span><span style="display:inline-block;width:10px;height:10px;background:#F5B700;border-radius:2px;margin-right:4px;"></span>Conversations</span>
        <span><span style="display:inline-block;width:10px;height:10px;background:#9333ea;border-radius:2px;margin-right:4px;"></span>AI Handled Queries</span>
      </div>
    `;
  }

  const maEl = document.getElementById("ai-most-asked-tbody");
  if (maEl) {
    maEl.innerHTML = (res.most_asked_questions || []).map((q) => `
      <tr>
        <td>${aiEsc(q.question)}</td>
        <td><strong style="color:var(--adm-gold);">${q.count}</strong></td>
      </tr>
    `).join("") || '<tr><td colspan="2" style="text-align:center;color:var(--adm-muted);">No customer questions yet</td></tr>';
  }

  const mpEl = document.getElementById("ai-most-prods-tbody");
  if (mpEl) {
    mpEl.innerHTML = (res.most_requested_products || []).map((p) => `
      <tr>
        <td><strong>${aiEsc(p.name)}</strong> <span style="font-size:11px;color:var(--adm-muted);">${aiEsc(p.brand)}</span></td>
        <td>₹${Number(p.price || 0).toLocaleString()}</td>
        <td><span class="badge badge-gold">${p.requests}×</span></td>
      </tr>
    `).join("") || '<tr><td colspan="3" style="text-align:center;color:var(--adm-muted);">No product inquiries yet</td></tr>';
  }
}

// ============================================================================
// 5. AI AUTOMATION SETTINGS
// ============================================================================
async function loadAiSettings() {
  const res = await api("/api/admin/ai-settings");
  if (!res || !res.ok) return;
  const s = res.settings || {};
  AI_STATE.settings = s;

  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v == null ? "" : v; };
  const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };

  setChk("ai-set-enabled", s.enabled);
  setVal("ai-set-botname", s.bot_name);
  setVal("ai-set-welcome-en", s.welcome_message_en);
  setVal("ai-set-welcome-hi", s.welcome_message_hi);
  setVal("ai-set-hours", s.business_hours);
  setChk("ai-set-human-avail", s.human_support_available);
  setVal("ai-set-threshold", s.escalation_confidence_threshold);
  setVal("ai-set-esc-keywords", s.auto_escalate_keywords);
  setVal("ai-set-lang", s.default_language);
  setVal("ai-set-tone", s.personality_tone);
  setVal("ai-set-maxlen", s.max_response_length);
  setChk("ai-set-autosync", s.auto_sync_products);
  setVal("ai-set-retention", s.retention_days);
  setVal("ai-set-provider", s.llm_provider || "builtin_hybrid");
  setVal("ai-set-model", s.llm_model || "gemini-2.0-flash");
  setVal("ai-set-apikey", s.llm_api_key || "");
}

async function saveAiSettingsForm(pruneOld = false) {
  const payload = {
    enabled: document.getElementById("ai-set-enabled").checked,
    bot_name: document.getElementById("ai-set-botname").value.trim(),
    welcome_message_en: document.getElementById("ai-set-welcome-en").value.trim(),
    welcome_message_hi: document.getElementById("ai-set-welcome-hi").value.trim(),
    business_hours: document.getElementById("ai-set-hours").value.trim(),
    human_support_available: document.getElementById("ai-set-human-avail").checked,
    escalation_confidence_threshold: parseFloat(document.getElementById("ai-set-threshold").value || "0.42"),
    auto_escalate_keywords: document.getElementById("ai-set-esc-keywords").value.trim(),
    default_language: document.getElementById("ai-set-lang").value,
    personality_tone: document.getElementById("ai-set-tone").value,
    max_response_length: parseInt(document.getElementById("ai-set-maxlen").value || "750", 10),
    auto_sync_products: document.getElementById("ai-set-autosync").checked,
    retention_days: parseInt(document.getElementById("ai-set-retention").value || "90", 10),
    llm_provider: document.getElementById("ai-set-provider").value,
    llm_model: document.getElementById("ai-set-model").value.trim(),
    llm_api_key: document.getElementById("ai-set-apikey").value.trim(),
    prune_old_now: pruneOld,
  };
  const res = await api("/api/admin/ai-settings", "POST", payload);
  if (res.ok) {
    showToast(pruneOld ? "AI Settings saved & old conversations pruned!" : "AI Automation Settings saved successfully!", "success");
    await loadAiSettings();
  } else {
    showToast(res.error || "Failed to save AI settings", "error");
  }
}
