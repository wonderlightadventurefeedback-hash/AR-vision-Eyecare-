import os
import json
import datetime
import threading
import urllib.request
import urllib.error

DEFAULT_WHATSAPP_API_KEY = "owa_k1_99c76f2544fc8b27e90f27ff618d379f30045c5defbe2c2280c5f20e2d09c398"
DEFAULT_WHATSAPP_API_URL = "https://api.openwhatsapp.io/v1/messages"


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
        "whatsapp_api_url": os.environ.get("OWA_WHATSAPP_API_URL") or DEFAULT_WHATSAPP_API_URL,
        "whatsapp_enabled": "1",
    }
    ts = _now_iso()
    for k, v in defaults.items():
        row = conn.execute("SELECT key FROM cms_settings WHERE key=?", (k,)).fetchone()
        if not row:
            conn.execute(
                "INSERT INTO cms_settings (key, value_json, updated_by, updated_at) VALUES (?, ?, 'system', ?)",
                (k, json.dumps(v), ts),
            )
    conn.commit()


def get_config(conn):
    ensure_tables(conn)
    rows = conn.execute(
        "SELECT key, value_json FROM cms_settings WHERE key IN ('whatsapp_api_key', 'whatsapp_api_url', 'whatsapp_enabled')"
    ).fetchall()
    cfg = {}
    for r in rows:
        try:
            cfg[r["key"]] = json.loads(r["value_json"])
        except Exception:
            cfg[r["key"]] = r["value_json"]
    return {
        "api_key": os.environ.get("OWA_WHATSAPP_API_KEY") or cfg.get("whatsapp_api_key") or DEFAULT_WHATSAPP_API_KEY,
        "api_url": os.environ.get("OWA_WHATSAPP_API_URL") or cfg.get("whatsapp_api_url") or DEFAULT_WHATSAPP_API_URL,
        "enabled": str(cfg.get("whatsapp_enabled") or "1") == "1",
    }


def normalize_phone(phone):
    digits = "".join(ch for ch in str(phone or "") if ch.isdigit())
    if not digits:
        return ""
    if len(digits) == 10:
        return "91" + digits
    return digits


def _dispatch_http(api_url, api_key, phone_e164, message):
    payload = json.dumps({"to": phone_e164, "phone": phone_e164, "message": message, "text": message}).encode("utf-8")
    req = urllib.request.Request(
        api_url,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
            "x-api-key": api_key,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=6) as resp:
        raw = resp.read().decode("utf-8", "replace")
        return resp.status, raw


def send_whatsapp_message(conn, phone, message, event_type="notification", async_send=True):
    norm_phone = normalize_phone(phone)
    if not norm_phone or not message:
        return {"ok": False, "error": "Missing phone or message"}

    cfg = get_config(conn)
    if not cfg.get("enabled") or not cfg.get("api_key"):
        return {"ok": False, "error": "WhatsApp automation disabled"}

    ts = _now_iso()
    cur = conn.execute(
        "INSERT INTO whatsapp_logs (phone, event_type, message, status, response_json, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        (norm_phone, event_type, message, "queued" if async_send else "sending", "{}", ts),
    )
    log_id = cur.lastrowid
    conn.commit()

    def _worker():
        import cms_backend
        try:
            status_code, raw = _dispatch_http(cfg["api_url"], cfg["api_key"], norm_phone, message)
            st = "sent" if 200 <= status_code < 300 else f"error_{status_code}"
            resp_txt = raw[:1000]
        except urllib.error.HTTPError as he:
            st = f"http_{he.code}"
            resp_txt = he.read().decode("utf-8", "replace")[:1000]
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
    return {"ok": True, "log_id": log_id, "phone": norm_phone}
