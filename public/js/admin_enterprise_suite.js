/* ============================================================================
   AR VISION CMS — ENTERPRISE SUITE ADMIN CONTROLLER
   Powers:
     - Dashboard AI Executive Summary & Low-Stock Alerts (Tab 1 Enhancement)
     - Inventory Opening / Reserved / Sold & Valuation Panel (Tab 10 Enhancement)
     - Tab 22: AI Business Intelligence & Natural-Language Queries
     - Tab 23: Centralized Automation Center (9 Workflows + Run Now + Logs)
     - Tab 24: Loyalty & Rewards Program (Tiers, Points, Rewards, Referrals)
     - Tab 25: Backup & Data Recovery Center (SHA-256 Verify, Safe Restore, DB Health)
   ============================================================================ */

const SUITE_STATE = {
  bi: null,
  workflows: [],
  loyalty: null,
  backups: null,
  invVal: null,
};

function suEsc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function suMd(txt) {
  return suEsc(txt)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, '<em style="opacity:0.8;">$1</em>')
    .replace(/\n/g, "<br>");
}

async function loadAllEnterpriseSuite(silent = false) {
  try {
    await Promise.all([
      loadAiBusinessIntelligence(),
      loadInventoryValuation(),
      loadAutomationCenter(),
      loadLoyaltyDashboard(),
      loadBackupCenter(),
    ]);
    if (!silent && typeof showToast === "function") {
      showToast("Enterprise Suite (BI, Automations, Loyalty & Backups) synced", "success");
    }
  } catch (e) {
    console.warn("Enterprise suite load error:", e);
  }
}

// ============================================================================
// MODULE 21: AI BUSINESS INTELLIGENCE + TAB 1 EXECUTIVE SUMMARY & LOW-STOCK
// ============================================================================
async function loadAiBusinessIntelligence() {
  const res = await api("/api/admin/ai-bi");
  if (!res || !res.ok) return;
  SUITE_STATE.bi = res;
  const k = res.kpis || {};
  const m = res.marketing_analysis || {};
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  setTxt("bi-kpi-rev", `₹${Number(k.total_revenue || 0).toLocaleString()}`);
  setTxt("bi-kpi-growth", `30d: ₹${Number(k.revenue_last_30d || 0).toLocaleString()} (${k.revenue_growth_pct || 0}%)`);
  setTxt("bi-kpi-margin", `₹${Number(k.net_operating_margin || 0).toLocaleString()}`);
  setTxt("bi-kpi-exp", `Expenses: ₹${Number(k.total_expenses || 0).toLocaleString()} • AOV: ₹${Number(k.aov || 0).toLocaleString()}`);
  setTxt("bi-kpi-ret", `${k.retention_rate || 0}%`);
  setTxt("bi-kpi-custs", `${k.total_customers || 0} registered customers`);
  setTxt("bi-kpi-invval", `₹${Number(k.inventory_retail_value || 0).toLocaleString()}`);
  setTxt("bi-kpi-invcost", `Cost Basis: ₹${Number(k.inventory_cost_value || 0).toLocaleString()}`);
  setTxt("bi-kpi-est30", `₹${Number(k.estimated_next_30d_revenue || 0).toLocaleString()}`);
  setTxt("bi-kpi-stockrisk", `${k.low_stock_count || 0} Low • ${k.out_of_stock_count || 0} OOS`);

  // Executive AI Summary (rendered in BOTH Tab 22 AND Tab 1 Dashboard Overview!)
  const summaryHtml = (res.executive_summary || []).map((s) => `<li style="margin-bottom:6px;line-height:1.45;">${suEsc(s)}</li>`).join("");
  const biSumEl = document.getElementById("bi-exec-summary-list");
  if (biSumEl) biSumEl.innerHTML = summaryHtml;
  const dashSumEl = document.getElementById("dash-ai-summary-list");
  if (dashSumEl) dashSumEl.innerHTML = summaryHtml;

  // Dashboard Tab 1 Low-Stock Alerts Strip
  const dashAlertsEl = document.getElementById("dash-low-stock-strip");
  if (dashAlertsEl) {
    const alerts = res.low_stock_alerts || [];
    dashAlertsEl.innerHTML = alerts.length
      ? alerts.slice(0, 6).map((a) => `<span class="badge ${a.available_stock === 0 ? "badge-danger" : "badge-gold"}" style="padding:5px 10px;">⚠️ ${suEsc(a.name)}: ${a.available_stock} left</span>`).join(" ")
      : '<span class="badge badge-success" style="padding:5px 10px;">✅ All SKUs Healthy in Stock</span>';
  }

  // 14-day Sales Trend Chart
  const trend = res.sales_trend || [];
  const maxR = Math.max(1000, ...trend.map((t) => t.revenue || 0));
  const trBox = document.getElementById("bi-sales-trend-chart");
  if (trBox) {
    trBox.innerHTML = `
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:6px;padding:10px 4px;border-bottom:1px solid var(--adm-border-subtle);">
        ${trend.map((t) => `
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
            <div style="height:140px;display:flex;align-items:flex-end;">
              <div title="${t.date}: ₹${t.revenue} (${t.orders} orders)" style="width:16px;height:${t.revenue > 0 ? Math.max(10, Math.round((t.revenue / maxR) * 132)) : 4}px;background:linear-gradient(180deg,#F5B700,#14805E);border-radius:4px 4px 0 0;"></div>
            </div>
            <div style="font-size:10px;color:var(--adm-muted);">${suEsc(t.label)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // Marketing Analysis
  const mktBox = document.getElementById("bi-marketing-grid");
  if (mktBox) {
    mktBox.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px;">
        <div style="background:rgba(255,255,255,0.04);padding:10px;border-radius:10px;border:1px solid var(--adm-border-subtle);">
          <div style="color:var(--adm-muted);">Email Campaigns</div>
          <strong style="font-size:16px;color:var(--adm-gold);">${m.email_campaigns || 0} (${m.emails_sent || 0} sent)</strong>
          <div style="font-size:11px;color:var(--adm-muted);">Open: ${m.email_open_rate || 0}% • CTR: ${m.email_click_rate || 0}%</div>
        </div>
        <div style="background:rgba(255,255,255,0.04);padding:10px;border-radius:10px;border:1px solid var(--adm-border-subtle);">
          <div style="color:var(--adm-muted);">Ad Manager Revenue</div>
          <strong style="font-size:16px;color:var(--adm-teal);">₹${Number(m.ad_revenue || 0).toLocaleString()}</strong>
          <div style="font-size:11px;color:var(--adm-muted);">${m.ad_impressions || 0} impr • ${m.ad_clicks || 0} clicks</div>
        </div>
        <div style="background:rgba(255,255,255,0.04);padding:10px;border-radius:10px;border:1px solid var(--adm-border-subtle);">
          <div style="color:var(--adm-muted);">Abandoned Cart Recovery</div>
          <strong style="font-size:16px;color:#f87171;">₹${Number(m.abandoned_value_at_risk || 0).toLocaleString()} at risk</strong>
          <div style="font-size:11px;color:var(--adm-muted);">${m.abandoned_carts_recovered || 0} / ${m.abandoned_carts_total || 0} carts recovered</div>
        </div>
        <div style="background:rgba(255,255,255,0.04);padding:10px;border-radius:10px;border:1px solid var(--adm-border-subtle);">
          <div style="color:var(--adm-muted);">AI Virtual Sales Assistant</div>
          <strong style="font-size:16px;color:#c084fc;">${m.ai_chat_sessions || 0} chats</strong>
          <div style="font-size:11px;color:var(--adm-muted);">${m.ai_chat_conversions || 0} chat-assisted orders</div>
        </div>
      </div>
    `;
  }

  // Inventory Demand Forecasting Table (EXPLICITLY MARKED AS ESTIMATE)
  const fcTbody = document.getElementById("bi-forecast-tbody");
  if (fcTbody) {
    fcTbody.innerHTML = (res.demand_forecasts || []).map((f) => `
      <tr>
        <td><strong>${suEsc(f.name)}</strong> <code style="font-size:10.5px;">${suEsc(f.sku)}</code></td>
        <td><strong>${f.available_stock}</strong></td>
        <td>${f.sold_qty} sold / ${f.views} views</td>
        <td><strong style="color:var(--adm-gold);">${f.estimated_30d_demand} units</strong> <span class="badge badge-info" style="font-size:9.5px;">ESTIMATE</span></td>
        <td>~${f.estimated_days_cover} days</td>
        <td>${f.recommended_restock_qty > 0 ? `<strong style="color:#f87171;">+${f.recommended_restock_qty} units</strong>` : '<span style="color:var(--adm-teal);">Sufficient</span>'}</td>
        <td><span class="badge ${f.available_stock === 0 ? "badge-danger" : (f.recommended_restock_qty > 0 ? "badge-gold" : "badge-success")}">${suEsc(f.stock_risk)}</span></td>
      </tr>
    `).join("") || '<tr><td colspan="7" style="text-align:center;color:var(--adm-muted);">No SKUs found</td></tr>';
  }
}

async function runBiNaturalQuery(preset = null) {
  const inp = document.getElementById("bi-nl-input");
  const query = preset || (inp ? inp.value.trim() : "");
  if (!query) return showToast("Enter a business analytics question", "error");
  if (preset && inp) inp.value = preset;
  const out = document.getElementById("bi-nl-output");
  out.innerHTML = '<div style="color:var(--adm-muted);font-size:13px;">Analyzing live SQLite database &amp; inventory...</div>';
  const res = await api("/api/admin/ai-bi/query", "POST", { query });
  if (res && res.ok) {
    out.innerHTML = `
      <div style="background:rgba(245,183,0,0.08);border:1px solid rgba(245,183,0,0.35);border-radius:12px;padding:13px;">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;">
          <span class="badge badge-gold">${suEsc(res.category || "AI Insight")}</span>
          ${res.is_estimate ? '<span class="badge badge-info">AI ESTIMATE</span>' : '<span class="badge badge-success">LIVE VERIFIED DATA</span>'}
        </div>
        <div style="font-size:13.5px;line-height:1.55;">${suMd(res.answer || "")}</div>
      </div>
    `;
  } else {
    out.innerHTML = `<div style="color:#f87171;">${suEsc((res && res.error) || "Query failed")}</div>`;
  }
}

// ============================================================================
// MODULE 15 ENHANCEMENT: INVENTORY VALUATION (OPENING / RESERVED / SOLD)
// ============================================================================
async function loadInventoryValuation() {
  const res = await api("/api/admin/inventory-valuation");
  if (!res || !res.ok) return;
  SUITE_STATE.invVal = res;
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("inv-val-avail", res.total_available || 0);
  setTxt("inv-val-resv", res.total_reserved || 0);
  setTxt("inv-val-sold", res.total_sold || 0);
  setTxt("inv-val-cost", `₹${Number(res.total_cost_valuation || 0).toLocaleString()}`);
  setTxt("inv-val-retail", `₹${Number(res.total_retail_valuation || 0).toLocaleString()}`);
  setTxt("inv-val-margin", `₹${Number(res.potential_gross_margin || 0).toLocaleString()}`);
}

// ============================================================================
// MODULE 22: CENTRALIZED AUTOMATION CENTER
// ============================================================================
async function loadAutomationCenter() {
  const res = await api("/api/admin/automations");
  if (!res || !res.ok) return;
  SUITE_STATE.workflows = res.workflows || [];

  const activeCnt = SUITE_STATE.workflows.filter((w) => w.is_enabled).length;
  const totalRuns = SUITE_STATE.workflows.reduce((s, w) => s + Number(w.run_count || 0), 0);
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("auto-kpi-total", SUITE_STATE.workflows.length);
  setTxt("auto-kpi-active", activeCnt);
  setTxt("auto-kpi-runs", totalRuns);
  setTxt("auto-kpi-logs", (res.logs || []).length);

  const tbody = document.getElementById("auto-workflows-tbody");
  if (tbody) {
    tbody.innerHTML = SUITE_STATE.workflows.map((w) => `
      <tr>
        <td>
          <strong>${suEsc(w.name)}</strong>
          <div style="font-size:11.5px;color:var(--adm-muted);margin-top:2px;">${suEsc(w.description || "")}</div>
        </td>
        <td><code style="font-size:11px;">${suEsc(w.trigger_event)}</code><div style="font-size:11px;color:var(--adm-muted);">${suEsc(w.schedule_label)}</div></td>
        <td><span class="badge badge-info">${suEsc(w.channel)}</span></td>
        <td>
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;">
            <input type="checkbox" ${w.is_enabled ? "checked" : ""} onchange="toggleAutomationWorkflow(${w.id}, this.checked)" />
            <span class="badge ${w.is_enabled ? "badge-success" : "badge-danger"}">${w.is_enabled ? "Enabled" : "Paused"}</span>
          </label>
        </td>
        <td style="font-size:11.5px;">
          <strong>${w.run_count || 0} runs</strong>
          <div style="color:var(--adm-muted);">${suEsc(w.last_run_at || "Not run yet")}</div>
        </td>
        <td>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-gold btn-sm" onclick="runAutomationNow(${w.id})">▶ Run Now</button>
            <button class="btn btn-danger btn-sm" onclick="deleteAutomationWorkflow(${w.id})">✕</button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  const ltbody = document.getElementById("auto-logs-tbody");
  if (ltbody) {
    ltbody.innerHTML = (res.logs || []).map((l) => `
      <tr>
        <td style="font-size:11.5px;color:var(--adm-muted);">${suEsc(l.created_at)}</td>
        <td><strong>${suEsc(l.workflow_name)}</strong></td>
        <td><span class="badge badge-success">${suEsc(l.status)}</span></td>
        <td>${l.affected_count || 0}</td>
        <td style="font-size:12px;">${suEsc(l.summary)}</td>
      </tr>
    `).join("") || '<tr><td colspan="5" style="text-align:center;color:var(--adm-muted);">No executions logged yet. Click "▶ Run Now" on any workflow to test it live.</td></tr>';
  }
}

async function toggleAutomationWorkflow(id, enabled) {
  await api("/api/admin/automations", "POST", { id, action: "toggle", is_enabled: enabled });
  showToast(enabled ? "Automation enabled" : "Automation paused", "info");
  await loadAutomationCenter();
}

async function runAutomationNow(id) {
  const res = await api("/api/admin/automations/run", "POST", { id });
  if (res && res.ok) {
    showToast(res.summary || "Automation executed!", "success");
    await loadAutomationCenter();
  } else {
    showToast((res && res.error) || "Execution failed", "error");
  }
}

async function createAutomationWorkflow() {
  const name = document.getElementById("auto-new-name").value.trim();
  const trigger_event = document.getElementById("auto-new-trigger").value.trim();
  const channel = document.getElementById("auto-new-channel").value;
  const schedule_label = document.getElementById("auto-new-schedule").value.trim() || "Daily";
  const description = document.getElementById("auto-new-desc").value.trim();
  if (!name) return showToast("Enter workflow name", "error");
  const res = await api("/api/admin/automations", "POST", { name, trigger_event, channel, schedule_label, description, is_enabled: true });
  if (res && res.ok) {
    closeModal("modal-automation");
    showToast("New automation workflow created!", "success");
    await loadAutomationCenter();
  }
}

async function deleteAutomationWorkflow(id) {
  if (!confirm("Delete this automation workflow?")) return;
  await api("/api/admin/automations", "DELETE", { id });
  showToast("Automation removed", "info");
  await loadAutomationCenter();
}

// ============================================================================
// MODULE 23: LOYALTY & REWARDS PROGRAM
// ============================================================================
async function loadLoyaltyDashboard() {
  const res = await api("/api/admin/loyalty");
  if (!res || !res.ok) return;
  SUITE_STATE.loyalty = res;
  const s = res.summary || {};
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  setTxt("loy-kpi-members", s.total_members || 0);
  setTxt("loy-kpi-pool", Number(s.active_points_pool || 0).toLocaleString());
  setTxt("loy-kpi-issued", `${Number(s.points_issued || 0).toLocaleString()} issued / ${Number(s.points_redeemed || 0).toLocaleString()} redeemed`);
  setTxt("loy-kpi-refs", s.total_referrals || 0);
  const t = s.tiers || {};
  setTxt("loy-kpi-tiers", `🥉${t.Bronze || 0} • 🥈${t.Silver || 0} • 🥇${t.Gold || 0} • 💎${t.Platinum || 0}`);

  const accTbody = document.getElementById("loy-accounts-tbody");
  if (accTbody) {
    accTbody.innerHTML = (res.accounts || []).map((a) => `
      <tr>
        <td><strong>${suEsc(a.customer_name)}</strong><div style="font-size:11px;color:var(--adm-muted);">${suEsc(a.email || a.phone || "")}</div></td>
        <td><span class="badge ${a.tier === "Platinum" ? "badge-info" : (a.tier === "Gold" ? "badge-gold" : "badge-success")}">${suEsc(a.tier)}</span></td>
        <td><strong style="color:var(--adm-gold);font-size:14px;">${Number(a.points_balance || 0).toLocaleString()} pts</strong><div style="font-size:11px;color:var(--adm-muted);">Lifetime: ${Number(a.lifetime_points || 0).toLocaleString()}</div></td>
        <td><code>${suEsc(a.referral_code)}</code> (${a.referrals_count || 0} refs)</td>
        <td>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="quickAdjustPoints(${a.id}, '${suEsc(a.customer_name)}')">± Pts</button>
            <button class="btn btn-gold btn-sm" onclick="quickRedeemReward(${a.id}, '${suEsc(a.customer_name)}')">🎁 Redeem</button>
            <button class="btn btn-emerald btn-sm" onclick="quickRecordReferral(${a.id}, '${suEsc(a.customer_name)}')">🤝 Refer</button>
          </div>
        </td>
      </tr>
    `).join("") || '<tr><td colspan="5" style="text-align:center;color:var(--adm-muted);">No loyalty members yet. Customers enroll automatically on signup or click "+ Enroll Member".</td></tr>';
  }

  const rewTbody = document.getElementById("loy-rewards-tbody");
  if (rewTbody) {
    rewTbody.innerHTML = (res.rewards || []).map((r) => `
      <tr>
        <td><strong>${suEsc(r.title)}</strong><div style="font-size:11.5px;color:var(--adm-muted);">${suEsc(r.description || "")}</div></td>
        <td><strong style="color:var(--adm-gold);">${r.points_cost} pts</strong></td>
        <td><span class="badge badge-info">${suEsc(r.min_tier)}+</span></td>
        <td>${r.redemption_count || 0}×</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteLoyaltyReward(${r.id})">✕</button></td>
      </tr>
    `).join("");
  }

  const txTbody = document.getElementById("loy-txns-tbody");
  if (txTbody) {
    txTbody.innerHTML = (res.transactions || []).slice(0, 25).map((tx) => `
      <tr>
        <td style="font-size:11px;color:var(--adm-muted);">${suEsc(tx.created_at)}</td>
        <td><strong>${suEsc(tx.customer_name)}</strong></td>
        <td><span class="badge ${tx.points > 0 ? "badge-success" : "badge-danger"}">${tx.points > 0 ? "+" : ""}${tx.points} pts</span></td>
        <td>${tx.balance_after} pts</td>
        <td style="font-size:12px;">${suEsc(tx.description)}</td>
      </tr>
    `).join("") || '<tr><td colspan="5" style="text-align:center;color:var(--adm-muted);">No point transactions yet</td></tr>';
  }
}

async function enrollLoyaltyMemberPrompt() {
  const name = prompt("Enter customer full name to enroll in Loyalty Program:");
  if (!name) return;
  const email = prompt("Customer email (optional):") || "";
  const pts = parseInt(prompt("Initial welcome points:", "250") || "250", 10);
  const res = await api("/api/admin/loyalty", "POST", { action: "enroll_member", customer_name: name, email, points: pts });
  if (res && res.ok) {
    showToast(`Enrolled ${name} (Referral Code: ${res.referral_code})!`, "success");
    await loadLoyaltyDashboard();
  }
}

async function quickAdjustPoints(accountId, name) {
  const raw = prompt(`Add or subtract points for ${name} (e.g. 200 or -100):`, "200");
  if (!raw) return;
  const pts = parseInt(raw, 10);
  if (!pts) return;
  const desc = prompt("Reason:", "VIP Loyalty Bonus") || "Admin adjustment";
  const res = await api("/api/admin/loyalty", "POST", { action: "adjust_points", account_id: accountId, points: pts, description: desc });
  if (res && res.ok) {
    showToast(`Updated ${name}: ${res.new_balance} pts (${res.tier})`, "success");
    await loadLoyaltyDashboard();
  }
}

async function quickRedeemReward(accountId, name) {
  const rewards = (SUITE_STATE.loyalty && SUITE_STATE.loyalty.rewards) || [];
  if (!rewards.length) return showToast("No rewards configured", "error");
  const listStr = rewards.map((r) => `${r.id}: ${r.title} (${r.points_cost} pts)`).join("\n");
  const rid = prompt(`Choose Reward ID to redeem for ${name}:\n${listStr}`, String(rewards[0].id));
  if (!rid) return;
  const res = await api("/api/admin/loyalty", "POST", { action: "redeem_reward", account_id: accountId, reward_id: Number(rid) });
  if (res && res.ok) {
    showToast(`Reward redeemed for ${name}! Remaining balance: ${res.new_balance} pts`, "success");
    await loadLoyaltyDashboard();
  } else {
    showToast((res && res.error) || "Redemption failed", "error");
  }
}

async function quickRecordReferral(accountId, name) {
  const refName = prompt(`Enter friend's name referred by ${name}:`);
  if (!refName) return;
  const refEmail = prompt("Referred friend's email (optional):") || "";
  const res = await api("/api/admin/loyalty", "POST", { action: "record_referral", referrer_account_id: accountId, referred_name: refName, referred_email: refEmail, bonus_points: 200 });
  if (res && res.ok) {
    showToast(`Referral recorded! +200 bonus pts credited to ${name}`, "success");
    await loadLoyaltyDashboard();
  }
}

async function saveNewLoyaltyReward() {
  const title = document.getElementById("loy-rew-title").value.trim();
  const points_cost = parseInt(document.getElementById("loy-rew-cost").value || "250", 10);
  const min_tier = document.getElementById("loy-rew-tier").value;
  const description = document.getElementById("loy-rew-desc").value.trim();
  if (!title) return showToast("Enter reward title", "error");
  const res = await api("/api/admin/loyalty", "POST", { action: "save_reward", title, points_cost, min_tier, description });
  if (res && res.ok) {
    document.getElementById("loy-rew-title").value = "";
    document.getElementById("loy-rew-desc").value = "";
    showToast("Loyalty reward added!", "success");
    await loadLoyaltyDashboard();
  }
}

async function deleteLoyaltyReward(id) {
  if (!confirm("Remove this loyalty reward?")) return;
  await api("/api/admin/loyalty", "DELETE", { id });
  await loadLoyaltyDashboard();
}

// ============================================================================
// MODULE 25: BACKUP & DATA RECOVERY CENTER
// ============================================================================
async function loadBackupCenter() {
  const res = await api("/api/admin/backups");
  if (!res || !res.ok) return;
  SUITE_STATE.backups = res;
  const h = res.health || {};
  const set = res.settings || {};
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  setTxt("bkp-health-status", h.status || "HEALTHY");
  setTxt("bkp-health-int", `SQLite: ${h.sqlite_integrity || "ok"} • Mode: ${(h.journal_mode || "wal").toUpperCase()}`);
  setTxt("bkp-health-size", `${h.db_size_kb || 0} KB`);
  setTxt("bkp-health-cat", `Catalog: ${h.catalog_size_kb || 0} KB`);
  setTxt("bkp-health-tables", h.tables_count || 0);
  setTxt("bkp-health-rows", `${Number(h.total_records || 0).toLocaleString()} total rows`);
  setTxt("bkp-count-total", (res.backups || []).length);

  const enChk = document.getElementById("bkp-sched-enabled");
  if (enChk) enChk.checked = Boolean(set.schedule_enabled);
  const freqSel = document.getElementById("bkp-sched-freq");
  if (freqSel) freqSel.value = set.frequency || "daily";
  const retInp = document.getElementById("bkp-sched-ret");
  if (retInp) retInp.value = set.retention_count || 15;

  const tbody = document.getElementById("bkp-list-tbody");
  if (tbody) {
    tbody.innerHTML = (res.backups || []).map((b) => `
      <tr>
        <td><strong>${suEsc(b.filename)}</strong><div style="font-size:11px;color:var(--adm-muted);">${suEsc(b.notes || "")}</div></td>
        <td><span class="badge badge-info">${suEsc(b.backup_type)}</span></td>
        <td>${Math.max(1, Math.round((b.file_size || 0) / 1024))} KB</td>
        <td><code style="font-size:10.5px;">${suEsc((b.sha256 || "").slice(0, 14))}…</code></td>
        <td><span class="badge ${b.verified_status === "verified" ? "badge-success" : "badge-danger"}">${suEsc(b.verified_status)}</span></td>
        <td style="font-size:11px;color:var(--adm-muted);">${suEsc(b.created_at)}</td>
        <td>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="verifyBackupNow('${suEsc(b.filename)}')">✅ Verify</button>
            <button class="btn btn-gold btn-sm" onclick="restoreBackupNow('${suEsc(b.filename)}')">♻️ Restore</button>
            <button class="btn btn-danger btn-sm" onclick="deleteBackupNow('${suEsc(b.filename)}')">✕</button>
          </div>
        </td>
      </tr>
    `).join("") || '<tr><td colspan="7" style="text-align:center;color:var(--adm-muted);">No backups yet. Click "💾 Create Manual Backup Now".</td></tr>';
  }

  const tsEl = document.getElementById("bkp-tables-tbody");
  if (tsEl) {
    tsEl.innerHTML = (res.table_stats || []).slice(0, 14).map((t) => `
      <tr><td><code>${suEsc(t.table)}</code></td><td><strong>${t.rows}</strong></td></tr>
    `).join("");
  }

  const logEl = document.getElementById("bkp-logs-tbody");
  if (logEl) {
    logEl.innerHTML = (res.recovery_logs || []).map((l) => `
      <tr>
        <td style="font-size:11px;color:var(--adm-muted);">${suEsc(l.created_at)}</td>
        <td><span class="badge badge-gold">${suEsc(l.action)}</span></td>
        <td style="font-size:12px;">${suEsc(l.details)}</td>
      </tr>
    `).join("") || '<tr><td colspan="3" style="text-align:center;color:var(--adm-muted);">No backup/recovery actions yet</td></tr>';
  }
}

async function createManualBackup() {
  const notes = prompt("Optional backup description:", "Manual production backup") || "Manual backup";
  const res = await api("/api/admin/backups", "POST", { action: "create", backup_type: "manual", notes });
  if (res && res.ok) {
    showToast(`Verified backup created: ${res.filename} (${Math.round(res.file_size / 1024)} KB)`, "success");
    await loadBackupCenter();
  } else {
    showToast((res && res.error) || "Backup failed", "error");
  }
}

async function verifyBackupNow(filename) {
  const res = await api("/api/admin/backups", "POST", { action: "verify", filename });
  if (res && res.ok) {
    showToast(res.verified ? `✅ Backup "${filename}" passed SHA-256 + SQLite integrity check!` : `⚠️ Verification issue on ${filename}`, res.verified ? "success" : "error");
    await loadBackupCenter();
  }
}

async function restoreBackupNow(filename) {
  if (!confirm(`Restore database & product catalog from "${filename}"?\n\nAn automatic safety snapshot of your current live database will be saved first.`)) return;
  const res = await api("/api/admin/backups", "POST", { action: "restore", filename });
  if (res && res.ok) {
    showToast(`Restored from ${filename}! Safety snapshot saved: ${res.pre_restore_snapshot}`, "success");
    if (typeof refreshAllData === "function") await refreshAllData();
  } else {
    showToast((res && res.error) || "Restore failed", "error");
  }
}

async function deleteBackupNow(filename) {
  if (!confirm(`Delete backup archive "${filename}"?`)) return;
  await api("/api/admin/backups", "DELETE", { filename });
  showToast("Backup deleted", "info");
  await loadBackupCenter();
}

async function saveBackupSchedule() {
  const res = await api("/api/admin/backups", "POST", {
    action: "save_settings",
    schedule_enabled: document.getElementById("bkp-sched-enabled").checked,
    frequency: document.getElementById("bkp-sched-freq").value,
    retention_count: parseInt(document.getElementById("bkp-sched-ret").value || "15", 10),
  });
  if (res && res.ok) {
    showToast("Backup schedule settings saved!", "success");
    await loadBackupCenter();
  }
}

// ============================================================================
// EXISTING MODULE ENHANCEMENT HELPERS (SHIPPING LABELS, WHATSAPP, APPOINTMENTS)
// ============================================================================
function openShippingLabel(shipmentId) {
  const tok = typeof getToken === "function" ? getToken() : "";
  window.open(`/api/admin/shipping-label?id=${encodeURIComponent(shipmentId)}&token=${encodeURIComponent(tok)}`, "_blank");
}

async function notifyShipmentCustomer(shipmentId) {
  const eta = prompt("Estimated Delivery Date (e.g. 2026-12-10 or 3 Business Days):", "3 Business Days");
  if (eta === null) return;
  const res = await api("/api/admin/shipments/notify", "POST", { id: shipmentId, estimated_delivery: eta });
  if (res && res.ok) {
    showToast("Estimated delivery updated & shipping notification dispatched!", "success");
  }
}

function openWhatsAppSupport(phone, msg) {
  const digits = String(phone || "911800111111").replace(/\D/g, "");
  const url = `https://wa.me/${digits}?text=${encodeURIComponent(msg || "Hello from AR Vision Eye Care Support! How can we assist you today?")}`;
  window.open(url, "_blank");
}
