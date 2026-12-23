import io
import os
import csv
import json
import html
import time
import uuid
import datetime
import urllib.parse


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def normalize_catalog_fields(prods):
    """Ensure every product has sku, barcode, cost_price, gst_rate, and stock."""
    for idx, p in enumerate(prods):
        pid = str(p.get("id") or f"lk-{100+idx}")
        price = max(1, int(p.get("price") or 1999))
        if not p.get("sku"):
            brand_code = "".join(ch for ch in str(p.get("brand") or "ARV").upper() if ch.isalnum())[:3] or "ARV"
            num_part = "".join(ch for ch in pid if ch.isdigit()) or str(101 + idx)
            p["sku"] = f"{brand_code}-{num_part}"
        if not p.get("barcode"):
            num_part = "".join(ch for ch in pid if ch.isdigit()).zfill(6)[:6]
            p["barcode"] = f"8901234{num_part}"
        if p.get("cost_price") is None or p.get("cost_price") == "":
            p["cost_price"] = int(round(price * 0.55))
        else:
            try:
                p["cost_price"] = max(0, int(p["cost_price"]))
            except (ValueError, TypeError):
                p["cost_price"] = int(round(price * 0.55))
        if p.get("gst_rate") is None or p.get("gst_rate") == "":
            p["gst_rate"] = 12
        else:
            try:
                p["gst_rate"] = max(0, min(28, float(p["gst_rate"])))
            except (ValueError, TypeError):
                p["gst_rate"] = 12
        if p.get("supplier_name") is None:
            p["supplier_name"] = "AR Vision Optical Works"
    return prods


def init_enterprise_tables(conn):
    cur = conn.cursor()
    cur.executescript("""
    -- 1. Inventory: Suppliers, Purchase Orders & Stock Adjustment History
    CREATE TABLE IF NOT EXISTS suppliers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        contact_person TEXT DEFAULT '',
        email TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        gstin TEXT DEFAULT '',
        city TEXT DEFAULT 'Delhi',
        payment_terms TEXT DEFAULT 'Net 30 Days',
        status TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS purchase_orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        po_number TEXT UNIQUE NOT NULL,
        supplier_id INTEGER,
        supplier_name TEXT NOT NULL,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        sku TEXT DEFAULT '',
        quantity INTEGER NOT NULL DEFAULT 1,
        unit_cost REAL NOT NULL DEFAULT 0.0,
        total_cost REAL NOT NULL DEFAULT 0.0,
        status TEXT NOT NULL DEFAULT 'ordered', -- ordered | received | cancelled
        expected_date TEXT DEFAULT '',
        received_at TEXT,
        notes TEXT DEFAULT '',
        created_by TEXT DEFAULT 'admin',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS stock_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        sku TEXT DEFAULT '',
        change_type TEXT NOT NULL, -- order_deduction | manual_add | manual_set | po_received | cancel_restock | return_restock
        qty_change INTEGER NOT NULL,
        old_stock INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        reference_id TEXT DEFAULT '',
        actor TEXT DEFAULT 'system',
        notes TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    -- 2. Orders: Abandoned Carts & Refund Requests
    CREATE TABLE IF NOT EXISTS abandoned_carts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT UNIQUE NOT NULL,
        customer_id INTEGER,
        customer_name TEXT DEFAULT 'Guest Shopper',
        email TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        items_json TEXT NOT NULL DEFAULT '[]',
        cart_value REAL NOT NULL DEFAULT 0.0,
        status TEXT NOT NULL DEFAULT 'abandoned', -- abandoned | recovered | email_sent
        recovery_sent_at TEXT,
        updated_at TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS refund_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        refund_ref TEXT UNIQUE NOT NULL,
        order_id INTEGER,
        order_number TEXT NOT NULL,
        customer_id INTEGER,
        customer_name TEXT NOT NULL,
        email TEXT DEFAULT '',
        amount REAL NOT NULL DEFAULT 0.0,
        reason TEXT NOT NULL DEFAULT '',
        restock_items INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'pending', -- pending | approved | processed | rejected
        admin_notes TEXT DEFAULT '',
        processed_by TEXT DEFAULT '',
        processed_at TEXT,
        created_at TEXT NOT NULL
    );

    -- 3. Finance & Accounting: Payment Transactions & Expenses
    CREATE TABLE IF NOT EXISTS payment_transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        txn_ref TEXT UNIQUE NOT NULL,
        order_id INTEGER,
        order_number TEXT DEFAULT '',
        customer_name TEXT DEFAULT '',
        txn_type TEXT NOT NULL DEFAULT 'payment', -- payment | refund | expense_payout
        payment_method TEXT NOT NULL DEFAULT 'upi',
        gross_amount REAL NOT NULL DEFAULT 0.0,
        tax_amount REAL NOT NULL DEFAULT 0.0,
        net_amount REAL NOT NULL DEFAULT 0.0,
        status TEXT NOT NULL DEFAULT 'completed', -- completed | pending | failed | refunded
        notes TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'Operations', -- Inventory | Logistics | Marketing | Rent & Utilities | Payroll | Software | Operations
        amount REAL NOT NULL DEFAULT 0.0,
        gst_amount REAL NOT NULL DEFAULT 0.0,
        payment_mode TEXT DEFAULT 'Bank Transfer',
        vendor_name TEXT DEFAULT '',
        expense_date TEXT NOT NULL,
        notes TEXT DEFAULT '',
        created_by TEXT DEFAULT 'admin',
        created_at TEXT NOT NULL
    );

    -- 4. Shipping & Logistics: Shipping Partners & Shipments / Return Shipments
    CREATE TABLE IF NOT EXISTS shipping_partners (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        service_type TEXT DEFAULT 'Express Air & Surface',
        api_mode TEXT DEFAULT 'Integrated',
        tracking_url_template TEXT DEFAULT '',
        base_rate REAL NOT NULL DEFAULT 65.0,
        avg_days TEXT DEFAULT '2-4 Days',
        contact_phone TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS shipments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tracking_id TEXT UNIQUE NOT NULL,
        order_id INTEGER,
        order_number TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        phone TEXT DEFAULT '',
        destination_address TEXT DEFAULT '',
        city TEXT DEFAULT '',
        pincode TEXT DEFAULT '',
        partner_name TEXT NOT NULL DEFAULT 'Delhivery Express',
        shipment_type TEXT NOT NULL DEFAULT 'outbound', -- outbound | return
        status TEXT NOT NULL DEFAULT 'Pending Pickup', -- Pending Pickup | Dispatched | In Transit | Out for Delivery | Delivered | Return Requested | Pickup Scheduled | Returned to Warehouse
        shipping_cost REAL NOT NULL DEFAULT 0.0,
        dispatched_at TEXT,
        delivered_at TEXT,
        notes TEXT DEFAULT '',
        updated_at TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    -- 5. Customer Support Center: Tickets, Ticket Messages & Live Chat
    CREATE TABLE IF NOT EXISTS support_tickets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ticket_no TEXT UNIQUE NOT NULL,
        customer_id INTEGER,
        customer_name TEXT NOT NULL,
        email TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        order_number TEXT DEFAULT '',
        category TEXT NOT NULL DEFAULT 'Order Issue', -- Order Issue | Complaint | Refund Request | Shipping Delay | Product Quality | General Inquiry
        priority TEXT NOT NULL DEFAULT 'medium', -- low | medium | high | urgent
        subject TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'open', -- open | in_progress | resolved | closed
        assigned_to TEXT DEFAULT 'admin',
        updated_at TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS support_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ticket_id INTEGER NOT NULL,
        sender_role TEXT NOT NULL DEFAULT 'customer', -- customer | admin
        sender_name TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS live_chat_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL,
        customer_id INTEGER,
        customer_name TEXT DEFAULT 'Website Visitor',
        email TEXT DEFAULT '',
        sender_role TEXT NOT NULL DEFAULT 'customer', -- customer | admin
        message TEXT NOT NULL,
        is_read INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
    );
    """)

    # Safe column additions on orders for idempotency / tracking
    order_cols = [r[1] for r in cur.execute("PRAGMA table_info(orders)").fetchall()]
    if "idempotency_key" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN idempotency_key TEXT")
    if "tracking_id" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN tracking_id TEXT DEFAULT ''")
    if "shipping_partner" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN shipping_partner TEXT DEFAULT ''")
    if "tax_amount" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN tax_amount REAL NOT NULL DEFAULT 0.0")

    # Demo shipping partners & suppliers auto-seeding disabled — add your own in Admin Portal
    conn.commit()


def record_stock_history(conn, product_id, product_name, sku, change_type, qty_change, old_stock, new_stock, reference_id="", actor="system", notes=""):
    conn.execute("""
        INSERT INTO stock_history (product_id, product_name, sku, change_type, qty_change, old_stock, new_stock, reference_id, actor, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (str(product_id), str(product_name), str(sku or ""), change_type, int(qty_change), int(old_stock), int(new_stock), str(reference_id or ""), str(actor or "system"), str(notes or ""), now_iso()))


def record_order_transaction(conn, order_id, order_number, customer_name, payment_method, total_amount, tax_amount=0.0):
    txn_ref = f"TXN-{int(time.time()) % 1000000}-{order_id or 0}"
    net = round(float(total_amount or 0.0) - float(tax_amount or 0.0), 2)
    conn.execute("""
        INSERT OR IGNORE INTO payment_transactions
        (txn_ref, order_id, order_number, customer_name, txn_type, payment_method, gross_amount, tax_amount, net_amount, status, notes, created_at)
        VALUES (?, ?, ?, ?, 'payment', ?, ?, ?, ?, 'completed', ?, ?)
    """, (txn_ref, order_id, order_number, customer_name, payment_method, round(float(total_amount or 0.0), 2), round(float(tax_amount or 0.0), 2), net, f"Customer payment for {order_number}", now_iso()))


def compute_customer_segment(customer_rec):
    spent = float(customer_rec.get("total_spent") or 0)
    orders = int(customer_rec.get("valid_orders") or customer_rec.get("total_orders") or 0)
    views = int(customer_rec.get("product_views_count") or 0)
    last_active = str(customer_rec.get("last_active_at") or customer_rec.get("created_at") or "")[:10]
    days_inactive = 0
    if last_active:
        try:
            d = datetime.date.fromisoformat(last_active)
            days_inactive = (datetime.date.today() - d).days
        except Exception:
            days_inactive = 0

    if spent >= 5000 or orders >= 3:
        return "VIP High-Value"
    if orders >= 2:
        return "Repeat Buyer"
    if orders == 1 and days_inactive <= 30:
        return "Active Buyer"
    if days_inactive > 30:
        return "At-Risk / Inactive"
    if views >= 2 and orders == 0:
        return "Window Shopper"
    return "New Customer"


def build_finance_dashboard(conn, prods, query_string=""):
    qs = urllib.parse.parse_qs(query_string or "")
    today = datetime.date.today()
    month = ((qs.get("month") or [today.strftime("%Y-%m")])[0] or today.strftime("%Y-%m"))[:7]
    year = ((qs.get("year") or [str(today.year)])[0] or str(today.year))[:4]

    prod_map = {str(p.get("id")): p for p in prods}
    orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
    txns = [dict(r) for r in conn.execute("SELECT * FROM payment_transactions ORDER BY id DESC LIMIT 200").fetchall()]
    expenses = [dict(r) for r in conn.execute("SELECT * FROM expenses ORDER BY expense_date DESC, id DESC").fetchall()]
    refunds = [dict(r) for r in conn.execute("SELECT * FROM refund_requests ORDER BY id DESC").fetchall()]

    # Backfill payment_transactions for any historical orders missing a transaction row
    existing_order_txns = {t["order_number"] for t in txns if t.get("txn_type") == "payment"}
    for o in orders:
        if o["order_number"] not in existing_order_txns:
            tot = float(o.get("total_amount") or 0.0)
            gst = round(tot - (tot / 1.12), 2) if tot > 0 else 0.0
            record_order_transaction(conn, o["id"], o["order_number"], o["customer_name"], o.get("payment_method") or "upi", tot, gst)
    conn.commit()
    txns = [dict(r) for r in conn.execute("SELECT * FROM payment_transactions ORDER BY id DESC LIMIT 200").fetchall()]

    # Calculate Revenue, COGS, GST, Product-Wise Profit, and Monthly P&L
    total_gross_rev = 0.0
    monthly_gross_rev = 0.0
    total_gst_collected = 0.0
    monthly_gst_collected = 0.0
    total_cogs = 0.0
    monthly_cogs = 0.0
    product_profit_map = {}

    for o in orders:
        st = str(o.get("status") or "").lower()
        if st in ("cancelled", "canceled", "returned", "refunded"):
            continue
        o_mo = str(o.get("created_at") or "")[:7]
        tot = float(o.get("total_amount") or 0.0)
        try:
            items = json.loads(o.get("items_json") or "[]")
        except Exception:
            items = []

        order_gst = 0.0
        order_cogs = 0.0
        for it in items:
            pid = str(it.get("id") or "")
            pname = str(it.get("name") or pid or "Item")
            qty = int(it.get("qty") or 1)
            sell_price = float(it.get("price") or 0.0)
            p_meta = prod_map.get(pid) or {}
            cost_price = float(p_meta.get("cost_price") if p_meta.get("cost_price") is not None else round(sell_price * 0.55))
            gst_rate = float(p_meta.get("gst_rate") if p_meta.get("gst_rate") is not None else 12.0)

            line_rev = sell_price * qty
            line_base = line_rev / (1.0 + gst_rate / 100.0) if gst_rate > 0 else line_rev
            line_gst = line_rev - line_base
            line_cost = cost_price * qty
            line_profit = line_base - line_cost

            order_gst += line_gst
            order_cogs += line_cost

            pr = product_profit_map.setdefault(pid or pname, {
                "id": pid,
                "sku": p_meta.get("sku") or pid,
                "name": pname,
                "units_sold": 0,
                "selling_price": sell_price,
                "cost_price": cost_price,
                "gst_rate": gst_rate,
                "gross_revenue": 0.0,
                "gst_collected": 0.0,
                "total_cost": 0.0,
                "net_profit": 0.0,
            })
            pr["units_sold"] += qty
            pr["gross_revenue"] += line_rev
            pr["gst_collected"] += line_gst
            pr["total_cost"] += line_cost
            pr["net_profit"] += line_profit

        if order_gst == 0 and tot > 0:
            order_gst = tot - (tot / 1.12)
        total_gross_rev += tot
        total_gst_collected += order_gst
        total_cogs += order_cogs
        if o_mo == month:
            monthly_gross_rev += tot
            monthly_gst_collected += order_gst
            monthly_cogs += order_cogs

    product_profits = []
    for pr in product_profit_map.values():
        pr["gross_revenue"] = round(pr["gross_revenue"], 2)
        pr["gst_collected"] = round(pr["gst_collected"], 2)
        pr["total_cost"] = round(pr["total_cost"], 2)
        pr["net_profit"] = round(pr["net_profit"], 2)
        pr["margin_pct"] = round((pr["net_profit"] / max(1.0, pr["gross_revenue"])) * 100, 1)
        product_profits.append(pr)
    product_profits.sort(key=lambda x: x["net_profit"], reverse=True)

    total_expenses = round(sum(float(e.get("amount") or 0.0) for e in expenses), 2)
    monthly_expenses = round(sum(float(e.get("amount") or 0.0) for e in expenses if str(e.get("expense_date") or "")[:7] == month), 2)
    monthly_input_gst = round(sum(float(e.get("gst_amount") or 0.0) for e in expenses if str(e.get("expense_date") or "")[:7] == month), 2)
    total_refunds = round(sum(float(r.get("amount") or 0.0) for r in refunds if r.get("status") in ("approved", "processed")), 2)

    monthly_net_sales = round(monthly_gross_rev - monthly_gst_collected, 2)
    monthly_gross_profit = round(monthly_net_sales - monthly_cogs, 2)
    monthly_net_profit = round(monthly_gross_profit - monthly_expenses, 2)

    lifetime_net_sales = round(total_gross_rev - total_gst_collected, 2)
    lifetime_net_profit = round(lifetime_net_sales - total_cogs - total_expenses, 2)

    # 6-month P&L series
    yr_i, mo_i = map(int, month.split("-"))
    pnl_series = []
    for i in range(5, -1, -1):
        m = mo_i - i
        y = yr_i
        while m <= 0:
            m += 12
            y -= 1
        mk = f"{y:04d}-{m:02d}"
        m_rev = sum(float(o.get("total_amount") or 0.0) for o in orders if str(o.get("created_at") or "")[:7] == mk and str(o.get("status") or "").lower() not in ("cancelled", "canceled", "returned", "refunded"))
        m_gst = round(m_rev - (m_rev / 1.12), 2) if m_rev > 0 else 0.0
        m_exp = sum(float(e.get("amount") or 0.0) for e in expenses if str(e.get("expense_date") or "")[:7] == mk)
        m_cg = round((m_rev - m_gst) * 0.55, 2)
        m_np = round((m_rev - m_gst) - m_cg - m_exp, 2)
        pnl_series.append({
            "month": mk,
            "label": datetime.date(y, m, 1).strftime("%b %Y"),
            "revenue": round(m_rev, 2),
            "expenses": round(m_exp, 2),
            "cogs": m_cg,
            "gst": m_gst,
            "net_profit": m_np,
        })

    return {
        "ok": True,
        "selected_month": month,
        "summary": {
            "total_gross_revenue": round(total_gross_rev, 2),
            "monthly_gross_revenue": round(monthly_gross_rev, 2),
            "total_gst_collected": round(total_gst_collected, 2),
            "monthly_gst_collected": round(monthly_gst_collected, 2),
            "monthly_cgst": round(monthly_gst_collected / 2.0, 2),
            "monthly_sgst": round(monthly_gst_collected / 2.0, 2),
            "monthly_input_gst": monthly_input_gst,
            "net_gst_payable": round(max(0.0, monthly_gst_collected - monthly_input_gst), 2),
            "total_cogs": round(total_cogs, 2),
            "monthly_cogs": round(monthly_cogs, 2),
            "total_expenses": total_expenses,
            "monthly_expenses": monthly_expenses,
            "total_refunds": total_refunds,
            "monthly_gross_profit": monthly_gross_profit,
            "monthly_net_profit": monthly_net_profit,
            "lifetime_net_profit": lifetime_net_profit,
        },
        "transactions": txns,
        "expenses": expenses,
        "product_profits": product_profits,
        "pnl_series": pnl_series,
    }


def build_advanced_business_analytics(conn, prods, query_string=""):
    qs = urllib.parse.parse_qs(query_string or "")
    today = datetime.date.today()
    month = ((qs.get("month") or [today.strftime("%Y-%m")])[0] or today.strftime("%Y-%m"))[:7]
    year = ((qs.get("year") or [str(today.year)])[0] or str(today.year))[:4]

    orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
    customers = [dict(r) for r in conn.execute("SELECT * FROM customers ORDER BY id DESC").fetchall()]
    pv_rows = [dict(r) for r in conn.execute("SELECT visitor_id, created_at FROM analytics_events WHERE event_type='page_view'").fetchall()]
    acts = [dict(r) for r in conn.execute("SELECT product_id, product_name, event_type, created_at FROM customer_activity WHERE event_type='product_view'").fetchall()]

    valid_orders = [o for o in orders if str(o.get("status") or "").lower() not in ("cancelled", "canceled", "returned", "refunded")]
    total_visitors = len({r["visitor_id"] for r in pv_rows if r.get("visitor_id")})
    total_rev = round(sum(float(o.get("total_amount") or 0.0) for o in valid_orders), 2)
    aov = round(total_rev / len(valid_orders), 2) if valid_orders else 0.0
    conversion_rate = round((len(valid_orders) / total_visitors) * 100, 2) if total_visitors > 0 else 0.0

    # Repeat purchase rate
    buyer_order_counts = {}
    for o in valid_orders:
        key = o.get("customer_id") or (o.get("phone") or o.get("customer_name") or "").strip().lower()
        if key:
            buyer_order_counts[key] = buyer_order_counts.get(key, 0) + 1
    unique_buyers = len(buyer_order_counts)
    repeat_buyers = sum(1 for cnt in buyer_order_counts.values() if cnt >= 2)
    repeat_purchase_rate = round((repeat_buyers / unique_buyers) * 100, 1) if unique_buyers > 0 else 0.0

    # Customer acquisition
    acq_month = sum(1 for c in customers if str(c.get("created_at") or "")[:7] == month)
    acq_year = sum(1 for c in customers if str(c.get("created_at") or "")[:4] == year)

    # Product performance (views -> purchases -> conversion -> revenue -> profit)
    prod_map = {str(p.get("id")): p for p in prods}
    perf = {}
    for p in prods:
        pid = str(p.get("id"))
        perf[pid] = {
            "id": pid,
            "sku": p.get("sku") or pid,
            "name": p.get("name"),
            "category": p.get("category"),
            "stock": int(p.get("stock") or 0),
            "price": float(p.get("price") or 0),
            "cost_price": float(p.get("cost_price") or 0),
            "views": 0,
            "units_sold": 0,
            "revenue": 0.0,
            "profit": 0.0,
        }
    for a in acts:
        pid = str(a.get("product_id") or "")
        if pid in perf:
            perf[pid]["views"] += 1
    for o in valid_orders:
        try:
            items = json.loads(o.get("items_json") or "[]")
        except Exception:
            items = []
        for it in items:
            pid = str(it.get("id") or "")
            qty = int(it.get("qty") or 1)
            price = float(it.get("price") or 0)
            if pid in perf:
                perf[pid]["units_sold"] += qty
                perf[pid]["revenue"] += price * qty
                base = (price * qty) / (1.0 + float(prod_map[pid].get("gst_rate", 12)) / 100.0)
                perf[pid]["profit"] += base - (perf[pid]["cost_price"] * qty)

    product_performance = []
    for rec in perf.values():
        rec["revenue"] = round(rec["revenue"], 2)
        rec["profit"] = round(rec["profit"], 2)
        rec["conv_pct"] = round((rec["units_sold"] / rec["views"]) * 100, 1) if rec["views"] > 0 else 0.0
        product_performance.append(rec)
    product_performance.sort(key=lambda x: (x["revenue"], x["units_sold"], x["views"]), reverse=True)

    # Yearly monthly breakdown (Jan-Dec of selected year)
    yearly_months = []
    for m_num in range(1, 13):
        mk = f"{year}-{m_num:02d}"
        m_ords = [o for o in valid_orders if str(o.get("created_at") or "")[:7] == mk]
        m_rev = round(sum(float(o.get("total_amount") or 0.0) for o in m_ords), 2)
        m_acq = sum(1 for c in customers if str(c.get("created_at") or "")[:7] == mk)
        m_vis = len({r["visitor_id"] for r in pv_rows if str(r.get("created_at") or "")[:7] == mk})
        yearly_months.append({
            "month": mk,
            "label": datetime.date(int(year), m_num, 1).strftime("%b"),
            "revenue": m_rev,
            "orders": len(m_ords),
            "new_customers": m_acq,
            "visitors": m_vis,
            "aov": round(m_rev / len(m_ords), 2) if m_ords else 0.0,
        })

    return {
        "ok": True,
        "selected_month": month,
        "selected_year": year,
        "kpis": {
            "conversion_rate": conversion_rate,
            "average_order_value": aov,
            "customer_acquisition_month": acq_month,
            "customer_acquisition_year": acq_year,
            "repeat_purchase_rate": repeat_purchase_rate,
            "unique_buyers": unique_buyers,
            "repeat_buyers": repeat_buyers,
            "total_revenue": total_rev,
            "total_valid_orders": len(valid_orders),
        },
        "product_performance": product_performance[:25],
        "yearly_report": yearly_months,
    }


def render_gst_invoice_html(order_row, prods):
    prod_map = {str(p.get("id")): p for p in prods}
    try:
        items = json.loads(order_row.get("items_json") or "[]")
    except Exception:
        items = []

    rows_html = []
    subtotal_base = 0.0
    total_gst = 0.0
    for idx, it in enumerate(items, 1):
        pid = str(it.get("id") or "")
        pm = prod_map.get(pid) or {}
        sku = pm.get("sku") or pid
        qty = int(it.get("qty") or 1)
        price = float(it.get("price") or 0.0)
        gst_rate = float(pm.get("gst_rate") or 12.0)
        line_total = price * qty
        base = line_total / (1.0 + gst_rate / 100.0)
        gst = line_total - base
        subtotal_base += base
        total_gst += gst
        rows_html.append(f"""
          <tr>
            <td>{idx}</td>
            <td><strong>{html.escape(str(it.get('name') or 'Item'))}</strong><div style="font-size:11px;color:#64748b;">SKU: {html.escape(str(sku))} • Lens: {html.escape(str(it.get('lensType') or 'Standard'))}</div></td>
            <td>9004</td>
            <td style="text-align:center;">{qty}</td>
            <td style="text-align:right;">₹{base:.2f}</td>
            <td style="text-align:right;">{gst_rate:.0f}% (₹{gst:.2f})</td>
            <td style="text-align:right;"><strong>₹{line_total:.2f}</strong></td>
          </tr>
        """)

    disc = float(order_row.get("discount") or 0.0)
    grand = float(order_row.get("total_amount") or 0.0)
    return f"""<!DOCTYPE html>
<html>
<head>
  <title>GST Tax Invoice - {html.escape(str(order_row.get('order_number')))}</title>
  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; margin: 0; padding: 28px; background: #f8fafc; color: #0f172a; }}
    .inv-box {{ max-width: 820px; margin: 0 auto; background: #fff; padding: 32px; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 8px 24px rgba(0,0,0,0.06); }}
    .inv-head {{ display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #0B4635; padding-bottom: 18px; margin-bottom: 20px; }}
    table {{ width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 13px; }}
    th {{ background: #0B4635; color: #FAF4E4; padding: 10px 8px; text-align: left; }}
    td {{ padding: 10px 8px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }}
    .totals {{ width: 320px; margin-left: auto; font-size: 13.5px; }}
    .totals div {{ display: flex; justify-content: space-between; padding: 5px 0; }}
    .grand {{ border-top: 2px solid #0B4635; margin-top: 6px; padding-top: 8px !important; font-size: 16px; font-weight: 800; color: #0B4635; }}
    .print-bar {{ max-width: 820px; margin: 0 auto 14px; display: flex; justify-content: flex-end; gap: 10px; }}
    .btn {{ background: #0B4635; color: #F5B700; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; }}
    @media print {{ .print-bar {{ display: none; }} body {{ background: #fff; padding: 0; }} .inv-box {{ box-shadow: none; border: none; }} }}
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="btn" onclick="window.print()">🖨️ Download / Save as PDF</button>
  </div>
  <div class="inv-box">
    <div class="inv-head">
      <div>
        <h1 style="margin:0;color:#0B4635;font-size:22px;">AR Vision Eye Care &amp; Wonderlight</h1>
        <div style="font-size:12.5px;color:#475569;margin-top:4px;">GSTIN: 07AABCA1234F1Z5 • Connaught Place, New Delhi - 110001</div>
        <div style="font-size:12.5px;color:#475569;">support@arvisioneyecare.com • +91 11 4152 8800</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:18px;font-weight:800;color:#0B4635;">TAX INVOICE</div>
        <div style="font-size:13px;margin-top:4px;"><strong>Invoice #:</strong> INV-{html.escape(str(order_row.get('order_number')))}</div>
        <div style="font-size:13px;"><strong>Order #:</strong> {html.escape(str(order_row.get('order_number')))}</div>
        <div style="font-size:12.5px;color:#475569;"><strong>Date:</strong> {html.escape(str(order_row.get('created_at')))}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:13px;background:#FAF4E4;padding:14px 16px;border-radius:8px;">
      <div>
        <div style="font-weight:800;color:#0B4635;margin-bottom:4px;">BILL TO / SHIP TO:</div>
        <div><strong>{html.escape(str(order_row.get('customer_name') or 'Customer'))}</strong></div>
        <div>{html.escape(str(order_row.get('address') or 'Standard Delivery'))}</div>
        <div>{html.escape(str(order_row.get('city') or ''))} {html.escape(str(order_row.get('pincode') or ''))}</div>
        <div>Phone: {html.escape(str(order_row.get('phone') or '—'))}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:800;color:#0B4635;margin-bottom:4px;">PAYMENT &amp; SHIPPING:</div>
        <div>Method: <strong>{html.escape(str(order_row.get('payment_method') or 'UPI').upper())}</strong></div>
        <div>Status: <strong>{html.escape(str(order_row.get('status') or 'Confirmed'))}</strong></div>
        <div>Coupon: <strong>{html.escape(str(order_row.get('coupon_code') or 'None'))}</strong></div>
        <div>Tracking ID: <strong>{html.escape(str(order_row.get('tracking_id') or 'Pending Dispatch'))}</strong></div>
      </div>
    </div>

    <table>
      <thead>
        <tr><th>#</th><th>Description</th><th>HSN</th><th style="text-align:center;">Qty</th><th style="text-align:right;">Taxable Value</th><th style="text-align:right;">GST</th><th style="text-align:right;">Total</th></tr>
      </thead>
      <tbody>{''.join(rows_html) or '<tr><td colspan="7" style="text-align:center;">No line items</td></tr>'}</tbody>
    </table>

    <div class="totals">
      <div><span>Taxable Subtotal:</span><span>₹{subtotal_base:.2f}</span></div>
      <div><span>CGST (50%):</span><span>₹{total_gst/2:.2f}</span></div>
      <div><span>SGST (50%):</span><span>₹{total_gst/2:.2f}</span></div>
      <div><span>Coupon Discount:</span><span>-₹{disc:.2f}</span></div>
      <div class="grand"><span>Grand Total Paid:</span><span>₹{grand:.2f}</span></div>
    </div>
    <div style="margin-top:26px;padding-top:12px;border-top:1px dashed #cbd5e1;font-size:11.5px;color:#64748b;text-align:center;">
      This is a computer-generated GST tax invoice. Thank you for shopping with AR Vision Eye Care &amp; Wonderlight!
    </div>
  </div>
</body>
</html>"""


def export_erp_report(conn, prods, query_string=""):
    qs = urllib.parse.parse_qs(query_string or "")
    rtype = ((qs.get("type") or ["finance_pnl"])[0] or "finance_pnl").strip().lower()
    fmt = ((qs.get("format") or ["xls"])[0] or "xls").strip().lower()
    month = ((qs.get("month") or [datetime.date.today().strftime("%Y-%m")])[0])[:7]
    year = ((qs.get("year") or [str(datetime.date.today().year)])[0])[:4]

    headers = []
    rows = []
    title = f"ERP_Report_{rtype}_{month}"

    if rtype == "gst_tax":
        fin = build_finance_dashboard(conn, prods, query_string)
        s = fin["summary"]
        title = f"GST_Tax_Report_{month}"
        headers = ["Metric", "Month", "Amount (INR)"]
        rows = [
            ["Gross Sales Revenue (Incl. GST)", month, s["monthly_gross_revenue"]],
            ["Output GST Collected (Total)", month, s["monthly_gst_collected"]],
            ["Output CGST (50%)", month, s["monthly_cgst"]],
            ["Output SGST (50%)", month, s["monthly_sgst"]],
            ["Input GST Credit (Expenses)", month, s["monthly_input_gst"]],
            ["Net GST Payable", month, s["net_gst_payable"]],
        ]
    elif rtype == "product_profit":
        fin = build_finance_dashboard(conn, prods, query_string)
        title = f"Product_Profit_Report_{month}"
        headers = ["SKU", "Product Name", "Units Sold", "Selling Price", "Cost Price", "Gross Revenue", "GST Collected", "Total Cost", "Net Profit", "Margin %"]
        for p in fin["product_profits"]:
            rows.append([p["sku"], p["name"], p["units_sold"], p["selling_price"], p["cost_price"], p["gross_revenue"], p["gst_collected"], p["total_cost"], p["net_profit"], f"{p['margin_pct']}%"])
    elif rtype == "yearly_business":
        ba = build_advanced_business_analytics(conn, prods, query_string)
        title = f"Yearly_Business_Analytics_{year}"
        headers = ["Month", "Visitors", "New Customers", "Valid Orders", "Revenue (INR)", "Average Order Value (INR)"]
        for m in ba["yearly_report"]:
            rows.append([m["month"], m["visitors"], m["new_customers"], m["orders"], m["revenue"], m["aov"]])
    elif rtype == "stock_history":
        title = f"Stock_Adjustment_History_{month}"
        headers = ["Timestamp", "SKU", "Product", "Change Type", "Qty Delta", "Old Stock", "New Stock", "Reference", "Actor", "Notes"]
        for r in conn.execute("SELECT * FROM stock_history ORDER BY id DESC LIMIT 300").fetchall():
            rows.append([r["created_at"], r["sku"], r["product_name"], r["change_type"], r["qty_change"], r["old_stock"], r["new_stock"], r["reference_id"], r["actor"], r["notes"]])
    else:
        fin = build_finance_dashboard(conn, prods, query_string)
        title = f"Monthly_Profit_And_Loss_{month}"
        headers = ["Month", "Gross Revenue (INR)", "GST Collected (INR)", "COGS (INR)", "Operating Expenses (INR)", "Net Profit (INR)"]
        for m in fin["pnl_series"]:
            rows.append([m["label"], m["revenue"], m["gst"], m["cogs"], m["expenses"], m["net_profit"]])

    if fmt == "pdf":
        th = "".join(f"<th>{html.escape(str(h))}</th>" for h in headers)
        trs = "".join("<tr>" + "".join(f"<td>{html.escape(str(v if v is not None else ''))}</td>" for v in r) + "</tr>" for r in rows)
        pdf_html = f"""<!DOCTYPE html><html><head><title>{html.escape(title)}</title>
        <style>body{{font-family:Arial,sans-serif;padding:28px;color:#0f172a;}}h2{{color:#0B4635;}}table{{width:100%;border-collapse:collapse;margin-top:14px;font-size:13px;}}th{{background:#0B4635;color:#fff;padding:9px;text-align:left;}}td{{padding:8px;border-bottom:1px solid #cbd5e1;}}.bar{{margin-bottom:14px;text-align:right;}}button{{background:#0B4635;color:#F5B700;border:none;padding:9px 16px;border-radius:8px;font-weight:700;cursor:pointer;}}@media print{{.bar{{display:none;}}}}</style>
        </head><body><div class="bar"><button onclick="window.print()">🖨️ Save / Print PDF</button></div>
        <h2>{html.escape(title.replace('_', ' '))}</h2><div style="font-size:12px;color:#64748b;">Generated on {now_iso()}</div>
        <table><thead><tr>{th}</tr></thead><tbody>{trs or '<tr><td colspan="10">No data</td></tr>'}</tbody></table></body></html>"""
        return pdf_html.encode("utf-8"), "text/html; charset=utf-8", f"{title}.html"

    if fmt in ("xls", "excel"):
        th = "".join(f"<th style='background:#0B4635;color:#fff;padding:6px 10px;'>{html.escape(str(h))}</th>" for h in headers)
        trs = "".join("<tr>" + "".join(f"<td style='padding:5px 8px;border:1px solid #cbd5e1;'>{html.escape(str(v if v is not None else ''))}</td>" for v in r) + "</tr>" for r in rows)
        xls = f"<html><head></head><body><h3>{html.escape(title.replace('_', ' '))}</h3><table border='1' cellspacing='0'><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table></body></html>"
        return xls.encode("utf-8"), "application/vnd.ms-excel; charset=utf-8", f"{title}.xls"

    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(headers)
    w.writerows(rows)
    return buf.getvalue().encode("utf-8-sig"), "text/csv; charset=utf-8", f"{title}.csv"
