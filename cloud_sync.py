"""
Zero-dependency Upstash Redis / Vercel KV REST synchronization helper.
When KV_REST_API_URL + KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN)
are configured in the environment, orders are mirrored across all Vercel serverless instances
so every customer order is immediately visible in the Admin Portal regardless of which container handles it.
"""
import json
import os
import urllib.request


def _kv_creds():
    url = (os.environ.get("KV_REST_API_URL") or os.environ.get("UPSTASH_REDIS_REST_URL") or "").strip().rstrip("/")
    tok = (os.environ.get("KV_REST_API_TOKEN") or os.environ.get("UPSTASH_REDIS_REST_TOKEN") or "").strip()
    if url and tok:
        return url, tok
    # Auto-detect any Vercel Marketplace prefixed *_REST_API_URL / *_REST_API_TOKEN
    for k, v in os.environ.items():
        if k.endswith("_REST_API_URL") and v:
            prefix = k[: -len("_REST_API_URL")]
            t = (os.environ.get(prefix + "_REST_API_TOKEN") or "").strip()
            if t:
                return v.strip().rstrip("/"), t
    # Derive Upstash REST endpoint from REDIS_URL / KV_URL if using upstash.io
    for rk in ("UPSTASH_REDIS_URL", "KV_URL", "REDIS_URL"):
        rurl = (os.environ.get(rk) or "").strip()
        if "upstash.io" in rurl and "@" in rurl and "://" in rurl:
            try:
                auth_part, host_part = rurl.split("://", 1)[1].split("@", 1)
                pw = auth_part.split(":", 1)[1] if ":" in auth_part else auth_part
                host = host_part.split(":", 1)[0].split("/", 1)[0]
                if host and pw:
                    return f"https://{host}", pw
            except Exception:
                pass
    return "", ""


def _sb_creds():
    url = (os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL") or "https://utmmkjicpkhsufzmfrjv.supabase.co").strip().rstrip("/")
    key = (
        os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
        or os.environ.get("SUPABASE_SECRET_KEY")
        or os.environ.get("SUPABASE_KEY")
        or ""
    ).strip()
    if not url or not key:
        return "", ""
    return url, key


def _sb_req(path, method="GET", payload=None, extra_headers=None):
    url, key = _sb_creds()
    if not url or not key:
        return None
    headers = {
        "apikey": key,
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
    }
    if extra_headers:
        headers.update(extra_headers)
    req = urllib.request.Request(
        f"{url}/rest/v1/{path.lstrip('/')}",
        data=json.dumps(payload, default=str).encode("utf-8") if payload is not None else None,
        headers=headers,
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            raw = resp.read().decode("utf-8")
            return json.loads(raw) if raw.strip() else []
    except Exception:
        return None


def is_configured():
    url, tok = _kv_creds()
    sb_u, sb_k = _sb_creds()
    return bool((url and tok) or (sb_u and sb_k))


def _kv_cmd(args):
    url, tok = _kv_creds()
    if not url or not tok:
        return None
    req = urllib.request.Request(
        url,
        data=json.dumps(args).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {tok}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=4) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception:
        return None


def sync_order_upsert(order_dict):
    if not isinstance(order_dict, dict):
        return False
    ord_num = str(order_dict.get("order_number") or "").strip()
    if not ord_num:
        return False
    ok = False
    kv_u, kv_t = _kv_creds()
    if kv_u and kv_t:
        res = _kv_cmd(["HSET", "arv:orders", ord_num, json.dumps(order_dict, default=str)])
        ok = bool(res and "result" in res)
    sb_u, sb_k = _sb_creds()
    if sb_u and sb_k:
        sb_payload = {
            "order_number": ord_num,
            "customer_id": order_dict.get("customer_id"),
            "customer_email": order_dict.get("customer_email") or "",
            "customer_name": order_dict.get("customer_name") or "Customer",
            "phone": order_dict.get("phone") or "",
            "whatsapp_number": order_dict.get("whatsapp_number") or order_dict.get("phone") or "",
            "address": order_dict.get("address") or "",
            "city": order_dict.get("city") or "",
            "pincode": order_dict.get("pincode") or "",
            "payment_method": order_dict.get("payment_method") or "upi",
            "payment_status": order_dict.get("payment_status") or "Pending",
            "payment_reference": order_dict.get("payment_reference") or "",
            "order_notes": order_dict.get("order_notes") or "",
            "coupon_code": order_dict.get("coupon_code") or "",
            "subtotal": float(order_dict.get("subtotal") or 0),
            "discount": float(order_dict.get("discount") or 0),
            "total_amount": float(order_dict.get("total_amount") or 0),
            "tax_amount": float(order_dict.get("tax_amount") or 0),
            "idempotency_key": order_dict.get("idempotency_key") or ord_num,
            "items_json": order_dict.get("items_json") or json.dumps(order_dict.get("items") or []),
            "status": order_dict.get("status") or "Pending",
            "created_at": order_dict.get("created_at") or "",
            "updated_at": order_dict.get("updated_at") or order_dict.get("created_at") or "",
        }
        sb_res = _sb_req(
            "orders?on_conflict=order_number",
            method="POST",
            payload=sb_payload,
            extra_headers={"Prefer": "resolution=merge-duplicates,return=minimal"},
        )
        if sb_res is not None:
            ok = True
    return ok


def sync_order_delete(order_number):
    if not order_number:
        return False
    ok = False
    kv_u, kv_t = _kv_creds()
    if kv_u and kv_t:
        res = _kv_cmd(["HDEL", "arv:orders", str(order_number)])
        ok = bool(res and "result" in res)
    sb_u, sb_k = _sb_creds()
    if sb_u and sb_k:
        import urllib.parse
        sb_res = _sb_req(f"orders?order_number=eq.{urllib.parse.quote(str(order_number))}", method="DELETE")
        if sb_res is not None:
            ok = True
    return ok


def _merge_remote_orders(conn, remote_list):
    pulled = 0
    for o in remote_list:
        try:
            ord_num = str(o.get("order_number") or "").strip()
            if not ord_num:
                continue
            existing = conn.execute("SELECT id, updated_at, status FROM orders WHERE order_number=?", (ord_num,)).fetchone()
            if not existing:
                conn.execute(
                    """INSERT OR IGNORE INTO orders (
                        order_number, customer_id, customer_email, customer_name, phone, whatsapp_number,
                        address, city, pincode, payment_method, payment_status, payment_reference, order_notes,
                        coupon_code, subtotal, discount, total_amount, tax_amount, idempotency_key, items_json,
                        status, created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                    (
                        ord_num,
                        o.get("customer_id"),
                        o.get("customer_email") or "",
                        o.get("customer_name") or "Customer",
                        o.get("phone") or "",
                        o.get("whatsapp_number") or o.get("phone") or "",
                        o.get("address") or "",
                        o.get("city") or "",
                        o.get("pincode") or "",
                        o.get("payment_method") or "upi",
                        o.get("payment_status") or "Pending",
                        o.get("payment_reference") or "",
                        o.get("order_notes") or "",
                        o.get("coupon_code") or "",
                        float(o.get("subtotal") or 0),
                        float(o.get("discount") or 0),
                        float(o.get("total_amount") or 0),
                        float(o.get("tax_amount") or 0),
                        o.get("idempotency_key") or ord_num,
                        o.get("items_json") or json.dumps(o.get("items") or []),
                        o.get("status") or "Pending",
                        o.get("created_at") or "",
                        o.get("updated_at") or o.get("created_at") or "",
                    ),
                )
                pulled += 1
            else:
                rem_upd = str(o.get("updated_at") or "")
                loc_upd = str(existing["updated_at"] or "")
                if rem_upd > loc_upd:
                    conn.execute(
                        "UPDATE orders SET status=?, payment_status=?, updated_at=? WHERE order_number=?",
                        (o.get("status") or existing["status"], o.get("payment_status") or "Pending", rem_upd, ord_num),
                    )
        except Exception:
            continue
    if pulled:
        conn.commit()
    return pulled


def sync_orders_pull_into_db(conn):
    """Pull orders from Supabase and/or Upstash/Vercel KV into local SQLite if configured."""
    if not is_configured():
        return 0
    remote_orders = []
    sb_u, sb_k = _sb_creds()
    if sb_u and sb_k:
        sb_rows = _sb_req("orders?select=*&order=created_at.desc&limit=200", method="GET")
        if isinstance(sb_rows, list):
            remote_orders.extend(sb_rows)
    kv_u, kv_t = _kv_creds()
    if kv_u and kv_t:
        res = _kv_cmd(["HGETALL", "arv:orders"])
        if res and isinstance(res.get("result"), list):
            raw = res["result"]
            for i in range(0, len(raw) - 1, 2):
                try:
                    remote_orders.append(json.loads(raw[i + 1]))
                except Exception:
                    pass
    return _merge_remote_orders(conn, remote_orders)
