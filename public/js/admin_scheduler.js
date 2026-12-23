(function () {
  "use strict";

  function initAdminScheduler() {
    const sidebarNav = document.querySelector(".sidebar-nav") || document.querySelector("aside nav");
    const mainContent = document.querySelector(".main-content") || document.querySelector("main");
    if (!sidebarNav || !mainContent || document.getElementById("tab-arv-scheduler")) return;

    // Add sidebar nav buttons
    const navBtn = document.createElement("button");
    navBtn.className = "nav-btn";
    navBtn.setAttribute("data-tab", "tab-arv-scheduler");
    navBtn.innerHTML = `<span class="nav-icon">🎬</span><span class="nav-label">Poster &amp; Video Scheduler</span>`;

    const restockBtn = document.createElement("button");
    restockBtn.className = "nav-btn";
    restockBtn.setAttribute("data-tab", "tab-arv-restock");
    restockBtn.innerHTML = `<span class="nav-icon">🔔</span><span class="nav-label">Restock Alerts &amp; Receipts</span>`;

    sidebarNav.appendChild(navBtn);
    sidebarNav.appendChild(restockBtn);

    // Tab 1: Poster & Video Scheduler
    const schedTab = document.createElement("section");
    schedTab.id = "tab-arv-scheduler";
    schedTab.className = "tab-panel";
    schedTab.style.display = "none";
    schedTab.innerHTML = `
      <div style="padding:20px;">
        <h2 style="margin:0 0 6px;">Advertisement Poster &amp; Homepage Video Scheduler</h2>
        <p style="color:#666;font-size:13px;margin:0 0 18px;">
          Schedule time-windowed posters and server-synchronized rotating homepage videos. All visitors see the exact same scheduled video.
        </p>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;">
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;">
            <h3 style="margin:0 0 12px;font-size:16px;">+ Add Scheduled Poster</h3>
            <form id="arv-poster-form" style="display:flex;flex-direction:column;gap:10px;">
              <input name="title" placeholder="Poster Headline (e.g. Buy 1 Get 1 Free)" required class="form-control" />
              <input name="badge_text" placeholder="Badge (e.g. LIMITED TIME OFFER)" value="LIMITED TIME OFFER" class="form-control" />
              <input name="subtitle" placeholder="Supporting description" class="form-control" />
              <input name="desktop_image" placeholder="Desktop Image URL (/public/uploads/...)" required class="form-control" />
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <input name="tablet_image" placeholder="Tablet Image URL (optional)" class="form-control" />
                <input name="mobile_image" placeholder="Mobile Image URL (optional)" class="form-control" />
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <input name="cta_text" placeholder="CTA Text" value="Shop Now" class="form-control" />
                <input name="cta_link" placeholder="CTA Link" value="/eyeglasses" class="form-control" />
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
                <input name="start_time" type="time" value="00:00" class="form-control" />
                <input name="end_time" type="time" value="23:59" class="form-control" />
                <input name="priority" type="number" value="1" min="1" class="form-control" />
              </div>
              <button type="submit" class="btn btn-gold">Save Poster Schedule</button>
            </form>
            <div id="arv-posters-list" style="margin-top:16px;font-size:13px;"></div>
          </div>

          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;">
            <h3 style="margin:0 0 12px;font-size:16px;">+ Add Homepage Video</h3>
            <form id="arv-video-form" style="display:flex;flex-direction:column;gap:10px;">
              <input name="title" placeholder="Video Title" required class="form-control" />
              <input name="video_url" placeholder="MP4 Video URL (/public/uploads/...)" required class="form-control" />
              <input name="fallback_poster_url" placeholder="Fallback Poster Image URL" class="form-control" />
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
                <input name="duration_seconds" type="number" value="3600" min="10" placeholder="Duration (sec)" class="form-control" />
                <input name="start_time" type="time" value="00:00" class="form-control" />
                <input name="end_time" type="time" value="23:59" class="form-control" />
              </div>
              <button type="submit" class="btn btn-gold">Save Video Schedule</button>
            </form>
            <div id="arv-videos-list" style="margin-top:16px;font-size:13px;"></div>
          </div>
        </div>
      </div>
    `;

    // Tab 2: Restock Alerts & Receipts
    const restockTab = document.createElement("section");
    restockTab.id = "tab-arv-restock";
    restockTab.className = "tab-panel";
    restockTab.style.display = "none";
    restockTab.innerHTML = `
      <div style="padding:20px;">
        <h2 style="margin:0 0 6px;">Back-in-Stock Alerts &amp; Payment Receipts</h2>
        <p style="color:#666;font-size:13px;margin:0 0 18px;">
          View customer restock subscriptions, automated email notification logs, and verified PDF payment receipts.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;">
            <h3 style="margin:0 0 12px;font-size:16px;">Restock Subscriptions &amp; Logs</h3>
            <div id="arv-restock-list" style="font-size:13px;">Loading...</div>
          </div>
          <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:18px;">
            <h3 style="margin:0 0 12px;font-size:16px;">Verified Payment Receipts</h3>
            <div id="arv-receipts-list" style="font-size:13px;">Loading...</div>
          </div>
        </div>
      </div>
    `;

    mainContent.appendChild(schedTab);
    mainContent.appendChild(restockTab);

    function activateCustomTab(tabId) {
      document.querySelectorAll(".tab-panel").forEach((el) => {
        el.style.display = el.id === tabId ? "block" : "none";
      });
      document.querySelectorAll(".nav-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
      });
    }

    navBtn.addEventListener("click", () => {
      activateCustomTab("tab-arv-scheduler");
      loadSchedulerLists();
    });
    restockBtn.addEventListener("click", () => {
      activateCustomTab("tab-arv-restock");
      loadRestockAndReceipts();
    });

    async function loadSchedulerLists() {
      const token = localStorage.getItem("ar_admin_token") || "";
      const headers = token ? { Authorization: "Bearer " + token } : {};
      const [pRes, vRes] = await Promise.all([
        fetch("/api/admin/poster-schedules", { headers }).then((r) => r.json()).catch(() => ({})),
        fetch("/api/admin/videos", { headers }).then((r) => r.json()).catch(() => ({})),
      ]);
      const pList = document.getElementById("arv-posters-list");
      const vList = document.getElementById("arv-videos-list");
      if (pList) {
        const posters = pRes.posters || [];
        pList.innerHTML = posters.length
          ? posters
              .map(
                (p) => `<div style="padding:8px 0;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center;">
                  <div><strong>${p.title}</strong><br/><small>${p.start_time}–${p.end_time} · Priority ${p.priority}</small></div>
                  <button class="btn btn-outline btn-sm" onclick="window._arvDeletePoster(${p.id})">Delete</button>
                </div>`
              )
              .join("")
          : "<p style='color:#888;'>No scheduled posters yet.</p>";
      }
      if (vList) {
        const videos = vRes.videos || [];
        vList.innerHTML = videos.length
          ? videos
              .map(
                (v) => `<div style="padding:8px 0;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center;">
                  <div><strong>${v.title}</strong><br/><small>${v.duration_seconds}s · ${v.start_time}–${v.end_time}</small></div>
                  <button class="btn btn-outline btn-sm" onclick="window._arvDeleteVideo(${v.id})">Delete</button>
                </div>`
              )
              .join("")
          : "<p style='color:#888;'>No scheduled videos yet.</p>";
      }
    }

    async function loadRestockAndReceipts() {
      const token = localStorage.getItem("ar_admin_token") || "";
      const headers = token ? { Authorization: "Bearer " + token } : {};
      const [bRes, rRes] = await Promise.all([
        fetch("/api/admin/back-in-stock", { headers }).then((r) => r.json()).catch(() => ({})),
        fetch("/api/admin/receipts", { headers }).then((r) => r.json()).catch(() => ({})),
      ]);
      const bEl = document.getElementById("arv-restock-list");
      const rEl = document.getElementById("arv-receipts-list");
      if (bEl) {
        const subs = bRes.subscriptions || [];
        bEl.innerHTML = subs.length
          ? subs
              .map(
                (s) => `<div style="padding:8px 0;border-top:1px solid #eee;">
                  <strong>${s.product_name}</strong> — ${s.email} <span class="badge">${s.status}</span>
                </div>`
              )
              .join("")
          : "<p style='color:#888;'>No back-in-stock subscriptions yet.</p>";
      }
      if (rEl) {
        const rcpts = rRes.receipts || [];
        rEl.innerHTML = rcpts.length
          ? rcpts
              .map(
                (r) => `<div style="padding:8px 0;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center;">
                  <div><strong>${r.receipt_number}</strong> (${r.order_number})<br/><small>${r.customer_name} · ₹${r.total_amount}</small></div>
                  <a href="/api/public/receipt?order_number=${encodeURIComponent(r.order_number)}&format=pdf" class="btn btn-outline btn-sm">PDF</a>
                </div>`
              )
              .join("")
          : "<p style='color:#888;'>No payment receipts recorded yet.</p>";
      }
    }

    window._arvDeletePoster = async (id) => {
      const token = localStorage.getItem("ar_admin_token") || "";
      await fetch(`/api/admin/poster-schedules?id=${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: "Bearer " + token } : {},
      });
      loadSchedulerLists();
    };

    window._arvDeleteVideo = async (id) => {
      const token = localStorage.getItem("ar_admin_token") || "";
      await fetch(`/api/admin/videos?id=${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: "Bearer " + token } : {},
      });
      loadSchedulerLists();
    };

    document.getElementById("arv-poster-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = Object.fromEntries(fd.entries());
      const token = localStorage.getItem("ar_admin_token") || "";
      await fetch("/api/admin/poster-schedules", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: JSON.stringify(body),
      });
      e.target.reset();
      loadSchedulerLists();
    });

    document.getElementById("arv-video-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = Object.fromEntries(fd.entries());
      const token = localStorage.getItem("ar_admin_token") || "";
      await fetch("/api/admin/videos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: JSON.stringify(body),
      });
      e.target.reset();
      loadSchedulerLists();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdminScheduler);
  } else {
    initAdminScheduler();
  }
})();
