import os
import re
import json
import uuid
import html
import time
import base64
import smtplib
import datetime
import mimetypes
import urllib.parse
import urllib.request
from email import encoders
from email.mime.base import MIMEBase
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

OFFICIAL_SENDER_EMAIL = "infoarvisioneyecare@gmail.com"
GMAIL_OAUTH_SCOPE = "https://www.googleapis.com/auth/gmail.send"

DEFAULT_EMAIL_SETTINGS = {
    "company_name": "AR Vision Eye Care",
    "sender_name": "AR Vision Eye Care",
    "sender_email": OFFICIAL_SENDER_EMAIL,
    "reply_to": OFFICIAL_SENDER_EMAIL,
    "company_logo": "/public/images/ar-vision-logo.png",
    "website_url": "http://localhost:8080",
    "contact_info": "AR Vision Eye Care • Helpline: 1800-111-111 • infoarvisioneyecare@gmail.com",
    "hourly_limit": 80,
    "daily_limit": 450,
    "auth_mode": "local_outbox",  # 'gmail_oauth2' | 'gmail_smtp' | 'local_outbox'
    "smtp_enabled": False,
    "smtp_host": "smtp.gmail.com",
    "smtp_port": 587,
    "smtp_user": OFFICIAL_SENDER_EMAIL,
    "smtp_password": "",
    "smtp_use_tls": True,
    "oauth_client_id": "",
    "oauth_client_secret": "",
    "oauth_redirect_uri": "http://localhost:8080/api/public/gmail-oauth/callback",
    "oauth_refresh_token": "",
    "oauth_access_token": "",
    "oauth_token_expiry": 0,
    "oauth_connected_email": OFFICIAL_SENDER_EMAIL,
}

PIXEL_GIF_BYTES = (
    b"GIF89a\x01\x00\x01\x00\x80\x00\x00\x00\x00\x00\xff\xff\xff!"
    b"\xf9\x04\x01\x00\x00\x00\x00,\x00\x00\x00\x00\x01\x00\x01\x00"
    b"\x00\x02\x02D\x01\x00;"
)


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def get_email_settings(conn):
    row = conn.execute("SELECT value_json FROM cms_settings WHERE key='email_marketing_settings'").fetchone()
    merged = dict(DEFAULT_EMAIL_SETTINGS)
    if row:
        try:
            saved = json.loads(row["value_json"] or "{}")
            if isinstance(saved, dict):
                merged.update(saved)
        except Exception:
            pass
    return merged


def get_safe_email_settings(conn):
    """Returns settings safe for Admin UI — NEVER exposes Gmail passwords, OAuth client secrets, or tokens."""
    settings = get_email_settings(conn)
    safe = dict(settings)
    safe["smtp_password_set"] = bool(str(settings.get("smtp_password") or "").strip())
    safe["smtp_password"] = ""
    safe["oauth_client_secret_set"] = bool(str(settings.get("oauth_client_secret") or "").strip())
    safe["oauth_client_secret"] = ""
    safe["oauth_connected"] = bool(str(settings.get("oauth_refresh_token") or "").strip())
    safe["oauth_refresh_token"] = ""
    safe["oauth_access_token"] = ""
    return safe


def save_email_settings(conn, data, updated_by="admin"):
    current = get_email_settings(conn)
    for k in DEFAULT_EMAIL_SETTINGS:
        if k in data:
            if k in ("hourly_limit", "daily_limit", "smtp_port", "oauth_token_expiry"):
                try:
                    val = max(1 if k != "oauth_token_expiry" else 0, int(data[k]))
                    # Respect Gmail daily bulk policy ceiling (cap configurable daily limit at 500 for Gmail)
                    if k == "daily_limit" and str(data.get("sender_email") or current.get("sender_email") or "").lower().endswith("@gmail.com"):
                        val = min(500, val)
                    current[k] = val
                except (ValueError, TypeError):
                    pass
            elif k in ("smtp_enabled", "smtp_use_tls"):
                current[k] = bool(data[k])
            elif k in ("smtp_password", "oauth_client_secret", "oauth_refresh_token", "oauth_access_token"):
                v = str(data[k] or "").strip()
                # Preserve existing secret if UI sent empty string or masked placeholder
                if v and v not in ("••••••••", "********"):
                    current[k] = v
            else:
                current[k] = str(data[k] or "").strip()

    # Keep smtp_enabled synchronized with auth_mode for backwards compatibility
    if data.get("auth_mode") == "gmail_smtp":
        current["smtp_enabled"] = True
        if not current.get("smtp_host"):
            current["smtp_host"] = "smtp.gmail.com"
        if not current.get("smtp_user"):
            current["smtp_user"] = current.get("sender_email") or OFFICIAL_SENDER_EMAIL
    elif data.get("auth_mode") in ("gmail_oauth2", "local_outbox"):
        current["smtp_enabled"] = False

    conn.execute("""
        INSERT INTO cms_settings (key, value_json, updated_by, updated_at)
        VALUES ('email_marketing_settings', ?, ?, ?)
        ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_by=excluded.updated_by, updated_at=excluded.updated_at
    """, (json.dumps(current), updated_by, now_iso()))
    conn.commit()
    return current


def build_gmail_oauth_url(conn, state_token):
    cfg = get_email_settings(conn)
    client_id = str(cfg.get("oauth_client_id") or "").strip()
    redirect_uri = str(cfg.get("oauth_redirect_uri") or "http://localhost:8080/api/public/gmail-oauth/callback").strip()
    if not client_id:
        return {"ok": False, "error": "Enter your Google OAuth 2.0 Client ID and Client Secret first, then click Save Settings."}
    params = urllib.parse.urlencode({
        "client_id": client_id,
        "redirect_uri": redirect_uri,
        "response_type": "code",
        "scope": GMAIL_OAUTH_SCOPE,
        "access_type": "offline",
        "prompt": "consent",
        "login_hint": cfg.get("sender_email") or OFFICIAL_SENDER_EMAIL,
        "state": state_token,
    })
    return {"ok": True, "auth_url": f"https://accounts.google.com/o/oauth2/v2/auth?{params}"}


def exchange_gmail_oauth_code(conn, code):
    cfg = get_email_settings(conn)
    client_id = str(cfg.get("oauth_client_id") or "").strip()
    client_secret = str(cfg.get("oauth_client_secret") or "").strip()
    redirect_uri = str(cfg.get("oauth_redirect_uri") or "http://localhost:8080/api/public/gmail-oauth/callback").strip()
    if not client_id or not client_secret:
        return {"ok": False, "error": "Google OAuth 2.0 Client ID and Client Secret are not configured."}
    post_data = urllib.parse.urlencode({
        "code": code,
        "client_id": client_id,
        "client_secret": client_secret,
        "redirect_uri": redirect_uri,
        "grant_type": "authorization_code",
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=post_data,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            tok = json.loads(resp.read().decode("utf-8"))
        access_token = tok.get("access_token") or ""
        refresh_token = tok.get("refresh_token") or cfg.get("oauth_refresh_token") or ""
        expires_in = int(tok.get("expires_in") or 3500)
        if not access_token:
            return {"ok": False, "error": f"Token exchange failed: {tok}"}
        save_email_settings(conn, {
            "auth_mode": "gmail_oauth2",
            "oauth_access_token": access_token,
            "oauth_refresh_token": refresh_token,
            "oauth_token_expiry": int(time.time()) + max(60, expires_in - 60),
            "oauth_connected_email": cfg.get("sender_email") or OFFICIAL_SENDER_EMAIL,
        }, updated_by="gmail_oauth2")
        return {"ok": True, "connected_email": cfg.get("sender_email") or OFFICIAL_SENDER_EMAIL}
    except Exception as e:
        return {"ok": False, "error": f"Google OAuth token exchange error: {e}"}


def disconnect_gmail_oauth(conn, updated_by="admin"):
    current = get_email_settings(conn)
    current["oauth_refresh_token"] = ""
    current["oauth_access_token"] = ""
    current["oauth_token_expiry"] = 0
    if current.get("auth_mode") == "gmail_oauth2":
        current["auth_mode"] = "local_outbox"
    conn.execute("""
        INSERT INTO cms_settings (key, value_json, updated_by, updated_at)
        VALUES ('email_marketing_settings', ?, ?, ?)
        ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_by=excluded.updated_by, updated_at=excluded.updated_at
    """, (json.dumps(current), updated_by, now_iso()))
    conn.commit()
    return True


def _refresh_gmail_access_token(conn, settings):
    now_ts = int(time.time())
    if settings.get("oauth_access_token") and int(settings.get("oauth_token_expiry") or 0) > now_ts + 30:
        return settings["oauth_access_token"]
    refresh_token = str(settings.get("oauth_refresh_token") or "").strip()
    client_id = str(settings.get("oauth_client_id") or "").strip()
    client_secret = str(settings.get("oauth_client_secret") or "").strip()
    if not refresh_token or not client_id or not client_secret:
        raise RuntimeError("Gmail OAuth 2.0 is not authorized yet. Connect infoarvisioneyecare@gmail.com in Email Settings.")
    post_data = urllib.parse.urlencode({
        "client_id": client_id,
        "client_secret": client_secret,
        "refresh_token": refresh_token,
        "grant_type": "refresh_token",
    }).encode("utf-8")
    req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=post_data,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        tok = json.loads(resp.read().decode("utf-8"))
    new_token = tok.get("access_token") or ""
    if not new_token:
        raise RuntimeError(f"Failed to refresh Gmail OAuth token: {tok}")
    expires_in = int(tok.get("expires_in") or 3500)
    save_email_settings(conn, {
        "oauth_access_token": new_token,
        "oauth_token_expiry": now_ts + max(60, expires_in - 60),
    }, updated_by="gmail_oauth2_refresh")
    return new_token


def init_email_tables(conn):
    cur = conn.cursor()
    cur.executescript("""
    CREATE TABLE IF NOT EXISTS email_subscribers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER,
        name TEXT NOT NULL DEFAULT 'Customer',
        email TEXT UNIQUE COLLATE NOCASE NOT NULL,
        registration_date TEXT NOT NULL,
        subscription_status TEXT NOT NULL DEFAULT 'subscribed',
        category TEXT NOT NULL DEFAULT 'General Travel',
        verification_status TEXT NOT NULL DEFAULT 'unverified',
        verify_token TEXT NOT NULL,
        unsubscribe_token TEXT NOT NULL,
        source TEXT NOT NULL DEFAULT 'signup',
        last_engaged_at TEXT,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS corporate_contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        company_name TEXT NOT NULL,
        contact_name TEXT NOT NULL,
        email TEXT UNIQUE COLLATE NOCASE NOT NULL,
        phone TEXT DEFAULT '',
        industry TEXT DEFAULT 'Corporate Travel',
        designation TEXT DEFAULT 'Travel Manager',
        subscription_status TEXT NOT NULL DEFAULT 'subscribed',
        notes TEXT DEFAULT '',
        unsubscribe_token TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS email_templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        template_type TEXT NOT NULL DEFAULT 'promotional',
        category TEXT NOT NULL DEFAULT 'promotional',
        subject TEXT NOT NULL,
        headline TEXT NOT NULL DEFAULT '',
        body_html TEXT NOT NULL,
        banner_url TEXT DEFAULT '',
        gallery_json TEXT NOT NULL DEFAULT '[]',
        package_details TEXT DEFAULT '',
        price_label TEXT DEFAULT '',
        cta_text TEXT NOT NULL DEFAULT 'Explore Packages',
        cta_url TEXT NOT NULL DEFAULT '/',
        cta2_text TEXT DEFAULT '',
        cta2_url TEXT DEFAULT '',
        is_system INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS email_automation_rules (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        trigger_key TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        email_class TEXT NOT NULL DEFAULT 'transactional',
        template_id INTEGER,
        is_enabled INTEGER NOT NULL DEFAULT 1,
        inactive_days INTEGER NOT NULL DEFAULT 30,
        triggered_count INTEGER NOT NULL DEFAULT 0,
        last_triggered_at TEXT,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS email_campaigns (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        campaign_type TEXT NOT NULL DEFAULT 'promotional',
        campaign_category TEXT NOT NULL DEFAULT 'special_discount',
        audience_type TEXT NOT NULL DEFAULT 'all_customers',
        audience_filter_json TEXT NOT NULL DEFAULT '{}',
        subject TEXT NOT NULL,
        headline TEXT DEFAULT '',
        plain_message TEXT DEFAULT '',
        html_content TEXT NOT NULL,
        banner_url TEXT DEFAULT '',
        images_json TEXT NOT NULL DEFAULT '[]',
        package_details TEXT DEFAULT '',
        price_label TEXT DEFAULT '',
        cta_text TEXT DEFAULT 'Book Now',
        cta_url TEXT DEFAULT '/',
        cta2_text TEXT DEFAULT 'Explore Packages',
        cta2_url TEXT DEFAULT '/eyeglasses.html',
        status TEXT NOT NULL DEFAULT 'draft',
        scheduled_at TEXT,
        sent_at TEXT,
        created_by TEXT NOT NULL DEFAULT 'admin',
        total_recipients INTEGER NOT NULL DEFAULT 0,
        delivered_count INTEGER NOT NULL DEFAULT 0,
        failed_count INTEGER NOT NULL DEFAULT 0,
        open_count INTEGER NOT NULL DEFAULT 0,
        click_count INTEGER NOT NULL DEFAULT 0,
        bounce_count INTEGER NOT NULL DEFAULT 0,
        unsubscribe_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS email_delivery_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        campaign_id INTEGER,
        rule_key TEXT DEFAULT '',
        email_class TEXT NOT NULL DEFAULT 'promotional',
        recipient_name TEXT DEFAULT '',
        recipient_email TEXT NOT NULL,
        subject TEXT NOT NULL,
        rendered_html TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'delivered',
        error_message TEXT DEFAULT '',
        tracking_token TEXT UNIQUE NOT NULL,
        opened_at TEXT,
        open_count INTEGER NOT NULL DEFAULT 0,
        clicked_at TEXT,
        click_count INTEGER NOT NULL DEFAULT 0,
        unsubscribed_at TEXT,
        delivery_mode TEXT NOT NULL DEFAULT 'local_outbox',
        created_at TEXT NOT NULL
    );
    """)

    # Safe non-destructive schema upgrades for marketing consent, attachments & sender tracking
    def _add_col(tbl, col, ddl):
        cols = {r[1] for r in cur.execute(f"PRAGMA table_info({tbl})").fetchall()}
        if col not in cols:
            cur.execute(f"ALTER TABLE {tbl} ADD COLUMN {col} {ddl}")

    _add_col("email_subscribers", "marketing_consent", "INTEGER NOT NULL DEFAULT 1")
    _add_col("email_subscribers", "consent_updated_at", "TEXT DEFAULT ''")
    _add_col("corporate_contacts", "marketing_consent", "INTEGER NOT NULL DEFAULT 1")
    _add_col("email_campaigns", "attachments_json", "TEXT NOT NULL DEFAULT '[]'")
    _add_col("email_campaigns", "skipped_unconsented", "INTEGER NOT NULL DEFAULT 0")
    _add_col("email_delivery_logs", "attachments_json", "TEXT NOT NULL DEFAULT '[]'")
    _add_col("email_delivery_logs", "sender_email", f"TEXT DEFAULT '{OFFICIAL_SENDER_EMAIL}'")

    # Seed or migrate default Email Settings to Official AR Vision Eye Care Gmail Sender
    existing_set_row = cur.execute("SELECT value_json FROM cms_settings WHERE key='email_marketing_settings'").fetchone()
    if not existing_set_row:
        cur.execute("""
            INSERT INTO cms_settings (key, value_json, updated_by, updated_at)
            VALUES ('email_marketing_settings', ?, 'system', ?)
        """, (json.dumps(DEFAULT_EMAIL_SETTINGS), now_iso()))
    else:
        try:
            saved_s = json.loads(existing_set_row[0] or "{}")
            if saved_s.get("sender_email") in ("", None, "hello@wonderlightadventure.com") or "wonderlight" in str(saved_s.get("company_name") or "").lower():
                merged_s = dict(DEFAULT_EMAIL_SETTINGS)
                merged_s.update(saved_s)
                merged_s["company_name"] = "AR Vision Eye Care"
                merged_s["sender_name"] = "AR Vision Eye Care"
                merged_s["sender_email"] = OFFICIAL_SENDER_EMAIL
                merged_s["reply_to"] = OFFICIAL_SENDER_EMAIL
                merged_s["contact_info"] = "AR Vision Eye Care • Helpline: 1800-111-111 • infoarvisioneyecare@gmail.com"
                merged_s["smtp_host"] = merged_s.get("smtp_host") or "smtp.gmail.com"
                merged_s["smtp_user"] = OFFICIAL_SENDER_EMAIL
                merged_s["hourly_limit"] = min(100, int(merged_s.get("hourly_limit") or 80))
                merged_s["daily_limit"] = min(500, int(merged_s.get("daily_limit") or 450))
                cur.execute("UPDATE cms_settings SET value_json=?, updated_at=? WHERE key='email_marketing_settings'", (json.dumps(merged_s), now_iso()))
        except Exception:
            pass

    # Seed Professional HTML Templates (all 6 requested + Order & Verification templates)
    ts = now_iso()
    default_templates = [
        (
            "welcome-email",
            "Welcome Email Template",
            "transactional",
            "welcome",
            "Welcome to Wonderlight Adventure, {{customer_name}}! ✨ Your Journey Begins",
            "Welcome Aboard, {{customer_name}}!",
            "<p>Thank you for joining <strong>Wonderlight Adventure</strong>! We craft unforgettable holidays, curated group tours, scenic getaways, and bespoke corporate travel experiences tailored to your style.</p><p>As a special welcome gift, enjoy exclusive member-only early access to our newest itineraries and flat <strong>15% OFF</strong> on your first booking.</p>",
            "/static5.lenskart.com/media/uploads/desktop-home/new-assets/trending/masaba-x-john-jacobs.jpg",
            json.dumps([]),
            "Himalayan Retreat (5D/4N) • Goa Coastal Escape (4D/3N) • Kerala Backwaters Luxury Tour (6D/5N)",
            "Welcome Offer: Flat 15% OFF — Code: WELCOME15",
            "Explore Packages",
            "/eyeglasses.html",
            "Book Now",
            "/HTO",
            1,
        ),
        (
            "promotional-email",
            "Promotional Email Template",
            "promotional",
            "promotional",
            "Exclusive Member Offer from Wonderlight Adventure — Save Up to 30%!",
            "Limited-Time Adventure Deals Just For You",
            "<p>Hello {{customer_name}},</p><p>Ready for your next escape? We've unlocked exclusive promotional pricing across our most popular weekend retreats, international packages, and luxury family tours.</p><p>Book before the offer closes to lock in complimentary airport transfers and flexible rescheduling.</p>",
            "/static5.lenskart.com/media/uploads/desktop-home/new-assets/trending/dark-knight.jpg",
            json.dumps([]),
            "All-Inclusive Weekend Escapes • Family Holiday Combos • Complimentary Guided Tours",
            "Starting at ₹9,999 per person (Save 30%)",
            "Book Now",
            "/offers",
            "Explore Packages",
            "/eyeglasses.html",
            1,
        ),
        (
            "travel-package-ad",
            "Travel Package Advertisement Template",
            "promotional",
            "package_ad",
            "New Launch: Handcrafted Adventure & Luxury Travel Packages 2026",
            "Discover Our Newly Launched Signature Packages",
            "<p>Hi {{customer_name}},</p><p>Introducing our brand-new seasonal travel collection designed by Wonderlight Adventure destination specialists—complete with boutique stays, curated excursions, and 24/7 concierge care.</p>",
            "/static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/aviator.jpg",
            json.dumps([]),
            "Ladakh Scenic Expedition (7D/6N) • Bali Island Retreat (6D/5N) • Switzerland Alpine Tour (8D/7N)",
            "Early Bird Starting ₹18,499",
            "Book Now",
            "/eyeglasses.html",
            "View Full Itinerary",
            "/offers",
            1,
        ),
        (
            "corporate-partnership",
            "Corporate Partnership Email Template",
            "corporate",
            "corporate",
            "Corporate Travel, Offsites & MICE Partnership — Wonderlight Adventure",
            "Elevate Your Team Offsites & Corporate Travel",
            "<p>Dear {{customer_name}},</p><p>Wonderlight Adventure partners with leading organizations to deliver seamless executive travel, leadership retreats, incentive group tours, and end-to-end MICE event logistics with dedicated GST billing and corporate SLA support.</p><p>We would love to share a customized proposal tailored to your team size and annual travel calendar.</p>",
            "/static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/square.jpg",
            json.dumps([]),
            "Executive Retreats (20–500 Pax) • Dedicated Account Manager • Custom Incentive Packages • GST Corporate Billing",
            "Custom Corporate Tariff & Volume Discounts",
            "Request Proposal",
            "/stores",
            "Explore Corporate Packages",
            "/offers",
            1,
        ),
        (
            "booking-confirmation",
            "Booking Confirmation Template",
            "transactional",
            "booking",
            "Booking Confirmed — Wonderlight Adventure Ref #{{reference_id}}",
            "Your Booking Is Confirmed!",
            "<p>Hello {{customer_name}},</p><p>We are delighted to confirm your booking with <strong>Wonderlight Adventure</strong>. Our team has reserved your slot and will share reminders ahead of your scheduled date.</p><p><strong>Details:</strong> {{details_summary}}</p>",
            "",
            json.dumps([]),
            "Reference ID: {{reference_id}} • Verified & Confirmed",
            "Status: Confirmed",
            "View My Account",
            "/",
            "Contact Support",
            "/stores",
            1,
        ),
        (
            "festival-offer",
            "Festival Offer Template",
            "promotional",
            "festival",
            "Festive & Holiday Bonanza — Celebrate with Wonderlight Adventure!",
            "Festive Holiday Packages & New Year Specials",
            "<p>Warm festive greetings, {{customer_name}}!</p><p>Celebrate this holiday season with unforgettable memories. Enjoy zero-cost EMI, group discounts for families and friends, and bonus festive vouchers on every package booked this week.</p>",
            "/static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses/round.jpg",
            json.dumps([]),
            "New Year Gala Getaways • Diwali & Winter Snow Escapes • Group Tour Extra 10% OFF",
            "Festive Code: FESTIVE25 — Up to ₹5,000 OFF",
            "Book Festive Package",
            "/offers",
            "Explore Packages",
            "/eyeglasses.html",
            1,
        ),
        (
            "order-confirmation",
            "Order Confirmation Template",
            "transactional",
            "order",
            "Order Confirmed (#{{reference_id}}) — Thank You for Ordering!",
            "Thank You! Your Order Is Confirmed",
            "<p>Hello {{customer_name}},</p><p>We have received your order and our fulfillment team is preparing it with care.</p><p><strong>Order Summary:</strong> {{details_summary}}</p>",
            "",
            json.dumps([]),
            "Order Reference: {{reference_id}}",
            "Total Paid: {{price_label}}",
            "Track Order",
            "/cart",
            "Continue Exploring",
            "/eyeglasses.html",
            1,
        ),
        (
            "account-verification",
            "Account Email Verification Template",
            "transactional",
            "verification",
            "Verify Your Email Address — Wonderlight Adventure",
            "Please Verify Your Email Address",
            "<p>Hi {{customer_name}},</p><p>Welcome to Wonderlight Adventure! Click the button below to verify your email address and activate full access to booking alerts, digital itineraries, and exclusive member offers.</p>",
            "",
            json.dumps([]),
            "One-Click Secure Email Verification",
            "Account Security",
            "Verify Email Address",
            "{{verify_url}}",
            "",
            "",
            1,
        ),
        (
            "reengagement-offer",
            "Inactive Customer Re-Engagement Template",
            "promotional",
            "reengagement",
            "We Miss You at Wonderlight Adventure — Come Back with ₹1,500 OFF!",
            "It's Been a While, {{customer_name}}!",
            "<p>We noticed you haven't explored our latest travel packages recently. A lot of exciting new destinations and seasonal offers have arrived since your last visit!</p><p>Enjoy an exclusive comeback voucher valid on your next booking.</p>",
            "",
            json.dumps([]),
            "Exclusive Comeback Reward • Valid on All Packages",
            "Flat ₹1,500 OFF — Code: COMEBACK1500",
            "Explore New Packages",
            "/offers",
            "Book Now",
            "/eyeglasses.html",
            1,
        ),
        (
            "support-communication",
            "Customer Support Notification Template",
            "transactional",
            "support",
            "Support Update (#{{reference_id}}) — AR Vision Eye Care",
            "Customer Support Update",
            "<p>Hello {{customer_name}},</p><p>Our AR Vision Eye Care Support Team has an update regarding your support case <strong>#{{reference_id}}</strong>.</p><p>{{details_summary}}</p><p>Simply reply directly to this email (<strong>infoarvisioneyecare@gmail.com</strong>) if you need further assistance.</p>",
            "",
            json.dumps([]),
            "Support Ticket: {{reference_id}}",
            "AR Vision Support Desk",
            "Visit Help Center",
            "/gfaq",
            "Find a Store",
            "/stores",
            1,
        ),
    ]

    # Demo email templates auto-seeding disabled — create your own templates in Admin Portal
    # Sync any existing customers who already have an email address into email_subscribers
    existing_custs = cur.execute("SELECT id, full_name, username, email, created_at, last_active_at FROM customers WHERE email != ''").fetchall()
    for c in existing_custs:
        em = str(c["email"] or "").strip().lower()
        if "@" not in em:
            continue
        cur.execute("""
            INSERT OR IGNORE INTO email_subscribers
            (customer_id, name, email, registration_date, subscription_status, category, verification_status, verify_token, unsubscribe_token, source, last_engaged_at, created_at)
            VALUES (?, ?, ?, ?, 'subscribed', 'General Travel', 'unverified', ?, ?, 'signup', ?, ?)
        """, (
            c["id"],
            c["full_name"] or c["username"] or "Customer",
            em,
            c["created_at"] or ts,
            uuid.uuid4().hex,
            uuid.uuid4().hex,
            c["last_active_at"] or c["created_at"] or ts,
            c["created_at"] or ts,
        ))

    conn.commit()


def _abs_url(base_url, path_or_url):
    if not path_or_url:
        return base_url
    s = str(path_or_url).strip()
    if s.startswith("http://") or s.startswith("https://") or s.startswith("mailto:"):
        return s
    return base_url.rstrip("/") + "/" + s.lstrip("/")


def render_email_html(settings, payload, tracking_token="", unsubscribe_token="", verify_token="", variables=None):
    variables = variables or {}
    base_url = settings.get("website_url") or "http://localhost:8080"
    company = html.escape(settings.get("company_name") or "Wonderlight Adventure")
    logo_url = _abs_url(base_url, settings.get("company_logo") or "/public/images/ar-vision-logo.png")
    contact_info = html.escape(settings.get("contact_info") or "")

    def sub_vars(text):
        out = str(text or "")
        for k, v in variables.items():
            out = out.replace("{{" + k + "}}", str(v))
        if verify_token:
            out = out.replace("{{verify_url}}", f"{base_url.rstrip('/')}/api/public/email/verify?t={verify_token}")
        return out

    headline = html.escape(sub_vars(payload.get("headline") or payload.get("subject") or company))
    body_html = sub_vars(payload.get("body_html") or payload.get("plain_message") or "")
    if "<p" not in body_html.lower() and "<div" not in body_html.lower() and "<br" not in body_html.lower():
        body_html = "<p style='margin:0 0 12px 0;'>" + html.escape(body_html).replace("\n", "<br>") + "</p>"

    banner_url = str(payload.get("banner_url") or "").strip()
    banner_html = ""
    if banner_url:
        b_abs = html.escape(_abs_url(base_url, banner_url))
        banner_html = f"<div style='margin:0 0 18px 0;border-radius:10px;overflow:hidden;'><img src='{b_abs}' alt='Banner' style='width:100%;max-height:240px;object-fit:cover;display:block;' /></div>"

    images = payload.get("images") or []
    if isinstance(images, str):
        try:
            images = json.loads(images)
        except Exception:
            images = []
    gallery_html = ""
    if images:
        imgs = "".join(
            f"<td style='padding:4px;width:{max(25, int(100 / min(3, len(images))))}%;'><img src='{html.escape(_abs_url(base_url, u))}' alt='Gallery' style='width:100%;height:110px;object-fit:cover;border-radius:8px;display:block;' /></td>"
            for u in images[:6] if str(u).strip()
        )
        if imgs:
            gallery_html = f"<table role='presentation' width='100%' cellspacing='0' cellpadding='0' style='margin:14px 0;'><tr>{imgs}</tr></table>"

    pkg_details = sub_vars(payload.get("package_details") or "")
    price_label = sub_vars(payload.get("price_label") or "")
    pkg_html = ""
    if pkg_details or price_label:
        pkg_html = (
            "<div style='background:#FAF4E4;border:1px solid #E5D4A6;border-left:4px solid #F5B700;border-radius:10px;padding:14px 16px;margin:16px 0;'>"
            + (f"<div style='font-size:13px;font-weight:700;color:#0B4635;margin-bottom:4px;'>✨ Featured Package &amp; Details</div>" if pkg_details else "")
            + (f"<div style='font-size:13px;color:#334155;line-height:1.55;'>{html.escape(pkg_details)}</div>" if pkg_details else "")
            + (f"<div style='margin-top:8px;display:inline-block;background:#0B4635;color:#F5B700;font-size:12.5px;font-weight:800;padding:4px 12px;border-radius:999px;'>{html.escape(price_label)}</div>" if price_label else "")
            + "</div>"
        )

    def tracked_link(raw_url):
        dest = _abs_url(base_url, sub_vars(raw_url))
        if tracking_token and "/api/public/email/verify" not in dest:
            return f"{base_url.rstrip('/')}/api/public/email/click?t={tracking_token}&url={urllib.parse.quote(dest, safe='')}"
        return dest

    cta_text = sub_vars(payload.get("cta_text") or "")
    cta_url = payload.get("cta_url") or base_url
    cta2_text = sub_vars(payload.get("cta2_text") or "")
    cta2_url = payload.get("cta2_url") or ""

    buttons = ""
    if cta_text:
        buttons += f"<a href='{html.escape(tracked_link(cta_url))}' style='display:inline-block;background:#F5B700;color:#06261C;text-decoration:none;font-weight:800;font-size:14px;padding:12px 24px;border-radius:999px;margin:4px 6px;'>{html.escape(cta_text)}</a>"
    if cta2_text and cta2_url:
        buttons += f"<a href='{html.escape(tracked_link(cta2_url))}' style='display:inline-block;background:#0B4635;color:#FAF4E4;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:999px;border:1px solid #14805E;margin:4px 6px;'>{html.escape(cta2_text)}</a>"
    cta_block = f"<div style='text-align:center;margin:22px 0 12px 0;'>{buttons}</div>" if buttons else ""

    email_class = str(payload.get("email_class") or payload.get("campaign_type") or "promotional").lower()
    unsub_html = ""
    if email_class != "transactional" and unsubscribe_token:
        unsub_url = f"{base_url.rstrip('/')}/api/public/email/unsubscribe?t={unsubscribe_token}"
        unsub_html = f"<div style='margin-top:8px;'><a href='{html.escape(unsub_url)}' style='color:#94a3b8;text-decoration:underline;font-size:11px;'>Unsubscribe from marketing emails</a></div>"

    pixel_html = ""
    if tracking_token:
        px_url = f"{base_url.rstrip('/')}/api/public/email/open?t={tracking_token}"
        pixel_html = f"<img src='{html.escape(px_url)}' width='1' height='1' alt='' style='display:none;' />"

    return f"""<!DOCTYPE html>
<html>
<head><title>{headline}</title></head>
<body style="margin:0;padding:0;background:#F3E8D0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;background:#F3E8D0;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 12px 34px rgba(6,38,28,0.14);border:1px solid #e2d5b8;">
          <tr>
            <td style="background:linear-gradient(135deg,#06261C 0%,#0B4635 60%,#0f5c45 100%);padding:22px 28px;border-bottom:3px solid #F5B700;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <img src="{html.escape(logo_url)}" alt="{company}" style="height:40px;border-radius:6px;background:#FAF4E4;padding:3px;vertical-align:middle;" />
                    <span style="color:#FAF4E4;font-size:18px;font-weight:800;margin-left:10px;vertical-align:middle;">{company}</span>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="background:rgba(245,183,0,0.18);color:#F5B700;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;border:1px solid rgba(245,183,0,0.4);">{html.escape(email_class.upper())}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px;">
              {banner_html}
              <h1 style="margin:0 0 14px 0;font-size:22px;line-height:1.3;color:#0B4635;">{headline}</h1>
              <div style="font-size:14.5px;line-height:1.65;color:#334155;">{body_html}</div>
              {gallery_html}
              {pkg_html}
              {cta_block}
            </td>
          </tr>
          <tr>
            <td style="background:#06261C;color:#cbd5e1;padding:18px 28px;text-align:center;font-size:12px;line-height:1.6;">
              <div style="color:#F5B700;font-weight:700;margin-bottom:4px;">{company}</div>
              <div>{contact_info}</div>
              <div style="margin-top:4px;"><a href="{html.escape(base_url)}" style="color:#5eead4;text-decoration:none;">{html.escape(base_url)}</a></div>
              {unsub_html}
              {pixel_html}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""


def check_rate_limits(conn, count_needed=1):
    settings = get_email_settings(conn)
    hourly_lim = int(settings.get("hourly_limit") or 250)
    daily_lim = int(settings.get("daily_limit") or 1500)
    now = datetime.datetime.now()
    hour_ago = (now - datetime.timedelta(hours=1)).strftime("%Y-%m-%d %H:%M:%S")
    day_ago = (now - datetime.timedelta(hours=24)).strftime("%Y-%m-%d %H:%M:%S")
    sent_hour = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE created_at >= ?", (hour_ago,)).fetchone()[0]
    sent_day = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE created_at >= ?", (day_ago,)).fetchone()[0]
    ok = (sent_hour + count_needed <= hourly_lim) and (sent_day + count_needed <= daily_lim)
    return {
        "ok": ok,
        "sent_hour": sent_hour,
        "hourly_limit": hourly_lim,
        "sent_day": sent_day,
        "daily_limit": daily_lim,
    }


def _build_mime_message(settings, to_email, subject, html_body, attachments=None):
    sender_name = settings.get("sender_name") or "AR Vision Eye Care"
    sender_email = settings.get("sender_email") or OFFICIAL_SENDER_EMAIL

    msg = MIMEMultipart("mixed")
    msg["Subject"] = subject
    msg["From"] = f"{sender_name} <{sender_email}>"
    msg["To"] = to_email
    if settings.get("reply_to"):
        msg["Reply-To"] = settings["reply_to"]

    alt = MIMEMultipart("alternative")
    plain_fallback = re.sub(r"<[^>]+>", " ", html_body or "")
    plain_fallback = re.sub(r"\s+", " ", plain_fallback).strip()
    alt.attach(MIMEText(plain_fallback[:2000] or subject, "plain", "utf-8"))
    alt.attach(MIMEText(html_body, "html", "utf-8"))
    msg.attach(alt)

    for att in (attachments or []):
        try:
            fname = os.path.basename(str(att.get("filename") or "attachment.bin"))
            raw_bytes = None
            if att.get("data_base64"):
                b64 = str(att["data_base64"])
                if "," in b64 and b64.startswith("data:"):
                    b64 = b64.split(",", 1)[1]
                raw_bytes = base64.b64decode(b64)
            elif att.get("path"):
                rel = str(att["path"]).lstrip("/\\")
                full = os.path.join(BASE_DIR, rel)
                if os.path.isfile(full):
                    with open(full, "rb") as af:
                        raw_bytes = af.read()
            if raw_bytes is None:
                continue
            ctype = att.get("content_type") or mimetypes.guess_type(fname)[0] or "application/octet-stream"
            maintype, subtype = ctype.split("/", 1) if "/" in ctype else ("application", "octet-stream")
            part = MIMEBase(maintype, subtype)
            part.set_payload(raw_bytes)
            encoders.encode_base64(part)
            part.add_header("Content-Disposition", f'attachment; filename="{fname}"')
            msg.attach(part)
        except Exception:
            pass
    return msg


def _send_via_smtp(settings, to_email, subject, html_body, attachments=None):
    import ssl
    host = os.environ.get("SMTP_HOST") or settings.get("smtp_host") or "smtp.gmail.com"
    port = int(os.environ.get("SMTP_PORT") or settings.get("smtp_port") or 587)
    user = os.environ.get("SMTP_USER") or settings.get("smtp_user") or settings.get("sender_email") or OFFICIAL_SENDER_EMAIL
    pw = str(os.environ.get("SMTP_PASSWORD") or settings.get("smtp_password") or "").replace(" ", "").strip()
    use_tls = bool(settings.get("smtp_use_tls", True))
    sender_email = os.environ.get("SMTP_FROM") or settings.get("sender_email") or user or OFFICIAL_SENDER_EMAIL

    if not pw:
        raise RuntimeError("SMTP password is not configured. Set it in Admin Portal Email Settings or SMTP_PASSWORD env var.")

    msg = _build_mime_message(settings, to_email, subject, html_body, attachments=attachments)
    ctx = ssl.create_default_context()

    # Try configured port first, then automatically fall back between 587 (STARTTLS) and 465 (SSL)
    attempts = [(port, "ssl" if port == 465 else ("starttls" if use_tls else "plain"))]
    if port == 587:
        attempts.append((465, "ssl"))
    elif port == 465:
        attempts.append((587, "starttls"))

    last_err = None
    for att_port, mode in attempts:
        try:
            if mode == "ssl":
                with smtplib.SMTP_SSL(host, att_port, timeout=15, context=ctx) as server:
                    server.ehlo()
                    if user and pw:
                        server.login(user, pw)
                    server.sendmail(sender_email, [to_email], msg.as_string())
            else:
                with smtplib.SMTP(host, att_port, timeout=15) as server:
                    server.ehlo()
                    if mode == "starttls":
                        server.starttls(context=ctx)
                        server.ehlo()
                    if user and pw:
                        server.login(user, pw)
                    server.sendmail(sender_email, [to_email], msg.as_string())
            return
        except Exception as e:
            last_err = e
    raise last_err


def _send_via_gmail_oauth2(conn, settings, to_email, subject, html_body, attachments=None):
    access_token = _refresh_gmail_access_token(conn, settings)
    msg = _build_mime_message(settings, to_email, subject, html_body, attachments=attachments)
    raw_b64url = base64.urlsafe_b64encode(msg.as_bytes()).decode("ascii")
    payload = json.dumps({"raw": raw_b64url}).encode("utf-8")
    req = urllib.request.Request(
        "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
        data=payload,
        headers={
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def dispatch_single_email(conn, recipient_name, recipient_email, payload, campaign_id=None, rule_key="", unsubscribe_token="", verify_token="", variables=None, attachments=None):
    email_addr = str(recipient_email or "").strip().lower()
    if not email_addr or "@" not in email_addr or "." not in email_addr.split("@")[-1]:
        return {"ok": False, "status": "bounced", "error": "Invalid email address"}

    settings = get_email_settings(conn)
    sender_email = settings.get("sender_email") or OFFICIAL_SENDER_EMAIL
    tracking_token = uuid.uuid4().hex
    vars_all = dict(variables or {})
    vars_all.setdefault("customer_name", recipient_name or "Valued Customer")

    subj_raw = str(payload.get("subject") or "Message from AR Vision Eye Care")
    for k, v in vars_all.items():
        subj_raw = subj_raw.replace("{{" + k + "}}", str(v))

    rendered_html = render_email_html(
        settings,
        payload,
        tracking_token=tracking_token,
        unsubscribe_token=unsubscribe_token,
        verify_token=verify_token,
        variables=vars_all,
    )

    atts = attachments if attachments is not None else (payload.get("attachments") or [])
    if isinstance(atts, str):
        try:
            atts = json.loads(atts)
        except Exception:
            atts = []
    att_meta = [{"filename": a.get("filename", "file"), "path": a.get("path", ""), "size": a.get("size", 0)} for a in atts if isinstance(a, dict)]

    status = "delivered"
    err_msg = ""
    auth_mode = str(settings.get("auth_mode") or ("gmail_smtp" if settings.get("smtp_enabled") else "local_outbox")).strip()
    delivery_mode = "local_outbox"

    if auth_mode == "gmail_oauth2" and settings.get("oauth_refresh_token"):
        delivery_mode = "gmail_oauth2"
        try:
            _send_via_gmail_oauth2(conn, settings, email_addr, subj_raw, rendered_html, attachments=atts)
        except Exception as e:
            status = "failed"
            err_msg = str(e)[:280]
    elif (auth_mode == "gmail_smtp" or settings.get("smtp_enabled")) and settings.get("smtp_host"):
        delivery_mode = "gmail_smtp"
        try:
            _send_via_smtp(settings, email_addr, subj_raw, rendered_html, attachments=atts)
        except Exception as e:
            status = "failed"
            err_msg = str(e)[:280]

    email_class = str(payload.get("email_class") or payload.get("campaign_type") or "promotional").lower()
    cur = conn.execute("""
        INSERT INTO email_delivery_logs
        (campaign_id, rule_key, email_class, recipient_name, recipient_email, sender_email, subject, rendered_html, attachments_json, status, error_message, tracking_token, delivery_mode, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        campaign_id,
        rule_key,
        email_class,
        recipient_name or "Customer",
        email_addr,
        sender_email,
        subj_raw,
        rendered_html,
        json.dumps(att_meta),
        status,
        err_msg,
        tracking_token,
        delivery_mode,
        now_iso(),
    ))
    conn.commit()
    return {
        "ok": status == "delivered",
        "id": cur.lastrowid,
        "status": status,
        "delivery_mode": delivery_mode,
        "sender_email": sender_email,
        "error": err_msg,
        "tracking_token": tracking_token,
    }


def retry_failed_email(conn, log_id):
    row = conn.execute("SELECT * FROM email_delivery_logs WHERE id=?", (log_id,)).fetchone()
    if not row:
        return {"ok": False, "error": "Delivery log not found"}
    row = dict(row)
    try:
        atts = json.loads(row.get("attachments_json") or "[]")
    except Exception:
        atts = []
    settings = get_email_settings(conn)
    auth_mode = str(settings.get("auth_mode") or ("gmail_smtp" if settings.get("smtp_enabled") else "local_outbox"))
    status = "delivered"
    err_msg = ""
    mode = "local_outbox"
    if auth_mode == "gmail_oauth2" and settings.get("oauth_refresh_token"):
        mode = "gmail_oauth2"
        try:
            _send_via_gmail_oauth2(conn, settings, row["recipient_email"], row["subject"], row["rendered_html"], attachments=atts)
        except Exception as e:
            status = "failed"
            err_msg = str(e)[:280]
    elif (auth_mode == "gmail_smtp" or settings.get("smtp_enabled")) and settings.get("smtp_host"):
        mode = "gmail_smtp"
        try:
            _send_via_smtp(settings, row["recipient_email"], row["subject"], row["rendered_html"], attachments=atts)
        except Exception as e:
            status = "failed"
            err_msg = str(e)[:280]
    conn.execute("UPDATE email_delivery_logs SET status=?, error_message=?, delivery_mode=? WHERE id=?", (status, err_msg, mode, log_id))
    conn.commit()
    return {"ok": status == "delivered", "status": status, "delivery_mode": mode, "error": err_msg}


def register_subscriber_from_signup(conn, customer_id, full_name, email, category="Eyewear Customer", marketing_consent=True):
    em = str(email or "").strip().lower()
    if not em or "@" not in em:
        return None
    ts = now_iso()
    consent_val = 1 if marketing_consent else 0
    existing = conn.execute("SELECT * FROM email_subscribers WHERE LOWER(email)=LOWER(?)", (em,)).fetchone()
    if existing:
        conn.execute("""
            UPDATE email_subscribers
            SET customer_id=COALESCE(customer_id, ?),
                name=COALESCE(NULLIF(?, ''), name),
                marketing_consent=?,
                consent_updated_at=?,
                last_engaged_at=?
            WHERE id=?
        """, (customer_id, full_name, consent_val, ts, ts, existing["id"]))
        conn.commit()
        return dict(conn.execute("SELECT * FROM email_subscribers WHERE id=?", (existing["id"],)).fetchone())

    vtok = uuid.uuid4().hex
    utok = uuid.uuid4().hex
    cur = conn.execute("""
        INSERT INTO email_subscribers
        (customer_id, name, email, registration_date, subscription_status, marketing_consent, consent_updated_at, category, verification_status, verify_token, unsubscribe_token, source, last_engaged_at, created_at)
        VALUES (?, ?, ?, ?, 'subscribed', ?, ?, ?, 'unverified', ?, ?, 'signup', ?, ?)
    """, (customer_id, full_name or "Customer", em, ts, consent_val, ts, category, vtok, utok, ts, ts))
    conn.commit()
    return dict(conn.execute("SELECT * FROM email_subscribers WHERE id=?", (cur.lastrowid,)).fetchone())


def trigger_automation_rule(conn, trigger_key, recipient_name, recipient_email, variables=None, unsubscribe_token="", verify_token=""):
    em = str(recipient_email or "").strip().lower()
    if not em or "@" not in em:
        return {"ok": False, "skipped": True, "reason": "No valid email"}

    rule = conn.execute("SELECT * FROM email_automation_rules WHERE trigger_key=?", (trigger_key,)).fetchone()
    if not rule or not rule["is_enabled"]:
        return {"ok": False, "skipped": True, "reason": "Rule disabled"}

    # Strictly respect marketing consent & opt-out for all promotional automations
    if rule["email_class"] != "transactional":
        sub = conn.execute("SELECT subscription_status, marketing_consent, unsubscribe_token FROM email_subscribers WHERE LOWER(email)=LOWER(?)", (em,)).fetchone()
        if sub and (sub["subscription_status"] != "subscribed" or int(sub["marketing_consent"] or 0) != 1):
            return {"ok": False, "skipped": True, "reason": "Subscriber opted out or has not given marketing consent"}
        if sub and not unsubscribe_token:
            unsubscribe_token = sub["unsubscribe_token"]

    tpl = conn.execute("SELECT * FROM email_templates WHERE id=?", (rule["template_id"],)).fetchone() if rule["template_id"] else None
    if not tpl:
        return {"ok": False, "skipped": True, "reason": "No template linked"}

    payload = {
        "email_class": rule["email_class"],
        "subject": tpl["subject"],
        "headline": tpl["headline"],
        "body_html": tpl["body_html"],
        "banner_url": tpl["banner_url"],
        "images": tpl["gallery_json"],
        "package_details": tpl["package_details"],
        "price_label": tpl["price_label"],
        "cta_text": tpl["cta_text"],
        "cta_url": tpl["cta_url"],
        "cta2_text": tpl["cta2_text"],
        "cta2_url": tpl["cta2_url"],
    }
    res = dispatch_single_email(
        conn,
        recipient_name,
        em,
        payload,
        campaign_id=None,
        rule_key=trigger_key,
        unsubscribe_token=unsubscribe_token,
        verify_token=verify_token,
        variables=variables,
    )
    if res.get("ok"):
        conn.execute("""
            UPDATE email_automation_rules
            SET triggered_count = triggered_count + 1, last_triggered_at = ?
            WHERE trigger_key = ?
        """, (now_iso(), trigger_key))
        conn.commit()
    return res


def resolve_campaign_recipients(conn, audience_type, audience_filter, campaign_type="promotional"):
    af = audience_filter if isinstance(audience_filter, dict) else {}
    recipients = {}  # email_lower -> {name, email, unsubscribe_token}

    if audience_type in ("corporate_all", "corporate_selected"):
        rows = [dict(r) for r in conn.execute("SELECT * FROM corporate_contacts WHERE subscription_status='subscribed' AND COALESCE(marketing_consent,1)=1").fetchall()]
        selected_ids = {int(x) for x in (af.get("selected_ids") or []) if str(x).isdigit()}
        for r in rows:
            if audience_type == "corporate_selected" and selected_ids and r["id"] not in selected_ids:
                continue
            em = r["email"].strip().lower()
            recipients[em] = {
                "name": f"{r['contact_name']} ({r['company_name']})",
                "email": em,
                "unsubscribe_token": r["unsubscribe_token"],
            }
    elif audience_type in ("all_customers", "selected_customers", "by_date", "by_category"):
        where = "" if campaign_type == "transactional" else "WHERE subscription_status='subscribed' AND COALESCE(marketing_consent,1)=1"
        rows = [dict(r) for r in conn.execute(f"SELECT * FROM email_subscribers {where}").fetchall()]
        selected_ids = {int(x) for x in (af.get("selected_ids") or []) if str(x).isdigit()}
        start_d = str(af.get("start_date") or "").strip()
        end_d = str(af.get("end_date") or "").strip()
        cat = str(af.get("category") or "").strip().lower()
        for r in rows:
            if audience_type == "selected_customers":
                if selected_ids and r["id"] not in selected_ids:
                    continue
                if not selected_ids:
                    continue
            elif audience_type == "by_date":
                rd = str(r.get("registration_date") or "")[:10]
                if start_d and rd < start_d:
                    continue
                if end_d and rd > end_d:
                    continue
            elif audience_type == "by_category":
                if cat and cat != "all" and cat not in str(r.get("category") or "").lower():
                    continue
            em = r["email"].strip().lower()
            recipients[em] = {
                "name": r["name"],
                "email": em,
                "unsubscribe_token": r["unsubscribe_token"],
            }

    # Include any extra imported/pasted emails
    extra_emails = af.get("extra_emails") or []
    if isinstance(extra_emails, str):
        extra_emails = re.split(r"[\s,;]+", extra_emails.strip())
    for raw in extra_emails:
        em = str(raw or "").strip().lower()
        if "@" in em and "." in em.split("@")[-1] and em not in recipients:
            sub = conn.execute("SELECT name, subscription_status, unsubscribe_token FROM email_subscribers WHERE LOWER(email)=LOWER(?)", (em,)).fetchone()
            if sub and sub["subscription_status"] != "subscribed" and campaign_type != "transactional":
                continue
            recipients[em] = {
                "name": sub["name"] if sub else em.split("@")[0].title(),
                "email": em,
                "unsubscribe_token": sub["unsubscribe_token"] if sub else uuid.uuid4().hex,
            }

    return list(recipients.values())


def send_campaign_now(conn, campaign_id):
    camp = conn.execute("SELECT * FROM email_campaigns WHERE id=?", (campaign_id,)).fetchone()
    if not camp:
        return {"ok": False, "error": "Campaign not found"}
    camp = dict(camp)
    try:
        af = json.loads(camp.get("audience_filter_json") or "{}")
    except Exception:
        af = {}

    recipients = resolve_campaign_recipients(conn, camp["audience_type"], af, camp["campaign_type"])
    if not recipients:
        return {"ok": False, "error": "No eligible subscribed recipients match this campaign audience."}

    limits = check_rate_limits(conn, len(recipients))
    if not limits["ok"]:
        return {
            "ok": False,
            "error": f"Sending limit exceeded! Hourly: {limits['sent_hour']}/{limits['hourly_limit']}, Daily: {limits['sent_day']}/{limits['daily_limit']}.",
        }

    try:
        camp_atts = json.loads(camp.get("attachments_json") or "[]")
    except Exception:
        camp_atts = []

    delivered = 0
    failed = 0
    bounced = 0
    payload = {
        "email_class": camp["campaign_type"],
        "subject": camp["subject"],
        "headline": camp["headline"] or camp["subject"],
        "body_html": camp["html_content"] or camp["plain_message"],
        "banner_url": camp["banner_url"],
        "images": camp["images_json"],
        "package_details": camp["package_details"],
        "price_label": camp["price_label"],
        "cta_text": camp["cta_text"],
        "cta_url": camp["cta_url"],
        "cta2_text": camp["cta2_text"],
        "cta2_url": camp["cta2_url"],
        "attachments": camp_atts,
    }

    for rec in recipients:
        res = dispatch_single_email(
            conn,
            rec["name"],
            rec["email"],
            payload,
            campaign_id=campaign_id,
            rule_key="bulk_campaign",
            unsubscribe_token=rec.get("unsubscribe_token", ""),
            attachments=camp_atts,
        )
        if res["status"] == "delivered":
            delivered += 1
        elif res["status"] == "bounced":
            bounced += 1
        else:
            failed += 1

    conn.execute("""
        UPDATE email_campaigns
        SET status='sent', sent_at=?, total_recipients=?, delivered_count=?, failed_count=?, bounce_count=?
        WHERE id=?
    """, (now_iso(), len(recipients), delivered, failed, bounced, campaign_id))
    conn.commit()
    return {
        "ok": True,
        "total_recipients": len(recipients),
        "delivered": delivered,
        "failed": failed,
        "bounced": bounced,
    }


def process_scheduled_campaigns(conn):
    now_str = now_iso()
    rows = conn.execute("""
        SELECT id FROM email_campaigns
        WHERE status='scheduled' AND scheduled_at IS NOT NULL AND scheduled_at != '' AND scheduled_at <= ?
    """, (now_str,)).fetchall()
    for r in rows:
        try:
            send_campaign_now(conn, r["id"])
        except Exception:
            pass


def run_inactive_reengagement(conn):
    rule = conn.execute("SELECT * FROM email_automation_rules WHERE trigger_key='inactive_customer'").fetchone()
    if not rule or not rule["is_enabled"]:
        return {"ok": False, "error": "Inactive customer re-engagement rule is currently paused."}
    days = max(1, int(rule["inactive_days"] or 30))
    cutoff = (datetime.datetime.now() - datetime.timedelta(days=days)).strftime("%Y-%m-%d %H:%M:%S")
    subs = conn.execute("""
        SELECT * FROM email_subscribers
        WHERE subscription_status='subscribed'
          AND COALESCE(marketing_consent,1)=1
          AND COALESCE(last_engaged_at, registration_date) <= ?
    """, (cutoff,)).fetchall()
    sent = 0
    for s in subs:
        res = trigger_automation_rule(
            conn,
            "inactive_customer",
            s["name"],
            s["email"],
            unsubscribe_token=s["unsubscribe_token"],
        )
        if res.get("ok"):
            conn.execute("UPDATE email_subscribers SET last_engaged_at=? WHERE id=?", (now_iso(), s["id"]))
            sent += 1
    conn.commit()
    return {"ok": True, "matched": len(subs), "sent": sent, "cutoff_days": days}


def build_email_dashboard(conn):
    process_scheduled_campaigns(conn)

    subscribers = [dict(r) for r in conn.execute("SELECT * FROM email_subscribers ORDER BY id DESC").fetchall()]
    corporates = [dict(r) for r in conn.execute("SELECT * FROM corporate_contacts ORDER BY id DESC").fetchall()]
    templates = [dict(r) for r in conn.execute("SELECT * FROM email_templates ORDER BY is_system DESC, id ASC").fetchall()]
    rules = [dict(r) for r in conn.execute("SELECT * FROM email_automation_rules ORDER BY id ASC").fetchall()]
    campaigns = [dict(r) for r in conn.execute("SELECT * FROM email_campaigns ORDER BY id DESC").fetchall()]
    logs = [dict(r) for r in conn.execute("""
        SELECT id, campaign_id, rule_key, email_class, recipient_name, recipient_email, sender_email, subject,
               attachments_json, status, error_message, tracking_token, opened_at, open_count, clicked_at, click_count,
               unsubscribed_at, delivery_mode, created_at
        FROM email_delivery_logs
        ORDER BY id DESC
        LIMIT 200
    """).fetchall()]

    tot_sent = conn.execute("SELECT COUNT(*) FROM email_delivery_logs").fetchone()[0]
    tot_delivered = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE status='delivered'").fetchone()[0]
    tot_failed = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE status='failed'").fetchone()[0]
    tot_bounced = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE status='bounced'").fetchone()[0]
    tot_opened = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE open_count > 0").fetchone()[0]
    tot_clicked = conn.execute("SELECT COUNT(*) FROM email_delivery_logs WHERE click_count > 0").fetchone()[0]
    tot_unsub = conn.execute("SELECT COUNT(*) FROM email_subscribers WHERE subscription_status='unsubscribed'").fetchone()[0] + \
                conn.execute("SELECT COUNT(*) FROM corporate_contacts WHERE subscription_status='unsubscribed'").fetchone()[0]

    denom = max(1, tot_delivered)
    open_rate = round((tot_opened / denom) * 100, 1) if tot_delivered > 0 else 0.0
    ctr = round((tot_clicked / denom) * 100, 1) if tot_delivered > 0 else 0.0
    bounce_rate = round((tot_bounced / max(1, tot_sent)) * 100, 1) if tot_sent > 0 else 0.0

    safe_settings = get_safe_email_settings(conn)
    failed_logs = [l for l in logs if l.get("status") in ("failed", "bounced")]
    consented_active = sum(1 for s in subscribers if s["subscription_status"] == "subscribed" and int(s.get("marketing_consent", 1)) == 1)

    return {
        "ok": True,
        "analytics": {
            "total_sent": tot_sent,
            "delivered": tot_delivered,
            "failed": tot_failed,
            "bounced": tot_bounced,
            "opened": tot_opened,
            "clicked": tot_clicked,
            "open_rate": open_rate,
            "ctr": ctr,
            "bounce_rate": bounce_rate,
            "unsubscribe_count": tot_unsub,
            "subscribers_total": len(subscribers),
            "subscribers_active": sum(1 for s in subscribers if s["subscription_status"] == "subscribed"),
            "subscribers_consented": consented_active,
            "subscribers_verified": sum(1 for s in subscribers if s["verification_status"] == "verified"),
            "corporate_total": len(corporates),
            "campaigns_count": len(campaigns),
        },
        "limits": check_rate_limits(conn, 0),
        "subscribers": subscribers,
        "corporate_contacts": corporates,
        "templates": templates,
        "automation_rules": rules,
        "campaigns": campaigns,
        "delivery_logs": logs,
        "failed_logs": failed_logs,
        "settings": safe_settings,
    }
