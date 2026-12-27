import os
import json
import datetime
import threading
import urllib.request
import urllib.error

DEFAULT_WHATSAPP_API_KEY = "owa_k1_99c76f2544fc8b27e90f27ff618d379f30045c5defbe2c2280c5f20e2d09c398"
DEFAULT_WHATSAPP_BASE_URL = "https://whatsapp-automation-kcjm.onrender.com"
DEFAULT_WHATSAPP_SESSION_ID = "f4c6526f-e8d6-4a80-aae5-ba757b7fa1d7"


def _now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def ensure_tables(conn):
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS whatsapp_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            phone TEXT NOT NULL DEFAULT '',
            event_type TEXT NOT NULL DEFAULT 'notification',
            message TEXT NOT NULL DEFAULT '',
            status TEXT NOT NULL DEFAULT 'queued',
            response_json TEXT NOT NULL DEFAULT '{}',
            created_at TEXT NOT NULL
        )
        """
    )
    defaults = {
        "whatsapp_api_key": os.environ.get("OWA_WHATSAPP_API_KEY") or DEFAULT_WHATSAPP_API_KEY,
        "whatsapp_api_url": os.environ.get("OWA_WHATSAPP_API_URL") or DEFAULT_WHATSAPP_BASE_URL,
        "whatsapp_session_id": os.environ.get("OWA_WHATSAPP_SESSION_ID") or DEFAULT_WHATSAPP_SESSION_ID,
        "whatsapp_enabled": "1",
    }
    ts = _now_iso()
    for k, v in defaults.items():
        row = conn.execute("SELECT key, value_json FROM cms_settings WHERE key=?", (k,)).fetchone()
        if not row:
            conn.execute(
                "INSERT INTO cms_settings (key, value_json, updated_by, updated_at) VALUES (?, ?, 'system', ?)",
                (k, json.dumps(v), ts),
            )
        elif k == "whatsapp_api_url" and ("openwhatsapp.io" in str(row["value_json"]) or "localhost:2785" in str(row["value_json"])):
            conn.execute(
                "UPDATE cms_settings SET value_json=?, updated_at=? WHERE key=?",
                (json.dumps(DEFAULT_WHATSAPP_BASE_URL), ts, k),
            )
        elif k == "whatsapp_session_id" and "fa8147af-86a9-4383-81cc-0f5edb0c2d9c" in str(row["value_json"]):
            conn.execute(
                "UPDATE cms_settings SET value_json=?, updated_at=? WHERE key=?",
                (json.dumps(DEFAULT_WHATSAPP_SESSION_ID), ts, k),
            )
    conn.commit()


def get_config(conn):
    ensure_tables(conn)
    rows = conn.execute(
        "SELECT key, value_json FROM cms_settings WHERE key IN ('whatsapp_api_key', 'whatsapp_api_url', 'whatsapp_session_id', 'whatsapp_enabled')"
    ).fetchall()
    cfg = {}
    for r in rows:
        try:
            cfg[r["key"]] = json.loads(r["value_json"])
        except Exception:
            cfg[r["key"]] = r["value_json"]
    base_url = str(os.environ.get("OWA_WHATSAPP_API_URL") or cfg.get("whatsapp_api_url") or DEFAULT_WHATSAPP_BASE_URL).rstrip("/")
    if "openwhatsapp.io" in base_url or "localhost:2785" in base_url:
        base_url = DEFAULT_WHATSAPP_BASE_URL
    sess_id = str(os.environ.get("OWA_WHATSAPP_SESSION_ID") or cfg.get("whatsapp_session_id") or DEFAULT_WHATSAPP_SESSION_ID)
    if sess_id == "fa8147af-86a9-4383-81cc-0f5edb0c2d9c":
        sess_id = DEFAULT_WHATSAPP_SESSION_ID
    return {
        "api_key": os.environ.get("OWA_WHATSAPP_API_KEY") or cfg.get("whatsapp_api_key") or DEFAULT_WHATSAPP_API_KEY,
        "api_url": base_url,
        "session_id": sess_id,
        "enabled": str(cfg.get("whatsapp_enabled") or "1") == "1",
    }


def normalize_phone(phone):
    digits = "".join(ch for ch in str(phone or "") if ch.isdigit())
    if not digits:
        return ""
    if len(digits) == 10:
        return "91" + digits
    return digits


def _discover_ready_session(base_url, api_key):
    req = urllib.request.Request(
        f"{base_url}/api/sessions",
        headers={"X-API-Key": api_key},
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=5) as resp:
        data = json.loads(resp.read().decode("utf-8", "replace"))
        if isinstance(data, list):
            for s in data:
                if s.get("status") == "ready" and s.get("id"):
                    return str(s["id"])
            if data and data[0].get("id"):
                return str(data[0]["id"])
    return ""


def _post_openwa(base_url, session_id, api_key, endpoint_suffix, payload_dict):
    url = f"{base_url}/api/sessions/{session_id}/messages/{endpoint_suffix}"
    payload = json.dumps(payload_dict).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "X-API-Key": api_key,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return resp.status, resp.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as he:
        if he.code in (400, 404):
            try:
                start_req = urllib.request.Request(
                    f"{base_url}/api/sessions/{session_id}/start",
                    data=b"{}",
                    headers={"Content-Type": "application/json", "X-API-Key": api_key},
                    method="POST",
                )
                with urllib.request.urlopen(start_req, timeout=8):
                    pass
                time.sleep(1.0)
            except Exception:
                pass
            new_sid = _discover_ready_session(base_url, api_key) or session_id
            req2 = urllib.request.Request(
                f"{base_url}/api/sessions/{new_sid}/messages/{endpoint_suffix}",
                data=payload,
                headers={"Content-Type": "application/json", "X-API-Key": api_key},
                method="POST",
            )
            with urllib.request.urlopen(req2, timeout=20) as resp2:
                return resp2.status, resp2.read().decode("utf-8", "replace")
        raise


def _send_with_log(conn, norm_phone, event_type, summary_text, endpoint_suffix, payload_dict, async_send=True, fallback_text=""):
    if os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME"):
        async_send = False
    cfg = get_config(conn)
    if not cfg.get("enabled") or not cfg.get("api_key"):
        return {"ok": False, "error": "WhatsApp automation disabled"}

    ts = _now_iso()
    cur = conn.execute(
        "INSERT INTO whatsapp_logs (phone, event_type, message, status, response_json, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        (norm_phone, event_type, summary_text[:2000], "queued" if async_send else "sending", "{}", ts),
    )
    log_id = cur.lastrowid
    conn.commit()

    def _worker():
        import cms_backend
        try:
            status_code, raw = _post_openwa(cfg["api_url"], cfg["session_id"], cfg["api_key"], endpoint_suffix, payload_dict)
            st = "sent" if 200 <= status_code < 300 else f"error_{status_code}"
            resp_txt = raw[:1000]
        except urllib.error.HTTPError as he:
            st = f"http_{he.code}"
            resp_txt = he.read().decode("utf-8", "replace")[:1000]
            if fallback_text and endpoint_suffix != "send-text":
                try:
                    sc2, raw2 = _post_openwa(cfg["api_url"], cfg["session_id"], cfg["api_key"], "send-text", {"chatId": f"{norm_phone}@c.us", "text": fallback_text})
                    if 200 <= sc2 < 300:
                        st = "sent"
                        resp_txt = raw2[:1000]
                except Exception:
                    pass
        except Exception as ex:
            st = "failed"
            resp_txt = str(ex)[:500]
        try:
            wconn = cms_backend.get_db()
            wconn.execute("UPDATE whatsapp_logs SET status=?, response_json=? WHERE id=?", (st, resp_txt, log_id))
            wconn.commit()
            wconn.close()
        except Exception:
            pass

    if async_send:
        threading.Thread(target=_worker, daemon=True).start()
        return {"ok": True, "queued": True, "log_id": log_id, "phone": norm_phone}

    _worker()
    row = conn.execute("SELECT status, response_json FROM whatsapp_logs WHERE id=?", (log_id,)).fetchone()
    st = row["status"] if row else "failed"
    rj = row["response_json"] if row else ""
    msg_id = ""
    if st == "sent" and rj:
        try:
            msg_id = str(json.loads(rj).get("messageId") or "")
        except Exception:
            pass
    return {"ok": st == "sent", "status": st, "log_id": log_id, "phone": norm_phone, "message_id": msg_id, "error": "" if st == "sent" else rj}


def send_whatsapp_message(conn, phone, message, event_type="notification", async_send=True):
    norm_phone = normalize_phone(phone)
    if not norm_phone or not message:
        return {"ok": False, "error": "Missing phone or message"}
    return _send_with_log(
        conn,
        norm_phone,
        event_type,
        message,
        "send-text",
        {"chatId": f"{norm_phone}@c.us", "text": message},
        async_send=async_send,
    )


def send_whatsapp_image(conn, phone, image_url, caption="", event_type="order_product_image", async_send=True):
    norm_phone = normalize_phone(phone)
    if not norm_phone or not image_url:
        return {"ok": False, "error": "Missing phone or image URL"}
    return _send_with_log(
        conn,
        norm_phone,
        event_type,
        f"[IMAGE] {image_url}\n{caption}",
        "send-image",
        {"chatId": f"{norm_phone}@c.us", "url": image_url, "caption": caption},
        async_send=async_send,
        fallback_text=caption,
    )


def send_whatsapp_document(conn, phone, doc_url_or_data_uri, filename, caption="", event_type="order_invoice_pdf", async_send=True):
    norm_phone = normalize_phone(phone)
    if not norm_phone or not doc_url_or_data_uri:
        return {"ok": False, "error": "Missing phone or document"}
    return _send_with_log(
        conn,
        norm_phone,
        event_type,
        f"[PDF: {filename}] {caption}",
        "send-document",
        {"chatId": f"{norm_phone}@c.us", "url": doc_url_or_data_uri, "filename": filename, "caption": caption},
        async_send=async_send,
        fallback_text=caption,
    )


def handle_incoming_webhook(conn, body):
    """Handle incoming OpenWA WhatsApp replies for Cash on Delivery YES/NO confirmation."""
    payload = body.get("data") if isinstance(body.get("data"), dict) else body
    raw_from = str(payload.get("from") or payload.get("chatId") or payload.get("sender") or payload.get("phone") or "").strip()
    raw_text = str(payload.get("body") or payload.get("text") or payload.get("message") or "").strip()
    if not raw_from or not raw_text:
        return {"ok": True, "ignored": True, "reason": "No sender or text"}

    digits = "".join(ch for ch in raw_from.split("@")[0] if ch.isdigit())
    if len(digits) < 10:
        return {"ok": True, "ignored": True, "reason": "Invalid phone"}
    last10 = digits[-10:]
    cmd = raw_text.strip().upper()

    is_yes = cmd in ("YES", "Y", "CONFIRM", "OK", "YES CONFIRM") or cmd.startswith("YES ")
    is_no = cmd in ("NO", "N", "CANCEL", "NO CANCEL") or cmd.startswith("NO ")
    if not is_yes and not is_no:
        return {"ok": True, "ignored": True, "reason": "Not a COD YES/NO command"}

    row = conn.execute(
        """
        SELECT * FROM orders
        WHERE (phone LIKE ? OR phone = ?)
          AND LOWER(payment_method) LIKE '%cash%'
        ORDER BY id DESC LIMIT 1
        """,
        (f"%{last10}", digits),
    ).fetchone()
    if not row:
        return {"ok": False, "error": "No recent Cash on Delivery order found for this number"}

    ord_num = row["order_number"]
    cname = row["customer_name"] or "Customer"
    if is_yes:
        conn.execute("UPDATE orders SET status='Confirmed' WHERE id=?", (row["id"],))
        conn.commit()
        send_whatsapp_message(
            conn,
            digits,
            f"✅ Thank you {cname}! Your Cash on Delivery Order *{ord_num}* is now *CONFIRMED*. We will notify you when it ships.",
            event_type="cod_confirmed",
        )
        return {"ok": True, "order_number": ord_num, "status": "Confirmed"}

    conn.execute("UPDATE orders SET status='Cancelled' WHERE id=?", (row["id"],))
    conn.commit()
    send_whatsapp_message(
        conn,
        digits,
        f"❌ Your Cash on Delivery Order *{ord_num}* has been *CANCELLED* as requested. Contact AR VISION Eye Care anytime if you need help.",
        event_type="cod_cancelled",
    )
    return {"ok": True, "order_number": ord_num, "status": "Cancelled"}
