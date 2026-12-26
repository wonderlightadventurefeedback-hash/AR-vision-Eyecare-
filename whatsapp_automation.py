import os
import json
import datetime
import threading
import urllib.request
import urllib.error

DEFAULT_WHATSAPP_API_KEY = "owa_k1_99c76f2544fc8b27e90f27ff618d379f30045c5defbe2c2280c5f20e2d09c398"
DEFAULT_WHATSAPP_BASE_URL = "http://localhost:2785"
DEFAULT_WHATSAPP_SESSION_ID = "fa8147af-86a9-4383-81cc-0f5edb0c2d9c"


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
        elif k == "whatsapp_api_url" and "openwhatsapp.io" in str(row["value_json"]):
            conn.execute(
                "UPDATE cms_settings SET value_json=?, updated_at=? WHERE key=?",
                (json.dumps(DEFAULT_WHATSAPP_BASE_URL), ts, k),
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
    if "openwhatsapp.io" in base_url:
        base_url = DEFAULT_WHATSAPP_BASE_URL
    return {
        "api_key": os.environ.get("OWA_WHATSAPP_API_KEY") or cfg.get("whatsapp_api_key") or DEFAULT_WHATSAPP_API_KEY,
        "api_url": base_url,
        "session_id": os.environ.get("OWA_WHATSAPP_SESSION_ID") or cfg.get("whatsapp_session_id") or DEFAULT_WHATSAPP_SESSION_ID,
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


def _dispatch_http(base_url, session_id, api_key, phone_e164, message):
    url = f"{base_url}/api/sessions/{session_id}/messages/send-text"
    payload = json.dumps({"chatId": f"{phone_e164}@c.us", "text": message}).encode("utf-8")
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
        with urllib.request.urlopen(req, timeout=8) as resp:
            return resp.status, resp.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as he:
        if he.code in (400, 404):
            new_sid = _discover_ready_session(base_url, api_key)
            if new_sid and new_sid != session_id:
                req2 = urllib.request.Request(
                    f"{base_url}/api/sessions/{new_sid}/messages/send-text",
                    data=payload,
                    headers={"Content-Type": "application/json", "X-API-Key": api_key},
                    method="POST",
                )
                with urllib.request.urlopen(req2, timeout=8) as resp2:
                    return resp2.status, resp2.read().decode("utf-8", "replace")
        raise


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
            status_code, raw = _dispatch_http(cfg["api_url"], cfg["session_id"], cfg["api_key"], norm_phone, message)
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
    row = conn.execute("SELECT status, response_json FROM whatsapp_logs WHERE id=?", (log_id,)).fetchone()
    st = row["status"] if row else "failed"
    return {"ok": st == "sent", "status": st, "log_id": log_id, "phone": norm_phone}
