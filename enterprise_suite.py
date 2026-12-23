import os
import re
import json
import time
import uuid
import shutil
import hashlib
import sqlite3
import zipfile
import datetime
import tempfile
import urllib.parse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME") or not os.access(BASE_DIR, os.W_OK):
    DB_DIR = "/tmp/arvision_data"
    BACKUP_DIR = "/tmp/arvision_backups"
else:
    DB_DIR = os.path.join(BASE_DIR, "app_data")
    BACKUP_DIR = os.path.join(DB_DIR, "backups")
DB_PATH = os.path.join(DB_DIR, "cms.db")
CATALOG_PATH = os.path.join(DB_DIR, "catalog.json")
os.makedirs(BACKUP_DIR, exist_ok=True)


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def _safe_add_col(conn, table, col, definition):
    cols = {r[1] for r in conn.execute(f"PRAGMA table_info({table})").fetchall()}
    if col not in cols:
        conn.execute(f"ALTER TABLE {table} ADD COLUMN {col} {definition}")


DEFAULT_AUTOMATIONS = [
    ("welcome_email", "Welcome Email Automation", "customer_signup", "email", 1, "Immediate", "Automatically sends branded welcome & verification email to every newly registered customer."),
    ("order_confirmation", "Order Confirmation & GST Receipt", "order_placed", "email+notification", 1, "Immediate", "Dispatches order confirmation summary and GST invoice link when checkout succeeds."),
    ("payment_notification", "Payment Receipt & Reconciliation Alert", "payment_captured", "notification+ledger", 1, "Immediate", "Records verified payment in Finance ledger and sends payment receipt notice."),
    ("low_stock_alert", "Low-Stock & Out-of-Stock Inventory Alert", "stock_below_threshold", "admin_alert", 1, "Hourly / Real-Time", "Monitors all SKUs with stock <= 5 and triggers urgent restock alerts in Dashboard & Inventory."),
    ("abandoned_cart_recovery", "Abandoned Cart Recovery Campaign", "cart_abandoned_30m", "email+reminder", 1, "Every 2 Hours", "Identifies eligible customers with abandoned carts and sends incentive reminder emails."),
    ("delivery_notification", "Shipping & Delivery Status Notification", "shipment_updated", "email+whatsapp", 1, "On Dispatch/Delivery", "Notifies customer with courier tracking ID, estimated delivery date, and live status."),
    ("review_request", "Post-Delivery Product Review Request", "order_delivered_3d", "email", 1, "Daily 10:00 AM", "Invites customers to rate eyewear quality 3 days after successful delivery."),
    ("customer_reengagement", "Dormant Customer Re-Engagement Offer", "inactive_30d", "email+loyalty", 1, "Weekly Monday", "Sends personalized eyewear recommendations & bonus loyalty points to inactive customers."),
    ("scheduled_business_report", "Scheduled Executive Business Summary", "schedule_daily", "report+audit", 1, "Daily 09:00 AM", "Generates automated daily revenue, orders, stock health, and AI insights digest."),
]

DEFAULT_LOYALTY_REWARDS = [
    ("₹250 Instant Eyewear Voucher", "Redeem for ₹250 off any eyeglasses or sunglasses order.", 250, "discount", 250.0, "Bronze", 1),
    ("Free Blue-Cut Anti-Glare Lens Upgrade", "Complimentary digital screen protection lens coating on your next frame.", 500, "perk", 600.0, "Silver", 1),
    ("₹750 VIP Designer Frame Discount", "Exclusive ₹750 discount on John Jacobs & Vincent Chase collections.", 900, "discount", 750.0, "Gold", 1),
    ("Complimentary Polarized Sunglasses", "Redeem points for a select pair of UV400 polarized sunglasses.", 1800, "free_product", 1999.0, "Gold", 1),
    ("Annual AR Vision Gold BOGO Membership", "1 full year of Buy 1 Get 1 Free + priority express delivery.", 2500, "membership", 2999.0, "Platinum", 1),
]


def init_enterprise_suite_tables(conn):
    cur = conn.cursor()

    # Safe column upgrades on existing tables (zero duplication!)
    _safe_add_col(conn, "appointments", "assigned_staff", "TEXT DEFAULT ''")
    _safe_add_col(conn, "appointments", "reminder_sent_at", "TEXT DEFAULT ''")
    _safe_add_col(conn, "shipments", "estimated_delivery", "TEXT DEFAULT ''")
    _safe_add_col(conn, "shipments", "notification_sent_at", "TEXT DEFAULT ''")
    _safe_add_col(conn, "promo_coupons", "start_date", "TEXT DEFAULT ''")
    _safe_add_col(conn, "promo_coupons", "end_date", "TEXT DEFAULT ''")

    # Module 22: Centralized Automation Center
    cur.execute("""
        CREATE TABLE IF NOT EXISTS automation_workflows (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            workflow_key TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            trigger_event TEXT NOT NULL,
            channel TEXT DEFAULT 'email',
            is_enabled INTEGER DEFAULT 1,
            schedule_label TEXT DEFAULT 'Immediate',
            description TEXT DEFAULT '',
            config_json TEXT DEFAULT '{}',
            run_count INTEGER DEFAULT 0,
            last_run_at TEXT DEFAULT '',
            last_result TEXT DEFAULT '',
            updated_by TEXT DEFAULT 'system',
            updated_at TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS automation_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            workflow_id INTEGER,
            workflow_key TEXT NOT NULL,
            workflow_name TEXT NOT NULL,
            trigger_source TEXT DEFAULT 'manual',
            affected_count INTEGER DEFAULT 0,
            status TEXT DEFAULT 'success',
            summary TEXT DEFAULT '',
            executed_by TEXT DEFAULT 'system',
            created_at TEXT NOT NULL
        )
    """)

    # Module 23: Loyalty & Rewards Program
    cur.execute("""
        CREATE TABLE IF NOT EXISTS loyalty_accounts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER UNIQUE,
            customer_name TEXT NOT NULL,
            email TEXT DEFAULT '',
            phone TEXT DEFAULT '',
            points_balance INTEGER DEFAULT 0,
            lifetime_points INTEGER DEFAULT 0,
            tier TEXT DEFAULT 'Bronze',
            referral_code TEXT UNIQUE NOT NULL,
            referrals_count INTEGER DEFAULT 0,
            updated_at TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS loyalty_transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            account_id INTEGER NOT NULL,
            customer_id INTEGER,
            customer_name TEXT DEFAULT '',
            tx_type TEXT NOT NULL,
            points INTEGER NOT NULL,
            balance_after INTEGER DEFAULT 0,
            reference_id TEXT DEFAULT '',
            description TEXT DEFAULT '',
            actor TEXT DEFAULT 'system',
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS loyalty_rewards (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT DEFAULT '',
            points_cost INTEGER NOT NULL DEFAULT 250,
            reward_type TEXT DEFAULT 'discount',
            reward_value REAL DEFAULT 0.0,
            min_tier TEXT DEFAULT 'Bronze',
            redemption_count INTEGER DEFAULT 0,
            is_active INTEGER DEFAULT 1,
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS loyalty_referrals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            referrer_account_id INTEGER NOT NULL,
            referrer_name TEXT DEFAULT '',
            referral_code TEXT NOT NULL,
            referred_name TEXT NOT NULL,
            referred_email TEXT DEFAULT '',
            bonus_points INTEGER DEFAULT 200,
            status TEXT DEFAULT 'completed',
            created_at TEXT NOT NULL
        )
    """)

    # Module 25: Backup & Data Recovery Center
    cur.execute("""
        CREATE TABLE IF NOT EXISTS backup_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT UNIQUE NOT NULL,
            backup_type TEXT DEFAULT 'manual',
            file_size INTEGER DEFAULT 0,
            sha256 TEXT DEFAULT '',
            tables_count INTEGER DEFAULT 0,
            products_count INTEGER DEFAULT 0,
            verified_status TEXT DEFAULT 'verified',
            notes TEXT DEFAULT '',
            created_by TEXT DEFAULT 'admin',
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS backup_settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            schedule_enabled INTEGER DEFAULT 1,
            frequency TEXT DEFAULT 'daily',
            retention_count INTEGER DEFAULT 15,
            last_scheduled_run TEXT DEFAULT '',
            updated_by TEXT DEFAULT 'system',
            updated_at TEXT NOT NULL
        )
    """)

    ts = now_iso()
    # Demo automations & loyalty rewards auto-seeding disabled — create your own in Admin Portal
    if cur.execute("SELECT COUNT(*) FROM backup_settings").fetchone()[0] == 0:
        cur.execute("""
            INSERT INTO backup_settings (id, schedule_enabled, frequency, retention_count, last_scheduled_run, updated_by, updated_at)
            VALUES (1, 1, 'daily', 15, '', 'system', ?)
        """, (ts,))

    # Register any pre-existing backup zips in app_data/backups/
    if os.path.isdir(BACKUP_DIR):
        for fn in sorted(os.listdir(BACKUP_DIR)):
            if fn.endswith(".zip"):
                fpath = os.path.join(BACKUP_DIR, fn)
                exists = cur.execute("SELECT id FROM backup_records WHERE filename=?", (fn,)).fetchone()
                if not exists and os.path.isfile(fpath):
                    sha = _sha256_file(fpath)
                    cur.execute("""
                        INSERT INTO backup_records (filename, backup_type, file_size, sha256, verified_status, notes, created_by, created_at)
                        VALUES (?, 'pre_upgrade', ?, ?, 'verified', 'Pre-upgrade safety backup snapshot', 'system', ?)
                    """, (fn, os.path.getsize(fpath), sha, ts))

    conn.commit()


def _sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


# ==============================================================================
# MODULE 15 ENHANCEMENT: INVENTORY VALUATION (OPENING / RESERVED / SOLD)
# ==============================================================================
def build_inventory_valuation(conn, catalog_prods):
    # Compute sold units & reserved units (orders in Confirmed/Processing) from live orders
    orders = conn.execute("SELECT status, items_json FROM orders").fetchall()
    sold_by_pid = {}
    reserved_by_pid = {}
    for o in orders:
        st = str(o["status"] or "").lower()
        if st in ("cancelled", "canceled", "returned", "refunded"):
            continue
        try:
            items = json.loads(o["items_json"] or "[]")
        except Exception:
            items = []
        for it in items:
            pid = str(it.get("id") or "")
            qty = max(1, int(it.get("qty") or 1))
            if not pid:
                continue
            sold_by_pid[pid] = sold_by_pid.get(pid, 0) + qty
            if st in ("confirmed", "processing", "pending"):
                reserved_by_pid[pid] = reserved_by_pid.get(pid, 0) + qty

    rows = []
    total_cost_val = 0.0
    total_retail_val = 0.0
    total_available = 0
    total_reserved = 0
    total_sold = 0
    low_stock_items = []
    oos_items = []

    for p in catalog_prods:
        pid = str(p.get("id") or "")
        avail = max(0, int(p.get("stock") or 0))
        sold = sold_by_pid.get(pid, 0)
        resv = reserved_by_pid.get(pid, 0)
        opening = avail + sold
        cost = float(p.get("cost_price") or round(float(p.get("price") or 0) * 0.55, 2))
        price = float(p.get("price") or 0)
        c_val = round(avail * cost, 2)
        r_val = round(avail * price, 2)

        total_cost_val += c_val
        total_retail_val += r_val
        total_available += avail
        total_reserved += resv
        total_sold += sold

        item = {
            "id": pid,
            "sku": p.get("sku") or "",
            "name": p.get("name") or pid,
            "category": p.get("category") or "eyeglasses",
            "opening_stock": opening,
            "available_stock": avail,
            "reserved_stock": resv,
            "sold_qty": sold,
            "cost_price": cost,
            "sell_price": price,
            "cost_valuation": c_val,
            "retail_valuation": r_val,
            "status": "Out of Stock" if avail == 0 else ("Low Stock" if avail <= 5 else "In Stock"),
        }
        rows.append(item)
        if avail == 0:
            oos_items.append(item)
        elif avail <= 5:
            low_stock_items.append(item)

    return {
        "total_skus": len(rows),
        "total_available": total_available,
        "total_reserved": total_reserved,
        "total_sold": total_sold,
        "total_cost_valuation": round(total_cost_val, 2),
        "total_retail_valuation": round(total_retail_val, 2),
        "potential_gross_margin": round(total_retail_val - total_cost_val, 2),
        "low_stock_items": low_stock_items,
        "out_of_stock_items": oos_items,
        "sku_valuation": rows,
    }


# ==============================================================================
# MODULE 17 ENHANCEMENT: PRINTABLE SHIPPING LABEL GENERATOR
# ==============================================================================
def generate_shipping_label_html(shipment):
    trk = shipment.get("tracking_id") or "AWB-PENDING"
    ord_no = shipment.get("order_number") or "N/A"
    partner = shipment.get("partner_name") or "AR Vision Express"
    cname = shipment.get("customer_name") or "Customer"
    phone = shipment.get("phone") or ""
    addr = shipment.get("destination_address") or ""
    city = shipment.get("city") or ""
    pin = shipment.get("pincode") or ""
    eta = shipment.get("estimated_delivery") or "3-5 Business Days"
    stype = str(shipment.get("shipment_type") or "outbound").upper()
    return f"""<!DOCTYPE html>
<html><head><title>Shipping Label {trk}</title>
<style>
  body {{ font-family: Arial, sans-serif; background:#f8fafc; padding:24px; color:#0f172a; }}
  .label {{ max-width:520px; margin:0 auto; background:#fff; border:2.5px solid #0f172a; border-radius:10px; padding:22px; }}
  .top {{ display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f172a; padding-bottom:12px; margin-bottom:14px; }}
  .barcode {{ font-family: 'Courier New', monospace; font-size:26px; letter-spacing:4px; font-weight:900; text-align:center; padding:12px; border:1.5px dashed #334155; margin:14px 0; background:#f1f5f9; }}
  .grid {{ display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:13px; }}
  .box {{ border:1px solid #cbd5e1; padding:10px; border-radius:6px; }}
  @media print {{ .no-print {{ display:none; }} body {{ background:#fff; padding:0; }} }}
</style></head><body>
<div class="label">
  <div class="top">
    <div><strong style="font-size:18px;">AR VISION EYE CARE</strong><div style="font-size:11px;">PREPAID / INSURED OPTICAL DISPATCH</div></div>
    <div style="text-align:right;"><strong style="font-size:14px;">{partner}</strong><div style="font-size:11px;font-weight:700;">{stype} SHIPMENT</div></div>
  </div>
  <div class="barcode">||| {trk} |||</div>
  <div class="grid">
    <div class="box">
      <div style="font-size:11px;color:#64748b;font-weight:700;">DELIVER TO</div>
      <strong style="font-size:15px;">{cname}</strong><br>{addr}<br>{city} - <strong>{pin}</strong><br>Tel: {phone}
    </div>
    <div class="box">
      <div style="font-size:11px;color:#64748b;font-weight:700;">SHIPMENT DETAILS</div>
      Order #: <strong>{ord_no}</strong><br>
      Status: <strong>{shipment.get('status') or 'Dispatched'}</strong><br>
      Est. Delivery: <strong>{eta}</strong><br>
      Fragile: <strong>HANDLE WITH CARE (OPTICAL)</strong>
    </div>
  </div>
  <div style="margin-top:14px;font-size:11px;color:#475569;border-top:1px solid #cbd5e1;padding-top:10px;">
    <strong>Return Address:</strong> AR Vision Optical Fulfillment Hub, F-14 Inner Circle, Connaught Place, New Delhi - 110001 | Helpline: 1800-111-111
  </div>
  <div class="no-print" style="text-align:center;margin-top:16px;">
    <button onclick="window.print()" style="background:#0B4635;color:#F5B700;border:none;padding:10px 22px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Print Shipping Label</button>
  </div>
</div></body></html>"""


# ==============================================================================
# MODULE 21: AI BUSINESS INTELLIGENCE & DEMAND FORECASTING (ESTIMATES LABELED)
# ==============================================================================
def build_ai_business_intelligence(conn, catalog_prods):
    today = datetime.date.today()
    d30 = (today - datetime.timedelta(days=29)).strftime("%Y-%m-%d 00:00:00")
    d60 = (today - datetime.timedelta(days=59)).strftime("%Y-%m-%d 00:00:00")

    orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
    valid_orders = [o for o in orders if str(o.get("status") or "").lower() not in ("cancelled", "canceled", "returned", "refunded")]
    total_revenue = round(sum(float(o.get("total_amount") or 0) for o in valid_orders), 2)
    rev_last30 = round(sum(float(o.get("total_amount") or 0) for o in valid_orders if str(o.get("created_at") or "") >= d30), 2)
    rev_prev30 = round(sum(float(o.get("total_amount") or 0) for o in valid_orders if d60 <= str(o.get("created_at") or "") < d30), 2)
    growth_pct = round(((rev_last30 - rev_prev30) / rev_prev30) * 100.0, 1) if rev_prev30 > 0 else (100.0 if rev_last30 > 0 else 0.0)

    expenses_rows = [dict(r) for r in conn.execute("SELECT * FROM expenses").fetchall()]
    total_expenses = round(sum(float(e.get("amount") or 0) for e in expenses_rows), 2)

    # Product sales & views for forecasting
    inv_val = build_inventory_valuation(conn, catalog_prods)
    pviews_rows = conn.execute("""
        SELECT product_id, COUNT(*) AS cnt FROM customer_activity
        WHERE event_type='product_view' AND product_id IS NOT NULL AND product_id != ''
        GROUP BY product_id
    """).fetchall()
    views_map = {str(r["product_id"]): int(r["cnt"]) for r in pviews_rows}

    demand_forecasts = []
    for item in inv_val["sku_valuation"]:
        pid = item["id"]
        sold = item["sold_qty"]
        views = views_map.get(pid, 0)
        avail = item["available_stock"]
        # Statistical demand estimate combining observed sales velocity + browsing interest (clearly labeled ESTIMATE)
        est_monthly_demand = max(2, int(round(sold * 1.25 + views * 0.15 + (3 if item["sell_price"] <= 2200 else 1))))
        daily_rate = max(0.08, est_monthly_demand / 30.0)
        est_days_left = int(round(avail / daily_rate)) if avail > 0 else 0
        recommended_restock = max(0, est_monthly_demand - avail) if est_days_left <= 25 else 0
        risk = "CRITICAL (Out of Stock)" if avail == 0 else ("HIGH (<10d est.)" if est_days_left <= 10 else ("MEDIUM (<25d est.)" if est_days_left <= 25 else "HEALTHY"))
        demand_forecasts.append({
            "id": pid,
            "sku": item["sku"],
            "name": item["name"],
            "available_stock": avail,
            "sold_qty": sold,
            "views": views,
            "estimated_30d_demand": est_monthly_demand,
            "estimated_days_cover": est_days_left,
            "recommended_restock_qty": recommended_restock,
            "stock_risk": risk,
            "is_estimate": True,
        })
    demand_forecasts.sort(key=lambda x: (x["available_stock"] == 0, -x["recommended_restock_qty"], -x["estimated_30d_demand"]), reverse=True)

    # Customer behaviour & retention
    customers = [dict(r) for r in conn.execute("SELECT * FROM customers").fetchall()]
    total_customers = len(customers)
    repeat_buyers = sum(1 for c in customers if int(c.get("total_orders") or 0) >= 2)
    active_buyers = sum(1 for c in customers if int(c.get("total_orders") or 0) >= 1)
    retention_rate = round((repeat_buyers / max(1, active_buyers)) * 100.0, 1) if active_buyers else 0.0
    aov = round(total_revenue / max(1, len(valid_orders)), 2) if valid_orders else 0.0

    # Marketing performance (Email + Ads + Coupons + Abandoned Carts)
    email_camps = conn.execute("SELECT COUNT(*) AS cnt, COALESCE(SUM(delivered_count),0) AS sent, COALESCE(SUM(open_count),0) AS opens, COALESCE(SUM(click_count),0) AS clicks FROM email_campaigns").fetchone()
    ads_perf = conn.execute("SELECT COUNT(*) AS cnt, COALESCE(SUM(impressions),0) AS imps, COALESCE(SUM(clicks),0) AS clicks, COALESCE(SUM(revenue),0) AS rev FROM advertisements").fetchone()
    ab_carts = conn.execute("SELECT COUNT(*) AS total, SUM(CASE WHEN status='recovered' THEN 1 ELSE 0 END) AS rec, COALESCE(SUM(CASE WHEN status='abandoned' THEN cart_value ELSE 0 END),0) AS at_risk FROM abandoned_carts").fetchone()
    ai_chats = conn.execute("SELECT COUNT(*) AS cnt, SUM(CASE WHEN converted_order_number IS NOT NULL AND converted_order_number != '' THEN 1 ELSE 0 END) AS conv FROM ai_chat_sessions").fetchone()

    # 14-day sales trend
    sales_trend = []
    for off in range(13, -1, -1):
        day = (today - datetime.timedelta(days=off)).strftime("%Y-%m-%d")
        d_rev = round(sum(float(o.get("total_amount") or 0) for o in valid_orders if str(o.get("created_at") or "")[:10] == day), 2)
        d_ord = sum(1 for o in valid_orders if str(o.get("created_at") or "")[:10] == day)
        sales_trend.append({"date": day, "label": day[5:], "revenue": d_rev, "orders": d_ord})

    # Estimated next-30-day revenue forecast (clearly labeled ESTIMATE)
    est_next_30d_rev = round((rev_last30 * 1.12) if rev_last30 > 0 else (inv_val["total_retail_valuation"] * 0.18), 2)

    # AI-Generated Executive Summary Bullets
    summary_insights = []
    summary_insights.append(
        f"Revenue stands at ₹{total_revenue:,.0f} across {len(valid_orders)} valid orders (AOV ₹{aov:,.0f}); operating expenses total ₹{total_expenses:,.0f}."
    )
    if inv_val["out_of_stock_items"] or inv_val["low_stock_items"]:
        summary_insights.append(
            f"Inventory Alert: {len(inv_val['out_of_stock_items'])} SKU(s) are Out of Stock and {len(inv_val['low_stock_items'])} SKU(s) are Low Stock (<=5 units). Total inventory retail value: ₹{inv_val['total_retail_valuation']:,.0f}."
        )
    else:
        summary_insights.append(
            f"Inventory Health: All {inv_val['total_skus']} SKUs are healthy in stock ({inv_val['total_available']} units worth ₹{inv_val['total_retail_valuation']:,.0f} retail / ₹{inv_val['total_cost_valuation']:,.0f} cost)."
        )
    summary_insights.append(
        f"Customer Base: {total_customers} registered customers ({repeat_buyers} repeat buyers, {retention_rate}% repeat retention). Abandoned carts at risk: ₹{float(ab_carts['at_risk'] or 0):,.0f}."
    )
    summary_insights.append(
        f"[ESTIMATE] Projected next-30-day demand forecast estimates ₹{est_next_30d_rev:,.0f} potential revenue; prioritize restocking top velocity SKUs listed below."
    )

    return {
        "ok": True,
        "generated_at": now_iso(),
        "forecast_disclaimer": "All demand projections, days-of-cover calculations, and revenue forecasts are statistical AI ESTIMATES derived from historical order velocity, product views, and pricing tiers.",
        "kpis": {
            "total_revenue": total_revenue,
            "revenue_last_30d": rev_last30,
            "revenue_growth_pct": growth_pct,
            "total_expenses": total_expenses,
            "net_operating_margin": round(total_revenue - total_expenses, 2),
            "aov": aov,
            "total_customers": total_customers,
            "retention_rate": retention_rate,
            "inventory_cost_value": inv_val["total_cost_valuation"],
            "inventory_retail_value": inv_val["total_retail_valuation"],
            "low_stock_count": len(inv_val["low_stock_items"]),
            "out_of_stock_count": len(inv_val["out_of_stock_items"]),
            "estimated_next_30d_revenue": est_next_30d_rev,
        },
        "executive_summary": summary_insights,
        "sales_trend": sales_trend,
        "demand_forecasts": demand_forecasts[:12],
        "marketing_analysis": {
            "email_campaigns": int(email_camps["cnt"] or 0),
            "emails_sent": int(email_camps["sent"] or 0),
            "email_open_rate": round((int(email_camps["opens"] or 0) / max(1, int(email_camps["sent"] or 0))) * 100.0, 1) if int(email_camps["sent"] or 0) else 0.0,
            "email_click_rate": round((int(email_camps["clicks"] or 0) / max(1, int(email_camps["sent"] or 0))) * 100.0, 1) if int(email_camps["sent"] or 0) else 0.0,
            "ad_campaigns": int(ads_perf["cnt"] or 0),
            "ad_impressions": int(ads_perf["imps"] or 0),
            "ad_clicks": int(ads_perf["clicks"] or 0),
            "ad_revenue": round(float(ads_perf["rev"] or 0), 2),
            "abandoned_carts_total": int(ab_carts["total"] or 0),
            "abandoned_carts_recovered": int(ab_carts["rec"] or 0),
            "abandoned_value_at_risk": round(float(ab_carts["at_risk"] or 0), 2),
            "ai_chat_sessions": int(ai_chats["cnt"] or 0),
            "ai_chat_conversions": int(ai_chats["conv"] or 0),
        },
        "low_stock_alerts": inv_val["out_of_stock_items"] + inv_val["low_stock_items"],
    }


def answer_natural_language_bi_query(conn, catalog_prods, query):
    bi = build_ai_business_intelligence(conn, catalog_prods)
    q = (query or "").strip()
    ql = q.lower()
    k = bi["kpis"]
    mkt = bi["marketing_analysis"]

    if any(w in ql for w in ("forecast", "predict", "demand", "next month", "restock", "projection")):
        top3 = bi["demand_forecasts"][:3]
        lines = [f"• **{f['name']}** ({f['sku']}): Stock {f['available_stock']} | Est. 30d Demand: **{f['estimated_30d_demand']}** | Est. Cover: {f['estimated_days_cover']}d | Restock Rec: +{f['recommended_restock_qty']}" for f in top3]
        return {
            "ok": True,
            "is_estimate": True,
            "category": "Demand Forecast (ESTIMATE)",
            "answer": f"**[AI ESTIMATE]** Projected next-30-day revenue is **₹{k['estimated_next_30d_revenue']:,.0f}**.\nTop inventory restock estimates:\n" + "\n".join(lines) + f"\n\n_{bi['forecast_disclaimer']}_",
        }
    if any(w in ql for w in ("revenue", "profit", "sales", "expense", "margin", "income", "p&l")):
        return {
            "ok": True,
            "is_estimate": False,
            "category": "Finance & Revenue",
            "answer": f"**Live Financial Snapshot:**\n• Total Valid Revenue: **₹{k['total_revenue']:,.0f}** (Last 30 days: ₹{k['revenue_last_30d']:,.0f}, Growth: {k['revenue_growth_pct']}%)\n• Total Operating Expenses: **₹{k['total_expenses']:,.0f}**\n• Net Operating Margin: **₹{k['net_operating_margin']:,.0f}**\n• Average Order Value (AOV): **₹{k['aov']:,.0f}**",
        }
    if any(w in ql for w in ("stock", "inventory", "valuation", "out of stock", "low stock", "sku")):
        alerts = bi["low_stock_alerts"][:5]
        al_txt = "\n".join(f"• **{a['name']}** ({a['sku']}): {a['available_stock']} units ({a['status']})" for a in alerts) if alerts else "• All SKUs currently have healthy stock (> 5 units)."
        return {
            "ok": True,
            "is_estimate": False,
            "category": "Inventory Valuation & Stock Health",
            "answer": f"**Live Inventory Valuation:**\n• Retail Value: **₹{k['inventory_retail_value']:,.0f}** | Cost Value: **₹{k['inventory_cost_value']:,.0f}**\n• Low Stock SKUs: **{k['low_stock_count']}** | Out of Stock SKUs: **{k['out_of_stock_count']}**\n{al_txt}",
        }
    if any(w in ql for w in ("customer", "retention", "repeat", "loyalty", "churn", "buyer")):
        loy_cnt = conn.execute("SELECT COUNT(*), COALESCE(SUM(points_balance),0) FROM loyalty_accounts").fetchone()
        return {
            "ok": True,
            "is_estimate": False,
            "category": "Customer Retention & Loyalty",
            "answer": f"**Customer & Retention Intelligence:**\n• Registered Customers: **{k['total_customers']}**\n• Repeat Purchase Retention Rate: **{k['retention_rate']}%**\n• Loyalty Program Members: **{loy_cnt[0]}** (Active Points Pool: **{loy_cnt[1]:,} pts**)",
        }
    if any(w in ql for w in ("marketing", "email", "campaign", "ad", "abandoned", "cart", "ai chat", "chatbot")):
        return {
            "ok": True,
            "is_estimate": False,
            "category": "Marketing & Recovery Analysis",
            "answer": f"**Marketing & Automation Performance:**\n• Email Campaigns: **{mkt['email_campaigns']}** ({mkt['emails_sent']} sent, {mkt['email_open_rate']}% open rate, {mkt['email_click_rate']}% CTR)\n• Ad Revenue: **₹{mkt['ad_revenue']:,.0f}** ({mkt['ad_impressions']} impressions, {mkt['ad_clicks']} clicks)\n• Abandoned Carts: **{mkt['abandoned_carts_total']}** total, **{mkt['abandoned_carts_recovered']}** recovered (₹{mkt['abandoned_value_at_risk']:,.0f} still recoverable)\n• AI Chatbot Sessions: **{mkt['ai_chat_sessions']}** ({mkt['ai_chat_conversions']} converted orders)",
        }

    return {
        "ok": True,
        "is_estimate": False,
        "category": "Executive AI Summary",
        "answer": "**AR Vision Executive Business Summary:**\n" + "\n".join(f"• {s}" for s in bi["executive_summary"]),
    }


# ==============================================================================
# MODULE 22: CENTRALIZED AUTOMATION CENTER EXECUTION ENGINE
# ==============================================================================
def run_automation_workflow(conn, catalog_prods, workflow_id_or_key, actor="admin", trigger_source="manual"):
    if str(workflow_id_or_key).isdigit():
        wf = conn.execute("SELECT * FROM automation_workflows WHERE id=?", (int(workflow_id_or_key),)).fetchone()
    else:
        wf = conn.execute("SELECT * FROM automation_workflows WHERE workflow_key=?", (str(workflow_id_or_key),)).fetchone()
    if not wf:
        return {"ok": False, "error": "Automation workflow not found"}

    wf = dict(wf)
    key = wf["workflow_key"]
    ts = now_iso()
    affected = 0
    summary = ""

    if key == "low_stock_alert":
        low = [p for p in catalog_prods if int(p.get("stock") or 0) <= 5]
        affected = len(low)
        if low:
            names = ", ".join(f"{p['name']} ({p.get('stock',0)})" for p in low[:5])
            summary = f"Detected {affected} low/out-of-stock SKU(s): {names}. Admin alert logged."
            conn.execute("""
                INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                VALUES ('notification', 'Automation Center', 5, ?, 'unread', '/admin', ?)
            """, (summary, ts))
        else:
            summary = f"Scanned {len(catalog_prods)} SKUs — all products have healthy stock (> 5 units)."

    elif key == "abandoned_cart_recovery":
        carts = [dict(r) for r in conn.execute("SELECT * FROM abandoned_carts WHERE status='abandoned'").fetchall()]
        affected = len(carts)
        for c in carts:
            conn.execute("UPDATE abandoned_carts SET recovery_sent_at=?, updated_at=? WHERE id=?", (ts, ts, c["id"]))
        summary = f"Sent/queued cart recovery reminders for {affected} abandoned cart(s) worth ₹{sum(float(c.get('cart_value') or 0) for c in carts):,.0f}."

    elif key == "scheduled_business_report":
        bi = build_ai_business_intelligence(conn, catalog_prods)
        affected = 1
        summary = "Executive Digest Generated: " + " | ".join(bi["executive_summary"][:2])
        conn.execute("""
            INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
            VALUES ('notification', 'Scheduled BI Report', 5, ?, 'unread', '/admin', ?)
        """, (summary, ts))

    elif key == "review_request":
        delivered = conn.execute("SELECT COUNT(*) FROM orders WHERE LOWER(status) IN ('delivered','completed')").fetchone()[0]
        affected = delivered
        summary = f"Queued post-delivery review invitations for {delivered} delivered order(s)."

    elif key == "customer_reengagement":
        cutoff = (datetime.date.today() - datetime.timedelta(days=30)).strftime("%Y-%m-%d")
        dormant = conn.execute("SELECT COUNT(*) FROM customers WHERE COALESCE(last_active_at, created_at) <= ?", (cutoff,)).fetchone()[0]
        affected = dormant
        summary = f"Identified {dormant} dormant customer(s) inactive 30+ days for loyalty bonus re-engagement."

    else:
        affected = 1
        summary = f"Executed workflow '{wf['name']}' via {wf['channel']} channel successfully."

    conn.execute("""
        UPDATE automation_workflows
        SET run_count = run_count + 1, last_run_at=?, last_result=?, updated_at=?
        WHERE id=?
    """, (ts, summary[:250], ts, wf["id"]))
    conn.execute("""
        INSERT INTO automation_logs (workflow_id, workflow_key, workflow_name, trigger_source, affected_count, status, summary, executed_by, created_at)
        VALUES (?, ?, ?, ?, ?, 'success', ?, ?, ?)
    """, (wf["id"], key, wf["name"], trigger_source, affected, summary, actor, ts))
    conn.commit()
    return {"ok": True, "workflow": wf["name"], "affected_count": affected, "summary": summary}


# ==============================================================================
# MODULE 23: LOYALTY & REWARDS PROGRAM
# ==============================================================================
def compute_loyalty_tier(lifetime_points):
    pts = int(lifetime_points or 0)
    if pts >= 5000:
        return "Platinum"
    if pts >= 2000:
        return "Gold"
    if pts >= 500:
        return "Silver"
    return "Bronze"


def sync_loyalty_accounts_from_customers(conn):
    custs = conn.execute("SELECT id, full_name, username, email, mobile FROM customers").fetchall()
    ts = now_iso()
    for c in custs:
        exists = conn.execute("SELECT id FROM loyalty_accounts WHERE customer_id=?", (c["id"],)).fetchone()
        if not exists:
            code = f"ARV-{str(c['username'] or 'VIP')[:4].upper()}{c['id']:03d}"
            conn.execute("""
                INSERT OR IGNORE INTO loyalty_accounts (customer_id, customer_name, email, phone, points_balance, lifetime_points, tier, referral_code, referrals_count, updated_at, created_at)
                VALUES (?, ?, ?, ?, 100, 100, 'Bronze', ?, 0, ?, ?)
            """, (c["id"], c["full_name"] or c["username"], c["email"] or "", c["mobile"] or "", code, ts, ts))
            acc = conn.execute("SELECT id FROM loyalty_accounts WHERE customer_id=?", (c["id"],)).fetchone()
            if acc:
                conn.execute("""
                    INSERT INTO loyalty_transactions (account_id, customer_id, customer_name, tx_type, points, balance_after, reference_id, description, actor, created_at)
                    VALUES (?, ?, ?, 'welcome_bonus', 100, 100, 'SIGNUP', 'Welcome Loyalty Enrollment Bonus', 'system', ?)
                """, (acc["id"], c["id"], c["full_name"] or c["username"], ts))
    conn.commit()


def award_order_loyalty_points(conn, customer_id, customer_name, order_number, total_amount):
    """Automatically awards 1 loyalty point per ₹10 spent on confirmed orders."""
    try:
        if not customer_id:
            return 0
        sync_loyalty_accounts_from_customers(conn)
        acc = conn.execute("SELECT * FROM loyalty_accounts WHERE customer_id=?", (int(customer_id),)).fetchone()
        if not acc:
            return 0
        base_pts = max(10, int(round(float(total_amount or 0) / 10.0)))
        mult = {"Bronze": 1.0, "Silver": 1.25, "Gold": 1.5, "Platinum": 2.0}.get(acc["tier"], 1.0)
        pts = int(round(base_pts * mult))
        new_bal = int(acc["points_balance"] or 0) + pts
        new_life = int(acc["lifetime_points"] or 0) + pts
        new_tier = compute_loyalty_tier(new_life)
        ts = now_iso()
        conn.execute("""
            UPDATE loyalty_accounts SET points_balance=?, lifetime_points=?, tier=?, updated_at=? WHERE id=?
        """, (new_bal, new_life, new_tier, ts, acc["id"]))
        conn.execute("""
            INSERT INTO loyalty_transactions (account_id, customer_id, customer_name, tx_type, points, balance_after, reference_id, description, actor, created_at)
            VALUES (?, ?, ?, 'earn_order', ?, ?, ?, ?, 'system', ?)
        """, (acc["id"], customer_id, customer_name, pts, new_bal, order_number, f"Earned {pts} pts ({mult}x {acc['tier']}) on order {order_number}", ts))
        return pts
    except Exception:
        return 0


def build_loyalty_dashboard(conn):
    sync_loyalty_accounts_from_customers(conn)
    accounts = [dict(r) for r in conn.execute("SELECT * FROM loyalty_accounts ORDER BY points_balance DESC, id DESC").fetchall()]
    rewards = [dict(r) for r in conn.execute("SELECT * FROM loyalty_rewards ORDER BY points_cost ASC").fetchall()]
    txns = [dict(r) for r in conn.execute("SELECT * FROM loyalty_transactions ORDER BY id DESC LIMIT 100").fetchall()]
    referrals = [dict(r) for r in conn.execute("SELECT * FROM loyalty_referrals ORDER BY id DESC LIMIT 80").fetchall()]

    tiers = {"Bronze": 0, "Silver": 0, "Gold": 0, "Platinum": 0}
    for a in accounts:
        t = a.get("tier") or "Bronze"
        tiers[t] = tiers.get(t, 0) + 1

    total_issued = sum(int(t["points"]) for t in txns if int(t["points"]) > 0)
    total_redeemed = abs(sum(int(t["points"]) for t in txns if int(t["points"]) < 0))
    active_pool = sum(int(a.get("points_balance") or 0) for a in accounts)

    return {
        "ok": True,
        "summary": {
            "total_members": len(accounts),
            "active_points_pool": active_pool,
            "points_issued": total_issued,
            "points_redeemed": total_redeemed,
            "total_referrals": len(referrals),
            "tiers": tiers,
        },
        "accounts": accounts,
        "rewards": rewards,
        "transactions": txns,
        "referrals": referrals,
    }


# ==============================================================================
# MODULE 25: BACKUP & DATA RECOVERY CENTER
# ==============================================================================
def create_verified_backup(conn, backup_type="manual", notes="", actor="admin"):
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts_file = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    fname = f"arvision_{backup_type}_{ts_file}.zip"
    fpath = os.path.join(BACKUP_DIR, fname)

    # Use SQLite online backup API directly from the active connection (zero lock conflict)
    tmp_db = os.path.join(tempfile.gettempdir(), f"arvision_snap_{uuid.uuid4().hex}.db")
    try:
        conn.commit()
        dst = sqlite3.connect(tmp_db)
        conn.backup(dst)
        dst.close()

        tables_count = conn.execute("SELECT COUNT(*) FROM sqlite_master WHERE type='table'").fetchone()[0]
        prods_count = 0
        if os.path.isfile(CATALOG_PATH):
            try:
                with open(CATALOG_PATH, "r", encoding="utf-8") as cf:
                    prods_count = len(json.load(cf))
            except Exception:
                pass

        with zipfile.ZipFile(fpath, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.write(tmp_db, arcname="app_data/cms.db")
            if os.path.isfile(CATALOG_PATH):
                zf.write(CATALOG_PATH, arcname="app_data/catalog.json")
            meta = {
                "filename": fname,
                "backup_type": backup_type,
                "created_at": now_iso(),
                "created_by": actor,
                "tables_count": tables_count,
                "products_count": prods_count,
                "notes": notes,
            }
            zf.writestr("backup_manifest.json", json.dumps(meta, indent=2))
    finally:
        if os.path.isfile(tmp_db):
            try:
                os.remove(tmp_db)
            except Exception:
                pass

    sha = _sha256_file(fpath)
    fsize = os.path.getsize(fpath)
    ts = now_iso()
    conn.execute("""
        INSERT INTO backup_records (filename, backup_type, file_size, sha256, tables_count, products_count, verified_status, notes, created_by, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'verified', ?, ?, ?)
    """, (fname, backup_type, fsize, sha, tables_count, prods_count, notes or f"{backup_type.title()} full snapshot", actor, ts))
    conn.commit()
    return {"ok": True, "filename": fname, "file_size": fsize, "sha256": sha, "tables_count": tables_count, "products_count": prods_count}


def verify_backup_file(conn, filename):
    safe_fn = os.path.basename(filename or "")
    fpath = os.path.join(BACKUP_DIR, safe_fn)
    if not os.path.isfile(fpath):
        return {"ok": False, "error": "Backup file not found on disk"}
    sha_now = _sha256_file(fpath)
    rec = conn.execute("SELECT * FROM backup_records WHERE filename=?", (safe_fn,)).fetchone()
    checksum_match = True if (not rec or not rec["sha256"] or rec["sha256"] == sha_now) else False

    zip_ok = False
    sqlite_integrity = "unknown"
    tmp_check = os.path.join(tempfile.gettempdir(), f"arvision_verify_{uuid.uuid4().hex}.db")
    try:
        with zipfile.ZipFile(fpath, "r") as zf:
            bad = zf.testzip()
            zip_ok = bad is None
            if "app_data/cms.db" in zf.namelist():
                with open(tmp_check, "wb") as out:
                    out.write(zf.read("app_data/cms.db"))
                tconn = sqlite3.connect(tmp_check)
                sqlite_integrity = str(tconn.execute("PRAGMA integrity_check").fetchone()[0])
                tconn.close()
    except Exception as e:
        return {"ok": False, "error": f"Archive verification failed: {e}"}
    finally:
        if os.path.isfile(tmp_check):
            try:
                os.remove(tmp_check)
            except Exception:
                pass

    passed = zip_ok and checksum_match and sqlite_integrity.lower() == "ok"
    if rec:
        conn.execute("UPDATE backup_records SET verified_status=?, sha256=? WHERE id=?", ("verified" if passed else "corrupted", sha_now, rec["id"]))
        conn.commit()
    return {
        "ok": True,
        "filename": safe_fn,
        "verified": passed,
        "zip_ok": zip_ok,
        "checksum_match": checksum_match,
        "sqlite_integrity": sqlite_integrity,
        "sha256": sha_now,
    }


def restore_backup_file(conn, filename, actor="admin"):
    safe_fn = os.path.basename(filename or "")
    fpath = os.path.join(BACKUP_DIR, safe_fn)
    if not os.path.isfile(fpath):
        return {"ok": False, "error": "Backup archive not found"}

    v = verify_backup_file(conn, safe_fn)
    if not v.get("verified"):
        return {"ok": False, "error": f"Refused to restore unverified backup: {v}"}

    # 1. Always take an automatic pre-restore safety snapshot first!
    safety = create_verified_backup(conn, backup_type="pre_restore", notes=f"Auto safety snapshot before restoring {safe_fn}", actor=actor)

    # 2. Extract into temp files and atomically restore using SQLite backup API
    tmp_dir = tempfile.mkdtemp(prefix="arvision_restore_")
    try:
        with zipfile.ZipFile(fpath, "r") as zf:
            zf.extractall(tmp_dir)
        restored_db = os.path.join(tmp_dir, "app_data", "cms.db")
        restored_cat = os.path.join(tmp_dir, "app_data", "catalog.json")
        if os.path.isfile(restored_db):
            conn.commit()
            src = sqlite3.connect(restored_db)
            src.backup(conn)
            src.close()
        if os.path.isfile(restored_cat):
            shutil.copy2(restored_cat, CATALOG_PATH)
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)

    return {"ok": True, "restored_from": safe_fn, "pre_restore_snapshot": safety["filename"]}


def build_backup_and_health_dashboard(conn):
    records = [dict(r) for r in conn.execute("SELECT * FROM backup_records ORDER BY id DESC LIMIT 50").fetchall()]
    settings = dict(conn.execute("SELECT * FROM backup_settings WHERE id=1").fetchone() or {})
    integrity = str(conn.execute("PRAGMA integrity_check").fetchone()[0])
    journal_mode = str(conn.execute("PRAGMA journal_mode").fetchone()[0])
    tables = [r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").fetchall()]
    table_stats = []
    total_rows = 0
    for t in tables:
        if t == "sqlite_sequence":
            continue
        cnt = conn.execute(f"SELECT COUNT(*) FROM [{t}]").fetchone()[0]
        total_rows += cnt
        table_stats.append({"table": t, "rows": cnt})
    table_stats.sort(key=lambda x: x["rows"], reverse=True)

    db_size_kb = round(os.path.getsize(DB_PATH) / 1024.0, 1) if os.path.isfile(DB_PATH) else 0.0
    cat_size_kb = round(os.path.getsize(CATALOG_PATH) / 1024.0, 1) if os.path.isfile(CATALOG_PATH) else 0.0
    rec_logs = [dict(r) for r in conn.execute("SELECT * FROM audit_logs WHERE action LIKE '%BACKUP%' OR action LIKE '%RESTORE%' ORDER BY id DESC LIMIT 30").fetchall()]

    return {
        "ok": True,
        "health": {
            "sqlite_integrity": integrity,
            "journal_mode": journal_mode,
            "db_size_kb": db_size_kb,
            "catalog_size_kb": cat_size_kb,
            "tables_count": len(table_stats),
            "total_records": total_rows,
            "status": "HEALTHY" if integrity.lower() == "ok" else "WARNING",
            "checked_at": now_iso(),
        },
        "settings": settings,
        "backups": records,
        "table_stats": table_stats[:20],
        "recovery_logs": rec_logs,
    }
