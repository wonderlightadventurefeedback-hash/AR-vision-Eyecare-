import io
import csv
import json
import html
import datetime
import urllib.parse
import enterprise_erp


def _month_bounds(month_str):
    today = datetime.date.today()
    if month_str and len(month_str) == 7 and "-" in month_str:
        try:
            yr, mo = map(int, month_str.split("-"))
            if 1 <= mo <= 12 and 2000 <= yr <= 2100:
                return f"{yr:04d}-{mo:02d}"
        except Exception:
            pass
    return today.strftime("%Y-%m")


def _recent_months(n=6, anchor_month=None):
    base_str = _month_bounds(anchor_month)
    yr, mo = map(int, base_str.split("-"))
    out = []
    for i in range(n - 1, -1, -1):
        m = mo - i
        y = yr
        while m <= 0:
            m += 12
            y -= 1
        d = datetime.date(y, m, 1)
        out.append({"month": f"{y:04d}-{m:02d}", "label": d.strftime("%b %Y")})
    return out


def _safe_items(items_json):
    try:
        arr = json.loads(items_json or "[]")
        return arr if isinstance(arr, list) else []
    except Exception:
        return []


def _match_order_customer_id(order_row, customers_by_id, customers_by_mobile, customers_by_name):
    cid = order_row.get("customer_id")
    if cid and cid in customers_by_id:
        return cid
    phone = str(order_row.get("phone") or "").strip()
    if phone and phone in customers_by_mobile:
        return customers_by_mobile[phone]
    cname = str(order_row.get("customer_name") or "").strip().lower()
    if cname and cname in customers_by_name:
        return customers_by_name[cname]
    return None


def _build_customer_indexes(customers):
    by_id = {}
    by_mobile = {}
    by_name = {}
    for c in customers:
        cid = c["id"]
        by_id[cid] = c
        mob = str(c.get("mobile") or "").strip()
        if mob:
            by_mobile[mob] = cid
        fn = str(c.get("full_name") or "").strip().lower()
        un = str(c.get("username") or "").strip().lower()
        if fn:
            by_name[fn] = cid
        if un:
            by_name[un] = cid
    return by_id, by_mobile, by_name


def _is_cancelled_or_returned(status):
    st = str(status or "").strip().lower()
    return st in ("cancelled", "canceled", "returned", "refunded")


def build_customer_intelligence(conn, query_string=""):
    qs = urllib.parse.parse_qs(query_string or "")
    selected_month = _month_bounds((qs.get("month") or [None])[0])
    start_date = ((qs.get("start_date") or [""])[0] or "").strip()
    end_date = ((qs.get("end_date") or [""])[0] or "").strip()

    today_dt = datetime.date.today()
    today_str = today_dt.strftime("%Y-%m-%d")
    week_start = (today_dt - datetime.timedelta(days=6)).strftime("%Y-%m-%d")
    month_start = (today_dt - datetime.timedelta(days=29)).strftime("%Y-%m-%d")

    customers = [dict(r) for r in conn.execute("SELECT * FROM customers ORDER BY id DESC").fetchall()]
    orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
    activities = [dict(r) for r in conn.execute("SELECT * FROM customer_activity ORDER BY id DESC").fetchall()]
    auth_logs = [dict(r) for r in conn.execute("SELECT * FROM customer_auth_logs ORDER BY id DESC LIMIT 150").fetchall()]
    pv_rows = [dict(r) for r in conn.execute("SELECT * FROM analytics_events WHERE event_type='page_view'").fetchall()]

    by_id, by_mobile, by_name = _build_customer_indexes(customers)

    # Link orders to customers and aggregate metrics
    cust_orders = {c["id"]: [] for c in customers}
    prod_purchased_global = {}  # pid/name -> {name, qty, revenue}
    total_orders_valid = 0
    total_lifetime_revenue = 0.0
    total_monthly_revenue = 0.0

    for o in orders:
        cid = _match_order_customer_id(o, by_id, by_mobile, by_name)
        o["_resolved_customer_id"] = cid
        if cid in cust_orders:
            cust_orders[cid].append(o)

        o_date = str(o.get("created_at") or "")[:10]
        o_month = o_date[:7]
        if start_date and o_date < start_date:
            continue
        if end_date and o_date > end_date:
            continue

        if not _is_cancelled_or_returned(o.get("status")):
            amt = float(o.get("total_amount") or 0.0)
            total_orders_valid += 1
            total_lifetime_revenue += amt
            if o_month == selected_month:
                total_monthly_revenue += amt
            for it in _safe_items(o.get("items_json")):
                pname = str(it.get("name") or it.get("id") or "Eyewear Item")
                qty = int(it.get("qty") or 1)
                price = float(it.get("price") or 0.0)
                rec = prod_purchased_global.setdefault(pname, {"name": pname, "qty": 0, "revenue": 0.0})
                rec["qty"] += qty
                rec["revenue"] += price * qty

    # Group customer_activity by customer_id + compute global product/category analytics
    cust_acts = {c["id"]: [] for c in customers}
    prod_views_global = {}  # name -> {name, views, viewers: set, dwell}
    cat_views_global = {}   # cat -> views
    total_product_views = 0

    for a in activities:
        cid = a.get("customer_id")
        if cid in cust_acts:
            cust_acts[cid].append(a)
        ev = a.get("event_type")
        a_date = str(a.get("created_at") or "")[:10]
        if start_date and a_date < start_date:
            continue
        if end_date and a_date > end_date:
            continue

        if ev == "product_view":
            total_product_views += 1
            pname = str(a.get("product_name") or a.get("product_id") or "Product")
            rec = prod_views_global.setdefault(pname, {"name": pname, "views": 0, "viewers": set(), "dwell": 0})
            rec["views"] += 1
            rec["viewers"].add(cid or a.get("visitor_id") or "anon")
        elif ev == "product_dwell":
            pname = str(a.get("product_name") or a.get("product_id") or "Product")
            rec = prod_views_global.setdefault(pname, {"name": pname, "views": 0, "viewers": set(), "dwell": 0})
            rec["dwell"] += int(a.get("duration_seconds") or 0)
        elif ev == "category_view" and a.get("category"):
            cat = str(a.get("category")).strip()
            cat_views_global[cat] = cat_views_global.get(cat, 0) + 1

    # Enrich each customer record with all required Section 1, 2, 3, 4 fields
    enriched_customers = []
    daily_active_ids = set()
    monthly_active_ids = set()
    returning_customers_cnt = 0
    new_customers_cnt = 0

    for c in customers:
        cid = c["id"]
        c_ords = cust_orders.get(cid, [])
        c_acts = cust_acts.get(cid, [])

        # Order aggregates
        valid_ords = [o for o in c_ords if not _is_cancelled_or_returned(o.get("status"))]
        cancelled_cnt = sum(1 for o in c_ords if str(o.get("status") or "").lower() in ("cancelled", "canceled"))
        returned_cnt = sum(1 for o in c_ords if str(o.get("status") or "").lower() in ("returned", "refunded"))
        completed_cnt = sum(1 for o in c_ords if str(o.get("status") or "").lower() in ("delivered", "completed"))

        total_spent = round(sum(float(o.get("total_amount") or 0.0) for o in valid_ords), 2)
        last_order_date = c_ords[0]["created_at"] if c_ords else ""

        m_ords = [o for o in valid_ords if str(o.get("created_at") or "")[:7] == selected_month]
        monthly_spent = round(sum(float(o.get("total_amount") or 0.0) for o in m_ords), 2)
        monthly_orders = len(m_ords)

        m_prod_qty = {}
        monthly_items_purchased = 0
        for o in m_ords:
            for it in _safe_items(o.get("items_json")):
                pname = str(it.get("name") or it.get("id") or "Product")
                q = int(it.get("qty") or 1)
                monthly_items_purchased += q
                m_prod_qty[pname] = m_prod_qty.get(pname, 0) + q
        most_purchased_month = max(m_prod_qty.items(), key=lambda x: x[1])[0] if m_prod_qty else "—"

        # Activity aggregates
        all_sessions = set()
        month_sessions = set()
        prod_views_all = {}
        prod_views_month = {}
        cat_counts = {}
        last_active = c.get("last_active_at") or c.get("last_login") or c.get("created_at") or ""

        for a in c_acts:
            ts = str(a.get("created_at") or "")
            if ts > last_active:
                last_active = ts
            d_str = ts[:10]
            m_str = ts[:7]
            if d_str == today_str:
                daily_active_ids.add(cid)
            if m_str == selected_month or d_str >= month_start:
                monthly_active_ids.add(cid)

            sess = a.get("session_id") or d_str
            if a.get("event_type") in ("page_view", "product_view", "category_view", "login"):
                all_sessions.add(sess)
                if m_str == selected_month:
                    month_sessions.add(sess)

            if a.get("event_type") == "product_view":
                pn = str(a.get("product_name") or a.get("product_id") or "Product")
                prod_views_all[pn] = prod_views_all.get(pn, 0) + 1
                if m_str == selected_month:
                    prod_views_month[pn] = prod_views_month.get(pn, 0) + 1
            elif a.get("event_type") == "category_view" and a.get("category"):
                cat = str(a.get("category"))
                cat_counts[cat] = cat_counts.get(cat, 0) + 1

        if str(last_active)[:10] == today_str:
            daily_active_ids.add(cid)
        if str(last_active)[:7] == selected_month or str(last_active)[:10] >= month_start:
            monthly_active_ids.add(cid)

        most_viewed_month = max(prod_views_month.items(), key=lambda x: x[1])[0] if prod_views_month else (
            max(prod_views_all.items(), key=lambda x: x[1])[0] if prod_views_all else "—"
        )
        top_cat = max(cat_counts.items(), key=lambda x: x[1])[0] if cat_counts else "—"

        login_cnt = int(c.get("login_count") or 1)
        if login_cnt > 1 or len(valid_ords) > 1 or len(all_sessions) > 1:
            returning_customers_cnt += 1
        else:
            new_customers_cnt += 1

        rec_obj = {
            "id": cid,
            "customer_code": f"CUST-{cid:04d}",
            "username": c.get("username") or "",
            "full_name": c.get("full_name") or "",
            "email": c.get("email") or "",
            "mobile": c.get("mobile") or "",
            "status": c.get("status") or "active",
            "created_at": c.get("created_at") or "",
            "last_login": c.get("last_login") or c.get("created_at") or "",
            "last_active_at": last_active,
            "login_count": login_cnt,
            "whatsapp_optin": int(c.get("whatsapp_optin") or 0),
            "privacy_consent": int(c.get("privacy_consent") if c.get("privacy_consent") is not None else 1),
            "total_orders": len(c_ords),
            "valid_orders": len(valid_ords),
            "cancelled_orders": cancelled_cnt,
            "returned_orders": returned_cnt,
            "completed_orders": completed_cnt,
            "total_spent": total_spent,
            "monthly_spent": monthly_spent,
            "last_order_date": last_order_date,
            "total_visits": max(len(all_sessions), login_cnt if c_acts else 0),
            "monthly_visits": len(month_sessions),
            "product_views_count": sum(prod_views_all.values()),
            "monthly_product_views": sum(prod_views_month.values()),
            "monthly_orders": monthly_orders,
            "monthly_items_purchased": monthly_items_purchased,
            "most_viewed_product": most_viewed_month,
            "most_purchased_product": most_purchased_month,
            "top_category": top_cat,
        }
        rec_obj["segment"] = enterprise_erp.compute_customer_segment(rec_obj)
        enriched_customers.append(rec_obj)

    # Website visits from analytics_events
    all_pv_sessions = set()
    for pv in pv_rows:
        p_date = str(pv.get("created_at") or "")[:10]
        if start_date and p_date < start_date:
            continue
        if end_date and p_date > end_date:
            continue
        vid = pv.get("visitor_id") or "anon"
        sess_key = f"{vid}_{p_date}"
        try:
            m = json.loads(pv.get("meta_json") or "{}")
            if m.get("session_id"):
                sess_key = str(m["session_id"])
        except Exception:
            pass
        all_pv_sessions.add(sess_key)

    avg_order_value = round(total_lifetime_revenue / total_orders_valid, 2) if total_orders_valid > 0 else 0.0

    # Top charts lists
    top_viewed_products = sorted(
        [{"name": v["name"], "views": v["views"], "unique_viewers": len(v["viewers"]), "dwell_seconds": v["dwell"]}
         for v in prod_views_global.values()],
        key=lambda x: x["views"],
        reverse=True,
    )[:8]

    top_purchased_products = sorted(
        [{"name": v["name"], "qty": v["qty"], "revenue": round(v["revenue"], 2)}
         for v in prod_purchased_global.values()],
        key=lambda x: (x["qty"], x["revenue"]),
        reverse=True,
    )[:8]

    highest_spending_customers = sorted(
        [c for c in enriched_customers if c["total_spent"] > 0 or c["total_orders"] > 0],
        key=lambda x: (x["total_spent"], x["total_orders"]),
        reverse=True,
    )[:8]

    top_categories = sorted(
        [{"category": k, "views": v} for k, v in cat_views_global.items()],
        key=lambda x: x["views"],
        reverse=True,
    )[:8]

    # 6-month visual trend
    monthly_trend = []
    for m_info in _recent_months(6, selected_month):
        mk = m_info["month"]
        m_rev = round(sum(
            float(o.get("total_amount") or 0.0)
            for o in orders
            if str(o.get("created_at") or "")[:7] == mk and not _is_cancelled_or_returned(o.get("status"))
        ), 2)
        m_ord_cnt = sum(1 for o in orders if str(o.get("created_at") or "")[:7] == mk)
        m_regs = sum(1 for c in customers if str(c.get("created_at") or "")[:7] == mk)
        m_vis = sum(1 for pv in pv_rows if str(pv.get("created_at") or "")[:7] == mk)
        monthly_trend.append({
            "month": mk,
            "label": m_info["label"],
            "revenue": m_rev,
            "orders": m_ord_cnt,
            "registrations": m_regs,
            "page_views": m_vis,
        })

    # Available months for dropdown selector (last 12 months + any DB month)
    avail_months_set = {m["month"] for m in _recent_months(12, today_dt.strftime("%Y-%m"))}
    for o in orders:
        if len(str(o.get("created_at") or "")) >= 7:
            avail_months_set.add(str(o["created_at"])[:7])
    for c in customers:
        if len(str(c.get("created_at") or "")) >= 7:
            avail_months_set.add(str(c["created_at"])[:7])
    avail_months_set.add(selected_month)
    available_months = sorted(avail_months_set, reverse=True)

    # Section 5: Login & Registration Management summary
    daily_regs = sum(1 for c in customers if str(c.get("created_at") or "")[:10] == today_str)
    weekly_regs = sum(1 for c in customers if str(c.get("created_at") or "")[:10] >= week_start)
    monthly_regs = sum(1 for c in customers if str(c.get("created_at") or "")[:10] >= month_start)
    total_login_count = sum(int(c.get("login_count") or 0) for c in customers)
    active_users = sum(1 for c in customers if (c.get("status") or "active") == "active")
    inactive_users = sum(1 for c in customers if (c.get("status") or "") == "inactive")
    suspended_users = sum(1 for c in customers if (c.get("status") or "") == "suspended")

    return {
        "ok": True,
        "selected_month": selected_month,
        "available_months": available_months,
        "customers": enriched_customers,
        "visual_analytics": {
            "total_registered_customers": len(customers),
            "daily_active_users": len(daily_active_ids),
            "monthly_active_users": len(monthly_active_ids),
            "total_website_visits": len(all_pv_sessions),
            "total_product_views": total_product_views,
            "total_orders": len(orders),
            "total_monthly_revenue": round(total_monthly_revenue, 2),
            "total_lifetime_revenue": round(total_lifetime_revenue, 2),
            "average_order_value": avg_order_value,
            "new_customers": new_customers_cnt,
            "returning_customers": returning_customers_cnt,
            "top_viewed_products": top_viewed_products,
            "top_purchased_products": top_purchased_products,
            "highest_spending_customers": highest_spending_customers,
            "top_categories": top_categories,
            "monthly_trend": monthly_trend,
            "segment_counts": {
                seg: sum(1 for x in enriched_customers if x.get("segment") == seg)
                for seg in ("VIP High-Value", "Repeat Buyer", "Active Buyer", "Window Shopper", "New Customer", "At-Risk / Inactive")
            },
        },
        "auth_analytics": {
            "total_registered": len(customers),
            "daily_registrations": daily_regs,
            "weekly_registrations": weekly_regs,
            "monthly_registrations": monthly_regs,
            "total_login_count": total_login_count,
            "active_users": active_users,
            "inactive_users": inactive_users,
            "suspended_users": suspended_users,
            "recently_registered": enriched_customers[:10],
            "auth_logs": auth_logs,
        },
    }


def build_customer_profile(conn, customer_id, month_str=None):
    selected_month = _month_bounds(month_str)
    row = conn.execute("SELECT * FROM customers WHERE id=?", (customer_id,)).fetchone()
    if not row:
        return None
    cust = dict(row)
    cid = cust["id"]
    cust["customer_code"] = f"CUST-{cid:04d}"

    # Match all orders belonging to this customer
    all_orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
    by_id, by_mobile, by_name = _build_customer_indexes([cust])
    c_orders = []
    for o in all_orders:
        if _match_order_customer_id(o, by_id, by_mobile, by_name) == cid:
            o["items"] = _safe_items(o.get("items_json"))
            c_orders.append(o)

    c_acts = [dict(r) for r in conn.execute(
        "SELECT * FROM customer_activity WHERE customer_id=? OR LOWER(username)=LOWER(?) ORDER BY id DESC",
        (cid, cust.get("username") or "")
    ).fetchall()]
    c_auth_logs = [dict(r) for r in conn.execute(
        "SELECT * FROM customer_auth_logs WHERE customer_id=? OR LOWER(username)=LOWER(?) ORDER BY id DESC LIMIT 100",
        (cid, cust.get("username") or "")
    ).fetchall()]

    # Order metrics
    valid_orders = [o for o in c_orders if not _is_cancelled_or_returned(o.get("status"))]
    cancelled_orders = [o for o in c_orders if str(o.get("status") or "").lower() in ("cancelled", "canceled")]
    returned_orders = [o for o in c_orders if str(o.get("status") or "").lower() in ("returned", "refunded")]
    lifetime_spending = round(sum(float(o.get("total_amount") or 0.0) for o in valid_orders), 2)

    m_orders = [o for o in valid_orders if str(o.get("created_at") or "")[:7] == selected_month]
    monthly_spending = round(sum(float(o.get("total_amount") or 0.0) for o in m_orders), 2)
    monthly_qty = 0
    m_prod_purchased = {}
    all_prod_purchased = {}

    for o in valid_orders:
        o_mo = str(o.get("created_at") or "")[:7]
        for it in o["items"]:
            pn = str(it.get("name") or it.get("id") or "Product")
            q = int(it.get("qty") or 1)
            all_prod_purchased[pn] = all_prod_purchased.get(pn, 0) + q
            if o_mo == selected_month:
                monthly_qty += q
                m_prod_purchased[pn] = m_prod_purchased.get(pn, 0) + q

    # Browsing / activity metrics
    all_sessions = set()
    month_sessions = set()
    prod_map = {}       # name -> {product_id, name, views, dwell_seconds, last_viewed}
    month_prod_views = {}
    cat_map = {}        # category -> views
    page_map = {}       # path -> {page_path, visits, dwell_seconds}
    last_active = cust.get("last_active_at") or cust.get("last_login") or cust.get("created_at") or ""

    for a in c_acts:
        ts = str(a.get("created_at") or "")
        if ts > last_active:
            last_active = ts
        mo = ts[:7]
        ev = a.get("event_type")
        sess = a.get("session_id") or ts[:10]

        if ev in ("page_view", "product_view", "category_view", "login"):
            all_sessions.add(sess)
            if mo == selected_month:
                month_sessions.add(sess)

        if ev == "page_view":
            pp = str(a.get("page_path") or "/")
            pr = page_map.setdefault(pp, {"page_path": pp, "visits": 0, "dwell_seconds": 0})
            pr["visits"] += 1
        elif ev == "page_dwell":
            pp = str(a.get("page_path") or "/")
            pr = page_map.setdefault(pp, {"page_path": pp, "visits": 0, "dwell_seconds": 0})
            pr["dwell_seconds"] += int(a.get("duration_seconds") or 0)
        elif ev == "product_view":
            pn = str(a.get("product_name") or a.get("product_id") or "Product")
            pr = prod_map.setdefault(pn, {
                "product_id": a.get("product_id") or "",
                "name": pn,
                "category": a.get("category") or "",
                "views": 0,
                "dwell_seconds": 0,
                "last_viewed": ts,
            })
            pr["views"] += 1
            if ts > pr["last_viewed"]:
                pr["last_viewed"] = ts
            if mo == selected_month:
                month_prod_views[pn] = month_prod_views.get(pn, 0) + 1
        elif ev == "product_dwell":
            pn = str(a.get("product_name") or a.get("product_id") or "Product")
            pr = prod_map.setdefault(pn, {
                "product_id": a.get("product_id") or "",
                "name": pn,
                "category": a.get("category") or "",
                "views": 0,
                "dwell_seconds": 0,
                "last_viewed": ts,
            })
            pr["dwell_seconds"] += int(a.get("duration_seconds") or 0)
        elif ev == "category_view" and a.get("category"):
            cat = str(a.get("category"))
            cat_map[cat] = cat_map.get(cat, 0) + 1

    most_viewed_products = sorted(prod_map.values(), key=lambda x: (x["views"], x["dwell_seconds"]), reverse=True)[:12]
    total_cat_views = max(1, sum(cat_map.values()))
    category_preferences = sorted(
        [{"category": k, "views": v, "share_pct": round((v / total_cat_views) * 100, 1)} for k, v in cat_map.items()],
        key=lambda x: x["views"],
        reverse=True,
    )
    top_pages = sorted(page_map.values(), key=lambda x: (x["visits"], x["dwell_seconds"]), reverse=True)[:10]

    monthly_analytics = {
        "month": selected_month,
        "website_visits": len(month_sessions),
        "product_views": sum(month_prod_views.values()),
        "orders_placed": len(m_orders),
        "products_purchased": monthly_qty,
        "total_spending": monthly_spending,
        "most_viewed_product": max(month_prod_views.items(), key=lambda x: x[1])[0] if month_prod_views else "—",
        "most_purchased_product": max(m_prod_purchased.items(), key=lambda x: x[1])[0] if m_prod_purchased else "—",
        "last_active": last_active,
    }

    # 6-month individual spending & visits trend
    monthly_spending_series = []
    for m_info in _recent_months(6, selected_month):
        mk = m_info["month"]
        m_sp = round(sum(float(o.get("total_amount") or 0.0) for o in valid_orders if str(o.get("created_at") or "")[:7] == mk), 2)
        m_oc = sum(1 for o in valid_orders if str(o.get("created_at") or "")[:7] == mk)
        m_vs = len({a.get("session_id") or str(a.get("created_at") or "")[:10] for a in c_acts if str(a.get("created_at") or "")[:7] == mk})
        monthly_spending_series.append({
            "month": mk,
            "label": m_info["label"],
            "spending": m_sp,
            "orders": m_oc,
            "visits": m_vs,
        })

    # Unified chronological timeline (latest 60 events)
    timeline = []
    for al in c_auth_logs[:30]:
        act = str(al.get("action") or "login").upper()
        timeline.append({
            "timestamp": al.get("created_at") or "",
            "type": act.lower(),
            "icon": "🎉" if act == "SIGNUP" else ("🚪" if act == "LOGOUT" else "🔑"),
            "title": f"Account {act.title()}",
            "detail": f"IP: {al.get('ip_address') or '127.0.0.1'} • {str(al.get('user_agent') or 'Web Browser')[:60]}",
        })
    for o in c_orders[:30]:
        timeline.append({
            "timestamp": o.get("created_at") or "",
            "type": "order",
            "icon": "🛒",
            "title": f"Order {o.get('order_number')} ({o.get('status')})",
            "detail": f"₹{int(float(o.get('total_amount') or 0))} • {len(o['items'])} item(s) via {str(o.get('payment_method') or 'UPI').upper()}",
        })
    for a in c_acts[:40]:
        ev = a.get("event_type")
        if ev in ("login", "logout", "signup", "order_placed"):
            continue
        if ev == "product_view":
            timeline.append({
                "timestamp": a.get("created_at") or "",
                "type": "product_view",
                "icon": "👓",
                "title": f"Viewed Product: {a.get('product_name') or a.get('product_id')}",
                "detail": f"Category: {a.get('category') or 'Eyewear'} • Page: {a.get('page_path')}",
            })
        elif ev == "product_dwell":
            timeline.append({
                "timestamp": a.get("created_at") or "",
                "type": "dwell",
                "icon": "⏱️",
                "title": f"Spent {a.get('duration_seconds', 0)}s viewing {a.get('product_name') or 'Product'}",
                "detail": f"Page: {a.get('page_path')}",
            })
        elif ev == "category_view":
            timeline.append({
                "timestamp": a.get("created_at") or "",
                "type": "category_view",
                "icon": "📂",
                "title": f"Browsed Category: {a.get('category')}",
                "detail": f"Page: {a.get('page_path')}",
            })
        elif ev == "page_view":
            timeline.append({
                "timestamp": a.get("created_at") or "",
                "type": "page_view",
                "icon": "🌐",
                "title": f"Visited {a.get('page_path')}",
                "detail": f"Session: {a.get('session_id') or '-'}",
            })
    timeline.sort(key=lambda x: x["timestamp"], reverse=True)

    return {
        "ok": True,
        "selected_month": selected_month,
        "customer": cust,
        "visit_stats": {
            "total_visits": max(len(all_sessions), int(cust.get("login_count") or 0)),
            "monthly_visits": len(month_sessions),
            "total_product_views": sum(p["views"] for p in prod_map.values()),
            "total_dwell_seconds": sum(p["dwell_seconds"] for p in prod_map.values()),
            "last_active": last_active,
        },
        "order_summary": {
            "total_orders": len(c_orders),
            "completed_orders": sum(1 for o in c_orders if str(o.get("status") or "").lower() in ("delivered", "completed")),
            "cancelled_orders": len(cancelled_orders),
            "returned_orders": len(returned_orders),
            "lifetime_spending": lifetime_spending,
            "monthly_spending": monthly_spending,
            "last_order_date": c_orders[0]["created_at"] if c_orders else "—",
        },
        "monthly_analytics": monthly_analytics,
        "monthly_spending_series": monthly_spending_series,
        "most_viewed_products": most_viewed_products,
        "category_preferences": category_preferences,
        "top_pages": top_pages,
        "browsing_history": c_acts[:80],
        "orders": c_orders,
        "login_history": c_auth_logs,
        "timeline": timeline[:60],
    }


def generate_customer_report(conn, query_string=""):
    qs = urllib.parse.parse_qs(query_string or "")
    report_type = ((qs.get("type") or ["customers"])[0] or "customers").strip().lower()
    fmt = ((qs.get("format") or ["csv"])[0] or "csv").strip().lower()
    month = _month_bounds((qs.get("month") or [None])[0])
    start_date = ((qs.get("start_date") or [""])[0] or "").strip()
    end_date = ((qs.get("end_date") or [""])[0] or "").strip()
    cust_id_raw = ((qs.get("customer_id") or [""])[0] or "").strip()

    intel = build_customer_intelligence(conn, query_string)
    customers = intel["customers"]

    headers = []
    rows = []
    title = f"Wonderlight_Customer_Report_{month}"

    if report_type == "monthly_activity":
        title = f"Monthly_Customer_Activity_{month}"
        headers = [
            "Customer ID", "Full Name", "Email", "Mobile", "Month",
            "Website Visits", "Product Views", "Orders Placed", "Products Purchased",
            "Monthly Spending (INR)", "Most Viewed Product", "Most Purchased Product", "Last Active"
        ]
        for c in customers:
            rows.append([
                c["customer_code"], c["full_name"], c["email"], c["mobile"], month,
                c["monthly_visits"], c["monthly_product_views"], c["monthly_orders"], c["monthly_items_purchased"],
                c["monthly_spent"], c["most_viewed_product"], c["most_purchased_product"], c["last_active_at"]
            ])
    elif report_type == "purchases":
        title = f"Customer_Purchase_Report_{month}"
        headers = [
            "Order Number", "Order Date", "Customer Name", "Mobile", "City",
            "Items Ordered", "Total Quantity", "Order Value (INR)", "Payment", "Status"
        ]
        all_orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
        for o in all_orders:
            od = str(o.get("created_at") or "")[:10]
            if start_date and od < start_date:
                continue
            if end_date and od > end_date:
                continue
            if not start_date and not end_date and month and od[:7] != month:
                continue
            items = _safe_items(o.get("items_json"))
            items_txt = "; ".join(f"{it.get('name', 'Item')} x{it.get('qty', 1)}" for it in items)
            tot_qty = sum(int(it.get("qty") or 1) for it in items)
            rows.append([
                o.get("order_number"), o.get("created_at"), o.get("customer_name"), o.get("phone"),
                o.get("city"), items_txt, tot_qty, o.get("total_amount"), o.get("payment_method"), o.get("status")
            ])
    elif report_type == "spending" and cust_id_raw.isdigit():
        prof = build_customer_profile(conn, int(cust_id_raw), month)
        cname = prof["customer"]["full_name"] if prof else f"Customer_{cust_id_raw}"
        title = f"Individual_Spending_{cname.replace(' ', '_')}_{month}"
        headers = [
            "Customer ID", "Full Name", "Order Number", "Order Date", "Products Ordered",
            "Quantity", "Order Value (INR)", "Status"
        ]
        if prof:
            for o in prof["orders"]:
                items_txt = "; ".join(f"{it.get('name', 'Item')} x{it.get('qty', 1)}" for it in o.get("items", []))
                tot_qty = sum(int(it.get("qty") or 1) for it in o.get("items", []))
                rows.append([
                    prof["customer"]["customer_code"], prof["customer"]["full_name"],
                    o.get("order_number"), o.get("created_at"), items_txt, tot_qty,
                    o.get("total_amount"), o.get("status")
                ])
            if not rows:
                rows.append([
                    prof["customer"]["customer_code"], prof["customer"]["full_name"],
                    "—", "—", "No orders placed yet", 0, 0, prof["customer"].get("status", "active")
                ])
    else:
        title = f"Customer_Database_All_Users_{datetime.date.today().strftime('%Y-%m-%d')}"
        headers = [
            "Customer ID", "Full Name", "Username", "Email Address", "Mobile Number",
            "Registration Date", "Last Login Date", "Account Status", "Total Orders",
            "Total Amount Spent (INR)", "Last Order Date", "Total Visits", "Top Category"
        ]
        for c in customers:
            rd = str(c.get("created_at") or "")[:10]
            if start_date and rd < start_date:
                continue
            if end_date and rd > end_date:
                continue
            rows.append([
                c["customer_code"], c["full_name"], c["username"], c["email"], c["mobile"],
                c["created_at"], c["last_login"], c["status"], c["total_orders"],
                c["total_spent"], c["last_order_date"] or "—", c["total_visits"], c["top_category"]
            ])

    if fmt in ("xls", "excel"):
        # Clean Excel-compatible HTML spreadsheet (.xls opens natively in Microsoft Excel & LibreOffice)
        th = "".join(f"<th style='background:#0B4635;color:#ffffff;padding:6px 10px;border:1px solid #cbd5e1;'>{html.escape(str(h))}</th>" for h in headers)
        tr_list = []
        for r in rows:
            tds = "".join(f"<td style='padding:5px 8px;border:1px solid #e2e8f0;'>{html.escape(str(val if val is not None else ''))}</td>" for val in r)
            tr_list.append(f"<tr>{tds}</tr>")
        xls_html = (
            "<html><head><meta charset='utf-8'></head><body>"
            f"<h3>{html.escape(title.replace('_', ' '))}</h3>"
            f"<table border='1' cellspacing='0'><thead><tr>{th}</tr></thead><tbody>{''.join(tr_list)}</tbody></table>"
            "</body></html>"
        )
        return xls_html.encode("utf-8"), "application/vnd.ms-excel; charset=utf-8", f"{title}.xls"

    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(headers)
    writer.writerows(rows)
    return buf.getvalue().encode("utf-8-sig"), "text/csv; charset=utf-8", f"{title}.csv"
