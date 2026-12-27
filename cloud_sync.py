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


def is_configured():
    url, tok = _kv_creds()
    return bool(url and tok)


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
    if not is_configured() or not isinstance(order_dict, dict):
        return False
    ord_num = str(order_dict.get("order_number") or "").strip()
    if not ord_num:
        return False
    res = _kv_cmd(["HSET", "arv:orders", ord_num, json.dumps(order_dict, default=str)])
    return bool(res and "result" in res)


def sync_order_delete(order_number):
    if not is_configured() or not order_number:
        return False
    res = _kv_cmd(["HDEL", "arv:orders", str(order_number)])
    return bool(res and "result" in res)


def sync_orders_pull_into_db(conn):
    """Pull orders from Upstash/Vercel KV into local SQLite if configured."""
    if not is_configured():
        return 0
    res = _kv_cmd(["HGETALL", "arv:orders"])
    if not res or not isinstance(res.get("result"), list):
        return 0
    raw = res["result"]
    pulled = 0
    # HGETALL returns [key1, val1, key2, val2, ...]
    for i in range(0, len(raw) - 1, 2):
        try:
            o = json.loads(raw[i + 1])
            ord_num = str(o.get("order_number") or "").strip()
            if not ord_num:
                continue
            existing = conn.execute("SELECT id, updated_at, status FROM orders WHERE order_number=?", (ord_num,)).fetchone()
            if not existing:
                conn.execute(
                    """INSERT OR IGNORE INTO orders (
                        order_number, customer_id, customer_email, customer_name, phone, whatsapp_number,
                        address, city, pincode, payment_method, payment_status, coupon_code,
                        subtotal, discount, total_amount, tax_amount, idempotency_key, items_json,
                        status, created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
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
