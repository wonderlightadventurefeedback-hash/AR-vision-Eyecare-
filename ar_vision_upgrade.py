import os
import json
import time
import uuid
import hmac
import random
import base64
import hashlib
import datetime
import sqlite3


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def init_upgrade_tables(conn):
    cur = conn.cursor()
    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS homepage_videos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            video_url TEXT NOT NULL,
            thumbnail_url TEXT DEFAULT '',
            fallback_poster_url TEXT DEFAULT '',
            priority INTEGER DEFAULT 1,
            start_date TEXT DEFAULT '',
            start_time TEXT DEFAULT '00:00',
            end_date TEXT DEFAULT '',
            end_time TEXT DEFAULT '23:59',
            duration_seconds INTEGER DEFAULT 3600,
            timezone TEXT DEFAULT 'Asia/Kolkata',
            repeat_schedule TEXT DEFAULT 'daily',
            active INTEGER DEFAULT 1,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS poster_schedules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            badge_text TEXT DEFAULT 'LIMITED TIME OFFER',
            subtitle TEXT DEFAULT '',
            desktop_image TEXT NOT NULL,
            tablet_image TEXT DEFAULT '',
            mobile_image TEXT DEFAULT '',
            cta_text TEXT DEFAULT 'Shop Now',
            cta_link TEXT DEFAULT '/eyeglasses',
            product_id TEXT DEFAULT '',
            priority INTEGER DEFAULT 1,
            start_date TEXT DEFAULT '',
            start_time TEXT DEFAULT '00:00',
            end_date TEXT DEFAULT '',
            end_time TEXT DEFAULT '23:59',
            duration_seconds INTEGER DEFAULT 3600,
            timezone TEXT DEFAULT 'Asia/Kolkata',
            repeat_schedule TEXT DEFAULT 'daily',
            active INTEGER DEFAULT 1,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS back_in_stock_subscriptions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_id TEXT NOT NULL,
            product_name TEXT NOT NULL,
            email TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'pending',
            restock_event_id TEXT DEFAULT '',
            created_at TEXT NOT NULL,
            notified_at TEXT DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS notification_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subscription_id INTEGER,
            product_id TEXT NOT NULL,
            product_name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'sent',
            error_message TEXT DEFAULT '',
            restock_event_id TEXT DEFAULT '',
            sent_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS payment_receipts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            receipt_number TEXT UNIQUE NOT NULL,
            order_id INTEGER,
            order_number TEXT NOT NULL,
            payment_id TEXT NOT NULL,
            payment_method TEXT NOT NULL,
            payment_status TEXT NOT NULL DEFAULT 'Verified',
            customer_name TEXT NOT NULL,
            customer_email TEXT DEFAULT '',
            customer_phone TEXT DEFAULT '',
            shipping_address TEXT DEFAULT '',
            subtotal REAL DEFAULT 0,
            discount_amount REAL DEFAULT 0,
            shipping_amount REAL DEFAULT 0,
            tax_amount REAL DEFAULT 0,
            total_amount REAL NOT NULL,
            items_json TEXT DEFAULT '[]',
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS email_otp_verifications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL,
            otp_code TEXT NOT NULL,
            payload_json TEXT DEFAULT '{}',
            verified INTEGER DEFAULT 0,
            expires_at TEXT NOT NULL,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS customer_memberships (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER,
            email TEXT DEFAULT '',
            plan_name TEXT NOT NULL,
            plan_price INTEGER NOT NULL,
            discount_pct INTEGER NOT NULL,
            membership_code TEXT DEFAULT '',
            status TEXT NOT NULL DEFAULT 'active',
            activated_at TEXT NOT NULL
        );
        """
    )
    try:
        cur.execute("ALTER TABLE customer_memberships ADD COLUMN membership_code TEXT DEFAULT ''")
    except Exception:
        pass
    conn.commit()


def _is_within_schedule(row, now_dt):
    if not row.get("active", 1):
        return False
    cur_date = now_dt.strftime("%Y-%m-%d")
    cur_time = now_dt.strftime("%H:%M")

    s_date = (row.get("start_date") or "").strip()
    e_date = (row.get("end_date") or "").strip()
    s_time = (row.get("start_time") or "00:00").strip()
    e_time = (row.get("end_time") or "23:59").strip()

    if s_date and cur_date < s_date:
        return False
    if e_date and cur_date > e_date:
        return False
    if s_time and e_time:
        if s_time <= e_time:
            if not (s_time <= cur_time <= e_time):
                return False
        else:
            # Overnight schedule
            if not (cur_time >= s_time or cur_time <= e_time):
                return False
    return True


def get_active_scheduled_media(conn):
    now_dt = datetime.datetime.now()
    epoch = int(time.time())
    cur = conn.cursor()
    cur.row_factory = sqlite3.Row

    # Posters
    posters = [
        dict(r)
        for r in cur.execute(
            "SELECT * FROM poster_schedules WHERE active = 1 ORDER BY priority ASC, id ASC"
        ).fetchall()
    ]
    eligible_posters = [p for p in posters if _is_within_schedule(p, now_dt)]
    active_poster = eligible_posters[0] if eligible_posters else None

    # Videos with deterministic server-time rotation across all visitors
    videos = [
        dict(r)
        for r in cur.execute(
            "SELECT * FROM homepage_videos WHERE active = 1 ORDER BY priority ASC, id ASC"
        ).fetchall()
    ]
    eligible_videos = [v for v in videos if _is_within_schedule(v, now_dt)]

    active_video = None
    video_offset_seconds = 0
    if eligible_videos:
        total_cycle = sum(max(10, int(v.get("duration_seconds") or 3600)) for v in eligible_videos)
        pos = epoch % total_cycle
        acc = 0
        for v in eligible_videos:
            dur = max(10, int(v.get("duration_seconds") or 3600))
            if pos < acc + dur:
                active_video = v
                video_offset_seconds = pos - acc
                break
            acc += dur

    return {
        "server_time": now_iso(),
        "server_epoch": epoch,
        "active_poster": active_poster,
        "active_video": active_video,
        "video_offset_seconds": video_offset_seconds,
        "all_eligible_posters": eligible_posters,
        "all_eligible_videos": eligible_videos,
    }


def subscribe_back_in_stock(conn, product_id, product_name, email):
    email = (email or "").strip().lower()
    if not email or "@" not in email:
        return {"ok": False, "error": "Please enter a valid email address."}
    cur = conn.cursor()
    existing = cur.execute(
        "SELECT id FROM back_in_stock_subscriptions WHERE product_id = ? AND email = ? AND status = 'pending'",
        (str(product_id), email),
    ).fetchone()
    if existing:
        return {"ok": True, "already_subscribed": True, "message": "You are already subscribed for restock alerts."}
    cur.execute(
        "INSERT INTO back_in_stock_subscriptions (product_id, product_name, email, status, created_at) VALUES (?, ?, ?, 'pending', ?)",
        (str(product_id), product_name or "Eyewear Product", email, now_iso()),
    )
    conn.commit()
    return {"ok": True, "message": "We will notify you by email as soon as this product is back in stock."}


def process_restock_notifications(conn, product, old_stock, new_stock):
    if int(old_stock) > 0 or int(new_stock) <= 0:
        return 0
    pid = str(product.get("id") or "")
    pname = product.get("name") or "AR Vision Eyewear"
    restock_event_id = f"RST-{pid}-{int(time.time())}"
    cur = conn.cursor()
    cur.row_factory = sqlite3.Row
    subs = cur.execute(
        "SELECT * FROM back_in_stock_subscriptions WHERE product_id = ? AND status = 'pending'",
        (pid,),
    ).fetchall()

    sent_count = 0
    for s in subs:
        # Prevent duplicate notifications for the same restock event
        dup = cur.execute(
            "SELECT id FROM notification_logs WHERE subscription_id = ? AND restock_event_id = ?",
            (s["id"], restock_event_id),
        ).fetchone()
        if dup:
            continue
        subject = f"Back in Stock: {pname} | AR VISION Eye Care"
        img_url = product.get("image") or "/public/images/ar-vision-logo.png"
        html_body = (
            f"<p>Great news! <strong>{pname}</strong> is back in stock at AR VISION Eye Care.</p>"
            f"<p><img src='{img_url}' alt='{pname}' style='max-width:220px;border-radius:8px;' /></p>"
            f"<p><a href='/eyeglasses' style='display:inline-block;padding:10px 18px;background:#FF7900;color:#fff;text-decoration:none;border-radius:6px;font-weight:700;'>View Product</a></p>"
        )
        send_status = "sent"
        err_msg = ""
        try:
            import email_marketing
            res = email_marketing.dispatch_single_email(
                conn,
                "Valued Customer",
                s["email"],
                {"subject": subject, "headline": subject, "body_html": html_body, "cta_text": "View Product", "cta_link": "/eyeglasses"},
            )
            if not res.get("ok"):
                send_status = str(res.get("status") or "logged")
                err_msg = str(res.get("error") or "")
        except Exception as ex:
            send_status = "logged"
            err_msg = str(ex)

        cur.execute(
            "UPDATE back_in_stock_subscriptions SET status = 'notified', restock_event_id = ?, notified_at = ? WHERE id = ?",
            (restock_event_id, now_iso(), s["id"]),
        )
        cur.execute(
            """
            INSERT INTO notification_logs
            (subscription_id, product_id, product_name, email, subject, status, error_message, restock_event_id, sent_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (s["id"], pid, pname, s["email"], subject, send_status, err_msg, restock_event_id, now_iso()),
        )
        sent_count += 1
    conn.commit()
    return sent_count


def create_payment_order(amount_inr, currency="INR"):
    order_ref = f"pay_ord_{uuid.uuid4().hex[:14]}"
    key_id = os.environ.get("RAZORPAY_KEY_ID", "rzp_test_arvision_sandbox")
    return {
        "ok": True,
        "provider": "razorpay" if os.environ.get("RAZORPAY_KEY_ID") else "arvision_verified_gateway",
        "gateway_order_id": order_ref,
        "key_id": key_id,
        "amount_paise": int(round(float(amount_inr) * 100)),
        "currency": currency,
    }


def verify_and_record_payment(conn, payload, order_row):
    payment_id = (payload.get("payment_id") or "").strip() or f"PAY-{uuid.uuid4().hex[:12].upper()}"
    gateway_order_id = (payload.get("gateway_order_id") or "").strip()
    signature = (payload.get("razorpay_signature") or "").strip()
    secret = os.environ.get("RAZORPAY_KEY_SECRET", "")

    if secret and gateway_order_id and signature:
        expected = hmac.new(
            secret.encode("utf-8"),
            f"{gateway_order_id}|{payment_id}".encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()
        if not hmac.compare_digest(expected, signature):
            return {"ok": False, "error": "Payment signature verification failed."}

    receipt_number = f"RCPT-{datetime.datetime.now().strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"
    order_number = order_row.get("order_number")
    cur = conn.cursor()

    # Idempotency check
    existing = cur.execute(
        "SELECT * FROM payment_receipts WHERE order_number = ?",
        (order_number,),
    ).fetchone()
    if existing:
        cur.row_factory = sqlite3.Row
        row = cur.execute(
            "SELECT * FROM payment_receipts WHERE order_number = ?",
            (order_number,),
        ).fetchone()
        return {"ok": True, "receipt": dict(row)}

    cur.execute(
        """
        INSERT INTO payment_receipts (
            receipt_number, order_id, order_number, payment_id, payment_method,
            payment_status, customer_name, customer_email, customer_phone,
            shipping_address, subtotal, discount_amount, shipping_amount,
            tax_amount, total_amount, items_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            receipt_number,
            order_row.get("id"),
            order_number,
            payment_id,
            order_row.get("payment_method") or "UPI",
            "Paid & Verified",
            order_row.get("customer_name") or "Customer",
            order_row.get("customer_email") or "",
            order_row.get("customer_phone") or "",
            order_row.get("shipping_address") or "",
            float(order_row.get("subtotal") or order_row.get("total_amount") or 0),
            float(order_row.get("discount_amount") or 0),
            float(order_row.get("shipping_amount") or 0),
            float(order_row.get("tax_amount") or 0),
            float(order_row.get("total_amount") or 0),
            order_row.get("items_json") or "[]",
            now_iso(),
        ),
    )
    conn.commit()
    cur.row_factory = sqlite3.Row
    created = cur.execute(
        "SELECT * FROM payment_receipts WHERE receipt_number = ?",
        (receipt_number,),
    ).fetchone()
    receipt_dict = dict(created)

    # Send order confirmation + PDF receipt to customer email if provided
    cust_email = (receipt_dict.get("customer_email") or "").strip()
    if cust_email and "@" in cust_email:
        try:
            import email_marketing
            pdf_bytes = generate_pdf_receipt_bytes(receipt_dict)
            email_marketing.dispatch_single_email(
                conn,
                receipt_dict.get("customer_name") or "Customer",
                cust_email,
                {
                    "subject": f"Order Confirmed ({order_number}) - Payment Receipt | AR VISION Eye Care",
                    "headline": f"Order {order_number} Confirmed!",
                    "body_html": (
                        f"<p>Your order <strong>{order_number}</strong> is confirmed!</p>"
                        f"<p>Payment ID: <strong>{payment_id}</strong><br/>"
                        f"Total Paid: <strong>INR {float(receipt_dict.get('total_amount') or 0):,.2f}</strong></p>"
                        f"<p>Your official PDF payment receipt is attached.</p>"
                    ),
                },
                attachments=[
                    {
                        "filename": f"{receipt_number}.pdf",
                        "content_type": "application/pdf",
                        "data_base64": base64.b64encode(pdf_bytes).decode("ascii"),
                    }
                ],
            )
        except Exception:
            pass

    return {"ok": True, "receipt": receipt_dict}


def _pdf_escape(text):
    return str(text).replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def generate_pdf_receipt_bytes(receipt):
    """Pure-Python valid PDF-1.4 receipt generator (zero external dependencies)."""
    items = []
    try:
        items = json.loads(receipt.get("items_json") or "[]")
    except Exception:
        items = []

    lines = [
        ("AR VISION EYE CARE - OFFICIAL PAYMENT RECEIPT", 15, True),
        (f"Receipt No: {receipt.get('receipt_number', '')}    Date: {receipt.get('created_at', '')}", 10, False),
        (f"Order ID: {receipt.get('order_number', '')}    Payment ID: {receipt.get('payment_id', '')}", 10, False),
        (f"Payment Method: {receipt.get('payment_method', '')}    Status: {receipt.get('payment_status', '')}", 10, False),
        ("--------------------------------------------------------------------------", 10, False),
        (f"Customer: {receipt.get('customer_name', '')}  |  Phone: {receipt.get('customer_phone', '')}", 10, False),
        (f"Email: {receipt.get('customer_email', '')}", 10, False),
        (f"Address: {str(receipt.get('shipping_address', ''))[:78]}", 10, False),
        ("--------------------------------------------------------------------------", 10, False),
        ("ITEMS PURCHASED:", 11, True),
    ]
    for idx, it in enumerate(items[:12], 1):
        name = str(it.get("name") or it.get("title") or "Eyewear Item")[:44]
        qty = int(it.get("qty") or 1)
        price = float(it.get("price") or 0)
        lines.append((f"{idx}. {name}  x{qty}  -  INR {price * qty:,.2f}", 10, False))

    lines.extend(
        [
            ("--------------------------------------------------------------------------", 10, False),
            (f"Subtotal: INR {float(receipt.get('subtotal') or 0):,.2f}", 10, False),
            (f"Discount: - INR {float(receipt.get('discount_amount') or 0):,.2f}", 10, False),
            (f"Shipping: INR {float(receipt.get('shipping_amount') or 0):,.2f}", 10, False),
            (f"GST / Tax Included: INR {float(receipt.get('tax_amount') or 0):,.2f}", 10, False),
            (f"TOTAL PAID: INR {float(receipt.get('total_amount') or 0):,.2f}", 13, True),
            ("--------------------------------------------------------------------------", 10, False),
            ("Thank you for choosing AR VISION Eye Care! 100% Authentic Eyewear.", 10, False),
        ]
    )

    stream_cmds = ["BT"]
    y = 780
    for text, size, bold in lines:
        font = "/F2" if bold else "/F1"
        stream_cmds.append(f"{font} {size} Tf 1 0 0 1 48 {y} Tm ({_pdf_escape(text)}) Tj")
        y -= 20 if size >= 13 else 16
    stream_cmds.append("ET")
    stream_data = "\n".join(stream_cmds).encode("latin-1", "replace")

    objs = [
        b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj\n",
        f"4 0 obj << /Length {len(stream_data)} >> stream\n".encode("ascii") + stream_data + b"\nendstream endobj\n",
        b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
        b"6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
    ]

    pdf = bytearray(b"%PDF-1.4\n")
    offsets = []
    for obj in objs:
        offsets.append(len(pdf))
        pdf.extend(obj)
    xref_pos = len(pdf)
    pdf.extend(f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode("ascii"))
    for off in offsets:
        pdf.extend(f"{off:010d} 00000 n \n".encode("ascii"))
    pdf.extend(
        f"trailer << /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("ascii")
    )
    return bytes(pdf)


def _otp_signing_secret(conn):
    import os
    env_sec = os.environ.get("OTP_SIGNING_SECRET") or os.environ.get("SECRET_KEY") or ""
    if env_sec:
        return env_sec.encode("utf-8")
    try:
        import email_marketing
        s = email_marketing.get_email_settings(conn)
        seed = str(s.get("smtp_password") or s.get("sender_email") or "arvision-otp-key")
    except Exception:
        seed = "arvision-otp-key"
    return seed.encode("utf-8")


def _sign_otp_token(conn, email_addr, otp_code, exp_ts):
    import hmac, hashlib, base64
    msg = f"{email_addr}|{otp_code}|{int(exp_ts)}".encode("utf-8")
    sig = hmac.new(_otp_signing_secret(conn), msg, hashlib.sha256).hexdigest()
    raw = json.dumps({"e": email_addr, "x": int(exp_ts), "s": sig}).encode("utf-8")
    return base64.urlsafe_b64encode(raw).decode("ascii")


def _verify_otp_token(conn, token, email_addr, code):
    import hmac, hashlib, base64, time as _time
    if not token:
        return False, "missing"
    try:
        data = json.loads(base64.urlsafe_b64decode(str(token).encode("ascii")).decode("utf-8"))
        if str(data.get("e") or "").lower() != email_addr:
            return False, "mismatch"
        exp_ts = int(data.get("x") or 0)
        if exp_ts < int(_time.time()):
            return False, "expired"
        msg = f"{email_addr}|{code}|{exp_ts}".encode("utf-8")
        expected = hmac.new(_otp_signing_secret(conn), msg, hashlib.sha256).hexdigest()
        if hmac.compare_digest(expected, str(data.get("s") or "")):
            return True, "ok"
        return False, "invalid"
    except Exception:
        return False, "invalid"


def send_signup_email_otp(conn, email, full_name, signup_payload=None):
    import time as _time
    email_addr = (email or "").strip().lower()
    if not email_addr or "@" not in email_addr or "." not in email_addr.split("@")[-1]:
        return {"ok": False, "error": "Please enter a valid email address."}

    otp_code = f"{random.randint(100000, 999999)}"
    exp_ts = int(_time.time()) + 300
    expires_dt = datetime.datetime.now() + datetime.timedelta(minutes=5)
    expires_at = expires_dt.strftime("%Y-%m-%d %H:%M:%S")
    payload_str = json.dumps(signup_payload or {})

    cur = conn.cursor()
    cur.execute(
        """
        INSERT INTO email_otp_verifications (email, otp_code, payload_json, verified, expires_at, created_at)
        VALUES (?, ?, ?, 0, ?, ?)
        """,
        (email_addr, otp_code, payload_str, expires_at, now_iso()),
    )
    conn.commit()

    subject = "Your 6-Digit Email Verification OTP | AR VISION Eye Care"
    html_body = (
        f"<p>Hello,</p>"
        f"<p>Welcome to <strong>AR VISION Eye Care!</strong></p>"
        f"<p>Your One-Time Password (OTP) for account verification is:</p>"
        f"<div style='font-size:32px;font-weight:800;letter-spacing:6px;color:#131A26;"
        f"background:#FAF8F5;border:1.5px solid #8C5835;padding:14px 22px;border-radius:10px;"
        f"display:inline-block;margin:10px 0;'>{otp_code}</div>"
        f"<p>This OTP is valid for <strong>5 minutes</strong>.</p>"
        f"<p>Please do not share this code with anyone. Our team will never ask you to disclose your OTP.</p>"
        f"<p>If you did not request this verification code, please ignore this email.</p>"
        f"<p>Thank you for choosing AR VISION Eye Care.</p>"
        f"<p><strong>AR VISION Eye Care Team</strong><br/>Your Vision, Our Priority.</p>"
    )

    try:
        import email_marketing
        res = email_marketing.dispatch_single_email(
            conn,
            full_name or "Customer",
            email_addr,
            {"subject": subject, "headline": "Verify Your Email Address", "body_html": html_body, "email_class": "transactional"},
        )
        if not res.get("ok"):
            return {"ok": False, "error": res.get("error") or "Failed to send verification email."}
    except Exception as ex:
        return {"ok": False, "error": f"Email delivery error: {ex}"}

    otp_token = _sign_otp_token(conn, email_addr, otp_code, exp_ts)
    return {
        "ok": True,
        "otp_token": otp_token,
        "message": f"6-digit verification OTP sent to {email_addr}. Please check your Inbox and Spam folder.",
    }


def verify_signup_email_otp(conn, email, otp_code, otp_token=""):
    email_addr = (email or "").strip().lower()
    code = "".join(ch for ch in str(otp_code or "") if ch.isdigit())
    if len(code) != 6:
        return {"ok": False, "error": "Please enter the exact 6-digit verification OTP."}

    cur = conn.cursor()
    cur.row_factory = sqlite3.Row
    row = cur.execute(
        """
        SELECT * FROM email_otp_verifications
        WHERE email = ? AND verified = 0
        ORDER BY id DESC LIMIT 1
        """,
        (email_addr,),
    ).fetchone()

    if row:
        if row["expires_at"] < now_iso():
            return {"ok": False, "error": "This OTP has expired. Please request a new 6-digit OTP."}
        if row["otp_code"] != code:
            return {"ok": False, "error": "Incorrect 6-digit OTP. Email not verified."}
        cur.execute("UPDATE email_otp_verifications SET verified = 1 WHERE id = ?", (row["id"],))
        conn.commit()
        try:
            payload = json.loads(row["payload_json"] or "{}")
        except Exception:
            payload = {}
        return {"ok": True, "payload": payload}

    # Stateless fallback for multi-instance serverless hosts (e.g., Vercel) where /tmp DB isn't shared
    if otp_token:
        ok, reason = _verify_otp_token(conn, otp_token, email_addr, code)
        if ok:
            return {"ok": True, "payload": {}}
        if reason == "expired":
            return {"ok": False, "error": "This OTP has expired. Please request a new 6-digit OTP."}
        return {"ok": False, "error": "Incorrect 6-digit OTP. Email not verified."}

    return {"ok": False, "error": "No pending OTP found for this email. Please click Verify Mail again."}


def compute_order_level(total_orders):
    cnt = int(total_orders or 0)
    if cnt >= 150:
        return {"level": "Heroic", "badge": "👑 Heroic", "orders": cnt, "next_target": None}
    if cnt >= 120:
        return {"level": "Gold", "badge": "🥇 Gold", "orders": cnt, "next_target": 150}
    if cnt >= 50:
        return {"level": "Silver", "badge": "🥈 Silver", "orders": cnt, "next_target": 120}
    return {"level": "Bronze", "badge": "🥉 Bronze", "orders": cnt, "next_target": 50}


def get_customer_membership_status(conn, customer_id=None, email=""):
    cur = conn.cursor()
    cur.row_factory = sqlite3.Row
    total_orders = 0
    if customer_id:
        crow = cur.execute("SELECT total_orders, email FROM customers WHERE id = ?", (customer_id,)).fetchone()
        if crow:
            total_orders = int(crow["total_orders"] or 0)
            email = email or crow["email"] or ""
    elif email:
        crow = cur.execute("SELECT id, total_orders FROM customers WHERE LOWER(email) = LOWER(?)", (email,)).fetchone()
        if crow:
            customer_id = crow["id"]
            total_orders = int(crow["total_orders"] or 0)

    mem_row = None
    if customer_id:
        mem_row = cur.execute(
            "SELECT * FROM customer_memberships WHERE customer_id = ? AND status = 'active' ORDER BY id DESC LIMIT 1",
            (customer_id,),
        ).fetchone()
    if not mem_row and email:
        mem_row = cur.execute(
            "SELECT * FROM customer_memberships WHERE LOWER(email) = LOWER(?) AND status = 'active' ORDER BY id DESC LIMIT 1",
            (email,),
        ).fetchone()

    return {
        "ok": True,
        "level": compute_order_level(total_orders),
        "membership": dict(mem_row) if mem_row else None,
    }


def activate_customer_membership(conn, customer_id, email, plan_price):
    plans = {
        500: {"name": "Silver Care ₹500", "discount": 2},
        1000: {"name": "Gold Vision ₹1000", "discount": 10},
        2000: {"name": "Platinum Flat ₹2000", "discount": 20},
    }
    price = int(plan_price or 0)
    if price not in plans:
        return {"ok": False, "error": "Invalid membership tier. Choose ₹500, ₹1,000, or ₹2,000."}
    plan = plans[price]
    membership_code = f"ARV{price}-{uuid.uuid4().hex[:6].upper()}"
    cur = conn.cursor()
    if customer_id:
        cur.execute("UPDATE customer_memberships SET status = 'replaced' WHERE customer_id = ? AND status = 'active'", (customer_id,))
    if email:
        cur.execute("UPDATE customer_memberships SET status = 'replaced' WHERE LOWER(email) = LOWER(?) AND status = 'active'", (email,))
    cur.execute(
        """
        INSERT INTO customer_memberships (customer_id, email, plan_name, plan_price, discount_pct, membership_code, status, activated_at)
        VALUES (?, ?, ?, ?, ?, ?, 'active', ?)
        """,
        (customer_id, (email or "").strip().lower(), plan["name"], price, plan["discount"], membership_code, now_iso()),
    )
    conn.commit()

    # Deliver membership code to customer's email
    if email and "@" in email:
        try:
            import email_marketing
            email_marketing.dispatch_single_email(
                conn,
                "AR Vision Member",
                email.strip().lower(),
                {
                    "subject": f"Your AR Vision Membership Code ({membership_code}) | {plan['discount']}% OFF",
                    "headline": f"Welcome to {plan['name']}!",
                    "body_html": (
                        f"<p>Your <strong>{plan['name']}</strong> membership is now active.</p>"
                        f"<p>Use this Membership Code at checkout on every order for <strong>{plan['discount']}% OFF</strong>:</p>"
                        f"<div style='font-size:24px;font-weight:800;letter-spacing:3px;color:#3A004D;background:#F5EEF2;padding:12px 18px;border-radius:10px;display:inline-block;'>{membership_code}</div>"
                    ),
                    "email_class": "transactional",
                },
            )
        except Exception:
            pass

    return get_customer_membership_status(conn, customer_id, email)


def verify_membership_code(conn, code):
    c = (code or "").strip().upper()
    if not c:
        return {"ok": False, "error": "Please enter a membership code."}
    cur = conn.cursor()
    cur.row_factory = sqlite3.Row
    row = cur.execute(
        "SELECT * FROM customer_memberships WHERE UPPER(membership_code) = ? AND status = 'active' ORDER BY id DESC LIMIT 1",
        (c,),
    ).fetchone()
    if not row:
        return {"ok": False, "error": "Invalid or inactive membership code."}
    return {"ok": True, "membership": dict(row)}
