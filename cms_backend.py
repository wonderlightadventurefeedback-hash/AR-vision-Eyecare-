import os
import re
import json
import time
import uuid
import base64
import hashlib
import sqlite3
import datetime
import mimetypes
import threading
import urllib.parse
import customer_intelligence
import email_marketing
import enterprise_erp
import ai_chatbot
import enterprise_suite
import ar_vision_upgrade
import privacy_consent
import optical_customization
import whatsapp_automation
import admin_rbac
import optical_billing_desk
import cloud_sync

import shutil

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
_SRC_DB_DIR = os.path.join(BASE_DIR, "app_data")
_IS_READONLY = bool(os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME") or not os.access(BASE_DIR, os.W_OK))

if _IS_READONLY:
    DB_DIR = "/tmp/arvision_data"
    UPLOAD_DIR = "/tmp/arvision_uploads"
    os.makedirs(DB_DIR, exist_ok=True)
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    for _fn in ("cms.db", "catalog.json"):
        _src_f = os.path.join(_SRC_DB_DIR, _fn)
        _dst_f = os.path.join(DB_DIR, _fn)
        if os.path.isfile(_src_f) and not os.path.isfile(_dst_f):
            try:
                shutil.copy2(_src_f, _dst_f)
            except Exception:
                pass
else:
    DB_DIR = _SRC_DB_DIR
    UPLOAD_DIR = os.path.join(BASE_DIR, "public", "uploads")
    os.makedirs(DB_DIR, exist_ok=True)
    os.makedirs(UPLOAD_DIR, exist_ok=True)

DB_PATH = os.path.join(DB_DIR, "cms.db")
CATALOG_PATH = os.path.join(DB_DIR, "catalog.json")

_CATALOG_LOCK = threading.Lock()


def load_catalog():
    if not os.path.isfile(CATALOG_PATH):
        return []
    try:
        with open(CATALOG_PATH, "r", encoding="utf-8") as f:
            prods = json.load(f)
        if not isinstance(prods, list):
            return []
        for p in prods:
            try:
                raw_stock = p.get("stock", 0)
                p["stock"] = max(0, int(raw_stock)) if raw_stock is not None and raw_stock != "" else 0
            except (ValueError, TypeError):
                p["stock"] = 0
        return enterprise_erp.normalize_catalog_fields(prods)
    except Exception:
        return []


def save_catalog(prods):
    tmp_path = CATALOG_PATH + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(prods, f, indent=2)
    os.replace(tmp_path, CATALOG_PATH)


def catalog_summary(prods):
    total_units = sum(max(0, int(p.get("stock", 0))) for p in prods)
    out_of_stock = sum(1 for p in prods if int(p.get("stock", 0)) <= 0)
    low_stock = sum(1 for p in prods if 0 < int(p.get("stock", 0)) <= 5)
    return {
        "total_products": len(prods),
        "total_units": total_units,
        "out_of_stock_count": out_of_stock,
        "low_stock_count": low_stock,
    }

# Simple in-memory rate limiter: { ip: [timestamp, ...] }
_LOGIN_ATTEMPTS = {}
_GMAIL_OAUTH_STATES = {}
RATE_LIMIT_WINDOW = 300  # 5 minutes
RATE_LIMIT_MAX = 15      # 15 attempts per 5 min


def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=15.0, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA busy_timeout=15000;")
    return conn


def hash_password(password, salt=None):
    if not salt:
        salt = uuid.uuid4().hex
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100000)
    return dk.hex(), salt


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


ROLE_PERMISSIONS = {
    "Super Admin": ["dashboard.view", "cms.edit", "cms.publish", "cms.approve", "media.manage", "ads.manage", "users.manage", "customers.view", "customers.manage", "email.manage", "email.send", "finance.view", "finance.manage", "shipping.manage", "support.manage", "analytics.view", "settings.manage", "catalog.manage", "ai.manage"],
    "CMS Editor": ["dashboard.view", "cms.edit", "media.manage", "catalog.manage", "customers.view", "email.manage", "shipping.manage", "support.manage", "analytics.view", "ai.manage"],
    "Ad Manager": ["dashboard.view", "ads.manage", "media.manage", "email.manage", "analytics.view"],
    "Analyst": ["dashboard.view", "customers.view", "finance.view", "analytics.view"],
    "Product Manager": ["dashboard.view", "catalog.manage", "media.manage", "cms.edit"],
    "Inventory Manager": ["dashboard.view", "catalog.manage", "shipping.manage"],
    "Order Manager": ["dashboard.view", "customers.view", "shipping.manage", "finance.view"],
    "Optical Staff": ["dashboard.view", "catalog.manage", "customers.view"],
    "Customer Support": ["dashboard.view", "customers.view", "support.manage"],
    "Marketing Manager": ["dashboard.view", "ads.manage", "email.manage", "email.send", "analytics.view"],
}


DEFAULT_LIVE_CONFIG = {
    "brandName": "AR Vision Eye Care",
    "tagline": "Premium Eyeglasses, Sunglasses & Precision Eye Care",
    "logoUrl": "/public/images/ar-vision-logo.png?v=12",
    "maintenanceMode": False,
    "maintenanceMessage": "AR Vision Eye Care is currently undergoing scheduled maintenance. Please check back shortly.",
    "adsensePublisherId": "",
    "adsenseEnabled": False,
    "requireApproval": False,
    "theme": {
        "bgCream": "#FAF4E4",
        "bgSecondary": "#F3E8D0",
        "primaryEmerald": "#0B4635",
        "darkEmerald": "#06261C",
        "accentTeal": "#14805E",
        "accentGold": "#F5B700",
        "cardSurface": "#FFFDF7",
    },
    "hero": {
        "headline": "Explore the Collection — AR Vision Campaign",
        "subheadline": "Handcrafted precision eyewear & polarized sunglasses with Buy 1 Get 1 Free Gold Membership.",
        "ctaText": "Explore collection",
        "ctaHref": "/eyeglasses.html",
        "videoUrl": "/static.lenskart.com/media/uploads/s-n-mainfilm-website-final.mp4",
        "posterUrl": "/static5.lenskart.com/media/uploads/desktop-home/category/eyeglasses-hero.png",
        "showVideo": True,
        "bannerBadge": "AR VISION EXCLUSIVE • NEW SEASON",
    },
    "navigation": [
        {"label": "Eyeglasses", "href": "/eyeglasses.html", "visible": True},
        {"label": "Sunglasses", "href": "/sunglasses.html", "visible": True},
        {"label": "Contact Lenses", "href": "/contact-lenses", "visible": True},
        {"label": "Stores", "href": "/stores", "visible": True},
        {"label": "Try @ Home", "href": "/HTO", "visible": True},
        {"label": "Offers", "href": "/offers", "visible": True},
    ],
    "sections": [
        {"id": "hero", "selector": "section[data-analytics-section='hero']", "title": "Hero Campaign Showcase", "subtitle": "Main full-width video & collection CTA", "ctaText": "Explore collection", "ctaHref": "/eyeglasses.html", "visible": True, "order": 1, "bgColor": "#080808"},
        {"id": "category", "selector": "section[data-analytics-section='category']", "title": "Eyewear Categories", "subtitle": "Men, Women, Kids & Screen Glasses", "ctaText": "View All Categories", "ctaHref": "/eyeglasses.html", "visible": True, "order": 2, "bgColor": "#FAF4E4"},
        {"id": "trending", "selector": "section[data-analytics-section='trending']", "title": "Trending at AR Vision Eye Care", "subtitle": "Most-loved designer collaborations", "ctaText": "Explore Trending", "ctaHref": "/eyeglasses.html", "visible": True, "order": 3, "bgColor": "#FAF4E4"},
        {"id": "shapes", "selector": "section[data-analytics-section='shapes']", "title": "Find Your Frame Shape", "subtitle": "Square, Rectangle, Round, Aviator, Cat-Eye & Geometric", "ctaText": "Browse Shapes", "ctaHref": "/eyeglasses.html", "visible": True, "order": 4, "bgColor": "#F3E8D0"},
        {"id": "materials", "selector": "section[data-analytics-section='materials']", "title": "Crafted from Finest Materials", "subtitle": "Italian Acetate, Aerospace Titanium & Featherlight TR90", "ctaText": "Discover Materials", "ctaHref": "/eyeglasses.html", "visible": True, "order": 5, "bgColor": "#06231B"},
        {"id": "frame-your-story", "selector": "section[data-analytics-section='frame-your-story']", "title": "Frame Your Story", "subtitle": "Signature runway & Hustlr Gen-Z editions", "ctaText": "Shop Collection", "ctaHref": "/eyeglasses.html", "visible": True, "order": 6, "bgColor": "#FAF4E4"},
        {"id": "house-of-brands", "selector": "section[data-analytics-section='house-of-brands']", "title": "House of Brands", "subtitle": "AR Vision Air, Vincent Chase, John Jacobs, Owndays & Meller", "ctaText": "View All Brands", "ctaHref": "/eyeglasses.html", "visible": True, "order": 7, "bgColor": "#FAF4E4"},
        {"id": "services", "selector": "section[data-analytics-section='services']", "title": "AR Vision Eye Care Services", "subtitle": "Free Home Eye Test, 3D Try-On & 1500+ Optical Centres", "ctaText": "Book Eye Test", "ctaHref": "/HTO", "visible": True, "order": 8, "bgColor": "#072A20"},
        {"id": "influencers", "selector": "section[data-analytics-section='influencers']", "title": "Styled by Our Community", "subtitle": "Real customers & creators wearing AR Vision Eye Care", "ctaText": "View Lookbook", "ctaHref": "/eyeglasses.html", "visible": True, "order": 9, "bgColor": "#F3E8D0"},
        {"id": "edge", "selector": "section[data-analytics-section='edge']", "title": "The AR Vision Precision Edge", "subtitle": "Robotic lens crafting with 100% UV400 & Blue-Cut protection", "ctaText": "Learn More", "ctaHref": "/buying-guide", "visible": True, "order": 10, "bgColor": "#072A20"},
        {"id": "footer", "selector": "footer[data-analytics-section='footer']", "title": "Global Website Footer", "subtitle": "Services, About Us, Help, App Downloads & Copyright", "ctaText": "Contact Us", "ctaHref": "/stores", "visible": True, "order": 11, "bgColor": "#041913"},
    ],
    "footer": {
        "heading": "Buy The Best Eyewear From AR Vision Eye Care",
        "description": "AR Vision Eye Care is the leading omni-channel eyewear destination offering prescription eyeglasses, polarized sunglasses, blue-cut computer glasses, and certified home eye checkups.",
        "copyrightText": "© 2026 AR Vision Eye Care. All Rights Reserved. | Precision Optics & Eye Care Portal",
        "supportPhone": "+91 1800-202-4444",
        "supportEmail": "support@arvisioneyecare.com",
    },
    "textOverrides": {},
    "mediaOverrides": {},
}


def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.executescript("""
    CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT NOT NULL,
        full_name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'Super Admin',
        permissions_json TEXT NOT NULL DEFAULT '[]',
        totp_code TEXT NOT NULL DEFAULT '246810',
        two_fa_enabled INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'active',
        last_login TEXT,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
        token TEXT PRIMARY KEY,
        admin_id INTEGER NOT NULL,
        ip_address TEXT,
        user_agent TEXT,
        two_fa_verified INTEGER NOT NULL DEFAULT 1,
        expires_at REAL NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_pages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        page_type TEXT NOT NULL DEFAULT 'system',
        status TEXT NOT NULL DEFAULT 'published',
        is_visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 1,
        meta_title TEXT,
        meta_description TEXT,
        hero_heading TEXT,
        hero_subheading TEXT,
        body_content TEXT,
        cta_text TEXT,
        cta_link TEXT,
        bg_color TEXT DEFAULT '#FAF4E4',
        updated_by TEXT,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_settings (
        key TEXT PRIMARY KEY,
        value_json TEXT NOT NULL,
        updated_by TEXT,
        updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_versions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        version_number INTEGER NOT NULL,
        label TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'published',
        approval_status TEXT NOT NULL DEFAULT 'approved',
        approved_by TEXT,
        scheduled_at TEXT,
        snapshot_json TEXT NOT NULL,
        created_by TEXT NOT NULL,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media_assets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT NOT NULL,
        title TEXT NOT NULL,
        alt_text TEXT NOT NULL DEFAULT '',
        folder TEXT NOT NULL DEFAULT 'Homepage',
        mime_type TEXT NOT NULL DEFAULT 'image/jpeg',
        file_size INTEGER NOT NULL DEFAULT 0,
        url_path TEXT NOT NULL,
        target_website_url TEXT NOT NULL DEFAULT '',
        usage_location TEXT NOT NULL DEFAULT 'Website Asset',
        uploaded_by TEXT NOT NULL DEFAULT 'admin',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS advertisements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        advertiser_name TEXT NOT NULL DEFAULT 'AR Vision Internal',
        campaign_type TEXT NOT NULL DEFAULT 'internal',
        creative_type TEXT NOT NULL DEFAULT 'image',
        creative_url TEXT NOT NULL,
        headline TEXT NOT NULL,
        subtext TEXT NOT NULL DEFAULT '',
        cta_text TEXT NOT NULL DEFAULT 'Shop Now',
        destination_url TEXT NOT NULL DEFAULT '/eyeglasses.html',
        placement TEXT NOT NULL DEFAULT 'homepage_banner',
        target_pages TEXT NOT NULL DEFAULT 'all',
        target_devices TEXT NOT NULL DEFAULT 'all',
        status TEXT NOT NULL DEFAULT 'active',
        start_date TEXT NOT NULL,
        end_date TEXT NOT NULL,
        frequency_cap INTEGER NOT NULL DEFAULT 5,
        cpm_rate REAL NOT NULL DEFAULT 120.0,
        cpc_rate REAL NOT NULL DEFAULT 15.0,
        impressions INTEGER NOT NULL DEFAULT 0,
        clicks INTEGER NOT NULL DEFAULT 0,
        revenue REAL NOT NULL DEFAULT 0.0,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_type TEXT NOT NULL,
        page_path TEXT NOT NULL,
        visitor_id TEXT,
        device_type TEXT DEFAULT 'Desktop',
        referrer TEXT DEFAULT 'Direct',
        meta_json TEXT DEFAULT '{}',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reviews_notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kind TEXT NOT NULL DEFAULT 'review',
        author TEXT NOT NULL,
        rating INTEGER NOT NULL DEFAULT 5,
        content TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'approved',
        page_target TEXT NOT NULL DEFAULT '/eyeglasses.html',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        admin_username TEXT NOT NULL,
        action TEXT NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT NOT NULL,
        details TEXT NOT NULL,
        ip_address TEXT NOT NULL DEFAULT '127.0.0.1',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_number TEXT UNIQUE NOT NULL,
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        address TEXT NOT NULL,
        city TEXT NOT NULL,
        pincode TEXT NOT NULL,
        payment_method TEXT NOT NULL DEFAULT 'upi',
        coupon_code TEXT DEFAULT '',
        subtotal REAL NOT NULL DEFAULT 0.0,
        discount REAL NOT NULL DEFAULT 0.0,
        total_amount REAL NOT NULL DEFAULT 0.0,
        items_json TEXT NOT NULL DEFAULT '[]',
        status TEXT NOT NULL DEFAULT 'Confirmed',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        booking_ref TEXT UNIQUE NOT NULL,
        appointment_type TEXT NOT NULL DEFAULT 'Home Eye Test',
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        store_or_address TEXT NOT NULL,
        city TEXT NOT NULL DEFAULT 'Delhi',
        pincode TEXT NOT NULL DEFAULT '',
        preferred_date TEXT NOT NULL,
        time_slot TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Confirmed',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL DEFAULT '',
        mobile TEXT NOT NULL DEFAULT '',
        gender TEXT NOT NULL DEFAULT '',
        whatsapp_optin INTEGER NOT NULL DEFAULT 1,
        total_orders INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'active',
        last_login TEXT,
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS optical_stores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        city TEXT NOT NULL,
        address TEXT NOT NULL,
        timings TEXT NOT NULL DEFAULT '10:00 AM - 09:30 PM',
        phone TEXT NOT NULL,
        features_json TEXT NOT NULL DEFAULT '[]',
        status TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS promo_coupons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT UNIQUE NOT NULL,
        badge TEXT NOT NULL DEFAULT 'Special Offer',
        title TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        discount_type TEXT NOT NULL DEFAULT 'flat',
        discount_value REAL NOT NULL DEFAULT 500.0,
        status TEXT NOT NULL DEFAULT 'active',
        usage_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
    );
    """)

    # Safe schema migration for existing DBs: ensure customers & orders intelligence columns exist
    cust_cols = [r[1] for r in cur.execute("PRAGMA table_info(customers)").fetchall()]
    if "mobile" not in cust_cols:
        cur.execute("ALTER TABLE customers ADD COLUMN mobile TEXT NOT NULL DEFAULT ''")
    if "login_count" not in cust_cols:
        cur.execute("ALTER TABLE customers ADD COLUMN login_count INTEGER NOT NULL DEFAULT 1")
    if "last_active_at" not in cust_cols:
        cur.execute("ALTER TABLE customers ADD COLUMN last_active_at TEXT")
    if "privacy_consent" not in cust_cols:
        cur.execute("ALTER TABLE customers ADD COLUMN privacy_consent INTEGER NOT NULL DEFAULT 1")
    if "gender" not in cust_cols:
        cur.execute("ALTER TABLE customers ADD COLUMN gender TEXT NOT NULL DEFAULT ''")

    order_cols = [r[1] for r in cur.execute("PRAGMA table_info(orders)").fetchall()]
    if "customer_id" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN customer_id INTEGER")
    if "customer_email" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN customer_email TEXT NOT NULL DEFAULT ''")
    if "payment_status" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN payment_status TEXT NOT NULL DEFAULT 'Pending'")
    if "whatsapp_number" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN whatsapp_number TEXT NOT NULL DEFAULT ''")
    if "order_notes" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN order_notes TEXT NOT NULL DEFAULT ''")
    if "payment_reference" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN payment_reference TEXT NOT NULL DEFAULT ''")
    if "updated_at" not in order_cols:
        cur.execute("ALTER TABLE orders ADD COLUMN updated_at TEXT NOT NULL DEFAULT ''")

    cur.executescript("""
    CREATE TABLE IF NOT EXISTS customer_activity (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER,
        username TEXT DEFAULT '',
        visitor_id TEXT DEFAULT '',
        session_id TEXT DEFAULT '',
        event_type TEXT NOT NULL,
        page_path TEXT DEFAULT '/',
        product_id TEXT DEFAULT '',
        product_name TEXT DEFAULT '',
        category TEXT DEFAULT '',
        duration_seconds INTEGER NOT NULL DEFAULT 0,
        meta_json TEXT DEFAULT '{}',
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS customer_auth_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER,
        username TEXT NOT NULL,
        full_name TEXT DEFAULT '',
        action TEXT NOT NULL,
        ip_address TEXT DEFAULT '127.0.0.1',
        user_agent TEXT DEFAULT '',
        created_at TEXT NOT NULL
    );
    """)
    email_marketing.init_email_tables(conn)
    enterprise_erp.init_enterprise_tables(conn)
    ai_chatbot.init_ai_tables(conn)
    enterprise_suite.init_enterprise_suite_tables(conn)
    ar_vision_upgrade.init_upgrade_tables(conn)
    privacy_consent.init_privacy_tables(conn)
    optical_customization.init_optical_tables(conn)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS partner_enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            reference_id TEXT UNIQUE NOT NULL,
            full_name TEXT NOT NULL,
            business_name TEXT DEFAULT '',
            partnership_type TEXT NOT NULL,
            city TEXT DEFAULT '',
            email TEXT NOT NULL,
            phone TEXT DEFAULT '',
            message TEXT DEFAULT '',
            status TEXT DEFAULT 'new',
            created_at TEXT NOT NULL
        )
    """)

    # 1. Seed default Admin account if empty
    admin_rbac.ensure_rbac_schema(conn)
    cur.execute("SELECT COUNT(*) FROM admins")
    if cur.fetchone()[0] == 0:
        pw_hash, salt = hash_password("Arvisioneyecare@123")
        cur.execute("""
            INSERT INTO admins (username, email, full_name, password_hash, salt, role, permissions_json, totp_code, two_fa_enabled, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "arvisioneyecare@gmail.com",
            "arvisioneyecare@gmail.com",
            "AR Vision Super Admin",
            pw_hash,
            salt,
            "Super Admin",
            json.dumps(ROLE_PERMISSIONS["Super Admin"]),
            "246810",
            0,
            "active",
            now_iso(),
        ))

    # 2. Seed live & draft CMS settings if empty
    cur.execute("SELECT COUNT(*) FROM cms_settings WHERE key='live_config'")
    if cur.fetchone()[0] == 0:
        cfg_json = json.dumps(DEFAULT_LIVE_CONFIG)
        cur.execute("INSERT INTO cms_settings (key, value_json, updated_by, updated_at) VALUES (?, ?, ?, ?)",
                    ("live_config", cfg_json, "admin", now_iso()))
        cur.execute("INSERT INTO cms_settings (key, value_json, updated_by, updated_at) VALUES (?, ?, ?, ?)",
                    ("draft_config", cfg_json, "admin", now_iso()))
        cur.execute("""
            INSERT INTO cms_versions (version_number, label, status, approval_status, approved_by, snapshot_json, created_by, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (1, "Initial AR Vision Eye Care Production Baseline", "published", "approved", "admin", cfg_json, "admin", now_iso()))

    # Demo/sample data auto-seeding disabled — start with a clean empty storefront & admin portal
    conn.commit()
    conn.close()


def seed_website_media(cur):
    scan_roots = [
        ("public/images", "Brand & Logos", "Navbar & Brand Logo"),
        ("static5.lenskart.com/media/uploads/desktop-home/category", "Categories", "Homepage Category Grid"),
        ("static5.lenskart.com/media/uploads/desktop-home/trending", "Trending", "Homepage Trending Section"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/trending", "Trending", "Homepage Trending Section"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/shapes/eyeglasses", "Frame Shapes", "Shapes & Product Catalog"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/materials", "Materials", "Homepage Materials Section"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/frame-your-story", "Campaigns", "Frame Your Story Section"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/house-of-brands", "House of Brands", "House of Brands Photography"),
        ("static5.lenskart.com/media/uploads/desktop-home/house-of-brands", "Brand Logos", "House of Brands Vector Logos"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/services", "Services", "Optical Services Section"),
        ("static5.lenskart.com/media/uploads/desktop-home/new-assets/influencers", "Community", "Influencers & Community"),
        ("static5.lenskart.com/media/uploads/desktop-home/footer", "Footer Icons", "Global Footer Badges"),
        ("static.lenskart.com/media/uploads", "Hero Videos", "Homepage Hero Background Video"),
    ]
    seen = set()
    for rel_dir, folder, usage in scan_roots:
        abs_dir = os.path.join(BASE_DIR, rel_dir.replace("/", os.sep))
        if not os.path.isdir(abs_dir):
            continue
        for fn in sorted(os.listdir(abs_dir)):
            full_p = os.path.join(abs_dir, fn)
            if not os.path.isfile(full_p):
                continue
            ext = os.path.splitext(fn)[1].lower()
            if ext not in (".png", ".jpg", ".jpeg", ".webp", ".svg", ".mp4", ".webm"):
                continue
            url_path = "/" + rel_dir.strip("/") + "/" + fn
            if url_path in seen:
                continue
            seen.add(url_path)
            mime, _ = mimetypes.guess_type(full_p)
            size = os.path.getsize(full_p)
            nice_title = os.path.splitext(fn)[0].replace("-", " ").replace("_", " ").title()
            cur.execute("""
                INSERT INTO media_assets (filename, title, alt_text, folder, mime_type, file_size, url_path, target_website_url, usage_location, uploaded_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                fn,
                nice_title,
                f"{nice_title} — AR Vision Eye Care",
                folder,
                mime or "image/jpeg",
                size,
                url_path,
                url_path,
                usage,
                "system",
                now_iso(),
            ))


def log_audit(conn, admin_username, action, entity_type, entity_id, details, ip="127.0.0.1"):
    conn.execute("""
        INSERT INTO audit_logs (admin_username, action, entity_type, entity_id, details, ip_address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (admin_username, action, entity_type, str(entity_id), details, ip, now_iso()))
    conn.commit()


def _admin_token_secret():
    env_sec = os.environ.get("ADMIN_SESSION_SECRET") or os.environ.get("SECRET_KEY") or ""
    if env_sec:
        return env_sec.encode("utf-8")
    # Derive deterministic secret from bundled admin salt/password hash so all Vercel instances agree
    try:
        conn = get_db()
        r = conn.execute("SELECT salt FROM admins ORDER BY id ASC LIMIT 1").fetchone()
        conn.close()
        if r and r["salt"]:
            return ("arvision-adm-" + str(r["salt"])).encode("utf-8")
    except Exception:
        pass
    return b"arvision-admin-fallback-secret"


def _sign_admin_token(admin_id, expires_ts):
    import hmac
    payload = base64.urlsafe_b64encode(
        json.dumps({"aid": int(admin_id), "exp": int(expires_ts), "jti": uuid.uuid4().hex[:10]}).encode("utf-8")
    ).decode("ascii")
    sig = hmac.new(_admin_token_secret(), payload.encode("ascii"), hashlib.sha256).hexdigest()
    return f"arv1.{payload}.{sig}"


def _verify_stateless_admin_token(token):
    import hmac
    if not token or not token.startswith("arv1."):
        return None
    parts = token.split(".", 2)
    if len(parts) != 3:
        return None
    _, payload, sig = parts
    expected = hmac.new(_admin_token_secret(), payload.encode("ascii"), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, sig):
        return None
    try:
        data = json.loads(base64.urlsafe_b64decode(payload.encode("ascii")).decode("utf-8"))
        if int(data.get("exp") or 0) < int(time.time()):
            return None
        aid = int(data.get("aid") or 0)
        if not aid:
            return None
        conn = get_db()
        arow = conn.execute("""
            SELECT id as admin_id, username, email, full_name, role, permissions_json, two_fa_enabled
            FROM admins WHERE id = ? AND status = 'active'
        """, (aid,)).fetchone()
        conn.close()
        if not arow:
            return None
        d = dict(arow)
        d["token"] = token
        d["two_fa_verified"] = 1
        d["expires_at"] = float(data.get("exp"))
        return d
    except Exception:
        return None


def verify_admin_request(headers):
    auth = headers.get("Authorization", "")
    token = ""
    if auth.startswith("Bearer "):
        token = auth[7:].strip()
    if not token:
        token = str(headers.get("X-Admin-Token") or "").strip()
    if not token:
        return None
    conn = get_db()
    row = conn.execute("""
        SELECT s.token, s.two_fa_verified, s.expires_at, a.id as admin_id, a.username, a.email, a.full_name, a.role, a.permissions_json, a.two_fa_enabled
        FROM sessions s
        JOIN admins a ON s.admin_id = a.id
        WHERE s.token = ? AND a.status = 'active'
    """, (token,)).fetchone()
    conn.close()
    if row:
        if row["expires_at"] < time.time():
            return None
        if not row["two_fa_verified"]:
            return None
        return dict(row)
    return _verify_stateless_admin_token(token)


def has_permission(admin_user, perm):
    return admin_rbac.check_permission(admin_user, perm)


def get_setting_json(conn, key, fallback):
    row = conn.execute("SELECT value_json FROM cms_settings WHERE key=?", (key,)).fetchone()
    if not row:
        return fallback
    try:
        return json.loads(row["value_json"])
    except Exception:
        return fallback


def check_scheduled_versions(conn):
    """Automatically promote any scheduled version whose scheduled_at has arrived."""
    now_str = now_iso()
    rows = conn.execute("""
        SELECT id, version_number, label, snapshot_json, created_by
        FROM cms_versions
        WHERE status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= ?
        ORDER BY id ASC
    """, (now_str,)).fetchall()
    for r in rows:
        conn.execute("UPDATE cms_settings SET value_json=?, updated_by=?, updated_at=? WHERE key='live_config'",
                     (r["snapshot_json"], r["created_by"], now_str))
        conn.execute("UPDATE cms_versions SET status='published', approval_status='approved' WHERE id=?", (r["id"],))
        log_audit(conn, r["created_by"], "SCHEDULED_PUBLISH", "cms_version", r["version_number"], f"Auto-published scheduled version: {r['label']}")


def _dispatch_order_whatsapp_and_email(conn, ord_row, status_label="Confirmed", paid_now_override=None):
    """Send product image + product details + invoice HTML + signed PDF to customer Email & WhatsApp."""
    res = {"whatsapp": False, "email": False}
    if not ord_row:
        return res
    try:
        o_items = json.loads(ord_row["items_json"] or "[]")
    except Exception:
        o_items = []
    ord_num = ord_row["order_number"]
    cname = ord_row["customer_name"] or "Customer"
    cphone = str((ord_row["whatsapp_number"] if "whatsapp_number" in ord_row.keys() and ord_row["whatsapp_number"] else ord_row["phone"]) or "").strip()
    cemail = ""
    try:
        if "customer_email" in ord_row.keys() and ord_row["customer_email"]:
            cemail = str(ord_row["customer_email"] or "").strip()
        if (not cemail or not cphone) and ord_row["customer_id"]:
            crow = conn.execute("SELECT email, mobile FROM customers WHERE id=?", (ord_row["customer_id"],)).fetchone()
            if crow:
                if not cemail:
                    cemail = str(crow["email"] or "").strip()
                if not cphone:
                    cphone = str(crow["mobile"] or "").strip()
        if not cemail and cphone:
            digits = "".join(ch for ch in cphone if ch.isdigit())[-10:]
            if digits:
                crow2 = conn.execute("SELECT email FROM customers WHERE REPLACE(REPLACE(mobile,'+',''),' ','') LIKE ? AND email != '' LIMIT 1", (f"%{digits}",)).fetchone()
                if crow2:
                    cemail = str(crow2["email"] or "").strip()
        if not cemail and cname:
            crow3 = conn.execute("SELECT email FROM customers WHERE LOWER(full_name)=LOWER(?) AND email != '' LIMIT 1", (cname,)).fetchone()
            if crow3:
                cemail = str(crow3["email"] or "").strip()
    except Exception:
        pass

    subtotal_v = float(ord_row["subtotal"] or 0)
    discount_v = float(ord_row["discount"] or 0)
    total_v = float(ord_row["total_amount"] or 0)
    paid_v = float(paid_now_override if paid_now_override is not None else total_v)
    bal_v = max(0, int(round(total_v - paid_v)))
    addr_v = str(ord_row["address"] or "")
    city_v = str(ord_row["city"] or "")
    pin_v = str(ord_row["pincode"] or "")
    pm_v = str(ord_row["payment_method"] or "Online")
    full_addr = ", ".join(x for x in (addr_v, city_v, pin_v) if x)
    items_desc = ", ".join(f"{it.get('name', 'Item')} x{it.get('qty', 1)}" for it in o_items) or "Optical Order"

    if cemail and "@" in cemail:
        try:
            email_marketing.trigger_automation_rule(
                conn,
                "order_confirmed",
                cname,
                cemail,
                variables={
                    "customer_name": cname,
                    "reference_id": ord_num,
                    "details_summary": f"{items_desc} • Status: {status_label} • Payment: {pm_v.upper()}",
                    "price_label": f"₹{int(round(total_v))}",
                },
            )
            inv_body = ar_vision_upgrade.generate_sales_invoice_html(
                {
                    "order_number": ord_num,
                    "customer_name": cname,
                    "phone": cphone,
                    "address": full_addr,
                    "subtotal": subtotal_v,
                    "discount": discount_v,
                    "total_amount": total_v,
                    "paid_now_amount": paid_v,
                    "items": o_items,
                    "created_at": ord_row["created_at"] or now_iso(),
                },
                standalone=False,
            )
            email_res = email_marketing.dispatch_single_email(
                conn,
                cname,
                cemail,
                {
                    "subject": f"{status_label} & Invoice {ord_num} | AR VISION Eye Care",
                    "headline": f"{status_label} — Invoice {ord_num}",
                    "body_html": inv_body,
                    "email_class": "transactional",
                },
            )
            res["email"] = bool(email_res and email_res.get("ok"))
        except Exception:
            pass

    if cphone:
        try:
            site_base = (os.environ.get("APP_BASE_URL") or "https://arvisioneyecare.vercel.app").rstrip("/")
            item_blocks = []
            first_img_url = ""
            first_caption = ""
            for it in o_items:
                q_i = max(1, int(it.get("qty") or 1))
                p_line = int(round(float(it.get("price") or 0) * q_i))
                p_id = str(it.get("id") or "")
                p_name = str(it.get("name") or "Eyewear")
                p_link = f"{site_base}/product?id={urllib.parse.quote(p_id)}" if p_id else site_base
                raw_img = str(it.get("image") or "").strip()
                if raw_img and not first_img_url:
                    first_img_url = raw_img if raw_img.startswith("http") else (site_base + ("" if raw_img.startswith("/") else "/") + raw_img)
                extra_parts = []
                cust = it.get("customization") if isinstance(it.get("customization"), dict) else {}
                if cust:
                    lt_nm = str(cust.get("lens_type_name") or cust.get("lens_type_id") or "")
                    if lt_nm:
                        extra_parts.append(f"Lens: {lt_nm}")
                    rx = cust.get("prescription") if isinstance(cust.get("prescription"), dict) else {}
                    if rx and rx.get("mode") == "manual":
                        od = rx.get("od") or {}
                        os_e = rx.get("os") or {}
                        extra_parts.append(
                            f"Power OD(SPH:{od.get('sph','')}, CYL:{od.get('cyl','')}, AX:{od.get('axis','')}) | "
                            f"OS(SPH:{os_e.get('sph','')}, CYL:{os_e.get('cyl','')}, AX:{os_e.get('axis','')}) | PD:{rx.get('pd','')}"
                        )
                    coats = cust.get("coatings") or cust.get("accessories") or []
                    if coats:
                        c_txt = ", ".join(str(c.get("name") if isinstance(c, dict) else c) for c in coats[:6])
                        if c_txt:
                            extra_parts.append(f"Coatings/Accessories: {c_txt}")
                elif it.get("lensType") or it.get("lens_label"):
                    extra_parts.append(f"Lens: {it.get('lensType') or it.get('lens_label')}")
                extra_str = ("\n  " + "\n  ".join(extra_parts)) if extra_parts else ""
                item_blocks.append(f"• *{p_name}* ({q_i} PCS) — ₹{p_line}\n  Link: {p_link}{extra_str}")
                if not first_caption:
                    first_caption = f"*{status_label}: {p_name}*\nPrice: *₹{p_line}*{extra_str}\nProduct Link: {p_link}"

            if first_img_url:
                whatsapp_automation.send_whatsapp_image(
                    conn,
                    cphone,
                    first_img_url,
                    caption=first_caption,
                    event_type="order_product_image",
                )

            item_lines = "\n".join(item_blocks) or "• Optical Order"
            wa_msg = (
                f"Hello {cname},\n\n"
                f"Your order *{ord_num}* status: *{status_label}* — AR VISION Eye Care\n\n"
                f"{item_lines}\n"
                f"--------------------------------\n"
                f"Subtotal: ₹{int(round(subtotal_v))}\n"
                f"Discount: -₹{int(round(discount_v))}\n"
                f"*Total Amount: ₹{int(round(total_v))}*\n"
                f"Paid: ₹{int(round(paid_v))} | Balance: ₹{bal_v}\n"
                + (f"Delivery Address: {full_addr}\n" if full_addr else "") +
                f"\nYour official Bill Invoice PDF is attached below. Thank you for shopping with AR VISION Eye Care!"
            )
            wa_m = whatsapp_automation.send_whatsapp_message(
                conn,
                cphone,
                wa_msg,
                event_type="order_bill_statement",
            )
            inv_pdf_url = optical_billing_desk.build_signed_pdf_url({
                "invoice_number": ord_num,
                "customer_name": cname,
                "whatsapp_number": cphone,
                "address": addr_v,
                "city": city_v,
                "pincode": pin_v,
                "subtotal": subtotal_v,
                "discount_amount": discount_v,
                "grand_total": total_v,
                "amount_paid": paid_v,
                "items_json": json.dumps(o_items),
                "created_at": ord_row["created_at"] or now_iso(),
            })
            wa_d = whatsapp_automation.send_whatsapp_document(
                conn,
                cphone,
                inv_pdf_url,
                f"Invoice_{ord_num}.pdf",
                caption=f"AR VISION Eye Care — Bill Invoice {ord_num} (₹{int(round(total_v))})",
                event_type="order_invoice_pdf",
            )
            res["whatsapp"] = bool((wa_m and wa_m.get("ok")) or (wa_d and wa_d.get("ok")))
        except Exception:
            pass
    return res


def handle_api_request(handler, method, clean_path, query_string, body_bytes):
    """Main entry point for /api/admin/* and /api/public/* endpoints."""
    init_db()
    client_ip = handler.client_address[0] if handler.client_address else "127.0.0.1"

    def send_json(status_code, payload):
        data = json.dumps(payload).encode("utf-8")
        handler.send_response(status_code)
        handler.send_header("Content-Type", "application/json; charset=utf-8")
        handler.send_header("Content-Length", str(len(data)))
        handler.send_header("Access-Control-Allow-Origin", "*")
        handler.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        handler.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        handler.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        handler.end_headers()
        if method != "HEAD":
            handler.wfile.write(data)

    if method == "OPTIONS":
        return send_json(200, {"ok": True})

    body = {}
    if body_bytes:
        try:
            body = json.loads(body_bytes.decode("utf-8", errors="ignore"))
        except Exception:
            body = {}

    conn = get_db()
    try:
        check_scheduled_versions(conn)

        # ======================================================================
        # PUBLIC WEBSITE CMS & AD INTEGRATION ENDPOINTS (/api/public/*)
        # ======================================================================
        if clean_path == "api/public/cms-live":
            is_preview = "preview=1" in (query_string or "")
            config_key = "draft_config" if is_preview else "live_config"
            cfg = get_setting_json(conn, config_key, DEFAULT_LIVE_CONFIG)

            pages = [dict(r) for r in conn.execute("SELECT slug, title, is_visible, sort_order, hero_heading, hero_subheading, body_content, cta_text, cta_link, bg_color FROM cms_pages ORDER BY sort_order ASC").fetchall()]

            today = datetime.date.today().strftime("%Y-%m-%d")
            ads = [dict(r) for r in conn.execute("""
                SELECT id, name, advertiser_name, campaign_type, creative_type, creative_url,
                       headline, subtext, cta_text, destination_url, placement,
                       target_pages, target_devices, frequency_cap
                FROM advertisements
                WHERE status = 'active' AND start_date <= ? AND end_date >= ?
                ORDER BY id DESC
            """, (today, today)).fetchall()]

            media_rows = conn.execute("SELECT url_path, target_website_url, alt_text FROM media_assets WHERE target_website_url != ''").fetchall()
            media_map = dict(cfg.get("mediaOverrides") or {})
            alt_map = {}
            for mr in media_rows:
                if mr["target_website_url"] and mr["url_path"] and mr["target_website_url"] != mr["url_path"]:
                    media_map[mr["target_website_url"]] = mr["url_path"]
                if mr["target_website_url"] and mr["alt_text"]:
                    alt_map[mr["target_website_url"]] = mr["alt_text"]

            return send_json(200, {
                "ok": True,
                "mode": "preview" if is_preview else "live",
                "config": cfg,
                "pages": pages,
                "ads": ads,
                "mediaOverrides": media_map,
                "altOverrides": alt_map,
            })

        if clean_path == "api/public/scheduled-media" and method == "GET":
            return send_json(200, {"ok": True, **ar_vision_upgrade.get_active_scheduled_media(conn)})

        # === PRIVACY & COOKIE CONSENT (PUBLIC) ===
        if clean_path == "api/public/privacy-config" and method == "GET":
            return send_json(200, privacy_consent.get_public_privacy_config(conn))

        if clean_path.startswith("api/public/policy/") and method == "GET":
            slug = clean_path.split("api/public/policy/", 1)[1].strip("/").lower()
            pol = privacy_consent.get_policy(conn, slug, include_draft=False)
            if not pol:
                return send_json(404, {"ok": False, "error": "Policy not found"})
            resp = {"ok": True, "policy": pol}
            if slug == "cookie-policy":
                resp["inventory"] = privacy_consent.get_cookie_inventory(conn, active_only=True)
            return send_json(200, resp)

        if clean_path == "api/public/consent" and method == "POST":
            res = privacy_consent.record_consent(conn, body)
            if res.get("ok"):
                conn.commit()
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/public/consent/current" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            vid = (qs.get("visitor_id") or [""])[0].strip()
            return send_json(200, privacy_consent.get_latest_consent(conn, vid))

        # === OPTICAL CUSTOMIZATION & PROTECTED PRESCRIPTIONS (PUBLIC) ===
        if clean_path == "api/public/optical-config" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            pid = (qs.get("product_id") or [""])[0].strip()
            prods = load_catalog()
            return send_json(200, optical_customization.get_public_optical_config(conn, pid, prods))

        if clean_path == "api/public/optical-price" and method == "POST":
            pid = str(body.get("product_id") or "").strip()
            prods = load_catalog()
            prod = next((p for p in prods if str(p.get("id")) == pid), None)
            if not prod:
                return send_json(404, {"ok": False, "error": "Product not found"})
            res = optical_customization.calculate_customization_price(conn, prod, body.get("customization") or body)
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/public/prescription-upload" and method == "POST":
            cid = body.get("customer_id")
            try:
                cid = int(cid) if cid not in (None, "", "null") else None
            except (ValueError, TypeError):
                cid = None
            res = optical_customization.save_prescription_record(conn, body, customer_id=cid)
            if res.get("ok"):
                conn.commit()
            return send_json(200 if res.get("ok") else 400, res)

        # === PARTNER WITH US & REFER & EARN (PUBLIC) ===
        if clean_path == "api/public/partner-enquiry" and method == "POST":
            full_name = str(body.get("full_name") or "").strip()
            email = str(body.get("email") or "").strip()
            phone = str(body.get("phone") or "").strip()
            ptype = str(body.get("partnership_type") or "Franchise Partner").strip()
            if not full_name or not email or not phone:
                return send_json(400, {"ok": False, "error": "Full name, email, and phone are required."})
            ref_id = f"PTN-{uuid.uuid4().hex[:8].upper()}"
            conn.execute(
                """INSERT INTO partner_enquiries
                   (reference_id, full_name, business_name, partnership_type, city, email, phone, message, status, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)""",
                (
                    ref_id, full_name, str(body.get("business_name") or "").strip(), ptype,
                    str(body.get("city") or "").strip(), email, phone,
                    str(body.get("message") or "").strip(), now_iso(),
                ),
            )
            conn.commit()
            return send_json(200, {"ok": True, "reference_id": ref_id, "message": "Partner enquiry submitted successfully!"})

        if clean_path == "api/public/referral" and method == "POST":
            ref_code = str(body.get("referral_code") or "").strip().upper()
            r_name = str(body.get("referrer_name") or "").strip()
            r_email = str(body.get("referrer_email") or "").strip()
            f_name = str(body.get("friend_name") or "").strip()
            f_contact = str(body.get("friend_contact") or "").strip()
            if not ref_code or not r_name or not f_name or not f_contact:
                return send_json(400, {"ok": False, "error": "Please fill in all required referral fields."})
            try:
                conn.execute(
                    """INSERT INTO loyalty_referrals
                       (referrer_name, referral_code, referee_name, status, points_awarded, created_at)
                       VALUES (?, ?, ?, 'pending', 0, ?)""",
                    (r_name, ref_code, f"{f_name} ({f_contact})", now_iso()),
                )
                conn.commit()
            except Exception:
                pass
            return send_json(200, {"ok": True, "referral_code": ref_code, "message": f"Referral submitted for {f_name} with code {ref_code}!"})

        if clean_path == "api/public/back-in-stock" and method == "POST":
            res = ar_vision_upgrade.subscribe_back_in_stock(
                conn,
                body.get("product_id"),
                body.get("product_name"),
                body.get("email"),
            )
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/public/customer-membership" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            cid = (qs.get("customer_id") or [""])[0].strip()
            em = (qs.get("email") or [""])[0].strip()
            return send_json(200, ar_vision_upgrade.get_customer_membership_status(conn, int(cid) if cid.isdigit() else None, em))

        if clean_path == "api/public/customer-membership" and method == "POST":
            cid = body.get("customer_id")
            em = str(body.get("email") or "").strip()
            plan_price = body.get("plan_price")
            res = ar_vision_upgrade.activate_customer_membership(conn, int(cid) if str(cid or "").isdigit() else None, em, plan_price)
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/public/verify-membership-code" and method == "POST":
            res = ar_vision_upgrade.verify_membership_code(conn, body.get("code"))
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/public/signup-send-otp" and method == "POST":
            email = str(body.get("email") or "").strip()
            full_name = str(body.get("full_name") or body.get("username") or "Customer").strip()
            res = ar_vision_upgrade.send_signup_email_otp(conn, email, full_name, body)
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/public/signup-verify-otp" and method == "POST":
            email = str(body.get("email") or "").strip().lower()
            otp_code = str(body.get("otp") or "").strip()
            wa_otp_code = str(body.get("wa_otp") or "").strip()
            otp_token = str(body.get("otp_token") or "").strip()
            v_res = ar_vision_upgrade.verify_signup_email_otp(conn, email, otp_code, otp_token=otp_token, wa_otp=wa_otp_code)
            if not v_res.get("ok"):
                return send_json(400, v_res)
            p = v_res.get("payload") or {}
            username = str(body.get("username") or p.get("username") or email.split("@")[0]).strip()
            full_name = str(body.get("full_name") or p.get("full_name") or username).strip()
            mobile = str(body.get("mobile") or p.get("mobile") or "").strip()
            gender = str(body.get("gender") or p.get("gender") or "").strip().lower()
            visitor_id = str(body.get("visitor_id") or p.get("visitor_id") or "").strip()
            wa = 1 if p.get("whatsapp_optin", True) else 0
            consent = 1 if p.get("privacy_consent", True) else 0
            ts_now = now_iso()
            existing = conn.execute("SELECT * FROM customers WHERE LOWER(username)=LOWER(?) OR (email != '' AND LOWER(email)=LOWER(?))", (username, email)).fetchone()
            if existing:
                cust_id = existing["id"]
                conn.execute("UPDATE customers SET full_name=?, email=?, mobile=?, gender=CASE WHEN ?!='' THEN ? ELSE gender END, last_login=?, last_active_at=? WHERE id=?", (full_name, email, mobile, gender, gender, ts_now, ts_now, cust_id))
            else:
                cur = conn.execute("""
                    INSERT INTO customers (username, full_name, email, mobile, gender, whatsapp_optin, total_orders, status, login_count, last_login, last_active_at, privacy_consent, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, 0, 'active', 1, ?, ?, ?, ?)
                """, (username, full_name, email, mobile, gender, wa, ts_now, ts_now, consent, ts_now))
                cust_id = cur.lastrowid
                log_audit(conn, username, "CUSTOMER_SIGNUP_VERIFIED", "customer", cust_id, f"Email-verified signup: {full_name} ({email})", client_ip)
            conn.commit()
            cust_row = conn.execute("SELECT * FROM customers WHERE id=?", (cust_id,)).fetchone()
            cust_dict = dict(cust_row) if cust_row else {}
            try:
                email_marketing.register_subscriber_from_signup(conn, cust_id, full_name, email, marketing_consent=bool(p.get("marketing_consent", True)))
            except Exception:
                pass
            ver_code = ""
            if mobile:
                import random as _rnd
                ver_code = "".join(_rnd.choices("ABCDEFGHJKLMNPQRSTUVWXYZ", k=3)) + f"{_rnd.randint(100, 999)}"
                try:
                    whatsapp_automation.send_whatsapp_message(
                        conn,
                        mobile,
                        (
                            f"*AR VISION Eye Care — Number Verified*\n"
                            f"Welcome {full_name}! Your mobile number is now verified.\n"
                            f"Your Verification Code: *{ver_code}*\n"
                            f"Shop eyeglasses, sunglasses & precision lenses anytime at AR VISION."
                        ),
                        event_type="signup_number_verified",
                    )
                except Exception:
                    pass
            return send_json(200, {"ok": True, "verified": True, "verification_code": ver_code, "customer": cust_dict})

        if clean_path == "api/public/payment/create-order" and method == "POST":
            amt = float(body.get("amount") or 0)
            if amt <= 0:
                return send_json(400, {"ok": False, "error": "Invalid payment amount"})
            return send_json(200, ar_vision_upgrade.create_payment_order(amt))

        if clean_path == "api/public/payment/verify" and method == "POST":
            ord_num = str(body.get("order_number") or "").strip()
            row = conn.execute("SELECT * FROM orders WHERE order_number=?", (ord_num,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Order not found"})
            res = ar_vision_upgrade.verify_and_record_payment(conn, body, dict(row))
            if not res.get("ok"):
                return send_json(400, res)
            conn.execute("UPDATE orders SET status='Confirmed' WHERE order_number=?", (ord_num,))
            conn.commit()
            try:
                ord_dict = dict(row)
                r_obj = res.get("receipt") or {}
                wa_pay_phone = str(r_obj.get("customer_phone") or ord_dict.get("phone") or "").strip()
                if wa_pay_phone:
                    pay_cname = str(r_obj.get("customer_name") or ord_dict.get("customer_name") or "Customer")
                    pay_amt = float(r_obj.get("total_amount") or ord_dict.get("total_amount") or 0)
                    ord_items = []
                    try:
                        ord_items = json.loads(ord_dict.get("items_json") or "[]")
                    except Exception:
                        ord_items = []
                    prod_summary_lines = []
                    for it in ord_items:
                        q_i = max(1, int(it.get("qty") or 1))
                        line_p = int(round(float(it.get("price") or 0) * q_i))
                        p_line = f"• *{it.get('name', 'Eyewear')}* ({q_i} PCS) — ₹{line_p}"
                        cust = it.get("customization") if isinstance(it.get("customization"), dict) else {}
                        if cust:
                            lt = str(cust.get("lens_type_name") or cust.get("lens_type_id") or "")
                            if lt:
                                p_line += f"\n  Lens: {lt}"
                            rx = cust.get("prescription") if isinstance(cust.get("prescription"), dict) else {}
                            if rx and rx.get("mode") == "manual":
                                od = rx.get("od") or {}
                                os_e = rx.get("os") or {}
                                p_line += (
                                    f"\n  Power OD(SPH:{od.get('sph','')}, CYL:{od.get('cyl','')}, AX:{od.get('axis','')}) | "
                                    f"OS(SPH:{os_e.get('sph','')}, CYL:{os_e.get('cyl','')}, AX:{os_e.get('axis','')}) | PD:{rx.get('pd','')}"
                                )
                        prod_summary_lines.append(p_line)
                    items_txt = "\n".join(prod_summary_lines) if prod_summary_lines else "• AR VISION Eyewear Order"
                    whatsapp_automation.send_whatsapp_message(
                        conn,
                        wa_pay_phone,
                        (
                            f"*AR VISION Eye Care — Payment Successful & Invoice*\n"
                            f"Customer: *{pay_cname}*\n"
                            f"Invoice / Order No.: *{ord_num}*\n"
                            f"Payment ID: *{r_obj.get('payment_id', '')}* ({r_obj.get('payment_method', 'Online')})\n"
                            f"--------------------------------\n"
                            f"{items_txt}\n"
                            f"--------------------------------\n"
                            f"*Total Paid: ₹{int(round(pay_amt))}* | Status: {r_obj.get('payment_status', 'Paid')}"
                        ),
                        event_type="payment_confirmed",
                    )
                    inv_pdf_url = optical_billing_desk.build_signed_pdf_url({
                        "invoice_number": ord_num,
                        "customer_name": pay_cname,
                        "whatsapp_number": wa_pay_phone,
                        "address": ord_dict.get("address") or ord_dict.get("shipping_address") or "",
                        "subtotal": ord_dict.get("subtotal") or pay_amt,
                        "discount_amount": ord_dict.get("discount") or ord_dict.get("discount_amount") or 0,
                        "grand_total": pay_amt,
                        "amount_paid": pay_amt,
                        "items_json": json.dumps(ord_items),
                        "created_at": ord_dict.get("created_at") or now_iso(),
                    })
                    whatsapp_automation.send_whatsapp_document(
                        conn,
                        wa_pay_phone,
                        inv_pdf_url,
                        f"Invoice_{ord_num}.pdf",
                        caption=f"AR VISION Eye Care — Official Bill Invoice {ord_num} (₹{int(round(pay_amt))})",
                        event_type="payment_invoice_pdf",
                    )
            except Exception:
                pass
            return send_json(200, res)

        if clean_path == "api/public/whatsapp-webhook" and method == "POST":
            return send_json(200, whatsapp_automation.handle_incoming_webhook(conn, body))

        if clean_path == "api/public/billing-pdf" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            p_b64 = (qs.get("p") or [""])[0].strip()
            sig = (qs.get("s") or [""])[0].strip()
            pdf_bytes, fname = optical_billing_desk.verify_and_render_signed_pdf(p_b64, sig)
            if not pdf_bytes:
                return send_json(403, {"ok": False, "error": "Invalid or expired invoice PDF signature"})
            handler.send_response(200)
            handler.send_header("Content-Type", "application/pdf")
            handler.send_header("Content-Disposition", f'inline; filename="{fname}"')
            handler.send_header("Content-Length", str(len(pdf_bytes)))
            handler.end_headers()
            handler.wfile.write(pdf_bytes)
            return True

        if clean_path == "api/public/invoice" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            ord_num = (qs.get("order_number") or [""])[0].strip()
            fmt = (qs.get("format") or ["html"])[0].strip().lower()
            row = conn.execute("SELECT * FROM orders WHERE order_number=?", (ord_num,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invoice not found"})
            if fmt == "pdf":
                pdf_bytes = ar_vision_upgrade.generate_sales_invoice_pdf_bytes(dict(row))
                handler.send_response(200)
                handler.send_header("Content-Type", "application/pdf")
                handler.send_header("Content-Disposition", f'attachment; filename="Invoice_{ord_num}.pdf"')
                handler.send_header("Content-Length", str(len(pdf_bytes)))
                handler.end_headers()
                handler.wfile.write(pdf_bytes)
                return True
            inv_html = ar_vision_upgrade.generate_sales_invoice_html(dict(row), standalone=True).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(inv_html)))
            handler.end_headers()
            handler.wfile.write(inv_html)
            return True

        if clean_path == "api/public/receipt" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            ord_num = (qs.get("order_number") or [""])[0].strip()
            fmt = (qs.get("format") or ["pdf"])[0].strip().lower()
            row = conn.execute("SELECT * FROM payment_receipts WHERE order_number=?", (ord_num,)).fetchone()
            if not row:
                ord_row = conn.execute("SELECT * FROM orders WHERE order_number=?", (ord_num,)).fetchone()
                if not ord_row:
                    return send_json(404, {"ok": False, "error": "Receipt not found"})
                v = ar_vision_upgrade.verify_and_record_payment(conn, {}, dict(ord_row))
                receipt = v["receipt"]
            else:
                receipt = dict(row)
            if fmt == "json":
                return send_json(200, {"ok": True, "receipt": receipt})
            pdf_bytes = ar_vision_upgrade.generate_pdf_receipt_bytes(receipt)
            handler.send_response(200)
            handler.send_header("Content-Type", "application/pdf")
            handler.send_header("Content-Disposition", f'attachment; filename="{receipt["receipt_number"]}.pdf"')
            handler.send_header("Content-Length", str(len(pdf_bytes)))
            handler.end_headers()
            handler.wfile.write(pdf_bytes)
            return True

        if clean_path == "api/public/track" and method == "POST":
            ev_type = str(body.get("event_type") or "page_view")[:50]
            page_path = str(body.get("page_path") or "/")[:200]
            visitor_id = str(body.get("visitor_id") or "anon")[:64]
            ua = handler.headers.get("User-Agent", "")
            device = "Mobile" if any(k in ua for k in ("Mobile", "Android", "iPhone")) else "Desktop"
            ref = str(body.get("referrer") or "Direct")[:120]
            meta_obj = body.get("meta") or {}
            ts_now = now_iso()
            conn.execute("""
                INSERT INTO analytics_events (event_type, page_path, visitor_id, device_type, referrer, meta_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (ev_type, page_path, visitor_id, device, ref, json.dumps(meta_obj), ts_now))

            # Also mirror into customer_activity for logged-in or identified visitors
            cid = body.get("customer_id")
            c_uname = str(body.get("username") or "").strip()
            if not cid and c_uname:
                crow = conn.execute("SELECT id FROM customers WHERE LOWER(username)=LOWER(?)", (c_uname,)).fetchone()
                if crow:
                    cid = crow["id"]
            sess_id = str(meta_obj.get("session_id") or body.get("session_id") or "")[:80]
            conn.execute("""
                INSERT INTO customer_activity (customer_id, username, visitor_id, session_id, event_type, page_path, meta_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, (cid, c_uname, visitor_id, sess_id, ev_type, page_path, json.dumps(meta_obj), ts_now))
            if cid:
                conn.execute("UPDATE customers SET last_active_at=? WHERE id=?", (ts_now, cid))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/public/customer-activity" and method == "POST":
            ev_type = str(body.get("event_type") or "page_view")[:50]
            page_path = str(body.get("page_path") or "/")[:200]
            visitor_id = str(body.get("visitor_id") or "anon")[:64]
            session_id = str(body.get("session_id") or "")[:80]
            c_uname = str(body.get("username") or "").strip()
            cid = body.get("customer_id")
            if not cid and c_uname:
                crow = conn.execute("SELECT id FROM customers WHERE LOWER(username)=LOWER(?)", (c_uname,)).fetchone()
                if crow:
                    cid = crow["id"]
            pid = str(body.get("product_id") or "")[:80]
            pname = str(body.get("product_name") or "")[:180]
            cat = str(body.get("category") or "")[:80]
            try:
                dur = max(0, min(7200, int(body.get("duration_seconds") or 0)))
            except (ValueError, TypeError):
                dur = 0
            ts_now = now_iso()
            conn.execute("""
                INSERT INTO customer_activity (customer_id, username, visitor_id, session_id, event_type, page_path, product_id, product_name, category, duration_seconds, meta_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (cid, c_uname, visitor_id, session_id, ev_type, page_path, pid, pname, cat, dur, json.dumps(body.get("meta") or {}), ts_now))
            if cid:
                conn.execute("UPDATE customers SET last_active_at=? WHERE id=?", (ts_now, cid))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/public/ad-event" and method == "POST":
            ad_id = body.get("ad_id")
            ev_type = body.get("type")
            page_path = str(body.get("page_path") or "/")[:200]
            if ad_id and ev_type in ("impression", "click"):
                ad_row = conn.execute("SELECT id, cpm_rate, cpc_rate FROM advertisements WHERE id=?", (ad_id,)).fetchone()
                if ad_row:
                    if ev_type == "impression":
                        rev_delta = float(ad_row["cpm_rate"] or 0.0) / 1000.0
                        conn.execute("UPDATE advertisements SET impressions = impressions + 1, revenue = ROUND(revenue + ?, 2) WHERE id=?", (rev_delta, ad_id))
                    else:
                        rev_delta = float(ad_row["cpc_rate"] or 0.0)
                        conn.execute("UPDATE advertisements SET clicks = clicks + 1, revenue = ROUND(revenue + ?, 2) WHERE id=?", (rev_delta, ad_id))
                    conn.execute("""
                        INSERT INTO analytics_events (event_type, page_path, visitor_id, device_type, referrer, meta_json, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                    """, (f"ad_{ev_type}", page_path, str(body.get("visitor_id") or "anon"), "Desktop", "Ad Engine", json.dumps({"ad_id": ad_id}), now_iso()))
                    conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/public/stores" and method == "GET":
            stores = [dict(r) for r in conn.execute("SELECT * FROM optical_stores WHERE status='active' ORDER BY id ASC").fetchall()]
            for s in stores:
                try:
                    s["features"] = json.loads(s.get("features_json") or "[]")
                except Exception:
                    s["features"] = []
            return send_json(200, {"ok": True, "stores": stores})

        if clean_path == "api/public/supabase-config" and method == "GET":
            sb_url = (os.environ.get("NEXT_PUBLIC_SUPABASE_URL") or os.environ.get("SUPABASE_URL") or "https://utmmkjicpkhsufzmfrjv.supabase.co").strip()
            sb_key = (os.environ.get("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY") or os.environ.get("SUPABASE_PUBLISHABLE_KEY") or os.environ.get("SUPABASE_ANON_KEY") or "sb_publishable_X6KstapO2rGEjh3cicNhJQ_LQ1lJV8j").strip()
            return send_json(200, {"ok": True, "url": sb_url, "publishable_key": sb_key})

        if clean_path == "api/public/coupons" and method == "GET":
            coupons = [dict(r) for r in conn.execute("SELECT * FROM promo_coupons WHERE status='active' ORDER BY id ASC").fetchall()]
            return send_json(200, {"ok": True, "coupons": coupons})

        if clean_path == "api/public/orders" and method == "GET":
            try:
                cloud_sync.sync_orders_pull_into_db(conn)
            except Exception:
                pass
            from urllib.parse import parse_qs
            qs = parse_qs(query_string or "")
            cid = (qs.get("customer_id") or [""])[0].strip()
            email = (qs.get("email") or [""])[0].strip().lower()
            username = (qs.get("username") or [""])[0].strip().lower()
            name = (qs.get("name") or [""])[0].strip().lower()
            phone = (qs.get("phone") or [""])[0].strip()
            digits = "".join(ch for ch in phone if ch.isdigit())
            last10 = digits[-10:] if len(digits) >= 10 else ""

            if not any([cid, email, username, name, last10]):
                return send_json(200, {"ok": True, "orders": []})

            # Find all customer IDs matching this account (by id, email, username, or mobile)
            matched_cids = set()
            if cid and cid.isdigit():
                matched_cids.add(int(cid))
            c_clauses = []
            c_params = []
            if email:
                c_clauses.append("LOWER(email) = ?")
                c_params.append(email)
            if username:
                c_clauses.append("LOWER(username) = ?")
                c_params.append(username)
            if last10:
                c_clauses.append("REPLACE(REPLACE(mobile, '+', ''), ' ', '') LIKE ?")
                c_params.append(f"%{last10}")
            if c_clauses:
                for crow in conn.execute(f"SELECT id FROM customers WHERE {' OR '.join(c_clauses)}", c_params).fetchall():
                    matched_cids.add(int(crow["id"]))

            o_clauses = []
            o_params = []
            if matched_cids:
                placeholders = ",".join("?" for _ in matched_cids)
                o_clauses.append(f"customer_id IN ({placeholders})")
                o_params.extend(list(matched_cids))
            if last10:
                o_clauses.append("REPLACE(REPLACE(phone, '+', ''), ' ', '') LIKE ?")
                o_params.append(f"%{last10}")
            if name:
                o_clauses.append("LOWER(customer_name) = ?")
                o_params.append(name)
            if username and username != name:
                o_clauses.append("LOWER(customer_name) = ?")
                o_params.append(username)

            results = []
            seen_nums = set()
            if o_clauses:
                rows = conn.execute(
                    f"SELECT * FROM orders WHERE {' OR '.join(o_clauses)} ORDER BY id DESC LIMIT 100",
                    o_params,
                ).fetchall()
                for r in rows:
                    d = dict(r)
                    try:
                        d["items"] = json.loads(d.get("items_json") or "[]")
                    except Exception:
                        d["items"] = []
                    seen_nums.add(d.get("order_number"))
                    results.append(d)

            # Also include any Buildesk invoices matching this customer's email/phone/id not already in orders
            try:
                b_clauses = []
                b_params = []
                if matched_cids:
                    placeholders = ",".join("?" for _ in matched_cids)
                    b_clauses.append(f"customer_id IN ({placeholders})")
                    b_params.extend(list(matched_cids))
                if email:
                    b_clauses.append("LOWER(customer_email) = ?")
                    b_params.append(email)
                if last10:
                    b_clauses.append("REPLACE(REPLACE(customer_phone, '+', ''), ' ', '') LIKE ?")
                    b_params.append(f"%{last10}")
                    b_clauses.append("REPLACE(REPLACE(customer_whatsapp, '+', ''), ' ', '') LIKE ?")
                    b_params.append(f"%{last10}")
                if b_clauses:
                    b_rows = conn.execute(
                        f"SELECT * FROM billing_invoices WHERE {' OR '.join(b_clauses)} ORDER BY id DESC LIMIT 100",
                        b_params,
                    ).fetchall()
                    for b in b_rows:
                        inv_no = b["invoice_number"]
                        if inv_no in seen_nums:
                            continue
                        seen_nums.add(inv_no)
                        try:
                            bitems = json.loads(b["items_json"] or "[]")
                        except Exception:
                            bitems = []
                        results.append({
                            "id": b["id"],
                            "order_number": inv_no,
                            "customer_name": b["customer_name"],
                            "phone": b["customer_whatsapp"] or b["customer_phone"],
                            "address": b["customer_address"],
                            "city": b["customer_city"],
                            "pincode": b["customer_pincode"],
                            "payment_method": b["payment_method"],
                            "subtotal": b["subtotal"],
                            "discount": b["discount"],
                            "total_amount": b["grand_total"],
                            "items": bitems,
                            "status": b["payment_status"] or "Confirmed",
                            "created_at": b["created_at"],
                            "source": "billing_desk",
                        })
            except Exception:
                pass

            results.sort(key=lambda x: str(x.get("created_at") or ""), reverse=True)
            return send_json(200, {"ok": True, "orders": results})

        if clean_path == "api/public/orders" and method == "POST":
            order_number = str(body.get("order_number") or f"ARV-{int(time.time()) % 10000000}")
            cname = str(body.get("customer_name") or "Guest Customer").strip()
            phone = str(body.get("phone") or "").strip()
            address = str(body.get("address") or "").strip()
            city = str(body.get("city") or "").strip()
            pincode = str(body.get("pincode") or "").strip()
            payment_method = str(body.get("payment_method") or "upi")
            coupon_code = str(body.get("coupon_code") or "").strip().upper()
            subtotal = float(body.get("subtotal") or 0)
            discount = float(body.get("discount") or 0)
            total_amount = float(body.get("total_amount") or max(0, subtotal - discount))
            items = body.get("items") or []

            if not isinstance(items, list) or len(items) == 0:
                return send_json(400, {"ok": False, "code": "EMPTY_CART", "error": "Cannot place an empty order."})

            # Duplicate-Order Protection (Idempotency Key + 15-second fingerprint check)
            idemp_key = str(body.get("idempotency_key") or "").strip()
            if idemp_key:
                dup = conn.execute("SELECT id, order_number FROM orders WHERE idempotency_key=?", (idemp_key,)).fetchone()
                if dup:
                    return send_json(409, {"ok": False, "code": "DUPLICATE_ORDER", "error": f"Duplicate order prevented (already placed as {dup['order_number']}).", "order_number": dup["order_number"]})
            recent_cutoff = (datetime.datetime.now() - datetime.timedelta(seconds=15)).strftime("%Y-%m-%d %H:%M:%S")
            dup_recent = conn.execute("""
                SELECT order_number FROM orders
                WHERE LOWER(customer_name)=LOWER(?) AND ABS(total_amount - ?) < 0.01 AND items_json=? AND created_at >= ?
                LIMIT 1
            """, (cname, total_amount, json.dumps(items), recent_cutoff)).fetchone()
            if dup_recent:
                return send_json(409, {"ok": False, "code": "DUPLICATE_ORDER", "error": f"Duplicate order blocked (order {dup_recent['order_number']} was just submitted).", "order_number": dup_recent["order_number"]})

            # Aggregate requested quantity per product ID across all cart items
            requested_by_id = {}
            item_names = {}
            for it in items:
                pid = str(it.get("id") or "").strip()
                if not pid:
                    continue
                try:
                    qty = int(it.get("qty") or 1)
                except (ValueError, TypeError):
                    qty = 1
                if qty <= 0:
                    return send_json(400, {"ok": False, "code": "INVALID_QTY", "error": "Invalid product quantity."})
                requested_by_id[pid] = requested_by_id.get(pid, 0) + qty
                item_names[pid] = str(it.get("name") or pid)

            updated_stocks = {}
            stock_alerts = []
            deduction_notes = []

            # Atomic stock check & deduction under lock
            with _CATALOG_LOCK:
                prods = load_catalog()
                prod_map = {str(p.get("id")): p for p in prods}

                out_of_stock_items = []
                insufficient_items = []

                for pid, req_qty in requested_by_id.items():
                    prod = prod_map.get(pid)
                    if prod is None:
                        continue
                    avail = int(prod.get("stock", 0))
                    pname = prod.get("name") or item_names.get(pid, pid)
                    if avail <= 0:
                        out_of_stock_items.append({"id": pid, "name": pname, "available": 0, "requested": req_qty})
                    elif req_qty > avail:
                        insufficient_items.append({"id": pid, "name": pname, "available": avail, "requested": req_qty})

                if out_of_stock_items:
                    names_str = ", ".join(f'"{x["name"]}"' for x in out_of_stock_items)
                    return send_json(400, {
                        "ok": False,
                        "code": "OUT_OF_STOCK",
                        "error": f"{names_str} is Out of Stock and cannot be ordered.",
                        "out_of_stock_items": out_of_stock_items,
                    })

                if insufficient_items:
                    first = insufficient_items[0]
                    return send_json(400, {
                        "ok": False,
                        "code": "INSUFFICIENT_STOCK",
                        "error": f'Only {first["available"]} unit(s) of "{first["name"]}" available in stock (requested {first["requested"]}).',
                        "insufficient_items": insufficient_items,
                    })

                # Deduct ordered quantities from catalog stock & log stock_history
                stock_history_entries = []
                for pid, req_qty in requested_by_id.items():
                    prod = prod_map.get(pid)
                    if prod is None:
                        continue
                    old_stock = int(prod.get("stock", 0))
                    new_stock = max(0, old_stock - req_qty)
                    prod["stock"] = new_stock
                    updated_stocks[pid] = new_stock
                    stock_history_entries.append((pid, prod.get("name", pid), prod.get("sku", ""), -req_qty, old_stock, new_stock))
                    deduction_notes.append(f"{prod.get('name', pid)}: {old_stock}→{new_stock}")
                    if new_stock == 0:
                        stock_alerts.append(f'OUT OF STOCK ALERT: "{prod.get("name", pid)}" ({pid}) reached 0 stock after order {order_number}.')
                    elif new_stock <= 5:
                        stock_alerts.append(f'Low Stock Alert: "{prod.get("name", pid)}" ({pid}) has only {new_stock} unit(s) left.')

                save_catalog(prods)

            # Server-side price validation & prescription linking for customized eyewear items
            server_calc_subtotal = 0.0
            has_customized_item = False
            for it in items:
                qty_i = max(1, int(it.get("qty") or 1))
                cust = it.get("customization")
                if isinstance(cust, dict) and cust.get("lens_type_id"):
                    has_customized_item = True
                    prod_obj = prod_map.get(str(it.get("id"))) or {"price": float(it.get("base_price") or it.get("price") or 0)}
                    calc = optical_customization.calculate_customization_price(conn, prod_obj, cust)
                    if not calc.get("ok"):
                        return send_json(400, {"ok": False, "error": calc.get("error") or "Invalid lens customization"})
                    unit_p = calc["breakdown"]["total_unit_price"]
                    it["price"] = unit_p
                    server_calc_subtotal += unit_p * qty_i
                    rx_ref = str(cust.get("prescription_ref") or "").strip()
                    if rx_ref:
                        conn.execute("UPDATE prescription_records SET order_number=? WHERE prescription_ref=?", (order_number, rx_ref))
                else:
                    server_calc_subtotal += float(it.get("price") or 0) * qty_i
            if has_customized_item and server_calc_subtotal > 0:
                subtotal = round(server_calc_subtotal, 2)
                total_amount = round(max(0.0, subtotal - discount), 2)

            for sh_pid, sh_name, sh_sku, sh_delta, sh_old, sh_new in stock_history_entries:
                enterprise_erp.record_stock_history(conn, sh_pid, sh_name, sh_sku, "order_deduction", sh_delta, sh_old, sh_new, reference_id=order_number, actor=cname, notes="Automatic deduction on checkout")

            # Resolve customer_id for Customer Order History & Lifetime Spending linkage
            linked_cid = body.get("customer_id")
            c_uname = str(body.get("customer_username") or "").strip()
            if not linked_cid and c_uname:
                crow = conn.execute("SELECT id FROM customers WHERE LOWER(username)=LOWER(?)", (c_uname,)).fetchone()
                if crow:
                    linked_cid = crow["id"]
            if not linked_cid and phone:
                crow = conn.execute("SELECT id FROM customers WHERE mobile=?", (phone,)).fetchone()
                if crow:
                    linked_cid = crow["id"]
            if not linked_cid and cname:
                crow = conn.execute("SELECT id FROM customers WHERE LOWER(full_name)=LOWER(?) OR LOWER(username)=LOWER(?)", (cname, cname)).fetchone()
                if crow:
                    linked_cid = crow["id"]

            ts_now = now_iso()
            calc_tax = round(total_amount - (total_amount / 1.12), 2) if total_amount > 0 else 0.0
            order_email = str(body.get("email") or "").strip()
            if not order_email and linked_cid:
                try:
                    crow_em = conn.execute("SELECT email FROM customers WHERE id=?", (linked_cid,)).fetchone()
                    if crow_em and crow_em["email"]:
                        order_email = str(crow_em["email"]).strip()
                except Exception:
                    pass
            paid_now_v = float(body.get("paid_now_amount") or 0)
            pm_low = payment_method.lower()
            if "cash" in pm_low or "cod" in pm_low:
                pay_status_v = "Pending (COD)"
            elif total_amount > 0 and paid_now_v >= total_amount:
                pay_status_v = "Paid"
            elif paid_now_v > 0:
                pay_status_v = "Partially Paid"
            else:
                pay_status_v = "Pending"
            wa_num_v = str(body.get("whatsapp_number") or phone or "").strip()
            ord_notes_v = str(body.get("notes") or body.get("order_notes") or "").strip()
            pay_ref_v = str(body.get("payment_reference") or body.get("txnid") or "").strip()
            cur = conn.execute("""
                INSERT INTO orders (order_number, customer_id, customer_email, customer_name, phone, whatsapp_number, address, city, pincode, payment_method, payment_status, payment_reference, order_notes, coupon_code, subtotal, discount, total_amount, tax_amount, idempotency_key, items_json, status, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?)
            """, (order_number, linked_cid, order_email, cname, phone, wa_num_v, address, city, pincode, payment_method, pay_status_v, pay_ref_v, ord_notes_v, coupon_code, subtotal, discount, total_amount, calc_tax, idemp_key or None, json.dumps(items), ts_now, ts_now))
            order_db_id = cur.lastrowid
            try:
                saved_ord = conn.execute("SELECT * FROM orders WHERE id=?", (order_db_id,)).fetchone()
                if saved_ord:
                    cloud_sync.sync_order_upsert(dict(saved_ord))
            except Exception:
                pass

            # Record Payment Transaction in Finance ledger & mark any Abandoned Cart as recovered
            enterprise_erp.record_order_transaction(conn, order_db_id, order_number, cname, payment_method, total_amount, calc_tax)
            cart_sess = str(body.get("session_id") or "").strip()
            if cart_sess:
                conn.execute("UPDATE abandoned_carts SET status='recovered', updated_at=? WHERE session_id=?", (ts_now, cart_sess))
            elif linked_cid:
                conn.execute("UPDATE abandoned_carts SET status='recovered', updated_at=? WHERE customer_id=? AND status!='recovered'", (ts_now, linked_cid))
            ai_chatbot.record_chat_conversion(conn, order_number, linked_cid, str(body.get("email") or ""), cart_sess)
            enterprise_suite.award_order_loyalty_points(conn, linked_cid, cname, order_number, total_amount)

            if coupon_code:
                conn.execute("UPDATE promo_coupons SET usage_count = usage_count + 1 WHERE UPPER(code)=?", (coupon_code,))

            # Increment registered customer's order counter & record order_placed activity
            if linked_cid:
                conn.execute("UPDATE customers SET total_orders = total_orders + 1, last_active_at=? WHERE id=?", (ts_now, linked_cid))
                conn.execute("""
                    INSERT INTO customer_activity (customer_id, username, event_type, page_path, meta_json, created_at)
                    VALUES (?, ?, 'order_placed', '/cart', ?, ?)
                """, (linked_cid, c_uname or cname, json.dumps({"order_number": order_number, "total_amount": total_amount, "items_count": len(items)}), ts_now))
            elif phone:
                conn.execute("UPDATE customers SET total_orders = total_orders + 1 WHERE mobile = ? OR LOWER(full_name) = LOWER(?)", (phone, cname))
            elif cname:
                conn.execute("UPDATE customers SET total_orders = total_orders + 1 WHERE LOWER(full_name) = LOWER(?) OR LOWER(username) = LOWER(?)", (cname, cname))

            conn.execute("""
                INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                VALUES ('notification', 'New Order Alert', 5, ?, 'unread', '/admin', ?)
            """, (f"Order {order_number} placed by {cname} ({city}) for ₹{int(total_amount)} via {payment_method.upper()}", now_iso()))

            for alert_msg in stock_alerts:
                conn.execute("""
                    INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                    VALUES ('notification', 'Inventory Alert', 5, ?, 'unread', '/admin', ?)
                """, (alert_msg, now_iso()))

            stock_detail = f" | Stock: {', '.join(deduction_notes)}" if deduction_notes else ""
            log_audit(conn, cname, "ORDER_PLACED", "order", order_number, f"New customer order {order_number} (Pending Admin Confirmation) — ₹{int(total_amount)} ({len(items)} items){stock_detail}", client_ip)

            # Immediately send Product Image, Product Details & Invoice PDF to customer WhatsApp & Email
            imm_notifs = {"whatsapp": False, "email": False}
            try:
                placed_row = conn.execute("SELECT * FROM orders WHERE id=?", (order_db_id,)).fetchone()
                if placed_row:
                    imm_notifs = _dispatch_order_whatsapp_and_email(
                        conn,
                        placed_row,
                        status_label="Order Placed",
                        paid_now_override=paid_now_v,
                    )
            except Exception:
                pass

            return send_json(200, {"ok": True, "id": order_db_id, "order_number": order_number, "status": "Pending", "notifications": imm_notifs, "updated_stocks": updated_stocks})

        if clean_path == "api/public/appointments" and method == "POST":
            atype = str(body.get("appointment_type") or "Home Eye Test")
            prefix = "HTO" if "Home" in atype else "STR"
            ref = f"{prefix}-{int(time.time()) % 100000}"
            cname = str(body.get("customer_name") or "Customer").strip()
            phone = str(body.get("phone") or "").strip()
            loc = str(body.get("store_or_address") or "").strip()
            city = str(body.get("city") or "Delhi").strip()
            pincode = str(body.get("pincode") or "").strip()
            pdate = str(body.get("preferred_date") or datetime.date.today().strftime("%Y-%m-%d"))
            slot = str(body.get("time_slot") or "11:00 AM")

            cur = conn.execute("""
                INSERT INTO appointments (booking_ref, appointment_type, customer_name, phone, store_or_address, city, pincode, preferred_date, time_slot, status, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmed', ?)
            """, (ref, atype, cname, phone, loc, city, pincode, pdate, slot, now_iso()))

            conn.execute("""
                INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                VALUES ('notification', 'Eye Test Booking', 5, ?, 'unread', '/admin', ?)
            """, (f"{atype} ({ref}) booked by {cname} on {pdate} ({slot}) — {loc}", now_iso()))

            log_audit(conn, cname, "BOOK_APPOINTMENT", "appointment", ref, f"{atype} booked for {pdate} {slot} at {loc}", client_ip)

            # Automatic Booking Confirmation Email trigger (Transactional)
            booking_email = str(body.get("email") or "").strip()
            if not booking_email and (phone or cname):
                crow_b = conn.execute("SELECT email FROM customers WHERE (mobile != '' AND mobile=?) OR LOWER(full_name)=LOWER(?)", (phone, cname)).fetchone()
                if crow_b and crow_b["email"]:
                    booking_email = crow_b["email"]
            if booking_email and "@" in booking_email:
                email_marketing.trigger_automation_rule(
                    conn,
                    "booking_confirmed",
                    cname,
                    booking_email,
                    variables={
                        "customer_name": cname,
                        "reference_id": ref,
                        "details_summary": f"{atype} on {pdate} at {slot} ({loc}, {city})",
                    },
                )
            return send_json(200, {"ok": True, "id": cur.lastrowid, "booking_ref": ref})

        if clean_path == "api/public/customer-auth" and method == "POST":
            auth_action = str(body.get("action") or "auth").strip().lower()
            ua_str = handler.headers.get("User-Agent", "")[:220]
            ts_now = now_iso()

            if auth_action == "logout":
                cid = body.get("customer_id")
                uname = str(body.get("username") or "").strip()
                fname = str(body.get("full_name") or uname).strip()
                if not cid and uname:
                    crow = conn.execute("SELECT id, full_name FROM customers WHERE LOWER(username)=LOWER(?)", (uname,)).fetchone()
                    if crow:
                        cid = crow["id"]
                        fname = crow["full_name"]
                if cid or uname:
                    conn.execute("""
                        INSERT INTO customer_auth_logs (customer_id, username, full_name, action, ip_address, user_agent, created_at)
                        VALUES (?, ?, ?, 'logout', ?, ?, ?)
                    """, (cid, uname or "customer", fname, client_ip, ua_str, ts_now))
                    conn.execute("""
                        INSERT INTO customer_activity (customer_id, username, event_type, page_path, created_at)
                        VALUES (?, ?, 'logout', '/', ?)
                    """, (cid, uname, ts_now))
                    if cid:
                        conn.execute("UPDATE customers SET last_active_at=? WHERE id=?", (ts_now, cid))
                    conn.commit()
                return send_json(200, {"ok": True})

            username = str(body.get("username") or "").strip()
            full_name = str(body.get("full_name") or username or "AR Vision Member").strip()
            email = str(body.get("email") or "").strip()
            mobile = str(body.get("mobile") or body.get("phone") or "").strip()
            visitor_id = str(body.get("visitor_id") or "").strip()
            wa = 1 if body.get("whatsapp_optin", True) else 0
            consent = 1 if body.get("privacy_consent", True) else 0
            if not username:
                return send_json(400, {"ok": False, "error": "Username is required"})

            existing = conn.execute("SELECT * FROM customers WHERE LOWER(username)=LOWER(?)", (username,)).fetchone()
            is_new = False
            if existing:
                if existing["status"] == "suspended":
                    return send_json(403, {"ok": False, "error": "Your account is currently suspended. Please contact support."})
                conn.execute("""
                    UPDATE customers
                    SET full_name=COALESCE(NULLIF(?, ''), full_name),
                        email=COALESCE(NULLIF(?, ''), email),
                        mobile=COALESCE(NULLIF(?, ''), mobile),
                        whatsapp_optin=?,
                        login_count=COALESCE(login_count, 0) + 1,
                        last_login=?,
                        last_active_at=?
                    WHERE id=?
                """, (full_name, email, mobile, wa, ts_now, ts_now, existing["id"]))
                cust_id = existing["id"]
                conn.execute("""
                    INSERT INTO customer_auth_logs (customer_id, username, full_name, action, ip_address, user_agent, created_at)
                    VALUES (?, ?, ?, 'login', ?, ?, ?)
                """, (cust_id, existing["username"], existing["full_name"] or full_name, client_ip, ua_str, ts_now))
                conn.execute("""
                    INSERT INTO customer_activity (customer_id, username, visitor_id, event_type, page_path, created_at)
                    VALUES (?, ?, ?, 'login', '/', ?)
                """, (cust_id, existing["username"], visitor_id, ts_now))
                log_audit(conn, username, "CUSTOMER_LOGIN", "customer", cust_id, f"Customer @{username} signed in", client_ip)
            else:
                is_new = True
                cur = conn.execute("""
                    INSERT INTO customers (username, full_name, email, mobile, whatsapp_optin, total_orders, status, login_count, last_login, last_active_at, privacy_consent, created_at)
                    VALUES (?, ?, ?, ?, ?, 0, 'active', 1, ?, ?, ?, ?)
                """, (username, full_name, email, mobile, wa, ts_now, ts_now, consent, ts_now))
                cust_id = cur.lastrowid
                conn.execute("""
                    INSERT INTO customer_auth_logs (customer_id, username, full_name, action, ip_address, user_agent, created_at)
                    VALUES (?, ?, ?, 'signup', ?, ?, ?)
                """, (cust_id, username, full_name, client_ip, ua_str, ts_now))
                conn.execute("""
                    INSERT INTO customer_activity (customer_id, username, visitor_id, event_type, page_path, created_at)
                    VALUES (?, ?, ?, 'signup', '/', ?)
                """, (cust_id, username, visitor_id, ts_now))
                conn.execute("""
                    INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                    VALUES ('notification', 'New Customer Signup', 5, ?, 'unread', '/admin', ?)
                """, (f"New customer {full_name} (@{username}, {email or 'no email'}, {mobile or 'no mobile'}) registered on the website.", ts_now))
                log_audit(conn, username, "CUSTOMER_SIGNUP", "customer", cust_id, f"New customer registered: {full_name} ({email}, {mobile})", client_ip)

            # Link any earlier anonymous browsing events from this browser visitor_id to this customer
            if visitor_id:
                conn.execute("UPDATE customer_activity SET customer_id=?, username=? WHERE visitor_id=? AND customer_id IS NULL", (cust_id, username, visitor_id))
            conn.commit()
            cust_row = conn.execute("SELECT * FROM customers WHERE id=?", (cust_id,)).fetchone()
            cust_dict = dict(cust_row) if cust_row else None

            # Automatically add customer to Email Marketing Database & trigger Welcome + Verification Emails on new signup
            welcome_sent = False
            if cust_dict and cust_dict.get("email"):
                sub = email_marketing.register_subscriber_from_signup(
                    conn,
                    cust_id,
                    cust_dict.get("full_name") or username,
                    cust_dict.get("email"),
                    marketing_consent=bool(body.get("marketing_consent", True)),
                )
                if is_new and sub:
                    w_res = email_marketing.trigger_automation_rule(
                        conn,
                        "new_registration",
                        sub["name"],
                        sub["email"],
                        variables={"customer_name": sub["name"]},
                        unsubscribe_token=sub["unsubscribe_token"],
                        verify_token=sub["verify_token"],
                    )
                    welcome_sent = bool(w_res.get("ok"))
                    email_marketing.trigger_automation_rule(
                        conn,
                        "email_verification",
                        sub["name"],
                        sub["email"],
                        variables={"customer_name": sub["name"]},
                        unsubscribe_token=sub["unsubscribe_token"],
                        verify_token=sub["verify_token"],
                    )

            return send_json(200, {"ok": True, "is_new": is_new, "welcome_email_sent": welcome_sent, "customer": cust_dict})

        # ======================================================================
        # PUBLIC EMAIL TRACKING, UNSUBSCRIBE & VERIFICATION ENDPOINTS
        # ======================================================================
        if clean_path == "api/public/email/open" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            tok = (qs.get("t") or [""])[0].strip()
            if tok:
                row = conn.execute("SELECT id, campaign_id, open_count, recipient_email FROM email_delivery_logs WHERE tracking_token=?", (tok,)).fetchone()
                if row:
                    ts_now = now_iso()
                    conn.execute("UPDATE email_delivery_logs SET open_count = open_count + 1, opened_at = COALESCE(opened_at, ?) WHERE id=?", (ts_now, row["id"]))
                    if row["campaign_id"] and row["open_count"] == 0:
                        conn.execute("UPDATE email_campaigns SET open_count = open_count + 1 WHERE id=?", (row["campaign_id"],))
                    conn.execute("UPDATE email_subscribers SET last_engaged_at=? WHERE LOWER(email)=LOWER(?)", (ts_now, row["recipient_email"]))
                    conn.commit()
            handler.send_response(200)
            handler.send_header("Content-Type", "image/gif")
            handler.send_header("Content-Length", str(len(email_marketing.PIXEL_GIF_BYTES)))
            handler.send_header("Cache-Control", "no-store")
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(email_marketing.PIXEL_GIF_BYTES)
            return True

        if clean_path == "api/public/email/click" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            tok = (qs.get("t") or [""])[0].strip()
            dest = (qs.get("url") or ["/"])[0].strip() or "/"
            if tok:
                row = conn.execute("SELECT id, campaign_id, click_count, recipient_email FROM email_delivery_logs WHERE tracking_token=?", (tok,)).fetchone()
                if row:
                    ts_now = now_iso()
                    conn.execute("UPDATE email_delivery_logs SET click_count = click_count + 1, clicked_at = COALESCE(clicked_at, ?) WHERE id=?", (ts_now, row["id"]))
                    if row["campaign_id"] and row["click_count"] == 0:
                        conn.execute("UPDATE email_campaigns SET click_count = click_count + 1 WHERE id=?", (row["campaign_id"],))
                    conn.execute("UPDATE email_subscribers SET last_engaged_at=? WHERE LOWER(email)=LOWER(?)", (ts_now, row["recipient_email"]))
                    conn.commit()
            handler.send_response(302)
            handler.send_header("Location", dest)
            handler.end_headers()
            return True

        if clean_path == "api/public/email/unsubscribe" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            tok = (qs.get("t") or [""])[0].strip()
            unsub_email = ""
            if tok:
                sub = conn.execute("SELECT id, email FROM email_subscribers WHERE unsubscribe_token=?", (tok,)).fetchone()
                if sub:
                    unsub_email = sub["email"]
                    conn.execute("UPDATE email_subscribers SET subscription_status='unsubscribed' WHERE id=?", (sub["id"],))
                corp = conn.execute("SELECT id, email FROM corporate_contacts WHERE unsubscribe_token=?", (tok,)).fetchone()
                if corp:
                    unsub_email = corp["email"]
                    conn.execute("UPDATE corporate_contacts SET subscription_status='unsubscribed' WHERE id=?", (corp["id"],))
                if unsub_email:
                    latest = conn.execute("SELECT id, campaign_id FROM email_delivery_logs WHERE LOWER(recipient_email)=LOWER(?) ORDER BY id DESC LIMIT 1", (unsub_email,)).fetchone()
                    if latest:
                        conn.execute("UPDATE email_delivery_logs SET unsubscribed_at=? WHERE id=?", (now_iso(), latest["id"]))
                        if latest["campaign_id"]:
                            conn.execute("UPDATE email_campaigns SET unsubscribe_count = unsubscribe_count + 1 WHERE id=?", (latest["campaign_id"],))
                conn.commit()
            page = (
                "<!DOCTYPE html><html><body style='font-family:sans-serif;background:#FAF4E4;color:#0B4635;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;'>"
                "<div style='background:#fff;padding:36px;border-radius:16px;max-width:460px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.1);border:1px solid #e2d5b8;'>"
                "<h2 style='margin:0 0 10px;'>Unsubscribed Successfully</h2>"
                f"<p style='color:#475569;font-size:14px;'>{unsub_email or 'Your email'} has been opted out of promotional marketing emails from Wonderlight Adventure. You will still receive essential transactional order &amp; booking confirmations.</p>"
                "<a href='/' style='display:inline-block;margin-top:14px;background:#0B4635;color:#F5B700;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;'>Return to Website</a>"
                "</div></body></html>"
            ).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(page)))
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(page)
            return True

        # Google OAuth 2.0 Callback for Official Gmail Sender (infoarvisioneyecare@gmail.com)
        if clean_path == "api/public/gmail-oauth/callback" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            code = (qs.get("code") or [""])[0].strip()
            state = (qs.get("state") or [""])[0].strip()
            err = (qs.get("error") or [""])[0].strip()
            if err:
                msg_html = f"<h2 style='color:#dc2626;'>❌ Google OAuth Cancelled</h2><p>{err}</p>"
            elif not code or state not in _GMAIL_OAUTH_STATES:
                msg_html = "<h2 style='color:#dc2626;'>❌ Invalid or Expired OAuth State</h2><p>Please restart Google OAuth 2.0 connection from the Admin Portal.</p>"
            else:
                _GMAIL_OAUTH_STATES.pop(state, None)
                ex = email_marketing.exchange_gmail_oauth_code(conn, code)
                if ex.get("ok"):
                    log_audit(conn, "admin", "GMAIL_OAUTH_CONNECTED", "email_settings", ex.get("connected_email"), f"Authorized Gmail OAuth 2.0 for {ex.get('connected_email')}", client_ip)
                    msg_html = f"<h2 style='color:#0B4635;'>✅ Gmail OAuth 2.0 Authorized!</h2><p>Official sender <strong>{ex.get('connected_email')}</strong> is now connected securely via Google OAuth 2.0.</p>"
                else:
                    msg_html = f"<h2 style='color:#dc2626;'>❌ OAuth Exchange Failed</h2><p>{ex.get('error')}</p>"
            page = (
                "<!DOCTYPE html><html><body style='font-family:sans-serif;background:#FAF4E4;color:#0B4635;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;'>"
                "<div style='background:#fff;padding:34px;border-radius:16px;max-width:480px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.12);border:1px solid #e2d5b8;'>"
                + msg_html +
                "<a href='/admin' style='display:inline-block;margin-top:16px;background:#0B4635;color:#F5B700;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;'>Return to AR Vision Admin Portal</a>"
                "</div></body></html>"
            ).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(page)))
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(page)
            return True

        # ======================================================================
        # PUBLIC STOREFRONT ERP HOOKS (ABANDONED CART SYNC, LIVE CHAT, SUPPORT)
        # ======================================================================
        if clean_path == "api/public/cart-sync" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            items = body.get("items") or []
            if sess:
                ts_now = now_iso()
                if not items:
                    conn.execute("DELETE FROM abandoned_carts WHERE session_id=? AND status='abandoned'", (sess,))
                else:
                    val = round(sum(float(i.get("price") or 0) * int(i.get("qty") or 1) for i in items), 2)
                    conn.execute("""
                        INSERT INTO abandoned_carts (session_id, customer_id, customer_name, email, phone, items_json, cart_value, status, updated_at, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, 'abandoned', ?, ?)
                        ON CONFLICT(session_id) DO UPDATE SET
                          customer_id=COALESCE(excluded.customer_id, abandoned_carts.customer_id),
                          customer_name=COALESCE(NULLIF(excluded.customer_name,''), abandoned_carts.customer_name),
                          email=COALESCE(NULLIF(excluded.email,''), abandoned_carts.email),
                          phone=COALESCE(NULLIF(excluded.phone,''), abandoned_carts.phone),
                          items_json=excluded.items_json,
                          cart_value=excluded.cart_value,
                          status=CASE WHEN abandoned_carts.status='recovered' THEN 'abandoned' ELSE abandoned_carts.status END,
                          updated_at=excluded.updated_at
                    """, (sess, body.get("customer_id"), str(body.get("customer_name") or "Guest Shopper")[:100], str(body.get("email") or "")[:120], str(body.get("phone") or "")[:30], json.dumps(items), val, ts_now, ts_now))
                conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/public/support-ticket" and method == "POST":
            cname = str(body.get("customer_name") or "Customer").strip()
            em = str(body.get("email") or "").strip()
            ph = str(body.get("phone") or "").strip()
            ord_no = str(body.get("order_number") or "").strip()
            cat = str(body.get("category") or "Order Issue").strip()
            prio = str(body.get("priority") or "medium").strip().lower()
            subj = str(body.get("subject") or f"{cat} Inquiry").strip()
            desc = str(body.get("description") or "").strip()
            if not desc:
                return send_json(400, {"ok": False, "error": "Please enter a description of your issue."})
            tno = f"TKT-{int(time.time()) % 1000000}"
            ts_now = now_iso()
            cur = conn.execute("""
                INSERT INTO support_tickets (ticket_no, customer_id, customer_name, email, phone, order_number, category, priority, subject, description, status, updated_at, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', ?, ?)
            """, (tno, body.get("customer_id"), cname, em, ph, ord_no, cat, prio, subj, desc, ts_now, ts_now))
            tid = cur.lastrowid
            conn.execute("""
                INSERT INTO support_messages (ticket_id, sender_role, sender_name, message, created_at)
                VALUES (?, 'customer', ?, ?, ?)
            """, (tid, cname, desc, ts_now))
            conn.execute("""
                INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                VALUES ('notification', 'Support Ticket', 5, ?, 'unread', '/admin', ?)
            """, (f"New Support Ticket {tno} ({cat}) from {cname}: {subj}", ts_now))
            conn.commit()
            if em and "@" in em:
                email_marketing.trigger_automation_rule(
                    conn,
                    "support_communication",
                    cname,
                    em,
                    variables={
                        "customer_name": cname,
                        "reference_id": tno,
                        "details_summary": f"We have received your support request ({cat}): {subj}. Our optical support specialists will respond shortly.",
                    },
                )
            return send_json(200, {"ok": True, "ticket_no": tno, "id": tid})

        if clean_path == "api/public/live-chat" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            sess = (qs.get("session_id") or [""])[0].strip()
            msgs = [dict(r) for r in conn.execute("SELECT * FROM live_chat_messages WHERE session_id=? ORDER BY id ASC LIMIT 100", (sess,)).fetchall()] if sess else []
            return send_json(200, {"ok": True, "messages": msgs})

        if clean_path == "api/public/live-chat" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            msg = str(body.get("message") or "").strip()
            if not sess or not msg:
                return send_json(400, {"ok": False, "error": "Session and message required"})
            cname = str(body.get("customer_name") or "Website Visitor").strip()
            em = str(body.get("email") or "").strip()
            ts_now = now_iso()
            conn.execute("""
                INSERT INTO live_chat_messages (session_id, customer_id, customer_name, email, sender_role, message, is_read, created_at)
                VALUES (?, ?, ?, ?, 'customer', ?, 0, ?)
            """, (sess, body.get("customer_id"), cname, em, msg, ts_now))
            conn.commit()
            return send_json(200, {"ok": True})

        # ======================================================================
        # PUBLIC AI-POWERED LIVE CHATBOT ENDPOINTS (LIVE DB GROUNDED & SECURE)
        # ======================================================================
        if clean_path == "api/public/ai-chat/config" and method == "GET":
            return send_json(200, ai_chatbot.get_public_ai_config(conn))

        if clean_path == "api/public/ai-chat/history" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            sess = (qs.get("session_id") or [""])[0].strip()
            if not sess:
                return send_json(200, {"ok": True, "session": None, "messages": []})
            srow = conn.execute("SELECT * FROM ai_chat_sessions WHERE session_id=?", (sess,)).fetchone()
            mrows = conn.execute("SELECT * FROM ai_chat_messages WHERE session_id=? ORDER BY id ASC LIMIT 120", (sess,)).fetchall()
            msgs = []
            for m in mrows:
                md = dict(m)
                try:
                    md["products"] = json.loads(md.get("products_json") or "[]")
                except Exception:
                    md["products"] = []
                msgs.append(md)
            return send_json(200, {"ok": True, "session": dict(srow) if srow else None, "messages": msgs})

        if clean_path == "api/public/ai-chat/message" and method == "POST":
            with _CATALOG_LOCK:
                live_prods = load_catalog()
            res = ai_chatbot.process_customer_chat_message(conn, live_prods, body)
            if not res.get("ok"):
                return send_json(400, res)
            return send_json(200, res)

        if clean_path == "api/public/ai-chat/escalate" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            if not sess:
                return send_json(400, {"ok": False, "error": "Session ID required"})
            cname = str(body.get("customer_name") or "Website Visitor").strip()
            em = str(body.get("email") or "").strip()
            ph = str(body.get("phone") or "").strip()
            reason = str(body.get("reason") or "Customer clicked Human Support button").strip()
            ts_now = now_iso()
            existing = conn.execute("SELECT session_id FROM ai_chat_sessions WHERE session_id=?", (sess,)).fetchone()
            if not existing:
                conn.execute("""
                    INSERT INTO ai_chat_sessions (session_id, customer_id, customer_name, email, phone, status, total_messages, ai_handled_count, last_message, last_active_at, created_at)
                    VALUES (?, ?, ?, ?, ?, 'human_escalated', 0, 0, ?, ?, ?)
                """, (sess, body.get("customer_id"), cname, em, ph, reason, ts_now, ts_now))
            tno = ai_chatbot._create_escalation_ticket(conn, sess, body.get("customer_id"), cname, em, ph, reason, reason)
            sys_msg = f"Your conversation has been escalated to our Human Support Team under Ticket **{tno}**. Your complete chat history is preserved and an agent will join shortly."
            conn.execute("""
                INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                VALUES (?, 'system', 'Support Desk', ?, 'human_escalation', 1.0, 1, ?)
            """, (sess, sys_msg, ts_now))
            conn.commit()
            return send_json(200, {"ok": True, "ticket_no": tno, "message": sys_msg})

        if clean_path == "api/public/ai-chat/rate" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            try:
                rating = max(1, min(5, int(body.get("rating") or 5)))
            except Exception:
                rating = 5
            fb = str(body.get("feedback") or "").strip()[:400]
            if not sess:
                return send_json(400, {"ok": False, "error": "Session ID required"})
            conn.execute(
                "UPDATE ai_chat_sessions SET satisfaction_rating=?, satisfaction_feedback=?, last_active_at=? WHERE session_id=?",
                (rating, fb, now_iso(), sess),
            )
            conn.commit()
            return send_json(200, {"ok": True, "rating": rating})

        if clean_path == "api/public/email/verify" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            tok = (qs.get("t") or [""])[0].strip()
            ver_email = ""
            if tok:
                sub = conn.execute("SELECT id, email FROM email_subscribers WHERE verify_token=?", (tok,)).fetchone()
                if sub:
                    ver_email = sub["email"]
                    conn.execute("UPDATE email_subscribers SET verification_status='verified', last_engaged_at=? WHERE id=?", (now_iso(), sub["id"]))
                    conn.commit()
            page = (
                "<!DOCTYPE html><html><body style='font-family:sans-serif;background:#FAF4E4;color:#0B4635;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;'>"
                "<div style='background:#fff;padding:36px;border-radius:16px;max-width:460px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.1);border:1px solid #e2d5b8;'>"
                "<h2 style='margin:0 0 10px;'>✅ Email Verified!</h2>"
                f"<p style='color:#475569;font-size:14px;'>{ver_email or 'Your email address'} is now verified with Wonderlight Adventure.</p>"
                "<a href='/' style='display:inline-block;margin-top:14px;background:#0B4635;color:#F5B700;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;'>Explore Packages</a>"
                "</div></body></html>"
            ).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(page)))
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(page)
            return True

        # Google OAuth 2.0 Callback for Official Gmail Sender (infoarvisioneyecare@gmail.com)
        if clean_path == "api/public/gmail-oauth/callback" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            code = (qs.get("code") or [""])[0].strip()
            state = (qs.get("state") or [""])[0].strip()
            err = (qs.get("error") or [""])[0].strip()
            if err:
                msg_html = f"<h2 style='color:#dc2626;'>❌ Google OAuth Cancelled</h2><p>{err}</p>"
            elif not code or state not in _GMAIL_OAUTH_STATES:
                msg_html = "<h2 style='color:#dc2626;'>❌ Invalid or Expired OAuth State</h2><p>Please restart Google OAuth 2.0 connection from the Admin Portal.</p>"
            else:
                _GMAIL_OAUTH_STATES.pop(state, None)
                ex = email_marketing.exchange_gmail_oauth_code(conn, code)
                if ex.get("ok"):
                    log_audit(conn, "admin", "GMAIL_OAUTH_CONNECTED", "email_settings", ex.get("connected_email"), f"Authorized Gmail OAuth 2.0 for {ex.get('connected_email')}", client_ip)
                    msg_html = f"<h2 style='color:#0B4635;'>✅ Gmail OAuth 2.0 Authorized!</h2><p>Official sender <strong>{ex.get('connected_email')}</strong> is now connected securely via Google OAuth 2.0.</p>"
                else:
                    msg_html = f"<h2 style='color:#dc2626;'>❌ OAuth Exchange Failed</h2><p>{ex.get('error')}</p>"
            page = (
                "<!DOCTYPE html><html><body style='font-family:sans-serif;background:#FAF4E4;color:#0B4635;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;'>"
                "<div style='background:#fff;padding:34px;border-radius:16px;max-width:480px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,0.12);border:1px solid #e2d5b8;'>"
                + msg_html +
                "<a href='/admin' style='display:inline-block;margin-top:16px;background:#0B4635;color:#F5B700;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;'>Return to AR Vision Admin Portal</a>"
                "</div></body></html>"
            ).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(page)))
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(page)
            return True

        # ======================================================================
        # PUBLIC STOREFRONT ERP HOOKS (ABANDONED CART SYNC, LIVE CHAT, SUPPORT)
        # ======================================================================
        if clean_path == "api/public/cart-sync" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            items = body.get("items") or []
            if sess:
                ts_now = now_iso()
                if not items:
                    conn.execute("DELETE FROM abandoned_carts WHERE session_id=? AND status='abandoned'", (sess,))
                else:
                    val = round(sum(float(i.get("price") or 0) * int(i.get("qty") or 1) for i in items), 2)
                    conn.execute("""
                        INSERT INTO abandoned_carts (session_id, customer_id, customer_name, email, phone, items_json, cart_value, status, updated_at, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, 'abandoned', ?, ?)
                        ON CONFLICT(session_id) DO UPDATE SET
                          customer_id=COALESCE(excluded.customer_id, abandoned_carts.customer_id),
                          customer_name=COALESCE(NULLIF(excluded.customer_name,''), abandoned_carts.customer_name),
                          email=COALESCE(NULLIF(excluded.email,''), abandoned_carts.email),
                          phone=COALESCE(NULLIF(excluded.phone,''), abandoned_carts.phone),
                          items_json=excluded.items_json,
                          cart_value=excluded.cart_value,
                          status=CASE WHEN abandoned_carts.status='recovered' THEN 'abandoned' ELSE abandoned_carts.status END,
                          updated_at=excluded.updated_at
                    """, (sess, body.get("customer_id"), str(body.get("customer_name") or "Guest Shopper")[:100], str(body.get("email") or "")[:120], str(body.get("phone") or "")[:30], json.dumps(items), val, ts_now, ts_now))
                conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/public/support-ticket" and method == "POST":
            cname = str(body.get("customer_name") or "Customer").strip()
            em = str(body.get("email") or "").strip()
            ph = str(body.get("phone") or "").strip()
            ord_no = str(body.get("order_number") or "").strip()
            cat = str(body.get("category") or "Order Issue").strip()
            prio = str(body.get("priority") or "medium").strip().lower()
            subj = str(body.get("subject") or f"{cat} Inquiry").strip()
            desc = str(body.get("description") or "").strip()
            if not desc:
                return send_json(400, {"ok": False, "error": "Please enter a description of your issue."})
            tno = f"TKT-{int(time.time()) % 1000000}"
            ts_now = now_iso()
            cur = conn.execute("""
                INSERT INTO support_tickets (ticket_no, customer_id, customer_name, email, phone, order_number, category, priority, subject, description, status, updated_at, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', ?, ?)
            """, (tno, body.get("customer_id"), cname, em, ph, ord_no, cat, prio, subj, desc, ts_now, ts_now))
            tid = cur.lastrowid
            conn.execute("""
                INSERT INTO support_messages (ticket_id, sender_role, sender_name, message, created_at)
                VALUES (?, 'customer', ?, ?, ?)
            """, (tid, cname, desc, ts_now))
            conn.execute("""
                INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                VALUES ('notification', 'Support Ticket', 5, ?, 'unread', '/admin', ?)
            """, (f"New Support Ticket {tno} ({cat}) from {cname}: {subj}", ts_now))
            conn.commit()
            if em and "@" in em:
                email_marketing.trigger_automation_rule(
                    conn,
                    "support_communication",
                    cname,
                    em,
                    variables={
                        "customer_name": cname,
                        "reference_id": tno,
                        "details_summary": f"We have received your support request ({cat}): {subj}. Our optical support specialists will respond shortly.",
                    },
                )
            return send_json(200, {"ok": True, "ticket_no": tno, "id": tid})

        if clean_path == "api/public/live-chat" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            sess = (qs.get("session_id") or [""])[0].strip()
            msgs = [dict(r) for r in conn.execute("SELECT * FROM live_chat_messages WHERE session_id=? ORDER BY id ASC LIMIT 100", (sess,)).fetchall()] if sess else []
            return send_json(200, {"ok": True, "messages": msgs})

        if clean_path == "api/public/live-chat" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            msg = str(body.get("message") or "").strip()
            if not sess or not msg:
                return send_json(400, {"ok": False, "error": "Session and message required"})
            cname = str(body.get("customer_name") or "Website Visitor").strip()
            em = str(body.get("email") or "").strip()
            ts_now = now_iso()
            conn.execute("""
                INSERT INTO live_chat_messages (session_id, customer_id, customer_name, email, sender_role, message, is_read, created_at)
                VALUES (?, ?, ?, ?, 'customer', ?, 0, ?)
            """, (sess, body.get("customer_id"), cname, em, msg, ts_now))
            conn.commit()
            return send_json(200, {"ok": True})

        # ======================================================================
        # PUBLIC AI-POWERED LIVE CHATBOT ENDPOINTS (LIVE DB GROUNDED & SECURE)
        # ======================================================================
        if clean_path == "api/public/ai-chat/config" and method == "GET":
            return send_json(200, ai_chatbot.get_public_ai_config(conn))

        if clean_path == "api/public/ai-chat/history" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            sess = (qs.get("session_id") or [""])[0].strip()
            if not sess:
                return send_json(200, {"ok": True, "session": None, "messages": []})
            srow = conn.execute("SELECT * FROM ai_chat_sessions WHERE session_id=?", (sess,)).fetchone()
            mrows = conn.execute("SELECT * FROM ai_chat_messages WHERE session_id=? ORDER BY id ASC LIMIT 120", (sess,)).fetchall()
            msgs = []
            for m in mrows:
                md = dict(m)
                try:
                    md["products"] = json.loads(md.get("products_json") or "[]")
                except Exception:
                    md["products"] = []
                msgs.append(md)
            return send_json(200, {"ok": True, "session": dict(srow) if srow else None, "messages": msgs})

        if clean_path == "api/public/ai-chat/message" and method == "POST":
            with _CATALOG_LOCK:
                live_prods = load_catalog()
            res = ai_chatbot.process_customer_chat_message(conn, live_prods, body)
            if not res.get("ok"):
                return send_json(400, res)
            return send_json(200, res)

        if clean_path == "api/public/ai-chat/escalate" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            if not sess:
                return send_json(400, {"ok": False, "error": "Session ID required"})
            cname = str(body.get("customer_name") or "Website Visitor").strip()
            em = str(body.get("email") or "").strip()
            ph = str(body.get("phone") or "").strip()
            reason = str(body.get("reason") or "Customer clicked Human Support button").strip()
            ts_now = now_iso()
            existing = conn.execute("SELECT session_id FROM ai_chat_sessions WHERE session_id=?", (sess,)).fetchone()
            if not existing:
                conn.execute("""
                    INSERT INTO ai_chat_sessions (session_id, customer_id, customer_name, email, phone, status, total_messages, ai_handled_count, last_message, last_active_at, created_at)
                    VALUES (?, ?, ?, ?, ?, 'human_escalated', 0, 0, ?, ?, ?)
                """, (sess, body.get("customer_id"), cname, em, ph, reason, ts_now, ts_now))
            tno = ai_chatbot._create_escalation_ticket(conn, sess, body.get("customer_id"), cname, em, ph, reason, reason)
            sys_msg = f"Your conversation has been escalated to our Human Support Team under Ticket **{tno}**. Your complete chat history is preserved and an agent will join shortly."
            conn.execute("""
                INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                VALUES (?, 'system', 'Support Desk', ?, 'human_escalation', 1.0, 1, ?)
            """, (sess, sys_msg, ts_now))
            conn.commit()
            return send_json(200, {"ok": True, "ticket_no": tno, "message": sys_msg})

        if clean_path == "api/public/ai-chat/rate" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            try:
                rating = max(1, min(5, int(body.get("rating") or 5)))
            except Exception:
                rating = 5
            fb = str(body.get("feedback") or "").strip()[:400]
            if not sess:
                return send_json(400, {"ok": False, "error": "Session ID required"})
            conn.execute(
                "UPDATE ai_chat_sessions SET satisfaction_rating=?, satisfaction_feedback=?, last_active_at=? WHERE session_id=?",
                (rating, fb, now_iso(), sess),
            )
            conn.commit()
            return send_json(200, {"ok": True, "rating": rating})

        # ======================================================================
        # ADMIN AUTHENTICATION & 2FA ENDPOINTS
        # ======================================================================
        if clean_path == "api/admin/accept-invite" and method == "POST":
            tok = str(body.get("token") or "").strip()
            new_pw = str(body.get("password") or "")
            if not tok or len(new_pw) < 6:
                return send_json(400, {"ok": False, "error": "Valid invitation token and password (min 6 chars) are required"})
            row = conn.execute("SELECT * FROM admins WHERE invite_token=? AND invite_token != ''", (tok,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invalid or already used invitation link"})
            if float(row["invite_expires_at"] or 0) < time.time():
                return send_json(400, {"ok": False, "error": "Invitation link has expired. Ask Super Admin to resend invite."})
            pw_hash, salt = hash_password(new_pw)
            conn.execute(
                "UPDATE admins SET password_hash=?, salt=?, status='active', invite_token='', invite_expires_at=0 WHERE id=?",
                (pw_hash, salt, row["id"]),
            )
            log_audit(conn, row["username"], "STAFF_INVITE_ACCEPTED", "admin", row["id"], "Staff set password and activated account", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "message": "Account activated! You can now log in with your email and password."})

        if clean_path == "api/admin/forgot-password" and method == "POST":
            ident = str(body.get("email") or body.get("username") or "").strip()
            if ident:
                row = conn.execute("SELECT * FROM admins WHERE LOWER(email)=LOWER(?) OR LOWER(username)=LOWER(?)", (ident, ident)).fetchone()
                if row and row["email"] and "@" in row["email"]:
                    rtok, _ = admin_rbac.create_reset_token(conn, row["id"], ttl_seconds=3600)
                    base_url = (os.environ.get("APP_BASE_URL") or "https://arvisioneyecare.vercel.app").rstrip("/")
                    reset_url = f"{base_url}/admin?reset={urllib.parse.quote(rtok)}"
                    try:
                        email_marketing.dispatch_single_email(
                            conn,
                            row["full_name"] or row["username"],
                            row["email"],
                            {
                                "subject": "Admin Password Reset | AR VISION Eye Care",
                                "headline": "Reset Your Admin Password",
                                "body_html": f"<p>Hello {row['full_name'] or row['username']},</p><p>Click the single-use link below (valid for 1 hour) to reset your AR VISION Admin password:</p><p><a href='{reset_url}' style='background:#131A26;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-weight:bold;'>Reset Password</a></p><p>Or copy this token: <code>{rtok}</code></p>",
                                "email_class": "transactional",
                            },
                        )
                    except Exception:
                        pass
                    log_audit(conn, row["username"], "PASSWORD_RESET_REQUESTED", "auth", row["id"], "Sent password reset link", client_ip)
            return send_json(200, {"ok": True, "message": "If an admin account matches, a password reset link has been sent to the registered email."})

        if clean_path == "api/admin/reset-password" and method == "POST":
            tok = str(body.get("token") or "").strip()
            new_pw = str(body.get("password") or "")
            if not tok or len(new_pw) < 6:
                return send_json(400, {"ok": False, "error": "Valid reset token and password (min 6 chars) are required"})
            row = conn.execute("SELECT * FROM admins WHERE reset_token=? AND reset_token != ''", (tok,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invalid or already used reset link"})
            if float(row["reset_expires_at"] or 0) < time.time():
                return send_json(400, {"ok": False, "error": "Reset link has expired. Please request a new one."})
            pw_hash, salt = hash_password(new_pw)
            conn.execute("UPDATE admins SET password_hash=?, salt=?, reset_token='', reset_expires_at=0 WHERE id=?", (pw_hash, salt, row["id"]))
            admin_rbac.revoke_admin_sessions(conn, row["id"])
            log_audit(conn, row["username"], "PASSWORD_RESET_COMPLETED", "auth", row["id"], "Password reset completed and old sessions revoked", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "message": "Password reset successfully. Please log in."})

        if clean_path == "api/admin/login" and method == "POST":
            now_ts = time.time()
            attempts = [t for t in _LOGIN_ATTEMPTS.get(client_ip, []) if now_ts - t < RATE_LIMIT_WINDOW]
            if len(attempts) >= RATE_LIMIT_MAX:
                return send_json(429, {"ok": False, "error": "Too many login attempts. Please wait 5 minutes and try again."})

            username = str(body.get("username") or "").strip()
            password = str(body.get("password") or "")
            otp_code = str(body.get("otp_code") or "").strip()

            row = conn.execute("SELECT * FROM admins WHERE (LOWER(username)=LOWER(?) OR LOWER(email)=LOWER(?))", (username, username)).fetchone()
            if not row:
                attempts.append(now_ts)
                _LOGIN_ATTEMPTS[client_ip] = attempts
                log_audit(conn, username or "unknown", "LOGIN_FAILED", "auth", "0", "Invalid username", client_ip)
                return send_json(401, {"ok": False, "error": "Invalid username or password"})

            st = str(row["status"] or "active").lower()
            if st == "pending_invitation":
                return send_json(403, {"ok": False, "error": "Account pending activation. Please open your invitation link to set your password."})
            if st != "active":
                log_audit(conn, row["username"], "LOGIN_BLOCKED_STATUS", "auth", row["id"], f"Blocked login (status={st})", client_ip)
                return send_json(403, {"ok": False, "error": f"Account is {st}. Contact the Super Admin."})

            calc_hash, _ = hash_password(password, row["salt"])
            if calc_hash != row["password_hash"]:
                attempts.append(now_ts)
                _LOGIN_ATTEMPTS[client_ip] = attempts
                log_audit(conn, row["username"], "LOGIN_FAILED", "auth", row["id"], "Incorrect password", client_ip)
                return send_json(401, {"ok": False, "error": "Invalid username or password"})

            if row["two_fa_enabled"]:
                if not otp_code:
                    return send_json(200, {
                        "ok": True,
                        "requires_2fa": True,
                        "demo_hint": f"Enter 6-digit 2FA Security Code (Default: {row['totp_code']})",
                    })
                if otp_code != row["totp_code"]:
                    log_audit(conn, row["username"], "2FA_FAILED", "auth", row["id"], "Invalid 2FA code", client_ip)
                    return send_json(401, {"ok": False, "error": "Invalid 6-digit 2FA verification code"})

            expires = now_ts + 86400 * 7
            token = _sign_admin_token(row["id"], expires)
            conn.execute("""
                INSERT INTO sessions (token, admin_id, ip_address, user_agent, two_fa_verified, expires_at, created_at)
                VALUES (?, ?, ?, ?, 1, ?, ?)
            """, (token, row["id"], client_ip, handler.headers.get("User-Agent", "")[:200], expires, now_iso()))
            conn.execute("UPDATE admins SET last_login=? WHERE id=?", (now_iso(), row["id"]))
            log_audit(conn, row["username"], "LOGIN_SUCCESS", "admin", row["id"], f"Signed in as {row['role']}", client_ip)

            return send_json(200, {
                "ok": True,
                "token": token,
                "admin": {
                    "id": row["id"],
                    "username": row["username"],
                    "email": row["email"],
                    "full_name": row["full_name"],
                    "role": row["role"],
                    "department": row["department"] if "department" in row.keys() else "General",
                    "designation": row["designation"] if "designation" in row.keys() else row["role"],
                    "is_primary_owner": bool(row["is_primary_owner"]) if "is_primary_owner" in row.keys() else (row["role"] == "Super Admin"),
                    "permissions": json.loads(row["permissions_json"] or "[]"),
                    "two_fa_enabled": bool(row["two_fa_enabled"]),
                }
            })

        admin_user = verify_admin_request(handler.headers)
        if not admin_user:
            return send_json(401, {"ok": False, "error": "Unauthorized. Please sign in to the Admin Portal."})

        if clean_path == "api/admin/logout" and method == "POST":
            auth = handler.headers.get("Authorization", "")
            tok = auth[7:].strip() if auth.startswith("Bearer ") else ""
            conn.execute("DELETE FROM sessions WHERE token=?", (tok,))
            log_audit(conn, admin_user["username"], "LOGOUT", "admin", admin_user["admin_id"], "Admin signed out", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/overview" and method == "GET":
            today_dt = datetime.date.today()
            today_str = today_dt.strftime("%Y-%m-%d")
            week_start_str = (today_dt - datetime.timedelta(days=6)).strftime("%Y-%m-%d")
            month_start_str = (today_dt - datetime.timedelta(days=29)).strftime("%Y-%m-%d")

            pv_rows = conn.execute("""
                SELECT visitor_id, page_path, device_type, meta_json, created_at
                FROM analytics_events
                WHERE event_type='page_view'
            """).fetchall()

            total_views = len(pv_rows)
            all_visitors = set()
            daily_visitors_set = set()
            weekly_visitors_set = set()
            monthly_visitors_set = set()
            visitor_sessions = set()
            visitor_session_map = {}
            visitor_marked_returning = set()

            for r in pv_rows:
                vid = r["visitor_id"] or "anon"
                day_str = str(r["created_at"] or "")[:10]
                all_visitors.add(vid)
                if day_str == today_str:
                    daily_visitors_set.add(vid)
                if day_str >= week_start_str:
                    weekly_visitors_set.add(vid)
                if day_str >= month_start_str:
                    monthly_visitors_set.add(vid)

                sess_key = f"{vid}_{day_str}"
                try:
                    meta = json.loads(r["meta_json"] or "{}")
                    if meta.get("session_id"):
                        sess_key = str(meta["session_id"])
                    if meta.get("is_returning") or int(meta.get("visit_count") or 1) > 1:
                        visitor_marked_returning.add(vid)
                except Exception:
                    pass
            wa_phone = str(phone or "").strip()
            if not wa_phone and linked_cid:
                try:
                    prow = conn.execute("SELECT mobile FROM customers WHERE id=?", (linked_cid,)).fetchone()
                    if prow and prow["mobile"]:
                        wa_phone = str(prow["mobile"]).strip()
                except Exception:
                    pass
            if wa_phone:
                try:
                    site_base = (os.environ.get("APP_BASE_URL") or "https://arvisioneyecare.vercel.app").rstrip("/")
                    inv_date_wa = datetime.datetime.now().strftime("%d/%m/%Y")
                    item_blocks = []
                    first_img_url = ""
                    first_caption = ""
                    for it in items:
                        q_i = max(1, int(it.get("qty") or 1))
                        p_unit = float(it.get("price") or 0)
                        p_line = int(round(p_unit * q_i))
                        p_id = str(it.get("id") or "")
                        p_name = str(it.get("name") or "Eyewear")
                        p_link = f"{site_base}/product?id={urllib.parse.quote(p_id)}" if p_id else site_base
                        raw_img = str(it.get("image") or "").strip()
                        if raw_img and not first_img_url:
                            first_img_url = raw_img if raw_img.startswith("http") else (site_base + ("" if raw_img.startswith("/") else "/") + raw_img)
                        extra_parts = []
                        cust = it.get("customization") if isinstance(it.get("customization"), dict) else {}
                        if cust:
                            lt_nm = str(cust.get("lens_type_name") or cust.get("lens_type_id") or "")
                            if lt_nm:
                                extra_parts.append(f"Lens: {lt_nm}")
                            rx = cust.get("prescription") if isinstance(cust.get("prescription"), dict) else {}
                            if rx and rx.get("mode") == "manual":
                                od = rx.get("od") or {}
                                os_e = rx.get("os") or {}
                                extra_parts.append(
                                    f"Power OD(SPH:{od.get('sph','')}, CYL:{od.get('cyl','')}, AX:{od.get('axis','')}) | "
                                    f"OS(SPH:{os_e.get('sph','')}, CYL:{os_e.get('cyl','')}, AX:{os_e.get('axis','')}) | PD:{rx.get('pd','')}"
                                )
                            elif rx and rx.get("upload", {}).get("prescription_ref"):
                                extra_parts.append(f"Rx Uploaded: {rx['upload']['prescription_ref']}")
                            coats = cust.get("coatings") or cust.get("accessories") or []
                            if coats:
                                c_txt = ", ".join(str(c.get("name") if isinstance(c, dict) else c) for c in coats[:6])
                                if c_txt:
                                    extra_parts.append(f"Coatings/Accessories: {c_txt}")
                        elif it.get("lens_label"):
                            extra_parts.append(f"Lens: {it.get('lens_label')}")
                        extra_str = ("\n  " + "\n  ".join(extra_parts)) if extra_parts else ""
                        block = f"• *{p_name}* ({q_i} PCS) — ₹{p_line}\n  Link: {p_link}{extra_str}"
                        item_blocks.append(block)
                        if not first_caption:
                            first_caption = f"*You Ordered: {p_name}*\nPrice: *₹{p_line}*{extra_str}\nProduct Link: {p_link}"

                    if first_img_url:
                        whatsapp_automation.send_whatsapp_image(
                            conn,
                            wa_phone,
                            first_img_url,
                            caption=first_caption,
                            event_type="order_product_image",
                        )

                    paid_now_amt = float(body.get("paid_now_amount") if body.get("paid_now_amount") is not None else total_amount)
                    bal_amt = max(0, int(round(total_amount - paid_now_amt)))
                    full_addr_wa = ", ".join(x for x in (address, city, pincode) if x)
                    wa_bill_msg = (
                        f"*AR VISION Eye Care [Bater Vision Parfect Look]*\n"
                        f"BILL OF SUPPLY / ORDER STATEMENT\n"
                        f"Invoice No.: *{order_number}* | Date: {inv_date_wa}\n"
                        f"Bill To: {cname} ({wa_phone})\n"
                        + (f"Address: {full_addr_wa}\n" if full_addr_wa else "") +
                        f"--------------------------------\n"
                        + "\n".join(item_blocks) + "\n"
                        f"--------------------------------\n"
                        f"Subtotal: ₹{int(round(subtotal))}\n"
                        f"Discount: -₹{int(round(discount))}\n"
                        f"*Total Amount: ₹{int(round(total_amount))}*\n"
                        f"Received: ₹{int(round(paid_now_amt))} | Balance: ₹{bal_amt}\n"
                        f"Payment: {payment_method.upper()}\n"
                        f"Invoice PDF: {site_base}/api/public/invoice?order_number={urllib.parse.quote(order_number)}&format=pdf"
                    )
                    whatsapp_automation.send_whatsapp_message(
                        conn,
                        wa_phone,
                        wa_bill_msg,
                        event_type="order_bill_statement",
                    )

                    inv_pdf_url = optical_billing_desk.build_signed_pdf_url({
                        "invoice_number": order_number,
                        "customer_name": cname,
                        "whatsapp_number": wa_phone,
                        "address": address,
                        "city": city,
                        "pincode": pincode,
                        "subtotal": subtotal,
                        "discount_amount": discount,
                        "grand_total": total_amount,
                        "amount_paid": paid_now_amt,
                        "items_json": json.dumps(items),
                        "created_at": now_iso(),
                    })
                    whatsapp_automation.send_whatsapp_document(
                        conn,
                        wa_phone,
                        inv_pdf_url,
                        f"Invoice_{order_number}.pdf",
                        caption=f"AR VISION Eye Care — Bill Invoice {order_number} (₹{int(round(total_amount))})",
                        event_type="order_invoice_pdf",
                    )

                    if "cash" in payment_method.lower() or "cod" in payment_method.lower():
                        whatsapp_automation.send_whatsapp_message(
                            conn,
                            wa_phone,
                            (
                                f"*Cash on Delivery Confirmation — Order {order_number}*\n"
                                f"Reply *YES* to confirm your order.\n"
                                f"Reply *NO* to cancel this order."
                            ),
                            event_type="cod_confirmation_prompt",
                        )
                except Exception:
                    pass
                visitor_sessions.add(sess_key)
                visitor_session_map.setdefault(vid, set()).add(sess_key)

            unique_visitors = len(all_visitors)
            total_visitors = len(visitor_sessions)
            daily_visitors = len(daily_visitors_set)
            weekly_visitors = len(weekly_visitors_set)
            monthly_visitors = len(monthly_visitors_set)

            returning_visitors = sum(
                1 for vid in all_visitors
                if (len(visitor_session_map.get(vid, set())) > 1 or vid in visitor_marked_returning)
            )
            new_visitors = max(0, unique_visitors - returning_visitors)

            ad_totals = conn.execute("SELECT COALESCE(SUM(impressions),0) as imp, COALESCE(SUM(clicks),0) as clk, COALESCE(SUM(revenue),0) as rev, COUNT(*) as cnt FROM advertisements").fetchone()
            media_count = conn.execute("SELECT COUNT(*) FROM media_assets").fetchone()[0]
            pages_count = conn.execute("SELECT COUNT(*) FROM cms_pages").fetchone()[0]
            versions_count = conn.execute("SELECT COUNT(*) FROM cms_versions").fetchone()[0]
            order_stats = conn.execute("SELECT COUNT(*) as cnt, COALESCE(SUM(total_amount),0) as rev FROM orders").fetchone()
            appts_count = conn.execute("SELECT COUNT(*) FROM appointments").fetchone()[0]

            customers_count = conn.execute("SELECT COUNT(*) FROM customers").fetchone()[0]
            customers_active = conn.execute("SELECT COUNT(*) FROM customers WHERE status='active'").fetchone()[0]
            customers_inactive = max(0, customers_count - customers_active)
            signups_today = conn.execute("SELECT COUNT(*) FROM customers WHERE substr(created_at,1,10)=?", (today_str,)).fetchone()[0]
            signups_week = conn.execute("SELECT COUNT(*) FROM customers WHERE substr(created_at,1,10)>=?", (week_start_str,)).fetchone()[0]
            signups_month = conn.execute("SELECT COUNT(*) FROM customers WHERE substr(created_at,1,10)>=?", (month_start_str,)).fetchone()[0]
            signup_conversion_rate = round((customers_count / unique_visitors) * 100, 1) if unique_visitors > 0 else 0.0

            recent_customers = [dict(r) for r in conn.execute("""
                SELECT id, username, full_name, email, mobile, status, total_orders, last_login, created_at
                FROM customers
                ORDER BY id DESC
                LIMIT 6
            """).fetchall()]

            stores_count = conn.execute("SELECT COUNT(*) FROM optical_stores WHERE status='active'").fetchone()[0]
            coupons_count = conn.execute("SELECT COUNT(*) FROM promo_coupons WHERE status='active'").fetchone()[0]

            with _CATALOG_LOCK:
                prods_list = load_catalog()
            prod_count = len(prods_list)

            top_pages = [dict(r) for r in conn.execute("""
                SELECT page_path, COUNT(*) as views, COUNT(DISTINCT visitor_id) as visitors
                FROM analytics_events
                WHERE event_type='page_view'
                GROUP BY page_path
                ORDER BY views DESC
                LIMIT 10
            """).fetchall()]

            devices = [dict(r) for r in conn.execute("""
                SELECT device_type, COUNT(*) as count
                FROM analytics_events
                WHERE event_type='page_view'
                GROUP BY device_type
                ORDER BY count DESC
            """).fetchall()]

            recent_logs = [dict(r) for r in conn.execute("""
                SELECT id, admin_username, action, entity_type, entity_id, details, ip_address, created_at
                FROM audit_logs
                ORDER BY id DESC
                LIMIT 15
            """).fetchall()]

            # Build real 7-day time-series directly from SQLite analytics_events & customers
            traffic_series = []
            for offset in range(6, -1, -1):
                d = today_dt - datetime.timedelta(days=offset)
                d_str = d.strftime("%Y-%m-%d")
                lbl = "Today" if offset == 0 else d.strftime("%a")
                d_views = conn.execute("SELECT COUNT(*) FROM analytics_events WHERE event_type='page_view' AND substr(created_at,1,10)=?", (d_str,)).fetchone()[0]
                d_vis = conn.execute("SELECT COUNT(DISTINCT visitor_id) FROM analytics_events WHERE event_type='page_view' AND substr(created_at,1,10)=?", (d_str,)).fetchone()[0]
                d_clicks = conn.execute("SELECT COUNT(*) FROM analytics_events WHERE event_type='ad_click' AND substr(created_at,1,10)=?", (d_str,)).fetchone()[0]
                d_signups = conn.execute("SELECT COUNT(*) FROM customers WHERE substr(created_at,1,10)=?", (d_str,)).fetchone()[0]
                traffic_series.append({
                    "label": lbl,
                    "date": d_str,
                    "views": d_views,
                    "visitors": d_vis,
                    "clicks": d_clicks,
                    "signups": d_signups,
                })

            imp = ad_totals["imp"] or 0
            clk = ad_totals["clk"] or 0
            ctr = round((clk / imp) * 100, 2) if imp > 0 else 0.0

            return send_json(200, {
                "ok": True,
                "admin": {
                    "id": admin_user["admin_id"],
                    "username": admin_user["username"],
                    "full_name": admin_user["full_name"],
                    "email": admin_user["email"],
                    "role": admin_user["role"],
                    "permissions": json.loads(admin_user["permissions_json"] or "[]"),
                    "two_fa_enabled": bool(admin_user["two_fa_enabled"]),
                },
                "kpis": {
                    "total_visitors": total_visitors,
                    "daily_visitors": daily_visitors,
                    "weekly_visitors": weekly_visitors,
                    "monthly_visitors": monthly_visitors,
                    "total_views": total_views,
                    "unique_visitors": unique_visitors,
                    "new_visitors": new_visitors,
                    "returning_visitors": returning_visitors,
                    "ad_impressions": imp,
                    "ad_clicks": clk,
                    "ad_ctr": ctr,
                    "ad_revenue": round(float(ad_totals["rev"] or 0.0), 2),
                    "active_ads": ad_totals["cnt"],
                    "media_count": media_count,
                    "pages_count": pages_count,
                    "products_count": prod_count,
                    "versions_count": versions_count,
                    "total_orders": order_stats["cnt"] or 0,
                    "ecommerce_revenue": round(float(order_stats["rev"] or 0.0), 2),
                    "appointments_count": appts_count,
                    "customers_count": customers_count,
                    "customers_active": customers_active,
                    "customers_inactive": customers_inactive,
                    "signups_today": signups_today,
                    "signups_week": signups_week,
                    "signups_month": signups_month,
                    "signup_conversion_rate": signup_conversion_rate,
                    "stores_count": stores_count,
                    "coupons_count": coupons_count,
                },
                "top_pages": top_pages,
                "devices": devices,
                "traffic_series": traffic_series,
                "recent_customers": recent_customers,
                "recent_logs": recent_logs,
            })

        if clean_path == "api/admin/cms" and method == "GET":
            live_cfg = get_setting_json(conn, "live_config", DEFAULT_LIVE_CONFIG)
            draft_cfg = get_setting_json(conn, "draft_config", live_cfg)
            pages = [dict(r) for r in conn.execute("SELECT * FROM cms_pages ORDER BY sort_order ASC, id ASC").fetchall()]
            versions = [dict(r) for r in conn.execute("SELECT id, version_number, label, status, approval_status, approved_by, scheduled_at, created_by, created_at FROM cms_versions ORDER BY id DESC LIMIT 30").fetchall()]
            return send_json(200, {
                "ok": True,
                "live_config": live_cfg,
                "draft_config": draft_cfg,
                "pages": pages,
                "versions": versions,
            })

        if clean_path == "api/admin/cms/draft" and method == "POST":
            if not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied: cms.edit required"})
            new_cfg = body.get("config")
            if not isinstance(new_cfg, dict):
                return send_json(400, {"ok": False, "error": "Invalid config object"})
            cfg_str = json.dumps(new_cfg)
            conn.execute("INSERT OR REPLACE INTO cms_settings (key, value_json, updated_by, updated_at) VALUES ('draft_config', ?, ?, ?)",
                         (cfg_str, admin_user["username"], now_iso()))
            if body.get("create_version"):
                v_num = (conn.execute("SELECT COALESCE(MAX(version_number), 0) FROM cms_versions").fetchone()[0] or 0) + 1
                label = str(body.get("label") or f"Draft Snapshot v{v_num}")[:120]
                req_approval = bool(new_cfg.get("requireApproval"))
                conn.execute("""
                    INSERT INTO cms_versions (version_number, label, status, approval_status, snapshot_json, created_by, created_at)
                    VALUES (?, ?, 'draft', ?, ?, ?, ?)
                """, (v_num, label, "pending_approval" if req_approval else "draft", cfg_str, admin_user["username"], now_iso()))
            log_audit(conn, admin_user["username"], "SAVE_DRAFT", "cms_settings", "draft_config", "Saved CMS draft configuration", client_ip)
            return send_json(200, {"ok": True, "message": "Draft saved successfully. Open Live Preview to inspect changes."})

        if clean_path == "api/admin/cms/publish" and method == "POST":
            if not has_permission(admin_user, "cms.publish") and not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied: cms.publish required"})
            new_cfg = body.get("config")
            if not isinstance(new_cfg, dict):
                new_cfg = get_setting_json(conn, "draft_config", DEFAULT_LIVE_CONFIG)

            scheduled_at = str(body.get("scheduled_at") or "").strip()
            label = str(body.get("label") or "Published Live Update")[:140]
            cfg_str = json.dumps(new_cfg)

            conn.execute("INSERT OR REPLACE INTO cms_settings (key, value_json, updated_by, updated_at) VALUES ('draft_config', ?, ?, ?)",
                         (cfg_str, admin_user["username"], now_iso()))

            v_num = (conn.execute("SELECT COALESCE(MAX(version_number), 0) FROM cms_versions").fetchone()[0] or 0) + 1

            if scheduled_at:
                conn.execute("""
                    INSERT INTO cms_versions (version_number, label, status, approval_status, approved_by, scheduled_at, snapshot_json, created_by, created_at)
                    VALUES (?, ?, 'scheduled', 'approved', ?, ?, ?, ?, ?)
                """, (v_num, label, admin_user["username"], scheduled_at, cfg_str, admin_user["username"], now_iso()))
                log_audit(conn, admin_user["username"], "SCHEDULE_PUBLISH", "cms_version", v_num, f"Scheduled v{v_num} ({label}) for {scheduled_at}", client_ip)
                return send_json(200, {"ok": True, "message": f"Version v{v_num} scheduled to publish on {scheduled_at}"})

            conn.execute("INSERT OR REPLACE INTO cms_settings (key, value_json, updated_by, updated_at) VALUES ('live_config', ?, ?, ?)",
                         (cfg_str, admin_user["username"], now_iso()))
            conn.execute("""
                INSERT INTO cms_versions (version_number, label, status, approval_status, approved_by, snapshot_json, created_by, created_at)
                VALUES (?, ?, 'published', 'approved', ?, ?, ?, ?)
            """, (v_num, label, admin_user["username"], cfg_str, admin_user["username"], now_iso()))
            log_audit(conn, admin_user["username"], "PUBLISH_LIVE", "cms_version", v_num, f"Published v{v_num} ({label}) to live website", client_ip)
            return send_json(200, {"ok": True, "version_number": v_num, "message": f"Published v{v_num} to live public website!"})

        if clean_path == "api/admin/cms/rollback" and method == "POST":
            if not has_permission(admin_user, "cms.publish") and not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            version_id = body.get("version_id")
            row = conn.execute("SELECT * FROM cms_versions WHERE id=?", (version_id,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Version snapshot not found"})
            conn.execute("INSERT OR REPLACE INTO cms_settings (key, value_json, updated_by, updated_at) VALUES ('live_config', ?, ?, ?)",
                         (row["snapshot_json"], admin_user["username"], now_iso()))
            conn.execute("INSERT OR REPLACE INTO cms_settings (key, value_json, updated_by, updated_at) VALUES ('draft_config', ?, ?, ?)",
                         (row["snapshot_json"], admin_user["username"], now_iso()))
            v_num = (conn.execute("SELECT COALESCE(MAX(version_number), 0) FROM cms_versions").fetchone()[0] or 0) + 1
            conn.execute("""
                INSERT INTO cms_versions (version_number, label, status, approval_status, approved_by, snapshot_json, created_by, created_at)
                VALUES (?, ?, 'published', 'approved', ?, ?, ?, ?)
            """, (v_num, f"Rollback to v{row['version_number']} ({row['label']})", admin_user["username"], row["snapshot_json"], admin_user["username"], now_iso()))
            log_audit(conn, admin_user["username"], "ROLLBACK_VERSION", "cms_version", row["version_number"], f"Rolled back live website to v{row['version_number']}", client_ip)
            return send_json(200, {"ok": True, "message": f"Rolled back live website to v{row['version_number']}!"})

        if clean_path == "api/admin/pages" and method == "POST":
            if not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            page_id = body.get("id")
            slug = str(body.get("slug") or "/custom-page").strip()
            if not slug.startswith("/"):
                slug = "/" + slug
            title = str(body.get("title") or "Untitled Page").strip()
            status = str(body.get("status") or "published")
            is_visible = 1 if body.get("is_visible", True) else 0
            sort_order = int(body.get("sort_order") or 10)
            meta_title = str(body.get("meta_title") or title)
            meta_desc = str(body.get("meta_description") or "")
            hero_h = str(body.get("hero_heading") or title)
            hero_sub = str(body.get("hero_subheading") or "")
            body_c = str(body.get("body_content") or "")
            cta_t = str(body.get("cta_text") or "Explore Now")
            cta_l = str(body.get("cta_link") or "/eyeglasses.html")
            bg_c = str(body.get("bg_color") or "#FAF4E4")

            if page_id:
                conn.execute("""
                    UPDATE cms_pages
                    SET slug=?, title=?, status=?, is_visible=?, sort_order=?, meta_title=?, meta_description=?,
                        hero_heading=?, hero_subheading=?, body_content=?, cta_text=?, cta_link=?, bg_color=?,
                        updated_by=?, updated_at=?
                    WHERE id=?
                """, (slug, title, status, is_visible, sort_order, meta_title, meta_desc, hero_h, hero_sub, body_c, cta_t, cta_l, bg_c, admin_user["username"], now_iso(), page_id))
                log_audit(conn, admin_user["username"], "UPDATE_PAGE", "cms_page", page_id, f"Updated page {slug} ({title})", client_ip)
            else:
                cur = conn.execute("""
                    INSERT INTO cms_pages (slug, title, page_type, status, is_visible, sort_order, meta_title, meta_description, hero_heading, hero_subheading, body_content, cta_text, cta_link, bg_color, updated_by, updated_at)
                    VALUES (?, ?, 'custom', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (slug, title, status, is_visible, sort_order, meta_title, meta_desc, hero_h, hero_sub, body_c, cta_t, cta_l, bg_c, admin_user["username"], now_iso()))
                log_audit(conn, admin_user["username"], "CREATE_PAGE", "cms_page", cur.lastrowid, f"Created page {slug} ({title})", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/pages" and method == "DELETE":
            if not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            page_id = body.get("id")
            conn.execute("DELETE FROM cms_pages WHERE id=?", (page_id,))
            log_audit(conn, admin_user["username"], "DELETE_PAGE", "cms_page", page_id, f"Deleted page ID {page_id}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/media" and method == "GET":
            items = [dict(r) for r in conn.execute("SELECT * FROM media_assets ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "media": items})

        if clean_path == "api/admin/media" and method == "POST":
            if not has_permission(admin_user, "media.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: media.manage required"})

            action = body.get("action") or "upload"

            if action == "update_meta":
                media_id = body.get("id")
                title = str(body.get("title") or "").strip()
                alt_text = str(body.get("alt_text") or "").strip()
                folder = str(body.get("folder") or "Uploads").strip()
                target_url = str(body.get("target_website_url") or "").strip()
                usage = str(body.get("usage_location") or "Website Asset").strip()

                row = conn.execute("SELECT * FROM media_assets WHERE id=?", (media_id,)).fetchone()
                if not row:
                    return send_json(404, {"ok": False, "error": "Media asset not found"})

                conn.execute("""
                    UPDATE media_assets
                    SET title=?, alt_text=?, folder=?, target_website_url=?, usage_location=?
                    WHERE id=?
                """, (title or row["title"], alt_text, folder, target_url, usage, media_id))

                if target_url:
                    for key in ("live_config", "draft_config"):
                        cfg = get_setting_json(conn, key, DEFAULT_LIVE_CONFIG)
                        overrides = dict(cfg.get("mediaOverrides") or {})
                        overrides[target_url] = row["url_path"]
                        cfg["mediaOverrides"] = overrides
                        conn.execute("UPDATE cms_settings SET value_json=?, updated_by=?, updated_at=? WHERE key=?",
                                     (json.dumps(cfg), admin_user["username"], now_iso(), key))

                log_audit(conn, admin_user["username"], "UPDATE_MEDIA", "media_asset", media_id, f"Updated media '{title}' (replaces: {target_url or 'none'})", client_ip)
                return send_json(200, {"ok": True, "message": "Media metadata & live website mapping updated!"})

            raw_filename = os.path.basename(str(body.get("filename") or "upload.png"))
            safe_name = re.sub(r"[^a-zA-Z0-9._-]", "_", raw_filename)
            ext = os.path.splitext(safe_name)[1].lower()
            if ext not in (".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".mp4", ".webm"):
                return send_json(400, {"ok": False, "error": f"Unsupported file extension: {ext}"})

            b64_data = str(body.get("data_base64") or "")
            if "," in b64_data:
                b64_data = b64_data.split(",", 1)[1]
            try:
                file_bytes = base64.b64decode(b64_data)
            except Exception:
                return send_json(400, {"ok": False, "error": "Invalid base64 file payload"})

            if len(file_bytes) > 65 * 1024 * 1024:
                return send_json(400, {"ok": False, "error": "File exceeds 65 MB limit"})

            unique_fn = f"{int(time.time())}_{safe_name}"
            dest_path = os.path.join(UPLOAD_DIR, unique_fn)
            with open(dest_path, "wb") as f_out:
                f_out.write(file_bytes)

            url_path = f"/public/uploads/{unique_fn}"
            title = str(body.get("title") or os.path.splitext(safe_name)[0].replace("_", " ").title())
            alt_text = str(body.get("alt_text") or title)
            folder = str(body.get("folder") or "Uploads")
            target_url = str(body.get("target_website_url") or "").strip()
            usage = str(body.get("usage_location") or ("Replaced: " + target_url if target_url else "Uploaded Media"))
            mime, _ = mimetypes.guess_type(dest_path)

            cur = conn.execute("""
                INSERT INTO media_assets (filename, title, alt_text, folder, mime_type, file_size, url_path, target_website_url, usage_location, uploaded_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (unique_fn, title, alt_text, folder, mime or "image/png", len(file_bytes), url_path, target_url, usage, admin_user["username"], now_iso()))

            if target_url:
                for key in ("live_config", "draft_config"):
                    cfg = get_setting_json(conn, key, DEFAULT_LIVE_CONFIG)
                    overrides = dict(cfg.get("mediaOverrides") or {})
                    overrides[target_url] = url_path
                    cfg["mediaOverrides"] = overrides
                    conn.execute("UPDATE cms_settings SET value_json=?, updated_by=?, updated_at=? WHERE key=?",
                                 (json.dumps(cfg), admin_user["username"], now_iso(), key))

            log_audit(conn, admin_user["username"], "UPLOAD_MEDIA", "media_asset", cur.lastrowid, f"Uploaded {unique_fn} ({len(file_bytes)} bytes) -> {url_path}", client_ip)
            return send_json(200, {"ok": True, "url_path": url_path, "id": cur.lastrowid})

        if clean_path == "api/admin/media" and method == "DELETE":
            if not has_permission(admin_user, "media.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            media_id = body.get("id")
            row = conn.execute("SELECT * FROM media_assets WHERE id=?", (media_id,)).fetchone()
            if row:
                for key in ("live_config", "draft_config"):
                    cfg = get_setting_json(conn, key, DEFAULT_LIVE_CONFIG)
                    overrides = dict(cfg.get("mediaOverrides") or {})
                    if row["target_website_url"] in overrides:
                        del overrides[row["target_website_url"]]
                    cfg["mediaOverrides"] = overrides
                    conn.execute("UPDATE cms_settings SET value_json=?, updated_by=?, updated_at=? WHERE key=?",
                                 (json.dumps(cfg), admin_user["username"], now_iso(), key))
                conn.execute("DELETE FROM media_assets WHERE id=?", (media_id,))
                log_audit(conn, admin_user["username"], "DELETE_MEDIA", "media_asset", media_id, f"Deleted media {row['filename']}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/videos" and method == "GET":
            rows = [dict(r) for r in conn.execute("SELECT * FROM homepage_videos ORDER BY priority ASC, id DESC").fetchall()]
            return send_json(200, {"ok": True, "videos": rows})

        if clean_path == "api/admin/videos" and method == "POST":
            if not has_permission(admin_user, "ads.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            vid_id = body.get("id")
            if body.get("action") == "toggle" and vid_id:
                conn.execute("UPDATE homepage_videos SET active=? WHERE id=?", (1 if body.get("active") else 0, vid_id))
                conn.commit()
                return send_json(200, {"ok": True})
            if vid_id:
                conn.execute(
                    """UPDATE homepage_videos SET title=?, video_url=?, thumbnail_url=?, fallback_poster_url=?,
                       priority=?, start_date=?, start_time=?, end_date=?, end_time=?, duration_seconds=?,
                       timezone=?, repeat_schedule=?, active=? WHERE id=?""",
                    (
                        str(body.get("title") or "Homepage Video"),
                        str(body.get("video_url") or ""),
                        str(body.get("thumbnail_url") or ""),
                        str(body.get("fallback_poster_url") or ""),
                        int(body.get("priority") or 1),
                        str(body.get("start_date") or ""),
                        str(body.get("start_time") or "00:00"),
                        str(body.get("end_date") or ""),
                        str(body.get("end_time") or "23:59"),
                        int(body.get("duration_seconds") or 3600),
                        str(body.get("timezone") or "Asia/Kolkata"),
                        str(body.get("repeat_schedule") or "daily"),
                        1 if body.get("active", 1) else 0,
                        vid_id,
                    ),
                )
            else:
                conn.execute(
                    """INSERT INTO homepage_videos (title, video_url, thumbnail_url, fallback_poster_url, priority,
                       start_date, start_time, end_date, end_time, duration_seconds, timezone, repeat_schedule, active, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                    (
                        str(body.get("title") or "Homepage Video"),
                        str(body.get("video_url") or ""),
                        str(body.get("thumbnail_url") or ""),
                        str(body.get("fallback_poster_url") or ""),
                        int(body.get("priority") or 1),
                        str(body.get("start_date") or ""),
                        str(body.get("start_time") or "00:00"),
                        str(body.get("end_date") or ""),
                        str(body.get("end_time") or "23:59"),
                        int(body.get("duration_seconds") or 3600),
                        str(body.get("timezone") or "Asia/Kolkata"),
                        str(body.get("repeat_schedule") or "daily"),
                        1 if body.get("active", 1) else 0,
                        now_iso(),
                    ),
                )
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/videos" and method == "DELETE":
            if not has_permission(admin_user, "ads.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            vid_id = (urllib.parse.parse_qs(query_string or "").get("id") or [body.get("id")])[0]
            conn.execute("DELETE FROM homepage_videos WHERE id=?", (vid_id,))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/poster-schedules" and method == "GET":
            rows = [dict(r) for r in conn.execute("SELECT * FROM poster_schedules ORDER BY priority ASC, id DESC").fetchall()]
            return send_json(200, {"ok": True, "posters": rows})

        if clean_path == "api/admin/poster-schedules" and method == "POST":
            if not has_permission(admin_user, "ads.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            pid = body.get("id")
            if body.get("action") == "toggle" and pid:
                conn.execute("UPDATE poster_schedules SET active=? WHERE id=?", (1 if body.get("active") else 0, pid))
                conn.commit()
                return send_json(200, {"ok": True})
            if pid:
                conn.execute(
                    """UPDATE poster_schedules SET title=?, badge_text=?, subtitle=?, desktop_image=?, tablet_image=?, mobile_image=?,
                       cta_text=?, cta_link=?, product_id=?, priority=?, start_date=?, start_time=?, end_date=?, end_time=?,
                       duration_seconds=?, timezone=?, repeat_schedule=?, active=? WHERE id=?""",
                    (
                        str(body.get("title") or "Promo Poster"),
                        str(body.get("badge_text") or "LIMITED TIME OFFER"),
                        str(body.get("subtitle") or ""),
                        str(body.get("desktop_image") or ""),
                        str(body.get("tablet_image") or ""),
                        str(body.get("mobile_image") or ""),
                        str(body.get("cta_text") or "Shop Now"),
                        str(body.get("cta_link") or "/eyeglasses"),
                        str(body.get("product_id") or ""),
                        int(body.get("priority") or 1),
                        str(body.get("start_date") or ""),
                        str(body.get("start_time") or "00:00"),
                        str(body.get("end_date") or ""),
                        str(body.get("end_time") or "23:59"),
                        int(body.get("duration_seconds") or 3600),
                        str(body.get("timezone") or "Asia/Kolkata"),
                        str(body.get("repeat_schedule") or "daily"),
                        1 if body.get("active", 1) else 0,
                        pid,
                    ),
                )
            else:
                conn.execute(
                    """INSERT INTO poster_schedules (title, badge_text, subtitle, desktop_image, tablet_image, mobile_image,
                       cta_text, cta_link, product_id, priority, start_date, start_time, end_date, end_time,
                       duration_seconds, timezone, repeat_schedule, active, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                    (
                        str(body.get("title") or "Promo Poster"),
                        str(body.get("badge_text") or "LIMITED TIME OFFER"),
                        str(body.get("subtitle") or ""),
                        str(body.get("desktop_image") or ""),
                        str(body.get("tablet_image") or ""),
                        str(body.get("mobile_image") or ""),
                        str(body.get("cta_text") or "Shop Now"),
                        str(body.get("cta_link") or "/eyeglasses"),
                        str(body.get("product_id") or ""),
                        int(body.get("priority") or 1),
                        str(body.get("start_date") or ""),
                        str(body.get("start_time") or "00:00"),
                        str(body.get("end_date") or ""),
                        str(body.get("end_time") or "23:59"),
                        int(body.get("duration_seconds") or 3600),
                        str(body.get("timezone") or "Asia/Kolkata"),
                        str(body.get("repeat_schedule") or "daily"),
                        1 if body.get("active", 1) else 0,
                        now_iso(),
                    ),
                )
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/poster-schedules" and method == "DELETE":
            if not has_permission(admin_user, "ads.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            pid = (urllib.parse.parse_qs(query_string or "").get("id") or [body.get("id")])[0]
            conn.execute("DELETE FROM poster_schedules WHERE id=?", (pid,))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/back-in-stock" and method == "GET":
            subs = [dict(r) for r in conn.execute("SELECT * FROM back_in_stock_subscriptions ORDER BY id DESC LIMIT 100").fetchall()]
            logs = [dict(r) for r in conn.execute("SELECT * FROM notification_logs ORDER BY id DESC LIMIT 100").fetchall()]
            return send_json(200, {"ok": True, "subscriptions": subs, "logs": logs})

        if clean_path == "api/admin/receipts" and method == "GET":
            rows = [dict(r) for r in conn.execute("SELECT * FROM payment_receipts ORDER BY id DESC LIMIT 100").fetchall()]
            return send_json(200, {"ok": True, "receipts": rows})

        if clean_path == "api/admin/ads" and method == "GET":
            ads = [dict(r) for r in conn.execute("SELECT * FROM advertisements ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "ads": ads})

        if clean_path == "api/admin/ads" and method == "POST":
            if not has_permission(admin_user, "ads.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: ads.manage required"})

            ad_id = body.get("id")
            if body.get("action") == "toggle_status" and ad_id:
                new_st = str(body.get("status") or "active")
                conn.execute("UPDATE advertisements SET status=? WHERE id=?", (new_st, ad_id))
                log_audit(conn, admin_user["username"], "TOGGLE_AD", "advertisement", ad_id, f"Changed ad #{ad_id} status to {new_st}", client_ip)
                return send_json(200, {"ok": True})

            name = str(body.get("name") or "Untitled Campaign").strip()
            advertiser = str(body.get("advertiser_name") or "AR Vision Internal").strip()
            c_type = str(body.get("campaign_type") or "internal")
            cr_type = str(body.get("creative_type") or "image")
            cr_url = str(body.get("creative_url") or "/public/images/ar-vision-logo.png").strip()
            headline = str(body.get("headline") or name).strip()
            subtext = str(body.get("subtext") or "").strip()
            cta_text = str(body.get("cta_text") or "Shop Now").strip()
            dest_url = str(body.get("destination_url") or "/eyeglasses.html").strip()
            placement = str(body.get("placement") or "homepage_banner")
            t_pages = str(body.get("target_pages") or "all")
            t_devices = str(body.get("target_devices") or "all")
            status = str(body.get("status") or "active")
            start_d = str(body.get("start_date") or "2026-01-01")
            end_d = str(body.get("end_date") or "2027-12-31")
            freq = int(body.get("frequency_cap") or 5)
            cpm = float(body.get("cpm_rate") or 120.0)
            cpc = float(body.get("cpc_rate") or 15.0)

            if ad_id:
                conn.execute("""
                    UPDATE advertisements
                    SET name=?, advertiser_name=?, campaign_type=?, creative_type=?, creative_url=?,
                        headline=?, subtext=?, cta_text=?, destination_url=?, placement=?,
                        target_pages=?, target_devices=?, status=?, start_date=?, end_date=?,
                        frequency_cap=?, cpm_rate=?, cpc_rate=?
                    WHERE id=?
                """, (name, advertiser, c_type, cr_type, cr_url, headline, subtext, cta_text, dest_url, placement, t_pages, t_devices, status, start_d, end_d, freq, cpm, cpc, ad_id))
                log_audit(conn, admin_user["username"], "UPDATE_AD", "advertisement", ad_id, f"Updated ad campaign '{name}' ({placement})", client_ip)
            else:
                cur = conn.execute("""
                    INSERT INTO advertisements (
                        name, advertiser_name, campaign_type, creative_type, creative_url,
                        headline, subtext, cta_text, destination_url, placement,
                        target_pages, target_devices, status, start_date, end_date,
                        frequency_cap, cpm_rate, cpc_rate, impressions, clicks, revenue, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 0.0, ?)
                """, (name, advertiser, c_type, cr_type, cr_url, headline, subtext, cta_text, dest_url, placement, t_pages, t_devices, status, start_d, end_d, freq, cpm, cpc, now_iso()))
                log_audit(conn, admin_user["username"], "CREATE_AD", "advertisement", cur.lastrowid, f"Created ad campaign '{name}' ({placement})", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/ads" and method == "DELETE":
            if not has_permission(admin_user, "ads.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            ad_id = body.get("id")
            conn.execute("DELETE FROM advertisements WHERE id=?", (ad_id,))
            log_audit(conn, admin_user["username"], "DELETE_AD", "advertisement", ad_id, f"Deleted ad campaign #{ad_id}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/catalog" and method == "GET":
            with _CATALOG_LOCK:
                prods = load_catalog()
            return send_json(200, {"ok": True, "products": prods, "summary": catalog_summary(prods)})

        if clean_path == "api/admin/catalog" and method == "POST":
            if not has_permission(admin_user, "catalog.manage") and not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})

            action = str(body.get("action") or "save").strip()
            if action == "adjust_stock":
                pid = str(body.get("id") or "").strip()
                mode = str(body.get("mode") or "add").strip().lower()
                try:
                    amount = int(body.get("amount"))
                except (ValueError, TypeError):
                    return send_json(400, {"ok": False, "error": "Valid stock quantity is required"})

                if mode == "set" and amount < 0:
                    return send_json(400, {"ok": False, "error": "Stock quantity cannot be negative"})

                with _CATALOG_LOCK:
                    prods = load_catalog()
                    target = None
                    for p in prods:
                        if str(p.get("id")) == pid:
                            target = p
                            break
                    if not target:
                        return send_json(404, {"ok": False, "error": "Product not found"})
                    old_stock = int(target.get("stock", 0))
                    if mode == "set":
                        new_stock = max(0, amount)
                    else:
                        new_stock = max(0, old_stock + amount)
                    target["stock"] = new_stock
                    save_catalog(prods)

                enterprise_erp.record_stock_history(
                    conn, pid, target.get("name", pid), target.get("sku", ""),
                    "manual_set" if mode == "set" else "manual_add",
                    new_stock - old_stock, old_stock, new_stock,
                    reference_id="ADMIN", actor=admin_user["username"],
                    notes=str(body.get("notes") or f"Manual {mode} ({amount})")
                )
                restocked_notified = ar_vision_upgrade.process_restock_notifications(conn, target, old_stock, new_stock)
                log_audit(
                    conn,
                    admin_user["username"],
                    "UPDATE_STOCK",
                    "catalog",
                    pid,
                    f"Stock updated for '{target.get('name')}' ({mode} {amount}): {old_stock} -> {new_stock}",
                    client_ip,
                )
                return send_json(200, {"ok": True, "product": target, "products": prods, "summary": catalog_summary(prods), "restocked_notified": restocked_notified})

            prod = dict(body.get("product") or {})
            pid = str(prod.get("id") or f"lk-{int(time.time())}")
            prod["id"] = pid
            prod["price"] = int(prod.get("price") or 1999)
            prod["mrp"] = int(prod.get("mrp") or 3500)
            prod["rating"] = float(prod.get("rating") or 4.8)
            prod["reviews"] = int(prod.get("reviews") or 120)
            if prod.get("cost_price") is not None and str(prod.get("cost_price")).strip() != "":
                prod["cost_price"] = max(0, int(prod.get("cost_price")))
            if prod.get("gst_rate") is not None and str(prod.get("gst_rate")).strip() != "":
                prod["gst_rate"] = max(0, min(28, float(prod.get("gst_rate"))))
            raw_stock = prod.get("stock")
            try:
                prod["stock"] = max(0, int(raw_stock)) if raw_stock is not None and str(raw_stock).strip() != "" else 0
            except (ValueError, TypeError):
                prod["stock"] = 0

            with _CATALOG_LOCK:
                prods = load_catalog()
                replaced = False
                old_stk_val = None
                for idx, existing in enumerate(prods):
                    if str(existing.get("id")) == pid:
                        old_stk_val = int(existing.get("stock", 0))
                        merged = dict(existing)
                        merged.update(prod)
                        prods[idx] = merged
                        prod = merged
                        replaced = True
                        break
                if not replaced:
                    prods.insert(0, prod)
                prods = enterprise_erp.normalize_catalog_fields(prods)
                save_catalog(prods)

            if not replaced:
                enterprise_erp.record_stock_history(conn, pid, prod.get("name", pid), prod.get("sku", ""), "manual_set", prod["stock"], 0, prod["stock"], reference_id="NEW_SKU", actor=admin_user["username"], notes="Initial product stock")
            elif old_stk_val is not None and old_stk_val != prod["stock"]:
                enterprise_erp.record_stock_history(conn, pid, prod.get("name", pid), prod.get("sku", ""), "manual_set", prod["stock"] - old_stk_val, old_stk_val, prod["stock"], reference_id="EDIT_SKU", actor=admin_user["username"], notes="Updated via product edit")

            log_audit(
                conn,
                admin_user["username"],
                "SAVE_PRODUCT",
                "catalog",
                pid,
                f"Saved product '{prod.get('name')}' (₹{prod['price']}, Stock: {prod['stock']})",
                client_ip,
            )
            return send_json(200, {"ok": True, "product": prod, "products": prods, "summary": catalog_summary(prods)})

        if clean_path == "api/admin/catalog" and method == "DELETE":
            if not has_permission(admin_user, "catalog.manage") and not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            pid = str(body.get("id") or "")
            with _CATALOG_LOCK:
                prods = load_catalog()
                prods = [p for p in prods if str(p.get("id")) != pid]
                save_catalog(prods)
            log_audit(conn, admin_user["username"], "DELETE_PRODUCT", "catalog", pid, f"Deleted product {pid}", client_ip)
            return send_json(200, {"ok": True, "products": prods, "summary": catalog_summary(prods)})

        if clean_path == "api/admin/users" and method == "GET":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "users.manage")):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            users = [dict(r) for r in conn.execute("SELECT id, employee_code, joining_date, username, email, full_name, department, designation, phone, avatar_url, role, permissions_json, assigned_sections_json, two_fa_enabled, status, invite_status, invite_sent_at, invite_message_id, invite_error, invite_expires_at, is_primary_owner, last_login, created_at FROM admins ORDER BY id ASC").fetchall()]
            roles_rows = [dict(r) for r in conn.execute("SELECT id, name, description, permissions_json, is_system FROM admin_roles ORDER BY id ASC").fetchall()]
            role_templates = {r["name"]: json.loads(r["permissions_json"] or "[]") for r in roles_rows}
            role_templates["Super Admin"] = ROLE_PERMISSIONS["Super Admin"]
            return send_json(200, {"ok": True, "users": users, "role_templates": role_templates, "roles": roles_rows, "modules": admin_rbac.ADMIN_MODULES})

        if clean_path == "api/admin/rbac/assign-section" and method == "POST":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            sec_id = str(body.get("section_id") or "").strip()
            sec_label = str(body.get("section_label") or sec_id).strip()
            emp_id = int(body.get("employee_id") or 0)
            act = str(body.get("action") or "assign").strip().lower()
            sec_perms = [str(p).strip() for p in (body.get("section_perms") or []) if p and p != "__super_admin__"]
            if not sec_id or not emp_id:
                return send_json(400, {"ok": False, "error": "section_id and employee_id are required"})
            trow = conn.execute("SELECT * FROM admins WHERE id=?", (emp_id,)).fetchone()
            if not trow:
                return send_json(404, {"ok": False, "error": "Employee not found"})
            if trow["is_primary_owner"]:
                return send_json(400, {"ok": False, "error": "Primary Super Admin already owns all sections"})
            try:
                secs = set(json.loads(trow["assigned_sections_json"] or "[]"))
            except Exception:
                secs = set()
            try:
                perms = set(json.loads(trow["permissions_json"] or "[]"))
            except Exception:
                perms = set()
            if act == "remove":
                secs.discard(sec_id)
                perms.discard(f"section.{sec_id}")
                for sp in sec_perms:
                    perms.discard(sp)
                log_audit(conn, admin_user["username"], "REMOVE_SECTION_ASSIGNMENT", "admin", emp_id, f"Removed {trow['username']} from section '{sec_label}' ({sec_id})", client_ip)
            else:
                secs.add(sec_id)
                perms.add(f"section.{sec_id}")
                for sp in sec_perms:
                    perms.add(sp)
                log_audit(conn, admin_user["username"], "ASSIGN_SECTION", "admin", emp_id, f"Assigned {trow['username']} to section '{sec_label}' ({sec_id})", client_ip)
            conn.execute(
                "UPDATE admins SET assigned_sections_json=?, permissions_json=? WHERE id=?",
                (json.dumps(sorted(secs)), json.dumps(admin_rbac.expand_legacy_permissions(list(perms))), emp_id),
            )
            conn.commit()
            return send_json(200, {"ok": True, "assigned_sections": sorted(secs)})

        def _send_employee_invitation_email(emp_row, itok):
            base_url = (os.environ.get("APP_BASE_URL") or "https://arvisioneyecare.vercel.app").rstrip("/")
            inv_url = f"{base_url}/admin?invite={urllib.parse.quote(itok)}"
            emp_name = emp_row["full_name"] or emp_row["username"]
            emp_email = emp_row["email"] or ""
            emp_code = emp_row["employee_code"] or f"ARV-EMP-{int(emp_row['id']):04d}"
            emp_dept = emp_row["department"] or "General"
            emp_desig = emp_row["designation"] or "Staff Admin"
            try:
                sec_list = json.loads(emp_row["assigned_sections_json"] or "[]") if "assigned_sections_json" in emp_row.keys() else []
            except Exception:
                sec_list = []
            sec_labels = ", ".join(str(s).replace("tab-", "").replace("-", " ").title() for s in sec_list) or "Configured by Super Admin"
            body_html = (
                f"<p>Hello <strong>{emp_name}</strong>,</p>"
                f"<p>Welcome to <strong>AR VISION Eye Care</strong>! Your employee admin account has been created successfully by the Main Administrator.</p>"
                f"<table style='border-collapse:collapse;margin:12px 0;font-size:13.5px;'>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Employee Name:</td><td><strong>{emp_name}</strong></td></tr>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Login Email:</td><td><strong>{emp_email}</strong></td></tr>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Employee ID:</td><td><strong>{emp_code}</strong></td></tr>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Role:</td><td><strong>{emp_row['role']}</strong></td></tr>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Department:</td><td><strong>{emp_dept}</strong></td></tr>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Designation:</td><td><strong>{emp_desig}</strong></td></tr>"
                f"<tr><td style='padding:4px 12px 4px 0;color:#64748b;'>Assigned Sections:</td><td><strong>{sec_labels}</strong></td></tr>"
                f"</table>"
                f"<p>Your assigned admin portal access has been configured by the Super Admin. To activate your account and create your secure password, click below (valid 72 hours):</p>"
                f"<p><a href='{inv_url}' style='display:inline-block;background:#131A26;color:#fff;padding:11px 20px;border-radius:6px;text-decoration:none;font-weight:bold;'>Activate Account &amp; Set Password</a></p>"
                f"<p style='font-size:12px;color:#64748b;'>Or open this link: {inv_url}</p>"
                f"<p><strong>Important:</strong> You will only be able to access the admin portal sections assigned to your account. Please keep your login credentials private.</p>"
                f"<p>Regards,<br/><strong>AR VISION Eye Care Administration</strong></p>"
            )
            inv_ok = False
            inv_err = ""
            inv_msg_id = ""
            try:
                em_res = email_marketing.dispatch_single_email(
                    conn,
                    emp_name,
                    emp_email,
                    {
                        "subject": "Welcome to AR VISION Eye Care – Your Employee Admin Account",
                        "headline": "Welcome to AR VISION Eye Care – Employee Invitation",
                        "body_html": body_html,
                        "email_class": "transactional",
                    },
                )
                inv_ok = bool(em_res and em_res.get("ok"))
                inv_msg_id = str((em_res or {}).get("message_id") or (em_res or {}).get("id") or "")
                if not inv_ok:
                    inv_err = str((em_res or {}).get("error") or "Email provider rejected or failed delivery")
            except Exception as exc:
                inv_ok = False
                inv_err = str(exc)
            conn.execute(
                "UPDATE admins SET invite_status=?, invite_sent_at=?, invite_message_id=?, invite_error=? WHERE id=?",
                ("sent" if inv_ok else "failed", now_iso(), inv_msg_id, inv_err[:300], emp_row["id"]),
            )
            return inv_ok, inv_err, inv_url

        if clean_path == "api/admin/users" and method == "POST":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Only Super Admin can manage staff accounts"})
            uid = body.get("id")
            username = str(body.get("username") or "").strip()
            email = str(body.get("email") or "").strip()
            full_name = str(body.get("full_name") or username).strip()
            department = str(body.get("department") or "General").strip()
            designation = str(body.get("designation") or "Staff Admin").strip()
            phone = str(body.get("phone") or "").strip()
            role = str(body.get("role") or "CMS Editor").strip()
            if role == "Super Admin" and not (uid and conn.execute("SELECT is_primary_owner FROM admins WHERE id=?", (uid,)).fetchone()["is_primary_owner"]):
                return send_json(403, {"ok": False, "error": "Cannot create or promote another Super Admin"})
            raw_perms = body.get("permissions")
            if raw_perms is None:
                rrow = conn.execute("SELECT permissions_json FROM admin_roles WHERE name=?", (role,)).fetchone()
                raw_perms = json.loads(rrow["permissions_json"]) if rrow else ROLE_PERMISSIONS.get(role, ROLE_PERMISSIONS["CMS Editor"])
            assigned_sections = [str(s).strip() for s in (body.get("assigned_sections") or []) if s]
            for s in assigned_sections:
                if f"section.{s}" not in raw_perms:
                    raw_perms.append(f"section.{s}")
            perms = admin_rbac.expand_legacy_permissions(raw_perms)
            two_fa = 1 if body.get("two_fa_enabled") else 0
            status = str(body.get("status") or "active")
            joining_date = str(body.get("joining_date") or datetime.date.today().strftime("%Y-%m-%d")).strip()
            password = str(body.get("password") or "").strip()

            if uid:
                existing_target = conn.execute("SELECT * FROM admins WHERE id=?", (uid,)).fetchone()
                if not existing_target:
                    return send_json(404, {"ok": False, "error": "Staff account not found"})
                if existing_target["is_primary_owner"] and int(uid) != int(admin_user["admin_id"]):
                    return send_json(403, {"ok": False, "error": "Cannot modify primary Super Admin account"})
                if existing_target["is_primary_owner"]:
                    role = "Super Admin"
                    status = "active"
                if password:
                    pw_hash, salt = hash_password(password)
                    conn.execute("""
                        UPDATE admins SET username=?, email=?, full_name=?, department=?, designation=?, phone=?, joining_date=?, role=?, permissions_json=?, assigned_sections_json=?, two_fa_enabled=?, status=?, password_hash=?, salt=? WHERE id=?
                    """, (username, email, full_name, department, designation, phone, joining_date, role, json.dumps(perms), json.dumps(assigned_sections), two_fa, status, pw_hash, salt, uid))
                else:
                    conn.execute("""
                        UPDATE admins SET username=?, email=?, full_name=?, department=?, designation=?, phone=?, joining_date=?, role=?, permissions_json=?, assigned_sections_json=?, two_fa_enabled=?, status=? WHERE id=?
                    """, (username, email, full_name, department, designation, phone, joining_date, role, json.dumps(perms), json.dumps(assigned_sections), two_fa, status, uid))
                if status in ("suspended", "inactive", "deactivated"):
                    admin_rbac.revoke_admin_sessions(conn, uid)
                log_audit(conn, admin_user["username"], "UPDATE_STAFF", "admin", uid, f"Updated staff '{username}' ({role})", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})
            else:
                if not username or not email:
                    return send_json(400, {"ok": False, "error": "Username and unique email address are required"})
                dup = conn.execute("SELECT id FROM admins WHERE LOWER(username)=LOWER(?) OR LOWER(email)=LOWER(?)", (username, email)).fetchone()
                if dup:
                    return send_json(409, {"ok": False, "error": "An admin with that username or email already exists"})
                pw_hash, salt = hash_password(password or os.urandom(16).hex())
                cur = conn.execute("""
                    INSERT INTO admins (username, email, full_name, department, designation, phone, joining_date, password_hash, salt, role, permissions_json, assigned_sections_json, totp_code, two_fa_enabled, status, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '246810', ?, ?, ?)
                """, (username, email, full_name, department, designation, phone, joining_date, pw_hash, salt, role, json.dumps(perms), json.dumps(assigned_sections), two_fa, status, now_iso()))
                new_id = cur.lastrowid
                emp_code = f"ARV-EMP-{int(new_id):04d}"
                conn.execute("UPDATE admins SET employee_code=? WHERE id=?", (emp_code, new_id))
                invite_sent = False
                invite_err = ""
                if not password:
                    itok, _ = admin_rbac.create_invite_token(conn, new_id)
                    emp_row = conn.execute("SELECT * FROM admins WHERE id=?", (new_id,)).fetchone()
                    invite_sent, invite_err, _ = _send_employee_invitation_email(emp_row, itok)
                else:
                    conn.execute("UPDATE admins SET invite_status='activated' WHERE id=?", (new_id,))
                log_audit(conn, admin_user["username"], "CREATE_STAFF", "admin", new_id, f"Created employee {emp_code} '{username}' ({role})", client_ip)
                conn.commit()
                return send_json(200, {"ok": True, "employee_code": emp_code, "invite_sent": invite_sent, "invite_error": invite_err})

        if clean_path == "api/admin/users" and method == "DELETE":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Only Super Admin can remove staff accounts"})
            uid = body.get("id")
            if int(uid or 0) == int(admin_user["admin_id"]):
                return send_json(400, {"ok": False, "error": "You cannot delete your own active Super Admin account"})
            trow = conn.execute("SELECT is_primary_owner, role FROM admins WHERE id=?", (uid,)).fetchone()
            if trow and (trow["is_primary_owner"] or trow["role"] == "Super Admin"):
                return send_json(403, {"ok": False, "error": "Primary Super Admin account cannot be removed"})
            admin_rbac.revoke_admin_sessions(conn, uid)
            conn.execute("DELETE FROM admins WHERE id=?", (uid,))
            log_audit(conn, admin_user["username"], "DELETE_STAFF", "admin", uid, f"Removed staff account #{uid}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/rbac/staff-status" and method == "POST":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            uid = int(body.get("id") or 0)
            action = str(body.get("action") or "").strip().lower()
            trow = conn.execute("SELECT * FROM admins WHERE id=?", (uid,)).fetchone()
            if not trow:
                return send_json(404, {"ok": False, "error": "Staff account not found"})
            if trow["is_primary_owner"]:
                return send_json(403, {"ok": False, "error": "Primary Super Admin account cannot be suspended or deactivated"})
            if action in ("suspend", "suspended"):
                conn.execute("UPDATE admins SET status='suspended' WHERE id=?", (uid,))
                admin_rbac.revoke_admin_sessions(conn, uid)
                log_audit(conn, admin_user["username"], "SUSPEND_STAFF", "admin", uid, f"Suspended {trow['username']}", client_ip)
            elif action in ("activate", "active"):
                conn.execute("UPDATE admins SET status='active' WHERE id=?", (uid,))
                log_audit(conn, admin_user["username"], "ACTIVATE_STAFF", "admin", uid, f"Activated {trow['username']}", client_ip)
            elif action in ("deactivate", "inactive"):
                conn.execute("UPDATE admins SET status='inactive' WHERE id=?", (uid,))
                admin_rbac.revoke_admin_sessions(conn, uid)
                log_audit(conn, admin_user["username"], "DEACTIVATE_STAFF", "admin", uid, f"Deactivated {trow['username']}", client_ip)
            elif action == "revoke_sessions":
                admin_rbac.revoke_admin_sessions(conn, uid)
                log_audit(conn, admin_user["username"], "REVOKE_SESSIONS", "admin", uid, f"Revoked all sessions for {trow['username']}", client_ip)
            elif action == "resend_invite":
                itok, _ = admin_rbac.create_invite_token(conn, uid)
                emp_row = conn.execute("SELECT * FROM admins WHERE id=?", (uid,)).fetchone()
                inv_sent, inv_err, _ = _send_employee_invitation_email(emp_row, itok)
                log_audit(conn, admin_user["username"], "RESEND_INVITE", "admin", uid, f"Resent invite link for {trow['username']} (sent={inv_sent})", client_ip)
                conn.commit()
                return send_json(200, {"ok": True, "invite_sent": inv_sent, "invite_error": inv_err})
            else:
                return send_json(400, {"ok": False, "error": "Invalid staff status action"})
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/rbac/roles" and method == "GET":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            roles_rows = [dict(r) for r in conn.execute("SELECT * FROM admin_roles ORDER BY id ASC").fetchall()]
            return send_json(200, {"ok": True, "roles": roles_rows, "modules": admin_rbac.ADMIN_MODULES})

        if clean_path == "api/admin/rbac/roles" and method == "POST":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            rname = str(body.get("name") or "").strip()
            desc = str(body.get("description") or "").strip()
            perms = admin_rbac.expand_legacy_permissions(body.get("permissions") or [])
            apply_to_staff = bool(body.get("apply_to_staff"))
            if not rname or rname == "Super Admin":
                return send_json(400, {"ok": False, "error": "Valid custom role name is required"})
            ts = now_iso()
            existing = conn.execute("SELECT id FROM admin_roles WHERE name=?", (rname,)).fetchone()
            if existing:
                conn.execute("UPDATE admin_roles SET description=?, permissions_json=?, updated_at=? WHERE id=?", (desc, json.dumps(perms), ts, existing["id"]))
            else:
                conn.execute(
                    "INSERT INTO admin_roles (name, description, permissions_json, is_system, created_by, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?, ?)",
                    (rname, desc, json.dumps(perms), admin_user["username"], ts, ts),
                )
            affected = conn.execute("SELECT COUNT(*) FROM admins WHERE role=?", (rname,)).fetchone()[0]
            if apply_to_staff and affected > 0:
                conn.execute("UPDATE admins SET permissions_json=? WHERE role=?", (json.dumps(perms), rname))
            log_audit(conn, admin_user["username"], "SAVE_ROLE", "rbac_role", rname, f"Saved role '{rname}' ({len(perms)} perms, affected={affected})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "affected_staff": affected})

        if clean_path == "api/admin/rbac/roles" and method == "DELETE":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            rname = str(body.get("name") or "").strip()
            rrow = conn.execute("SELECT id, is_system FROM admin_roles WHERE name=?", (rname,)).fetchone()
            if not rrow:
                return send_json(404, {"ok": False, "error": "Role not found"})
            if rrow["is_system"]:
                return send_json(400, {"ok": False, "error": "Built-in system roles cannot be deleted"})
            conn.execute("DELETE FROM admin_roles WHERE id=?", (rrow["id"],))
            log_audit(conn, admin_user["username"], "DELETE_ROLE", "rbac_role", rname, f"Deleted custom role '{rname}'", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/rbac/audit" and method == "GET":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Super Admin access required"})
            logs = [dict(r) for r in conn.execute("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 120").fetchall()]
            return send_json(200, {"ok": True, "logs": logs})

        if clean_path == "api/admin/reviews" and method == "GET":
            items = [dict(r) for r in conn.execute("SELECT * FROM reviews_notifications ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "items": items})

        if clean_path == "api/admin/reviews" and method == "POST":
            item_id = body.get("id")
            if body.get("action") == "status" and item_id:
                conn.execute("UPDATE reviews_notifications SET status=? WHERE id=?", (body.get("status") or "approved", item_id))
                log_audit(conn, admin_user["username"], "MODERATE_ITEM", "review_notification", item_id, f"Set status={body.get('status')}", client_ip)
                return send_json(200, {"ok": True})
            kind = str(body.get("kind") or "review")
            author = str(body.get("author") or admin_user["full_name"])
            rating = int(body.get("rating") or 5)
            content = str(body.get("content") or "")
            status = str(body.get("status") or "approved")
            target = str(body.get("page_target") or "/")
            conn.execute("""
                INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (kind, author, rating, content, status, target, now_iso()))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/reviews" and method == "DELETE":
            conn.execute("DELETE FROM reviews_notifications WHERE id=?", (body.get("id"),))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/logs" and method == "GET":
            logs = [dict(r) for r in conn.execute("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 200").fetchall()]
            events = [dict(r) for r in conn.execute("SELECT * FROM analytics_events ORDER BY id DESC LIMIT 100").fetchall()]
            return send_json(200, {"ok": True, "audit_logs": logs, "analytics_events": events})

        # ======================================================================
        # 9. ORDERS, APPOINTMENTS, CUSTOMERS, STORES & PROMO COUPONS ADMIN APIS
        # ======================================================================
        if clean_path == "api/admin/orders" and method == "GET":
            if not (has_permission(admin_user, "orders.view") or has_permission(admin_user, "shipping.manage") or has_permission(admin_user, "finance.view")):
                return send_json(403, {"ok": False, "error": "Permission denied: orders.view required"})
            try:
                cloud_sync.sync_orders_pull_into_db(conn)
            except Exception:
                pass
            orders = [dict(r) for r in conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "orders": orders, "cloud_sync": cloud_sync.is_configured()})

        if clean_path == "api/admin/orders/detail" and method == "GET":
            if not (has_permission(admin_user, "orders.view") or has_permission(admin_user, "shipping.manage") or has_permission(admin_user, "finance.view")):
                return send_json(403, {"ok": False, "error": "Permission denied: orders.view required"})
            from urllib.parse import parse_qs
            qs = parse_qs(query_string or "")
            oid = (qs.get("id") or [""])[0].strip()
            ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone() if oid else None
            if not ord_row:
                return send_json(404, {"ok": False, "error": "Order not found"})
            ord_dict = dict(ord_row)
            try:
                ord_dict["items"] = json.loads(ord_dict.get("items_json") or "[]")
            except Exception:
                ord_dict["items"] = []
            cust_rec = None
            if ord_dict.get("customer_id"):
                crow = conn.execute("SELECT id, username, full_name, email, mobile, gender, total_orders FROM customers WHERE id=?", (ord_dict["customer_id"],)).fetchone()
                if crow:
                    cust_rec = dict(crow)
            timeline = []
            try:
                t_rows = conn.execute("SELECT actor, action, details, created_at FROM audit_logs WHERE entity_type='order' AND (entity_id=? OR entity_id=?) ORDER BY id ASC", (str(oid), str(ord_dict.get("order_number") or ""))).fetchall()
                timeline = [dict(r) for r in t_rows]
            except Exception:
                pass
            return send_json(200, {"ok": True, "order": ord_dict, "customer": cust_rec, "timeline": timeline})

        if clean_path == "api/admin/orders" and method == "POST":
            if not (has_permission(admin_user, "orders.edit") or has_permission(admin_user, "shipping.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: orders.edit required"})
            oid = body.get("id")
            status = str(body.get("status") or "Confirmed")
            cancel_reason = str(body.get("cancel_reason") or body.get("reason") or "").strip()
            notify_result = {"whatsapp": False, "email": False}
            if oid:
                ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone()
                prev_st = str(ord_row["status"] if ord_row else "").lower()
                upd_ts = now_iso()
                conn.execute("UPDATE orders SET status=?, updated_at=? WHERE id=?", (status, upd_ts, oid))
                st_l = status.lower()
                # Automatically restock items if order transitions into Cancelled / Returned
                if ord_row and st_l in ("cancelled", "canceled", "returned") and prev_st not in ("cancelled", "canceled", "returned", "refunded"):
                    try:
                        o_items = json.loads(ord_row["items_json"] or "[]")
                    except Exception:
                        o_items = []
                    restock_logs = []
                    with _CATALOG_LOCK:
                        prods = load_catalog()
                        pmap = {str(p.get("id")): p for p in prods}
                        for it in o_items:
                            ipid = str(it.get("id") or "")
                            iqty = max(1, int(it.get("qty") or 1))
                            if ipid in pmap:
                                old_s = int(pmap[ipid].get("stock", 0))
                                new_s = old_s + iqty
                                pmap[ipid]["stock"] = new_s
                                restock_logs.append((ipid, pmap[ipid].get("name", ipid), pmap[ipid].get("sku", ""), iqty, old_s, new_s))
                        save_catalog(prods)
                    for rpid, rname, rsku, rqty, rold, rnew in restock_logs:
                        enterprise_erp.record_stock_history(conn, rpid, rname, rsku, "cancel_restock" if "cancel" in st_l else "return_restock", rqty, rold, rnew, reference_id=ord_row["order_number"], actor=admin_user["username"], notes=f"Auto-restocked on order {status}")

                # Send Cancellation Notice (with reason) to customer WhatsApp & Email when admin cancels
                if ord_row and st_l in ("cancelled", "canceled"):
                    try:
                        o_items = json.loads(ord_row["items_json"] or "[]")
                    except Exception:
                        o_items = []
                    ord_num = ord_row["order_number"]
                    cname = ord_row["customer_name"] or "Customer"
                    cphone = str(ord_row["phone"] or "").strip()
                    cemail = ""
                    try:
                        if "customer_email" in ord_row.keys() and ord_row["customer_email"]:
                            cemail = str(ord_row["customer_email"] or "").strip()
                        if (not cemail or not cphone) and ord_row["customer_id"]:
                            crow = conn.execute("SELECT email, mobile FROM customers WHERE id=?", (ord_row["customer_id"],)).fetchone()
                            if crow:
                                if not cemail:
                                    cemail = str(crow["email"] or "").strip()
                                if not cphone:
                                    cphone = str(crow["mobile"] or "").strip()
                        if not cemail and cphone:
                            digits = "".join(ch for ch in cphone if ch.isdigit())[-10:]
                            if digits:
                                crow2 = conn.execute("SELECT email FROM customers WHERE REPLACE(REPLACE(mobile,'+',''),' ','') LIKE ? AND email != '' LIMIT 1", (f"%{digits}",)).fetchone()
                                if crow2:
                                    cemail = str(crow2["email"] or "").strip()
                        if not cemail and cname:
                            crow3 = conn.execute("SELECT email FROM customers WHERE LOWER(full_name)=LOWER(?) AND email != '' LIMIT 1", (cname,)).fetchone()
                            if crow3:
                                cemail = str(crow3["email"] or "").strip()
                    except Exception:
                        pass

                    total_v = float(ord_row["total_amount"] or 0)
                    items_desc = ", ".join(f"{it.get('name', 'Item')} x{it.get('qty', 1)}" for it in o_items) or "Optical Order"
                    reason_txt = cancel_reason or "Cancelled by AR VISION Eye Care Admin"

                    if cemail and "@" in cemail:
                        try:
                            cancel_html = (
                                f"<p>Hello <strong>{cname}</strong>,</p>"
                                f"<p>Your order <strong>{ord_num}</strong> (Amount: <strong>₹{int(round(total_v))}</strong>) has been <strong>cancelled</strong>.</p>"
                                f"<p><strong>Reason:</strong> {reason_txt}</p>"
                                f"<p><strong>Items:</strong> {items_desc}</p>"
                                f"<p>If you paid online, any eligible refund will be processed shortly. For help, please contact AR VISION Eye Care.</p>"
                            )
                            em_res = email_marketing.dispatch_single_email(
                                conn,
                                cname,
                                cemail,
                                {
                                    "subject": f"Order Cancelled: {ord_num} | AR VISION Eye Care",
                                    "headline": f"Order {ord_num} Cancelled",
                                    "body_html": cancel_html,
                                    "email_class": "transactional",
                                },
                            )
                            notify_result["email"] = bool(em_res and em_res.get("ok"))
                        except Exception:
                            pass

                    if cphone:
                        try:
                            wa_cancel_msg = (
                                f"Hello {cname},\n\n"
                                f"Your order *{ord_num}* (₹{int(round(total_v))}) has been *CANCELLED* by AR VISION Eye Care.\n"
                                f"*Reason:* {reason_txt}\n"
                                f"*Items:* {items_desc}\n\n"
                                f"If you have any questions or would like to place a new order, please reply here or contact AR VISION Eye Care."
                            )
                            wa_c = whatsapp_automation.send_whatsapp_message(
                                conn,
                                cphone,
                                wa_cancel_msg,
                                event_type="admin_order_cancelled",
                            )
                            notify_result["whatsapp"] = bool(wa_c and wa_c.get("ok"))
                        except Exception:
                            pass

                # Send Product Details + Order Confirmed message + Invoice PDF to customer WhatsApp & Email when admin confirms
                if ord_row and (st_l == "confirmed" or body.get("send_confirmation")):
                    conf_notifs = _dispatch_order_whatsapp_and_email(conn, ord_row, status_label=f"Order {status}")
                    notify_result["whatsapp"] = notify_result["whatsapp"] or conf_notifs.get("whatsapp", False)
                    notify_result["email"] = notify_result["email"] or conf_notifs.get("email", False)

                if ord_row and ord_row["customer_id"]:
                    ev_t = "order_cancelled" if st_l in ("cancelled", "canceled") else ("order_returned" if st_l in ("returned", "refunded") else ("order_completed" if st_l in ("delivered", "completed") else "order_updated"))
                    conn.execute("""
                        INSERT INTO customer_activity (customer_id, username, event_type, page_path, meta_json, created_at)
                        VALUES (?, ?, ?, '/cart', ?, ?)
                    """, (ord_row["customer_id"], ord_row["customer_name"], ev_t, json.dumps({"order_number": ord_row["order_number"], "status": status}), now_iso()))
                log_audit(conn, admin_user["username"], "UPDATE_ORDER", "order", oid, f"Changed order #{oid} status to {status}", client_ip)
                try:
                    upd_row = conn.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone()
                    if upd_row:
                        cloud_sync.sync_order_upsert(dict(upd_row))
                except Exception:
                    pass
            return send_json(200, {"ok": True, "notifications": notify_result})

        if clean_path == "api/admin/orders" and method == "DELETE":
            oid = body.get("id")
            del_row = conn.execute("SELECT order_number FROM orders WHERE id=?", (oid,)).fetchone() if oid else None
            conn.execute("DELETE FROM orders WHERE id=?", (oid,))
            if del_row:
                try:
                    cloud_sync.sync_order_delete(del_row["order_number"])
                except Exception:
                    pass
            log_audit(conn, admin_user["username"], "DELETE_ORDER", "order", oid, f"Deleted order #{oid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/appointments" and method == "GET":
            appts = [dict(r) for r in conn.execute("SELECT * FROM appointments ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "appointments": appts})

        if clean_path == "api/admin/appointments" and method == "POST":
            aid = body.get("id")
            status = str(body.get("status") or "Confirmed")
            if aid:
                conn.execute("UPDATE appointments SET status=? WHERE id=?", (status, aid))
                log_audit(conn, admin_user["username"], "UPDATE_APPOINTMENT", "appointment", aid, f"Changed booking #{aid} status to {status}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/appointments" and method == "DELETE":
            aid = body.get("id")
            conn.execute("DELETE FROM appointments WHERE id=?", (aid,))
            log_audit(conn, admin_user["username"], "DELETE_APPOINTMENT", "appointment", aid, f"Deleted booking #{aid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/customers" and method == "GET":
            if not (has_permission(admin_user, "customers.view") or has_permission(admin_user, "customers.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: customers.view required"})
            custs = [dict(r) for r in conn.execute("SELECT * FROM customers ORDER BY id DESC").fetchall()]
            today_dt = datetime.date.today()
            today_str = today_dt.strftime("%Y-%m-%d")
            week_str = (today_dt - datetime.timedelta(days=6)).strftime("%Y-%m-%d")
            month_str = (today_dt - datetime.timedelta(days=29)).strftime("%Y-%m-%d")
            summary = {
                "total": len(custs),
                "active": sum(1 for c in custs if c.get("status") == "active"),
                "inactive": sum(1 for c in custs if c.get("status") != "active"),
                "today": sum(1 for c in custs if str(c.get("created_at") or "")[:10] == today_str),
                "week": sum(1 for c in custs if str(c.get("created_at") or "")[:10] >= week_str),
                "month": sum(1 for c in custs if str(c.get("created_at") or "")[:10] >= month_str),
            }
            return send_json(200, {"ok": True, "customers": custs, "summary": summary})

        if clean_path == "api/admin/customers" and method == "POST":
            if not has_permission(admin_user, "customers.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: customers.manage required"})
            cid = body.get("id")
            if not cid:
                return send_json(400, {"ok": False, "error": "Customer ID is required"})
            action = str(body.get("action") or "update_status").strip()
            if action == "update_status":
                new_status = str(body.get("status") or "active").strip().lower()
                if new_status not in ("active", "inactive", "suspended"):
                    return send_json(400, {"ok": False, "error": "Invalid account status"})
                conn.execute("UPDATE customers SET status=? WHERE id=?", (new_status, cid))
                log_audit(conn, admin_user["username"], "UPDATE_CUSTOMER_STATUS", "customer", cid, f"Changed customer #{cid} status to {new_status}", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})
            full_name = str(body.get("full_name") or "").strip()
            email = str(body.get("email") or "").strip()
            mobile = str(body.get("mobile") or "").strip()
            status = str(body.get("status") or "active").strip().lower()
            conn.execute("""
                UPDATE customers
                SET full_name=COALESCE(NULLIF(?, ''), full_name),
                    email=?,
                    mobile=?,
                    status=?
                WHERE id=?
            """, (full_name, email, mobile, status, cid))
            log_audit(conn, admin_user["username"], "UPDATE_CUSTOMER", "customer", cid, f"Updated customer #{cid} ({full_name}, status={status})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/customers" and method == "DELETE":
            if not has_permission(admin_user, "customers.manage") and not has_permission(admin_user, "users.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: customers.manage required"})
            cid = body.get("id")
            conn.execute("DELETE FROM customers WHERE id=?", (cid,))
            conn.execute("DELETE FROM customer_activity WHERE customer_id=?", (cid,))
            conn.execute("DELETE FROM customer_auth_logs WHERE customer_id=?", (cid,))
            log_audit(conn, admin_user["username"], "DELETE_CUSTOMER", "customer", cid, f"Removed customer #{cid} and associated activity logs", client_ip)
            return send_json(200, {"ok": True})

        # ======================================================================
        # 10. CUSTOMER INTELLIGENCE & USER ACTIVITY MANAGEMENT SYSTEM APIS
        # ======================================================================
        if clean_path == "api/admin/customer-intelligence" and method == "GET":
            if not has_permission(admin_user, "customers.view") and not has_permission(admin_user, "analytics.view"):
                return send_json(403, {"ok": False, "error": "Permission denied: customers.view required"})
            payload = customer_intelligence.build_customer_intelligence(conn, query_string)
            return send_json(200, payload)

        if clean_path == "api/admin/customer-profile" and method == "GET":
            if not has_permission(admin_user, "customers.view") and not has_permission(admin_user, "analytics.view"):
                return send_json(403, {"ok": False, "error": "Permission denied: customers.view required"})
            qs = urllib.parse.parse_qs(query_string or "")
            cid_raw = (qs.get("id") or [""])[0]
            month_raw = (qs.get("month") or [None])[0]
            if not str(cid_raw).isdigit():
                return send_json(400, {"ok": False, "error": "Valid customer id is required"})
            profile = customer_intelligence.build_customer_profile(conn, int(cid_raw), month_raw)
            if not profile:
                return send_json(404, {"ok": False, "error": "Customer not found"})
            return send_json(200, profile)

        if clean_path == "api/admin/customer-reports" and method == "GET":
            if not has_permission(admin_user, "customers.view") and not has_permission(admin_user, "analytics.view"):
                return send_json(403, {"ok": False, "error": "Permission denied: customers.view required"})
            raw_bytes, mime_type, filename = customer_intelligence.generate_customer_report(conn, query_string)
            log_audit(conn, admin_user["username"], "EXPORT_CUSTOMER_REPORT", "report", filename, f"Exported {filename}", client_ip)
            handler.send_response(200)
            handler.send_header("Content-Type", mime_type)
            handler.send_header("Content-Disposition", f'attachment; filename="{filename}"')
            handler.send_header("Content-Length", str(len(raw_bytes)))
            handler.send_header("Access-Control-Allow-Origin", "*")
            handler.send_header("Cache-Control", "no-store")
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(raw_bytes)
            return True

        # ======================================================================
        # 11. EMAIL MARKETING & AUTOMATION MANAGEMENT SYSTEM APIS
        # ======================================================================
        if clean_path == "api/admin/email-dashboard" and method == "GET":
            if not has_permission(admin_user, "email.manage") and not has_permission(admin_user, "analytics.view"):
                return send_json(403, {"ok": False, "error": "Permission denied: email.manage or analytics.view required"})
            return send_json(200, email_marketing.build_email_dashboard(conn))

        if clean_path == "api/admin/email-log-preview" and method == "GET":
            if not has_permission(admin_user, "email.manage") and not has_permission(admin_user, "analytics.view"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            qs = urllib.parse.parse_qs(query_string or "")
            lid = (qs.get("id") or [""])[0]
            row = conn.execute("SELECT * FROM email_delivery_logs WHERE id=?", (lid,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Delivery log not found"})
            return send_json(200, {"ok": True, "log": dict(row)})

        if clean_path == "api/admin/email-preview" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            settings = email_marketing.get_email_settings(conn)
            rendered = email_marketing.render_email_html(
                settings,
                body,
                tracking_token="",
                unsubscribe_token="preview-token",
                verify_token="preview-verify",
                variables={
                    "customer_name": body.get("preview_name") or "Priya Sharma",
                    "reference_id": "WLA-2026-1042",
                    "details_summary": "Himalayan Retreat 5D/4N • Confirmed",
                    "price_label": body.get("price_label") or "₹14,999",
                },
            )
            return send_json(200, {"ok": True, "html": rendered})

        if clean_path == "api/admin/email-subscribers" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: email.manage required"})
            action = str(body.get("action") or "save").strip()
            if action == "import":
                raw_text = str(body.get("emails_text") or "")
                category = str(body.get("category") or "Imported List").strip()
                added = 0
                skipped = 0
                ts_now = now_iso()
                for line in re.split(r"[\r\n]+", raw_text):
                    line = line.strip()
                    if not line:
                        continue
                    parts = [p.strip() for p in re.split(r"[,;\t]+", line) if p.strip()]
                    em = ""
                    nm = ""
                    for p in parts:
                        if "@" in p and "." in p.split("@")[-1]:
                            em = p.lower()
                        elif not nm:
                            nm = p
                    if not em:
                        skipped += 1
                        continue
                    if not nm:
                        nm = em.split("@")[0].replace(".", " ").replace("_", " ").title()
                    cur = conn.execute("""
                        INSERT OR IGNORE INTO email_subscribers
                        (name, email, registration_date, subscription_status, category, verification_status, verify_token, unsubscribe_token, source, last_engaged_at, created_at)
                        VALUES (?, ?, ?, 'subscribed', ?, 'unverified', ?, ?, 'import', ?, ?)
                    """, (nm, em, ts_now, category, uuid.uuid4().hex, uuid.uuid4().hex, ts_now, ts_now))
                    if cur.rowcount > 0:
                        added += 1
                    else:
                        skipped += 1
                conn.commit()
                log_audit(conn, admin_user["username"], "IMPORT_EMAIL_SUBSCRIBERS", "email_subscribers", "bulk", f"Imported {added} email subscribers (skipped {skipped})", client_ip)
                return send_json(200, {"ok": True, "added": added, "skipped": skipped})

            if action == "toggle_subscription":
                sid = body.get("id")
                st = str(body.get("subscription_status") or "subscribed")
                conn.execute("UPDATE email_subscribers SET subscription_status=? WHERE id=?", (st, sid))
                log_audit(conn, admin_user["username"], "UPDATE_SUBSCRIBER", "email_subscriber", sid, f"Set subscription_status={st}", client_ip)
                return send_json(200, {"ok": True})

            if action == "toggle_verify":
                sid = body.get("id")
                vst = str(body.get("verification_status") or "verified")
                conn.execute("UPDATE email_subscribers SET verification_status=? WHERE id=?", (vst, sid))
                log_audit(conn, admin_user["username"], "VERIFY_SUBSCRIBER", "email_subscriber", sid, f"Set verification_status={vst}", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})

            if action == "toggle_consent":
                sid = body.get("id")
                mc = 1 if body.get("marketing_consent") else 0
                conn.execute("UPDATE email_subscribers SET marketing_consent=?, consent_updated_at=? WHERE id=?", (mc, now_iso(), sid))
                log_audit(conn, admin_user["username"], "UPDATE_MARKETING_CONSENT", "email_subscriber", sid, f"Set marketing_consent={mc}", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})

            sid = body.get("id")
            name = str(body.get("name") or "Customer").strip()
            em = str(body.get("email") or "").strip().lower()
            cat = str(body.get("category") or "General Travel").strip()
            sub_st = str(body.get("subscription_status") or "subscribed").strip()
            ver_st = str(body.get("verification_status") or "unverified").strip()
            if not em or "@" not in em:
                return send_json(400, {"ok": False, "error": "Valid email address is required"})
            if sid:
                conn.execute("""
                    UPDATE email_subscribers SET name=?, email=?, category=?, subscription_status=?, verification_status=? WHERE id=?
                """, (name, em, cat, sub_st, ver_st, sid))
                log_audit(conn, admin_user["username"], "UPDATE_SUBSCRIBER", "email_subscriber", sid, f"Updated subscriber {em}", client_ip)
            else:
                ts_now = now_iso()
                conn.execute("""
                    INSERT INTO email_subscribers (name, email, registration_date, subscription_status, category, verification_status, verify_token, unsubscribe_token, source, last_engaged_at, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'manual', ?, ?)
                    ON CONFLICT(email) DO UPDATE SET name=excluded.name, category=excluded.category, subscription_status=excluded.subscription_status
                """, (name, em, ts_now, sub_st, cat, ver_st, uuid.uuid4().hex, uuid.uuid4().hex, ts_now, ts_now))
                log_audit(conn, admin_user["username"], "ADD_SUBSCRIBER", "email_subscriber", em, f"Added subscriber {name} <{em}>", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-subscribers" and method == "DELETE":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            sid = body.get("id")
            conn.execute("DELETE FROM email_subscribers WHERE id=?", (sid,))
            log_audit(conn, admin_user["username"], "DELETE_SUBSCRIBER", "email_subscriber", sid, f"Removed subscriber #{sid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-corporate" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: email.manage required"})
            action = str(body.get("action") or "save").strip()
            if action == "import":
                raw_text = str(body.get("contacts_text") or "")
                default_ind = str(body.get("industry") or "Corporate Travel").strip()
                added = 0
                skipped = 0
                ts_now = now_iso()
                for line in re.split(r"[\r\n]+", raw_text):
                    line = line.strip()
                    if not line:
                        continue
                    parts = [p.strip() for p in re.split(r"[,;\t]+", line) if p.strip()]
                    em = next((p.lower() for p in parts if "@" in p and "." in p.split("@")[-1]), "")
                    if not em:
                        skipped += 1
                        continue
                    non_em = [p for p in parts if p.lower() != em]
                    company = non_em[0] if len(non_em) >= 1 else em.split("@")[1].split(".")[0].title()
                    contact = non_em[1] if len(non_em) >= 2 else em.split("@")[0].replace(".", " ").title()
                    phone = non_em[2] if len(non_em) >= 3 else ""
                    cur = conn.execute("""
                        INSERT OR IGNORE INTO corporate_contacts
                        (company_name, contact_name, email, phone, industry, designation, subscription_status, notes, unsubscribe_token, created_at)
                        VALUES (?, ?, ?, ?, ?, 'Corporate Contact', 'subscribed', 'Imported via Admin Portal', ?, ?)
                    """, (company, contact, em, phone, default_ind, uuid.uuid4().hex, ts_now))
                    if cur.rowcount > 0:
                        added += 1
                    else:
                        skipped += 1
                conn.commit()
                log_audit(conn, admin_user["username"], "IMPORT_CORPORATE_CONTACTS", "corporate_contacts", "bulk", f"Imported {added} corporate contacts (skipped {skipped})", client_ip)
                return send_json(200, {"ok": True, "added": added, "skipped": skipped})

            if action == "toggle_status":
                cid = body.get("id")
                st = str(body.get("subscription_status") or "subscribed")
                conn.execute("UPDATE corporate_contacts SET subscription_status=? WHERE id=?", (st, cid))
                conn.commit()
                return send_json(200, {"ok": True})

            cid = body.get("id")
            comp = str(body.get("company_name") or "").strip()
            cname = str(body.get("contact_name") or "").strip()
            em = str(body.get("email") or "").strip().lower()
            phone = str(body.get("phone") or "").strip()
            ind = str(body.get("industry") or "Corporate Travel").strip()
            desig = str(body.get("designation") or "Travel Manager").strip()
            notes = str(body.get("notes") or "").strip()
            if not comp or not em or "@" not in em:
                return send_json(400, {"ok": False, "error": "Company Name and valid Email Address are required"})
            if cid:
                conn.execute("""
                    UPDATE corporate_contacts SET company_name=?, contact_name=?, email=?, phone=?, industry=?, designation=?, notes=? WHERE id=?
                """, (comp, cname or comp, em, phone, ind, desig, notes, cid))
                log_audit(conn, admin_user["username"], "UPDATE_CORPORATE_CONTACT", "corporate_contact", cid, f"Updated corporate contact {comp} <{em}>", client_ip)
            else:
                conn.execute("""
                    INSERT INTO corporate_contacts (company_name, contact_name, email, phone, industry, designation, subscription_status, notes, unsubscribe_token, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, 'subscribed', ?, ?, ?)
                    ON CONFLICT(email) DO UPDATE SET company_name=excluded.company_name, contact_name=excluded.contact_name, phone=excluded.phone, industry=excluded.industry
                """, (comp, cname or comp, em, phone, ind, desig, notes, uuid.uuid4().hex, now_iso()))
                log_audit(conn, admin_user["username"], "ADD_CORPORATE_CONTACT", "corporate_contact", em, f"Added corporate contact {comp} <{em}>", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-corporate" and method == "DELETE":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            cid = body.get("id")
            conn.execute("DELETE FROM corporate_contacts WHERE id=?", (cid,))
            log_audit(conn, admin_user["username"], "DELETE_CORPORATE_CONTACT", "corporate_contact", cid, f"Removed corporate contact #{cid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-templates" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: email.manage required"})
            action = str(body.get("action") or "save").strip()
            ts_now = now_iso()
            if action == "duplicate":
                tid = body.get("id")
                src = conn.execute("SELECT * FROM email_templates WHERE id=?", (tid,)).fetchone()
                if not src:
                    return send_json(404, {"ok": False, "error": "Template not found"})
                new_slug = f"{src['slug']}-copy-{int(time.time()) % 10000}"
                cur = conn.execute("""
                    INSERT INTO email_templates
                    (slug, name, template_type, category, subject, headline, body_html, banner_url, gallery_json, package_details, price_label, cta_text, cta_url, cta2_text, cta2_url, is_system, updated_at, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
                """, (new_slug, f"{src['name']} (Copy)", src["template_type"], src["category"], src["subject"], src["headline"], src["body_html"], src["banner_url"], src["gallery_json"], src["package_details"], src["price_label"], src["cta_text"], src["cta_url"], src["cta2_text"], src["cta2_url"], ts_now, ts_now))
                log_audit(conn, admin_user["username"], "DUPLICATE_EMAIL_TEMPLATE", "email_template", cur.lastrowid, f"Duplicated template '{src['name']}'", client_ip)
                return send_json(200, {"ok": True, "id": cur.lastrowid})

            tid = body.get("id")
            name = str(body.get("name") or "Custom Template").strip()
            ttype = str(body.get("template_type") or "promotional").strip()
            cat = str(body.get("category") or "promotional").strip()
            subj = str(body.get("subject") or name).strip()
            headline = str(body.get("headline") or subj).strip()
            body_html = str(body.get("body_html") or "").strip()
            banner = str(body.get("banner_url") or "").strip()
            gallery = body.get("gallery") or []
            if isinstance(gallery, str):
                try:
                    gallery = json.loads(gallery)
                except Exception:
                    gallery = []
            pkg = str(body.get("package_details") or "").strip()
            price_lbl = str(body.get("price_label") or "").strip()
            cta_t = str(body.get("cta_text") or "Explore Packages").strip()
            cta_u = str(body.get("cta_url") or "/").strip()
            cta2_t = str(body.get("cta2_text") or "").strip()
            cta2_u = str(body.get("cta2_url") or "").strip()

            if tid:
                conn.execute("""
                    UPDATE email_templates
                    SET name=?, template_type=?, category=?, subject=?, headline=?, body_html=?, banner_url=?, gallery_json=?, package_details=?, price_label=?, cta_text=?, cta_url=?, cta2_text=?, cta2_url=?, updated_at=?
                    WHERE id=?
                """, (name, ttype, cat, subj, headline, body_html, banner, json.dumps(gallery), pkg, price_lbl, cta_t, cta_u, cta2_t, cta2_u, ts_now, tid))
                log_audit(conn, admin_user["username"], "UPDATE_EMAIL_TEMPLATE", "email_template", tid, f"Updated email template '{name}'", client_ip)
            else:
                slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") + f"-{int(time.time()) % 10000}"
                cur = conn.execute("""
                    INSERT INTO email_templates
                    (slug, name, template_type, category, subject, headline, body_html, banner_url, gallery_json, package_details, price_label, cta_text, cta_url, cta2_text, cta2_url, is_system, updated_at, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
                """, (slug, name, ttype, cat, subj, headline, body_html, banner, json.dumps(gallery), pkg, price_lbl, cta_t, cta_u, cta2_t, cta2_u, ts_now, ts_now))
                log_audit(conn, admin_user["username"], "CREATE_EMAIL_TEMPLATE", "email_template", cur.lastrowid, f"Created email template '{name}'", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-templates" and method == "DELETE":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            tid = body.get("id")
            conn.execute("DELETE FROM email_templates WHERE id=?", (tid,))
            log_audit(conn, admin_user["username"], "DELETE_EMAIL_TEMPLATE", "email_template", tid, f"Deleted email template #{tid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-rules" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            action = str(body.get("action") or "update").strip()
            if action == "run_inactive":
                if not has_permission(admin_user, "email.send"):
                    return send_json(403, {"ok": False, "error": "Permission denied: email.send required"})
                res = email_marketing.run_inactive_reengagement(conn)
                log_audit(conn, admin_user["username"], "RUN_INACTIVE_EMAILS", "email_rule", "inactive_customer", f"Inactive re-engagement run: {res}", client_ip)
                return send_json(200, res)

            rid = body.get("id")
            is_enabled = 1 if body.get("is_enabled") else 0
            template_id = body.get("template_id")
            inactive_days = max(1, int(body.get("inactive_days") or 30))
            conn.execute("""
                UPDATE email_automation_rules
                SET is_enabled=?, template_id=COALESCE(?, template_id), inactive_days=?, updated_at=?
                WHERE id=?
            """, (is_enabled, template_id, inactive_days, now_iso(), rid))
            log_audit(conn, admin_user["username"], "UPDATE_EMAIL_RULE", "email_rule", rid, f"Updated automation rule #{rid} (enabled={is_enabled})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-campaigns" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: email.manage required"})
            action = str(body.get("action") or "save").strip()
            if action == "send_existing":
                if not has_permission(admin_user, "email.send"):
                    return send_json(403, {"ok": False, "error": "Permission denied: only authorized admins with email.send can dispatch bulk campaigns"})
                cid = body.get("id")
                res = email_marketing.send_campaign_now(conn, cid)
                if not res.get("ok"):
                    return send_json(400, res)
                log_audit(conn, admin_user["username"], "SEND_EMAIL_CAMPAIGN", "email_campaign", cid, f"Dispatched campaign #{cid} to {res['total_recipients']} recipients ({res['delivered']} delivered)", client_ip)
                return send_json(200, res)

            name = str(body.get("name") or "Untitled Email Campaign").strip()
            ctype = str(body.get("campaign_type") or "promotional").strip()
            ccat = str(body.get("campaign_category") or "special_discount").strip()
            aud_type = str(body.get("audience_type") or "all_customers").strip()
            aud_filter = body.get("audience_filter") or {}
            subject = str(body.get("subject") or name).strip()
            headline = str(body.get("headline") or subject).strip()
            plain_msg = str(body.get("plain_message") or "").strip()
            html_content = str(body.get("html_content") or plain_msg).strip()
            banner_url = str(body.get("banner_url") or "").strip()
            images = body.get("images") or []
            pkg_details = str(body.get("package_details") or "").strip()
            price_label = str(body.get("price_label") or "").strip()
            cta_text = str(body.get("cta_text") or "Book Now").strip()
            cta_url = str(body.get("cta_url") or "/").strip()
            cta2_text = str(body.get("cta2_text") or "").strip()
            cta2_url = str(body.get("cta2_url") or "").strip()
            scheduled_at = str(body.get("scheduled_at") or "").strip()
            attachments = body.get("attachments") or []
            if isinstance(attachments, str):
                try:
                    attachments = json.loads(attachments)
                except Exception:
                    attachments = []
            send_now = bool(body.get("send_now"))

            if send_now and not has_permission(admin_user, "email.send"):
                return send_json(403, {"ok": False, "error": "Permission denied: email.send permission is required to dispatch bulk emails"})

            status = "scheduled" if (scheduled_at and not send_now) else "draft"
            cur = conn.execute("""
                INSERT INTO email_campaigns
                (name, campaign_type, campaign_category, audience_type, audience_filter_json, subject, headline, plain_message, html_content, banner_url, images_json, attachments_json, package_details, price_label, cta_text, cta_url, cta2_text, cta2_url, status, scheduled_at, created_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                name, ctype, ccat, aud_type, json.dumps(aud_filter), subject, headline, plain_msg, html_content,
                banner_url, json.dumps(images), json.dumps(attachments), pkg_details, price_label, cta_text, cta_url, cta2_text, cta2_url,
                status, scheduled_at or None, admin_user["username"], now_iso()
            ))
            camp_id = cur.lastrowid
            conn.commit()

            if send_now:
                send_res = email_marketing.send_campaign_now(conn, camp_id)
                if not send_res.get("ok"):
                    return send_json(400, send_res)
                log_audit(conn, admin_user["username"], "SEND_EMAIL_CAMPAIGN", "email_campaign", camp_id, f"Sent bulk campaign '{name}' ({ctype}) to {send_res['total_recipients']} recipients", client_ip)
                return send_json(200, {"ok": True, "id": camp_id, **send_res})

            log_audit(conn, admin_user["username"], "CREATE_EMAIL_CAMPAIGN", "email_campaign", camp_id, f"Saved campaign '{name}' as {status}", client_ip)
            return send_json(200, {"ok": True, "id": camp_id, "status": status})

        if clean_path == "api/admin/email-campaigns" and method == "DELETE":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            cid = body.get("id")
            conn.execute("DELETE FROM email_campaigns WHERE id=?", (cid,))
            log_audit(conn, admin_user["username"], "DELETE_EMAIL_CAMPAIGN", "email_campaign", cid, f"Deleted campaign #{cid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-settings" and method == "POST":
            if not has_permission(admin_user, "settings.manage") and not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            saved = email_marketing.save_email_settings(conn, body, admin_user["username"])
            log_audit(conn, admin_user["username"], "UPDATE_EMAIL_SETTINGS", "email_settings", "config", f"Updated official Gmail sender {saved['sender_email']} (mode={saved.get('auth_mode')}, hourly={saved['hourly_limit']}, daily={saved['daily_limit']})", client_ip)
            return send_json(200, {"ok": True, "settings": email_marketing.get_safe_email_settings(conn)})

        if clean_path == "api/admin/gmail-oauth/start" and method == "GET":
            if not has_permission(admin_user, "settings.manage") and not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            st_tok = uuid.uuid4().hex
            _GMAIL_OAUTH_STATES[st_tok] = time.time()
            res = email_marketing.build_gmail_oauth_url(conn, st_tok)
            if not res.get("ok"):
                return send_json(400, res)
            return send_json(200, res)

        if clean_path == "api/admin/gmail-oauth/disconnect" and method == "POST":
            if not has_permission(admin_user, "settings.manage") and not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            email_marketing.disconnect_gmail_oauth(conn, admin_user["username"])
            log_audit(conn, admin_user["username"], "GMAIL_OAUTH_DISCONNECTED", "email_settings", "oauth2", "Disconnected Gmail OAuth 2.0 tokens", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/email-attachment" and method == "POST":
            if not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            fname = os.path.basename(str(body.get("filename") or "attachment.pdf"))
            fname = re.sub(r"[^a-zA-Z0-9._-]", "_", fname)
            b64 = str(body.get("data_base64") or "").strip()
            if not b64:
                return send_json(400, {"ok": False, "error": "No file data provided"})
            if "," in b64 and b64.startswith("data:"):
                b64 = b64.split(",", 1)[1]
            raw = base64.b64decode(b64)
            if len(raw) > 10 * 1024 * 1024:
                return send_json(400, {"ok": False, "error": "Attachment exceeds 10 MB Gmail safe limit"})
            att_dir = os.path.join(UPLOAD_DIR, "email_attachments")
            os.makedirs(att_dir, exist_ok=True)
            stored_name = f"{int(time.time())}_{fname}"
            full_path = os.path.join(att_dir, stored_name)
            with open(full_path, "wb") as f:
                f.write(raw)
            rel_path = f"/public/uploads/email_attachments/{stored_name}"
            return send_json(200, {"ok": True, "attachment": {"filename": fname, "path": rel_path, "size": len(raw)}})

        if clean_path == "api/admin/email-test" and method == "POST":
            if not has_permission(admin_user, "email.send") and not has_permission(admin_user, "email.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            to_email = str(body.get("to_email") or email_marketing.OFFICIAL_SENDER_EMAIL).strip()
            subj = str(body.get("subject") or "AR Vision Eye Care — Official Gmail Integration Test").strip()
            msg_txt = str(body.get("message") or "This is an authorized test email sent from AR Vision Eye Care (infoarvisioneyecare@gmail.com) via the Enterprise Email Marketing & Automation System.").strip()
            res = email_marketing.dispatch_single_email(
                conn,
                "AR Vision Admin",
                to_email,
                {
                    "email_class": "transactional",
                    "subject": subj,
                    "headline": "Official Gmail Sender Verification",
                    "body_html": f"<p>{msg_txt}</p><p><strong>Configured Sender:</strong> {email_marketing.OFFICIAL_SENDER_EMAIL}</p>",
                    "cta_text": "Open AR Vision Eye Care",
                    "cta_url": "/",
                },
                rule_key="admin_test_email",
            )
            log_audit(conn, admin_user["username"], "SEND_TEST_EMAIL", "email_settings", to_email, f"Test email to {to_email}: {res.get('status')} via {res.get('delivery_mode')}", client_ip)
            return send_json(200, {"ok": True, **res})

        if clean_path == "api/admin/email-retry" and method == "POST":
            if not has_permission(admin_user, "email.send"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            lid = body.get("id")
            res = email_marketing.retry_failed_email(conn, lid)
            log_audit(conn, admin_user["username"], "RETRY_FAILED_EMAIL", "email_log", lid, f"Retried log #{lid}: {res.get('status')}", client_ip)
            return send_json(200, res)

        if clean_path == "api/admin/stores" and method == "GET":
            stores = [dict(r) for r in conn.execute("SELECT * FROM optical_stores ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "stores": stores})

        if clean_path == "api/admin/stores" and method == "POST":
            sid = body.get("id")
            if body.get("action") == "toggle_status" and sid:
                st = str(body.get("status") or "active")
                conn.execute("UPDATE optical_stores SET status=? WHERE id=?", (st, sid))
                log_audit(conn, admin_user["username"], "TOGGLE_STORE", "optical_store", sid, f"Set store #{sid} status={st}", client_ip)
                return send_json(200, {"ok": True})
            name = str(body.get("name") or "AR Vision Eye Care Store").strip()
            city = str(body.get("city") or "Delhi").strip()
            address = str(body.get("address") or "").strip()
            timings = str(body.get("timings") or "10:00 AM - 09:30 PM").strip()
            phone = str(body.get("phone") or "").strip()
            feats = body.get("features") or ["Free Eye Checkup", "3D Face Scanner"]
            if isinstance(feats, str):
                feats = [x.strip() for x in feats.split(",") if x.strip()]
            status = str(body.get("status") or "active")
            if sid:
                conn.execute("""
                    UPDATE optical_stores SET name=?, city=?, address=?, timings=?, phone=?, features_json=?, status=? WHERE id=?
                """, (name, city, address, timings, phone, json.dumps(feats), status, sid))
                log_audit(conn, admin_user["username"], "UPDATE_STORE", "optical_store", sid, f"Updated store '{name}' ({city})", client_ip)
            else:
                cur = conn.execute("""
                    INSERT INTO optical_stores (name, city, address, timings, phone, features_json, status, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """, (name, city, address, timings, phone, json.dumps(feats), status, now_iso()))
                log_audit(conn, admin_user["username"], "CREATE_STORE", "optical_store", cur.lastrowid, f"Added store '{name}' ({city})", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/stores" and method == "DELETE":
            sid = body.get("id")
            conn.execute("DELETE FROM optical_stores WHERE id=?", (sid,))
            log_audit(conn, admin_user["username"], "DELETE_STORE", "optical_store", sid, f"Deleted store #{sid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/coupons" and method == "GET":
            coupons = [dict(r) for r in conn.execute("SELECT * FROM promo_coupons ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "coupons": coupons})

        if clean_path == "api/admin/coupons" and method == "POST":
            cid = body.get("id")
            if body.get("action") == "toggle_status" and cid:
                st = str(body.get("status") or "active")
                conn.execute("UPDATE promo_coupons SET status=? WHERE id=?", (st, cid))
                log_audit(conn, admin_user["username"], "TOGGLE_COUPON", "promo_coupon", cid, f"Set coupon #{cid} status={st}", client_ip)
                return send_json(200, {"ok": True})
            code = str(body.get("code") or "SAVE100").strip().upper()
            badge = str(body.get("badge") or "Special Offer").strip()
            title = str(body.get("title") or f"Discount with {code}").strip()
            desc = str(body.get("description") or "").strip()
            dtype = str(body.get("discount_type") or "flat")
            dval = float(body.get("discount_value") or 100.0)
            status = str(body.get("status") or "active")
            if cid:
                conn.execute("""
                    UPDATE promo_coupons SET code=?, badge=?, title=?, description=?, discount_type=?, discount_value=?, status=? WHERE id=?
                """, (code, badge, title, desc, dtype, dval, status, cid))
                log_audit(conn, admin_user["username"], "UPDATE_COUPON", "promo_coupon", cid, f"Updated coupon {code}", client_ip)
            else:
                cur = conn.execute("""
                    INSERT INTO promo_coupons (code, badge, title, description, discount_type, discount_value, status, usage_count, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)
                """, (code, badge, title, desc, dtype, dval, status, now_iso()))
                log_audit(conn, admin_user["username"], "CREATE_COUPON", "promo_coupon", cur.lastrowid, f"Created coupon {code}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/coupons" and method == "DELETE":
            cid = body.get("id")
            conn.execute("DELETE FROM promo_coupons WHERE id=?", (cid,))
            log_audit(conn, admin_user["username"], "DELETE_COUPON", "promo_coupon", cid, f"Deleted coupon #{cid}", client_ip)
            return send_json(200, {"ok": True})

        # ======================================================================
        # 12. ENTERPRISE ERP APIS (INVENTORY PO/SUPPLIERS, INVOICES, REFUNDS,
        #     ABANDONED CARTS, FINANCE, SHIPPING, SUPPORT & ADVANCED ANALYTICS)
        # ======================================================================
        if clean_path == "api/admin/inventory-erp" and method == "GET":
            suppliers = [dict(r) for r in conn.execute("SELECT * FROM suppliers ORDER BY id DESC").fetchall()]
            pos = [dict(r) for r in conn.execute("SELECT * FROM purchase_orders ORDER BY id DESC LIMIT 150").fetchall()]
            hist = [dict(r) for r in conn.execute("SELECT * FROM stock_history ORDER BY id DESC LIMIT 200").fetchall()]
            return send_json(200, {"ok": True, "suppliers": suppliers, "purchase_orders": pos, "stock_history": hist})

        if clean_path == "api/admin/suppliers" and method == "POST":
            if not has_permission(admin_user, "catalog.manage") and not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            sid = body.get("id")
            name = str(body.get("name") or "").strip()
            if not name:
                return send_json(400, {"ok": False, "error": "Supplier name required"})
            cp = str(body.get("contact_person") or "").strip()
            em = str(body.get("email") or "").strip()
            ph = str(body.get("phone") or "").strip()
            gst = str(body.get("gstin") or "").strip()
            city = str(body.get("city") or "Delhi").strip()
            terms = str(body.get("payment_terms") or "Net 30 Days").strip()
            if sid:
                conn.execute("UPDATE suppliers SET name=?, contact_person=?, email=?, phone=?, gstin=?, city=?, payment_terms=? WHERE id=?", (name, cp, em, ph, gst, city, terms, sid))
            else:
                conn.execute("INSERT INTO suppliers (name, contact_person, email, phone, gstin, city, payment_terms, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?)", (name, cp, em, ph, gst, city, terms, now_iso()))
            log_audit(conn, admin_user["username"], "SAVE_SUPPLIER", "supplier", sid or name, f"Saved supplier '{name}'", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/suppliers" and method == "DELETE":
            conn.execute("DELETE FROM suppliers WHERE id=?", (body.get("id"),))
            log_audit(conn, admin_user["username"], "DELETE_SUPPLIER", "supplier", body.get("id"), "Deleted supplier", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/purchase-orders" and method == "POST":
            if not has_permission(admin_user, "catalog.manage") and not has_permission(admin_user, "cms.edit"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            action = str(body.get("action") or "create").strip()
            if action == "receive":
                po_id = body.get("id")
                po = conn.execute("SELECT * FROM purchase_orders WHERE id=?", (po_id,)).fetchone()
                if not po or po["status"] == "received":
                    return send_json(400, {"ok": False, "error": "Purchase order not found or already received"})
                qty = max(1, int(po["quantity"]))
                with _CATALOG_LOCK:
                    prods = load_catalog()
                    target = next((p for p in prods if str(p.get("id")) == str(po["product_id"])), None)
                    if target:
                        old_s = int(target.get("stock", 0))
                        new_s = old_s + qty
                        target["stock"] = new_s
                        save_catalog(prods)
                        enterprise_erp.record_stock_history(conn, target["id"], target["name"], target.get("sku", ""), "po_received", qty, old_s, new_s, reference_id=po["po_number"], actor=admin_user["username"], notes=f"Received PO from {po['supplier_name']}")
                ts_now = now_iso()
                conn.execute("UPDATE purchase_orders SET status='received', received_at=? WHERE id=?", (ts_now, po_id))
                conn.execute("""
                    INSERT INTO expenses (title, category, amount, gst_amount, payment_mode, vendor_name, expense_date, notes, created_by, created_at)
                    VALUES (?, 'Inventory', ?, ?, 'Bank Transfer', ?, ?, ?, ?, ?)
                """, (f"PO {po['po_number']} - {po['product_name']} x{qty}", po["total_cost"], round(float(po["total_cost"]) * 0.12, 2), po["supplier_name"], ts_now[:10], "Auto-recorded from PO receipt", admin_user["username"], ts_now))
                log_audit(conn, admin_user["username"], "RECEIVE_PO", "purchase_order", po["po_number"], f"Received {qty} units of {po['product_name']}", client_ip)
                return send_json(200, {"ok": True})

            pid = str(body.get("product_id") or "").strip()
            sup_name = str(body.get("supplier_name") or "AR Vision Optical Works").strip()
            qty = max(1, int(body.get("quantity") or 10))
            unit_cost = max(0.0, float(body.get("unit_cost") or 0))
            with _CATALOG_LOCK:
                prods = load_catalog()
            target = next((p for p in prods if str(p.get("id")) == pid), None)
            if not target:
                return send_json(404, {"ok": False, "error": "Select a valid product"})
            if unit_cost <= 0:
                unit_cost = float(target.get("cost_price") or 500)
            total_cost = round(unit_cost * qty, 2)
            po_no = f"PO-{int(time.time()) % 1000000}"
            conn.execute("""
                INSERT INTO purchase_orders (po_number, supplier_id, supplier_name, product_id, product_name, sku, quantity, unit_cost, total_cost, status, expected_date, notes, created_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'ordered', ?, ?, ?, ?)
            """, (po_no, body.get("supplier_id"), sup_name, pid, target["name"], target.get("sku", ""), qty, unit_cost, total_cost, str(body.get("expected_date") or ""), str(body.get("notes") or ""), admin_user["username"], now_iso()))
            log_audit(conn, admin_user["username"], "CREATE_PO", "purchase_order", po_no, f"Ordered {qty}x {target['name']} from {sup_name} (₹{total_cost})", client_ip)
            return send_json(200, {"ok": True, "po_number": po_no})

        # Order GST Invoice PDF HTML
        if clean_path == "api/admin/order-invoice" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            oid = (qs.get("id") or [""])[0]
            ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone()
            if not ord_row:
                return send_json(404, {"ok": False, "error": "Order not found"})
            with _CATALOG_LOCK:
                prods = load_catalog()
            inv_html = enterprise_erp.render_gst_invoice_html(dict(ord_row), prods).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(inv_html)))
            handler.send_header("Cache-Control", "no-store")
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(inv_html)
            return True

        # Refunds & Cancellations
        if clean_path == "api/admin/refunds" and method == "GET":
            refs = [dict(r) for r in conn.execute("SELECT * FROM refund_requests ORDER BY id DESC").fetchall()]
            return send_json(200, {"ok": True, "refunds": refs})

        if clean_path == "api/admin/refunds" and method == "POST":
            action = str(body.get("action") or "create").strip()
            if action == "process":
                rid = body.get("id")
                new_st = str(body.get("status") or "processed").strip().lower()
                notes = str(body.get("admin_notes") or "").strip()
                ref = conn.execute("SELECT * FROM refund_requests WHERE id=?", (rid,)).fetchone()
                if not ref:
                    return send_json(404, {"ok": False, "error": "Refund request not found"})
                ts_now = now_iso()
                conn.execute("UPDATE refund_requests SET status=?, admin_notes=?, processed_by=?, processed_at=? WHERE id=?", (new_st, notes, admin_user["username"], ts_now, rid))
                if new_st in ("approved", "processed") and ref["status"] not in ("approved", "processed"):
                    if ref["order_id"]:
                        ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (ref["order_id"],)).fetchone()
                        if ord_row:
                            prev_st = str(ord_row["status"] or "").lower()
                            conn.execute("UPDATE orders SET status='Refunded' WHERE id=?", (ref["order_id"],))
                            if ref["restock_items"] and prev_st not in ("cancelled", "canceled", "returned", "refunded"):
                                try:
                                    o_items = json.loads(ord_row["items_json"] or "[]")
                                except Exception:
                                    o_items = []
                                with _CATALOG_LOCK:
                                    prods = load_catalog()
                                    pmap = {str(p.get("id")): p for p in prods}
                                    for it in o_items:
                                        ipid = str(it.get("id") or "")
                                        iqty = max(1, int(it.get("qty") or 1))
                                        if ipid in pmap:
                                            old_s = int(pmap[ipid].get("stock", 0))
                                            pmap[ipid]["stock"] = old_s + iqty
                                            enterprise_erp.record_stock_history(conn, ipid, pmap[ipid]["name"], pmap[ipid].get("sku", ""), "return_restock", iqty, old_s, old_s + iqty, reference_id=ref["refund_ref"], actor=admin_user["username"], notes="Restocked on refund approval")
                                    save_catalog(prods)
                    conn.execute("""
                        INSERT OR IGNORE INTO payment_transactions (txn_ref, order_id, order_number, customer_name, txn_type, payment_method, gross_amount, tax_amount, net_amount, status, notes, created_at)
                        VALUES (?, ?, ?, ?, 'refund', 'refund', ?, 0, ?, 'refunded', ?, ?)
                    """, (f"RFTXN-{ref['refund_ref']}", ref["order_id"], ref["order_number"], ref["customer_name"], -abs(float(ref["amount"])), -abs(float(ref["amount"])), f"Refund processed: {ref['reason']}", ts_now))
                log_audit(conn, admin_user["username"], "PROCESS_REFUND", "refund", ref["refund_ref"], f"Set refund {ref['refund_ref']} status={new_st}", client_ip)
                return send_json(200, {"ok": True})

            oid = body.get("order_id")
            ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone() if oid else None
            ord_no = str(body.get("order_number") or (ord_row["order_number"] if ord_row else "")).strip()
            cname = str(body.get("customer_name") or (ord_row["customer_name"] if ord_row else "Customer")).strip()
            amt = float(body.get("amount") or (ord_row["total_amount"] if ord_row else 0.0))
            reason = str(body.get("reason") or "Customer requested refund").strip()
            restock = 1 if body.get("restock_items", True) else 0
            rref = f"REF-{int(time.time()) % 1000000}"
            conn.execute("""
                INSERT INTO refund_requests (refund_ref, order_id, order_number, customer_id, customer_name, email, amount, reason, restock_items, status, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)
            """, (rref, ord_row["id"] if ord_row else None, ord_no, ord_row["customer_id"] if ord_row else None, cname, str(body.get("email") or ""), amt, reason, restock, now_iso()))
            log_audit(conn, admin_user["username"], "CREATE_REFUND", "refund", rref, f"Created refund request {rref} for {ord_no} (₹{amt})", client_ip)
            return send_json(200, {"ok": True, "refund_ref": rref})

        # Abandoned Carts & 1-Click Recovery Email
        if clean_path == "api/admin/abandoned-carts" and method == "GET":
            carts = [dict(r) for r in conn.execute("SELECT * FROM abandoned_carts ORDER BY updated_at DESC LIMIT 100").fetchall()]
            return send_json(200, {"ok": True, "carts": carts})

        if clean_path == "api/admin/abandoned-carts" and method == "POST":
            cid = body.get("id")
            row = conn.execute("SELECT * FROM abandoned_carts WHERE id=?", (cid,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Abandoned cart not found"})
            em = str(body.get("email") or row["email"] or "").strip()
            if not em or "@" not in em:
                return send_json(400, {"ok": False, "error": "Customer email is required to send recovery email"})
            try:
                c_items = json.loads(row["items_json"] or "[]")
            except Exception:
                c_items = []
            items_txt = ", ".join(f"{it.get('name', 'Frame')} x{it.get('qty', 1)}" for it in c_items)
            email_marketing.dispatch_single_email(
                conn,
                row["customer_name"],
                em,
                {
                    "email_class": "promotional",
                    "subject": f"You left items in your cart, {row['customer_name']}! Complete your order with 10% OFF",
                    "headline": "Still Thinking About Your Favorite Frames?",
                    "body_html": f"<p>Hi {row['customer_name']},</p><p>Your cart items (<strong>{items_txt}</strong>) are still reserved for you. Complete your checkout today and use code <strong>WELCOME20</strong>!</p>",
                    "package_details": items_txt,
                    "price_label": f"Cart Total: ₹{int(float(row['cart_value'] or 0))}",
                    "cta_text": "Complete Checkout",
                    "cta_url": "/cart",
                },
                rule_key="abandoned_cart_recovery",
            )
            conn.execute("UPDATE abandoned_carts SET status='email_sent', recovery_sent_at=?, email=? WHERE id=?", (now_iso(), em, cid))
            log_audit(conn, admin_user["username"], "RECOVER_CART", "abandoned_cart", cid, f"Sent cart recovery email to {em}", client_ip)
            return send_json(200, {"ok": True})

        # Finance & Accounting + Expenses + ERP Excel/PDF Reports
        if clean_path == "api/admin/finance" and method == "GET":
            if not has_permission(admin_user, "finance.view") and not has_permission(admin_user, "analytics.view"):
                return send_json(403, {"ok": False, "error": "Permission denied: finance.view required"})
            with _CATALOG_LOCK:
                prods = load_catalog()
            return send_json(200, enterprise_erp.build_finance_dashboard(conn, prods, query_string))

        if clean_path == "api/admin/expenses" and method == "POST":
            if not has_permission(admin_user, "finance.manage") and not has_permission(admin_user, "settings.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: finance.manage required"})
            title = str(body.get("title") or "").strip()
            if not title:
                return send_json(400, {"ok": False, "error": "Expense title required"})
            cat = str(body.get("category") or "Operations").strip()
            amt = max(0.0, float(body.get("amount") or 0))
            gst = max(0.0, float(body.get("gst_amount") or 0))
            pmode = str(body.get("payment_mode") or "Bank Transfer").strip()
            vendor = str(body.get("vendor_name") or "").strip()
            edate = str(body.get("expense_date") or datetime.date.today().strftime("%Y-%m-%d")).strip()
            notes = str(body.get("notes") or "").strip()
            conn.execute("""
                INSERT INTO expenses (title, category, amount, gst_amount, payment_mode, vendor_name, expense_date, notes, created_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (title, cat, amt, gst, pmode, vendor, edate, notes, admin_user["username"], now_iso()))
            log_audit(conn, admin_user["username"], "ADD_EXPENSE", "expense", title, f"Recorded expense '{title}' ({cat}) ₹{amt}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/expenses" and method == "DELETE":
            conn.execute("DELETE FROM expenses WHERE id=?", (body.get("id"),))
            log_audit(conn, admin_user["username"], "DELETE_EXPENSE", "expense", body.get("id"), "Deleted expense entry", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/erp-reports" and method == "GET":
            with _CATALOG_LOCK:
                prods = load_catalog()
            raw_bytes, mime, fname = enterprise_erp.export_erp_report(conn, prods, query_string)
            log_audit(conn, admin_user["username"], "EXPORT_ERP_REPORT", "report", fname, f"Exported {fname}", client_ip)
            handler.send_response(200)
            handler.send_header("Content-Type", mime)
            if not mime.startswith("text/html"):
                handler.send_header("Content-Disposition", f'attachment; filename="{fname}"')
            handler.send_header("Content-Length", str(len(raw_bytes)))
            handler.send_header("Cache-Control", "no-store")
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(raw_bytes)
            return True

        # Shipping & Logistics
        if clean_path == "api/admin/shipping" and method == "GET":
            if not (has_permission(admin_user, "shipping.view") or has_permission(admin_user, "shipping.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: shipping.view required"})
            partners = [dict(r) for r in conn.execute("SELECT * FROM shipping_partners ORDER BY id ASC").fetchall()]
            shipments = [dict(r) for r in conn.execute("SELECT * FROM shipments ORDER BY id DESC LIMIT 200").fetchall()]
            return send_json(200, {"ok": True, "partners": partners, "shipments": shipments})

        if clean_path == "api/admin/shipping-partners" and method == "POST":
            name = str(body.get("name") or "").strip()
            if not name:
                return send_json(400, {"ok": False, "error": "Partner name required"})
            conn.execute("""
                INSERT INTO shipping_partners (name, service_type, api_mode, tracking_url_template, base_rate, avg_days, contact_phone, status, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?)
                ON CONFLICT(name) DO UPDATE SET service_type=excluded.service_type, base_rate=excluded.base_rate, avg_days=excluded.avg_days, contact_phone=excluded.contact_phone
            """, (name, str(body.get("service_type") or "Express"), str(body.get("api_mode") or "Integrated"), str(body.get("tracking_url_template") or ""), float(body.get("base_rate") or 65), str(body.get("avg_days") or "2-4 Days"), str(body.get("contact_phone") or ""), now_iso()))
            log_audit(conn, admin_user["username"], "SAVE_SHIPPING_PARTNER", "shipping_partner", name, f"Saved shipping partner {name}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/shipping-partners" and method == "DELETE":
            conn.execute("DELETE FROM shipping_partners WHERE id=?", (body.get("id"),))
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/shipments" and method == "POST":
            action = str(body.get("action") or "create").strip()
            ts_now = now_iso()
            if action == "update_status":
                sid = body.get("id")
                st = str(body.get("status") or "In Transit").strip()
                sh = conn.execute("SELECT * FROM shipments WHERE id=?", (sid,)).fetchone()
                if not sh:
                    return send_json(404, {"ok": False, "error": "Shipment not found"})
                disp_at = ts_now if st == "Dispatched" and not sh["dispatched_at"] else sh["dispatched_at"]
                deliv_at = ts_now if st in ("Delivered", "Returned to Warehouse") else sh["delivered_at"]
                conn.execute("UPDATE shipments SET status=?, dispatched_at=?, delivered_at=?, updated_at=? WHERE id=?", (st, disp_at, deliv_at, ts_now, sid))
                # Sync outbound status back to orders table
                if sh["order_id"] and sh["shipment_type"] == "outbound":
                    mapped = "Delivered" if st == "Delivered" else ("Shipped" if st in ("Dispatched", "In Transit", "Out for Delivery") else "Confirmed")
                    conn.execute("UPDATE orders SET status=? WHERE id=?", (mapped, sh["order_id"]))
                # Auto-restock when return shipment arrives at warehouse
                if sh["order_id"] and sh["shipment_type"] == "return" and st == "Returned to Warehouse" and sh["status"] != "Returned to Warehouse":
                    ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (sh["order_id"],)).fetchone()
                    if ord_row:
                        conn.execute("UPDATE orders SET status='Returned' WHERE id=?", (sh["order_id"],))
                        if str(ord_row["status"] or "").lower() not in ("cancelled", "canceled", "returned", "refunded"):
                            try:
                                o_items = json.loads(ord_row["items_json"] or "[]")
                            except Exception:
                                o_items = []
                            with _CATALOG_LOCK:
                                prods = load_catalog()
                                pmap = {str(p.get("id")): p for p in prods}
                                for it in o_items:
                                    ipid = str(it.get("id") or "")
                                    iqty = max(1, int(it.get("qty") or 1))
                                    if ipid in pmap:
                                        old_s = int(pmap[ipid].get("stock", 0))
                                        pmap[ipid]["stock"] = old_s + iqty
                                        enterprise_erp.record_stock_history(conn, ipid, pmap[ipid]["name"], pmap[ipid].get("sku", ""), "return_restock", iqty, old_s, old_s + iqty, reference_id=sh["tracking_id"], actor=admin_user["username"], notes="Restocked on warehouse return receipt")
                                save_catalog(prods)
                log_audit(conn, admin_user["username"], "UPDATE_SHIPMENT", "shipment", sh["tracking_id"], f"Shipment {sh['tracking_id']} -> {st}", client_ip)
                return send_json(200, {"ok": True})

            oid = body.get("order_id")
            ord_row = conn.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone() if oid else None
            ord_no = str(body.get("order_number") or (ord_row["order_number"] if ord_row else "")).strip()
            if not ord_no:
                return send_json(400, {"ok": False, "error": "Select an order to create shipment"})
            stype = str(body.get("shipment_type") or "outbound").strip().lower()
            partner = str(body.get("partner_name") or "Delhivery Express").strip()
            prefix = "RET" if stype == "return" else "AWB"
            trk = str(body.get("tracking_id") or f"{prefix}{int(time.time()) % 100000000}").strip().upper()
            init_st = "Return Requested" if stype == "return" else "Dispatched"
            cost = float(body.get("shipping_cost") or 65.0)
            conn.execute("""
                INSERT INTO shipments (tracking_id, order_id, order_number, customer_name, phone, destination_address, city, pincode, partner_name, shipment_type, status, shipping_cost, dispatched_at, notes, updated_at, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                trk, ord_row["id"] if ord_row else None, ord_no,
                str(body.get("customer_name") or (ord_row["customer_name"] if ord_row else "Customer")),
                str(body.get("phone") or (ord_row["phone"] if ord_row else "")),
                str(body.get("destination_address") or (ord_row["address"] if ord_row else "")),
                str(body.get("city") or (ord_row["city"] if ord_row else "")),
                str(body.get("pincode") or (ord_row["pincode"] if ord_row else "")),
                partner, stype, init_st, cost, ts_now if stype == "outbound" else None, str(body.get("notes") or ""), ts_now, ts_now
            ))
            if ord_row and stype == "outbound":
                conn.execute("UPDATE orders SET status='Shipped', tracking_id=?, shipping_partner=? WHERE id=?", (trk, partner, ord_row["id"]))
            log_audit(conn, admin_user["username"], "CREATE_SHIPMENT", "shipment", trk, f"Created {stype} shipment {trk} via {partner} for {ord_no}", client_ip)
            return send_json(200, {"ok": True, "tracking_id": trk})

        # Customer Support Center (Tickets + Live Chat + Refund Queue)
        if clean_path == "api/admin/support" and method == "GET":
            tickets = [dict(r) for r in conn.execute("SELECT * FROM support_tickets ORDER BY id DESC LIMIT 150").fetchall()]
            all_msgs = [dict(r) for r in conn.execute("SELECT * FROM support_messages ORDER BY id ASC").fetchall()]
            msg_map = {}
            for m in all_msgs:
                msg_map.setdefault(m["ticket_id"], []).append(m)
            for t in tickets:
                t["messages"] = msg_map.get(t["id"], [])
            chat_rows = [dict(r) for r in conn.execute("SELECT * FROM live_chat_messages ORDER BY id ASC LIMIT 300").fetchall()]
            chat_sessions = {}
            for cr in chat_rows:
                s = chat_sessions.setdefault(cr["session_id"], {
                    "session_id": cr["session_id"],
                    "customer_name": cr["customer_name"],
                    "email": cr["email"],
                    "unread": 0,
                    "last_message": "",
                    "last_at": cr["created_at"],
                    "messages": [],
                })
                if cr["customer_name"] and cr["customer_name"] != "Website Visitor":
                    s["customer_name"] = cr["customer_name"]
                if cr["email"]:
                    s["email"] = cr["email"]
                if cr["sender_role"] == "customer" and not cr["is_read"]:
                    s["unread"] += 1
                s["last_message"] = cr["message"]
                s["last_at"] = cr["created_at"]
                s["messages"].append(cr)
            chats_list = sorted(chat_sessions.values(), key=lambda x: x["last_at"], reverse=True)
            refunds = [dict(r) for r in conn.execute("SELECT * FROM refund_requests ORDER BY id DESC LIMIT 100").fetchall()]
            return send_json(200, {"ok": True, "tickets": tickets, "live_chats": chats_list, "refunds": refunds})

        if clean_path == "api/admin/support-tickets" and method == "POST":
            action = str(body.get("action") or "reply").strip()
            ts_now = now_iso()
            if action == "create":
                tno = f"TKT-{int(time.time()) % 1000000}"
                cname = str(body.get("customer_name") or "Customer").strip()
                subj = str(body.get("subject") or "Support Case").strip()
                desc = str(body.get("description") or "").strip()
                cur = conn.execute("""
                    INSERT INTO support_tickets (ticket_no, customer_name, email, phone, order_number, category, priority, subject, description, status, assigned_to, updated_at, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', ?, ?, ?)
                """, (tno, cname, str(body.get("email") or ""), str(body.get("phone") or ""), str(body.get("order_number") or ""), str(body.get("category") or "Complaint"), str(body.get("priority") or "medium"), subj, desc, admin_user["username"], ts_now, ts_now))
                conn.execute("INSERT INTO support_messages (ticket_id, sender_role, sender_name, message, created_at) VALUES (?, 'customer', ?, ?, ?)", (cur.lastrowid, cname, desc or subj, ts_now))
                log_audit(conn, admin_user["username"], "CREATE_TICKET", "support_ticket", tno, f"Logged ticket {tno}: {subj}", client_ip)
                return send_json(200, {"ok": True, "ticket_no": tno})

            tid = body.get("id")
            if action == "status":
                st = str(body.get("status") or "in_progress").strip()
                prio = str(body.get("priority") or "").strip()
                if prio:
                    conn.execute("UPDATE support_tickets SET status=?, priority=?, updated_at=? WHERE id=?", (st, prio, ts_now, tid))
                else:
                    conn.execute("UPDATE support_tickets SET status=?, updated_at=? WHERE id=?", (st, ts_now, tid))
                log_audit(conn, admin_user["username"], "UPDATE_TICKET", "support_ticket", tid, f"Ticket #{tid} -> {st}", client_ip)
                return send_json(200, {"ok": True})

            reply_msg = str(body.get("message") or "").strip()
            if tid and reply_msg:
                conn.execute("INSERT INTO support_messages (ticket_id, sender_role, sender_name, message, created_at) VALUES (?, 'admin', ?, ?, ?)", (tid, admin_user["full_name"] or admin_user["username"], reply_msg, ts_now))
                conn.execute("UPDATE support_tickets SET status=CASE WHEN status='open' THEN 'in_progress' ELSE status END, updated_at=? WHERE id=?", (ts_now, tid))
                trow = conn.execute("SELECT ticket_no, customer_name, email FROM support_tickets WHERE id=?", (tid,)).fetchone()
                if trow and trow["email"] and "@" in trow["email"]:
                    email_marketing.trigger_automation_rule(
                        conn,
                        "support_communication",
                        trow["customer_name"] or "Customer",
                        trow["email"],
                        variables={
                            "customer_name": trow["customer_name"] or "Customer",
                            "reference_id": trow["ticket_no"],
                            "details_summary": reply_msg,
                        },
                    )
                log_audit(conn, admin_user["username"], "REPLY_TICKET", "support_ticket", tid, f"Replied to ticket #{tid}", client_ip)
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/live-chat" and method == "POST":
            sess = str(body.get("session_id") or "").strip()
            msg = str(body.get("message") or "").strip()
            if not sess or not msg:
                return send_json(400, {"ok": False, "error": "Session and reply message required"})
            conn.execute("UPDATE live_chat_messages SET is_read=1 WHERE session_id=? AND sender_role='customer'", (sess,))
            conn.execute("""
                INSERT INTO live_chat_messages (session_id, customer_name, sender_role, message, is_read, created_at)
                VALUES (?, ?, 'admin', ?, 1, ?)
            """, (sess, admin_user["full_name"] or admin_user["username"], msg, now_iso()))
            conn.commit()
            return send_json(200, {"ok": True})

        # Advanced Business Analytics
        if clean_path == "api/admin/business-analytics" and method == "GET":
            with _CATALOG_LOCK:
                prods = load_catalog()
            return send_json(200, enterprise_erp.build_advanced_business_analytics(conn, prods, query_string))

        # ======================================================================
        # 13. AI-POWERED LIVE CHATBOT & SMART SUPPORT AUTOMATION ADMIN APIS
        # ======================================================================
        if clean_path == "api/admin/ai-kb" and method == "GET":
            entries = [dict(r) for r in conn.execute("SELECT * FROM ai_knowledge_base ORDER BY id DESC").fetchall()]
            docs = [dict(r) for r in conn.execute("SELECT * FROM ai_uploaded_docs ORDER BY id DESC LIMIT 60").fetchall()]
            with _CATALOG_LOCK:
                prods = load_catalog()
            in_stock_count = sum(1 for p in prods if int(p.get("stock") or 0) > 0)
            out_stock_count = sum(1 for p in prods if int(p.get("stock") or 0) <= 0)
            return send_json(200, {
                "ok": True,
                "categories": ai_chatbot.KB_CATEGORIES,
                "entries": entries,
                "uploaded_docs": docs,
                "live_catalog_sync": {
                    "connected": True,
                    "total_products": len(prods),
                    "in_stock": in_stock_count,
                    "out_of_stock": out_stock_count,
                    "last_checked": now_iso(),
                    "sample_products": [ai_chatbot._format_product_card(p) for p in prods[:12]],
                },
            })

        if clean_path == "api/admin/ai-kb" and method == "POST":
            if not has_permission(admin_user, "ai.manage") and not has_permission(admin_user, "support.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: ai.manage required"})
            eid = body.get("id")
            cat = str(body.get("category") or "FAQs").strip()
            title = str(body.get("title") or "").strip()
            content = str(body.get("content") or "").strip()
            keywords = str(body.get("keywords") or "").strip()
            lang = str(body.get("language") or "en").strip()
            is_active = 1 if body.get("is_active", True) else 0
            if not title or not content:
                return send_json(400, {"ok": False, "error": "Title and content are required"})
            ts_now = now_iso()
            if eid:
                conn.execute("""
                    UPDATE ai_knowledge_base
                    SET category=?, title=?, content=?, keywords=?, language=?, is_active=?, updated_by=?, updated_at=?
                    WHERE id=?
                """, (cat, title, content, keywords, lang, is_active, admin_user["username"], ts_now, eid))
                log_audit(conn, admin_user["username"], "UPDATE_AI_KB", "ai_kb", eid, f"Updated KB entry #{eid}: {title}", client_ip)
            else:
                cur = conn.execute("""
                    INSERT INTO ai_knowledge_base (category, title, content, keywords, source_type, language, is_active, updated_by, updated_at, created_at)
                    VALUES (?, ?, ?, ?, 'manual', ?, ?, ?, ?, ?)
                """, (cat, title, content, keywords, lang, is_active, admin_user["username"], ts_now, ts_now))
                log_audit(conn, admin_user["username"], "CREATE_AI_KB", "ai_kb", cur.lastrowid, f"Added KB entry: {title} ({cat})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/ai-kb" and method == "DELETE":
            if not has_permission(admin_user, "ai.manage") and not has_permission(admin_user, "support.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: ai.manage required"})
            eid = body.get("id")
            conn.execute("DELETE FROM ai_knowledge_base WHERE id=?", (eid,))
            log_audit(conn, admin_user["username"], "DELETE_AI_KB", "ai_kb", eid, f"Deleted KB entry #{eid}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/ai-kb/upload" and method == "POST":
            if not has_permission(admin_user, "ai.manage") and not has_permission(admin_user, "support.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: ai.manage required"})
            fname = str(body.get("filename") or "document.txt").strip()
            b64 = str(body.get("data_base64") or "").strip()
            cat = str(body.get("category") or "Uploaded Document").strip()
            lang = str(body.get("language") or "en").strip()
            if not b64:
                return send_json(400, {"ok": False, "error": "No file data received"})
            if "," in b64 and b64.startswith("data:"):
                b64 = b64.split(",", 1)[1]
            try:
                raw_bytes = base64.b64decode(b64)
            except Exception as e:
                return send_json(400, {"ok": False, "error": f"Invalid base64 payload: {e}"})
            res = ai_chatbot.parse_and_index_document(conn, fname, raw_bytes, category=cat, language=lang, actor=admin_user["username"])
            if not res.get("ok"):
                return send_json(400, res)
            log_audit(conn, admin_user["username"], "UPLOAD_AI_DOC", "ai_doc", fname, f"Uploaded & indexed {fname} ({res['extracted_chunks']} chunks)", client_ip)
            return send_json(200, res)

        if clean_path == "api/admin/ai-conversations" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            status_filter = (qs.get("status") or ["all"])[0].strip()
            sessions = [dict(r) for r in conn.execute("SELECT * FROM ai_chat_sessions ORDER BY last_active_at DESC LIMIT 120").fetchall()]
            if status_filter and status_filter != "all":
                sessions = [s for s in sessions if s["status"] == status_filter]
            sess_ids = [s["session_id"] for s in sessions]
            msg_map = {}
            if sess_ids:
                all_m = conn.execute("SELECT * FROM ai_chat_messages ORDER BY id ASC LIMIT 2000").fetchall()
                for m in all_m:
                    md = dict(m)
                    try:
                        md["products"] = json.loads(md.get("products_json") or "[]")
                    except Exception:
                        md["products"] = []
                    msg_map.setdefault(md["session_id"], []).append(md)
            active_cutoff = (datetime.datetime.now() - datetime.timedelta(minutes=30)).strftime("%Y-%m-%d %H:%M:%S")
            for s in sessions:
                s["messages"] = msg_map.get(s["session_id"], [])
                s["unread"] = sum(1 for m in s["messages"] if m["sender_role"] == "customer" and not m.get("is_read"))
                s["is_live"] = s["status"] in ("ai_active", "human_escalated", "human_takeover") and str(s.get("last_active_at") or "") >= active_cutoff
            staff = [dict(r) for r in conn.execute("SELECT username, full_name, role FROM admins WHERE status='active'").fetchall()]
            return send_json(200, {
                "ok": True,
                "sessions": sessions,
                "active_count": sum(1 for s in sessions if s["is_live"]),
                "escalated_count": sum(1 for s in sessions if s["status"] in ("human_escalated", "human_takeover")),
                "staff": staff,
            })

        if clean_path == "api/admin/ai-conversations/action" and method == "POST":
            if not has_permission(admin_user, "ai.manage") and not has_permission(admin_user, "support.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            sess = str(body.get("session_id") or "").strip()
            action = str(body.get("action") or "").strip()
            if not sess or not action:
                return send_json(400, {"ok": False, "error": "session_id and action are required"})
            ts_now = now_iso()
            agent_name = admin_user["full_name"] or admin_user["username"]

            if action == "takeover":
                conn.execute("UPDATE ai_chat_sessions SET status='human_takeover', assigned_agent=?, last_active_at=? WHERE session_id=?", (admin_user["username"], ts_now, sess))
                conn.execute("UPDATE ai_chat_messages SET is_read=1 WHERE session_id=?", (sess,))
                conn.execute("""
                    INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                    VALUES (?, 'system', 'Support Desk', ?, 'human_takeover', 1.0, 1, ?)
                """, (sess, f"Human support specialist {agent_name} has joined this conversation.", ts_now))
                log_audit(conn, admin_user["username"], "AI_CHAT_TAKEOVER", "ai_chat", sess, f"Took over conversation {sess}", client_ip)

            elif action == "hand_back_ai":
                conn.execute("UPDATE ai_chat_sessions SET status='ai_active', last_active_at=? WHERE session_id=?", (ts_now, sess))
                conn.execute("""
                    INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                    VALUES (?, 'system', 'Support Desk', 'Conversation handed back to AR Vision AI Assistant.', 'hand_back_ai', 1.0, 1, ?)
                """, (sess, ts_now))
                log_audit(conn, admin_user["username"], "AI_CHAT_HANDBACK", "ai_chat", sess, f"Handed {sess} back to AI", client_ip)

            elif action == "transfer":
                target_rep = str(body.get("assigned_agent") or "").strip() or admin_user["username"]
                conn.execute("UPDATE ai_chat_sessions SET status='human_takeover', assigned_agent=?, last_active_at=? WHERE session_id=?", (target_rep, ts_now, sess))
                conn.execute("""
                    INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                    VALUES (?, 'system', 'Support Desk', ?, 'transfer_rep', 1.0, 1, ?)
                """, (sess, f"Conversation transferred to support representative @{target_rep}.", ts_now))
                log_audit(conn, admin_user["username"], "AI_CHAT_TRANSFER", "ai_chat", sess, f"Transferred {sess} to {target_rep}", client_ip)

            elif action == "resolve":
                conn.execute("UPDATE ai_chat_sessions SET status='resolved', last_active_at=? WHERE session_id=?", (ts_now, sess))
                conn.execute("UPDATE ai_chat_messages SET is_read=1 WHERE session_id=?", (sess,))
                conn.execute("""
                    INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                    VALUES (?, 'system', 'Support Desk', 'This support conversation has been marked as resolved. Feel free to rate your experience or ask another question anytime!', 'resolved', 1.0, 1, ?)
                """, (sess, ts_now))
                log_audit(conn, admin_user["username"], "AI_CHAT_RESOLVE", "ai_chat", sess, f"Marked {sess} resolved", client_ip)

            elif action == "reply":
                reply_txt = str(body.get("message") or "").strip()
                if not reply_txt:
                    return send_json(400, {"ok": False, "error": "Reply message required"})
                conn.execute("UPDATE ai_chat_sessions SET status='human_takeover', assigned_agent=COALESCE(NULLIF(assigned_agent,''), ?), total_messages=total_messages+1, last_message=?, last_active_at=? WHERE session_id=?", (admin_user["username"], reply_txt[:240], ts_now, sess))
                conn.execute("UPDATE ai_chat_messages SET is_read=1 WHERE session_id=? AND sender_role='customer'", (sess,))
                conn.execute("""
                    INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
                    VALUES (?, 'admin', ?, ?, 'human_reply', 1.0, 1, ?)
                """, (sess, agent_name, reply_txt, ts_now))
                # Mirror to live_chat_messages for compatibility
                conn.execute("""
                    INSERT INTO live_chat_messages (session_id, customer_name, sender_role, message, is_read, created_at)
                    VALUES (?, ?, 'admin', ?, 1, ?)
                """, (sess, agent_name, reply_txt, ts_now))
                log_audit(conn, admin_user["username"], "AI_CHAT_HUMAN_REPLY", "ai_chat", sess, f"Sent human reply in {sess}", client_ip)

            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/ai-training" and method == "GET":
            unanswered = [dict(r) for r in conn.execute("SELECT * FROM ai_unanswered_questions ORDER BY CASE WHEN status='pending' THEN 0 ELSE 1 END, id DESC LIMIT 120").fetchall()]
            recent_ai = [dict(r) for r in conn.execute("""
                SELECT m.id, m.session_id, m.message AS ai_answer, m.intent, m.confidence, m.created_at,
                       (SELECT cm.message FROM ai_chat_messages cm WHERE cm.session_id=m.session_id AND cm.sender_role='customer' AND cm.id < m.id ORDER BY cm.id DESC LIMIT 1) AS customer_question
                FROM ai_chat_messages m
                WHERE m.sender_role='ai'
                ORDER BY m.id DESC LIMIT 40
            """).fetchall()]
            return send_json(200, {"ok": True, "unanswered": unanswered, "recent_ai_replies": recent_ai})

        if clean_path == "api/admin/ai-training/approve" and method == "POST":
            if not has_permission(admin_user, "ai.manage") and not has_permission(admin_user, "support.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            action = str(body.get("action") or "approve").strip()
            qid = body.get("id")
            ts_now = now_iso()
            if action == "dismiss" and qid:
                conn.execute("UPDATE ai_unanswered_questions SET status='dismissed', resolved_by=?, resolved_at=? WHERE id=?", (admin_user["username"], ts_now, qid))
                conn.commit()
                return send_json(200, {"ok": True})

            question = str(body.get("question") or "").strip()
            answer = str(body.get("approved_answer") or "").strip()
            category = str(body.get("category") or "Approved Answer").strip()
            keywords = str(body.get("keywords") or "").strip()
            if not question or not answer:
                return send_json(400, {"ok": False, "error": "Question and approved answer are required"})
            if not keywords:
                keywords = ",".join(ai_chatbot._tokenize(question)[:12])
            conn.execute("""
                INSERT INTO ai_knowledge_base (category, title, content, keywords, source_type, language, is_active, updated_by, updated_at, created_at)
                VALUES (?, ?, ?, ?, 'approved_answer', 'en', 1, ?, ?, ?)
            """, (category, question[:120], answer, keywords, admin_user["username"], ts_now, ts_now))
            if qid:
                conn.execute("""
                    UPDATE ai_unanswered_questions
                    SET status='approved', approved_answer=?, approved_category=?, resolved_by=?, resolved_at=?
                    WHERE id=?
                """, (answer, category, admin_user["username"], ts_now, qid))
            log_audit(conn, admin_user["username"], "APPROVE_AI_TRAINING", "ai_kb", qid or "manual", f"Approved training answer for: {question[:70]}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/ai-training/test" and method == "POST":
            test_msg = str(body.get("message") or "").strip()
            test_lang = str(body.get("language") or "auto").strip()
            if not test_msg:
                return send_json(400, {"ok": False, "error": "Enter a test question"})
            with _CATALOG_LOCK:
                live_prods = load_catalog()
            res = ai_chatbot.generate_ai_reply(
                conn,
                live_prods,
                test_msg,
                session_id="admin-sandbox",
                customer_id=body.get("customer_id"),
                customer_name="Admin Tester",
                requested_lang=test_lang,
                dry_run=True,
            )
            return send_json(200, {"ok": True, "result": res})

        if clean_path == "api/admin/ai-analytics" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            period = (qs.get("period") or ["monthly"])[0].strip().lower()
            return send_json(200, ai_chatbot.build_ai_analytics(conn, period=period))

        if clean_path == "api/admin/ai-settings" and method == "GET":
            return send_json(200, {"ok": True, "settings": ai_chatbot.get_ai_settings(conn, include_secret=False)})

        if clean_path == "api/admin/ai-settings" and method == "POST":
            if not has_permission(admin_user, "ai.manage") and not has_permission(admin_user, "settings.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: ai.manage required"})
            saved = ai_chatbot.save_ai_settings(conn, body, actor=admin_user["username"])
            if body.get("prune_old_now"):
                days = int(saved.get("retention_days") or 90)
                cutoff = (datetime.date.today() - datetime.timedelta(days=days)).strftime("%Y-%m-%d 00:00:00")
                conn.execute("DELETE FROM ai_chat_messages WHERE created_at < ?", (cutoff,))
                conn.execute("DELETE FROM ai_chat_sessions WHERE last_active_at < ?", (cutoff,))
                conn.commit()
            log_audit(conn, admin_user["username"], "UPDATE_AI_SETTINGS", "ai_settings", "1", f"Updated AI Chatbot settings (enabled={saved.get('enabled')}, lang={saved.get('default_language')})", client_ip)
            return send_json(200, {"ok": True, "settings": saved})

        # ======================================================================
        # 14. ENTERPRISE SUITE (MODULES 21-25 & EXISTING ERP ENHANCEMENTS)
        # ======================================================================
        # Inventory Valuation (Opening / Reserved / Sold / Cost & Retail Value)
        if clean_path == "api/admin/inventory-valuation" and method == "GET":
            with _CATALOG_LOCK:
                prods = load_catalog()
            return send_json(200, {"ok": True, **enterprise_suite.build_inventory_valuation(conn, prods)})

        # Printable Shipping Label (Module 17)
        if clean_path == "api/admin/shipping-label" and method == "GET":
            qs = urllib.parse.parse_qs(query_string or "")
            sid = (qs.get("id") or [""])[0].strip()
            srow = conn.execute("SELECT * FROM shipments WHERE id=?", (sid,)).fetchone()
            if not srow:
                return send_json(404, {"ok": False, "error": "Shipment not found"})
            html_bytes = enterprise_suite.generate_shipping_label_html(dict(srow)).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(html_bytes)))
            handler.send_header("Cache-Control", "no-store")
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(html_bytes)
            return True

        # Shipment ETA & Customer Shipping Notification
        if clean_path == "api/admin/shipments/notify" and method == "POST":
            sid = body.get("id")
            eta = str(body.get("estimated_delivery") or "").strip()
            ts_now = now_iso()
            if sid:
                if eta:
                    conn.execute("UPDATE shipments SET estimated_delivery=?, notification_sent_at=?, updated_at=? WHERE id=?", (eta, ts_now, ts_now, sid))
                else:
                    conn.execute("UPDATE shipments SET notification_sent_at=?, updated_at=? WHERE id=?", (ts_now, ts_now, sid))
                srow = conn.execute("SELECT tracking_id, customer_name, status FROM shipments WHERE id=?", (sid,)).fetchone()
                if srow:
                    log_audit(conn, admin_user["username"], "SHIPPING_NOTIFY", "shipment", sid, f"Dispatched shipping notification for {srow['tracking_id']} ({srow['status']})", client_ip)
                conn.commit()
            return send_json(200, {"ok": True})

        # Appointment Staff Assignment & Reminder Dispatch
        if clean_path == "api/admin/appointments/enhance" and method == "POST":
            aid = body.get("id")
            staff = str(body.get("assigned_staff") or "").strip()
            send_rem = bool(body.get("send_reminder"))
            ts_now = now_iso()
            if aid:
                if staff:
                    conn.execute("UPDATE appointments SET assigned_staff=? WHERE id=?", (staff, aid))
                if send_rem:
                    conn.execute("UPDATE appointments SET reminder_sent_at=? WHERE id=?", (ts_now, aid))
                log_audit(conn, admin_user["username"], "APPOINTMENT_ENHANCE", "appointment", aid, f"Updated booking #{aid} (staff={staff}, reminder={send_rem})", client_ip)
                conn.commit()
            return send_json(200, {"ok": True})

        # Module 21: AI Business Intelligence & Natural-Language Queries
        if clean_path == "api/admin/ai-bi" and method == "GET":
            with _CATALOG_LOCK:
                prods = load_catalog()
            return send_json(200, enterprise_suite.build_ai_business_intelligence(conn, prods))

        if clean_path == "api/admin/ai-bi/query" and method == "POST":
            q = str(body.get("query") or "").strip()
            if not q:
                return send_json(400, {"ok": False, "error": "Enter a business question"})
            with _CATALOG_LOCK:
                prods = load_catalog()
            return send_json(200, enterprise_suite.answer_natural_language_bi_query(conn, prods, q))

        # Module 22: Centralized Automation Center
        if clean_path == "api/admin/automations" and method == "GET":
            wfs = [dict(r) for r in conn.execute("SELECT * FROM automation_workflows ORDER BY id ASC").fetchall()]
            logs = [dict(r) for r in conn.execute("SELECT * FROM automation_logs ORDER BY id DESC LIMIT 60").fetchall()]
            return send_json(200, {"ok": True, "workflows": wfs, "logs": logs})

        if clean_path == "api/admin/automations" and method == "POST":
            if not has_permission(admin_user, "settings.manage") and not has_permission(admin_user, "ai.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            wid = body.get("id")
            action = str(body.get("action") or "save").strip()
            ts_now = now_iso()
            if action == "toggle" and wid:
                en = 1 if body.get("is_enabled") else 0
                conn.execute("UPDATE automation_workflows SET is_enabled=?, updated_by=?, updated_at=? WHERE id=?", (en, admin_user["username"], ts_now, wid))
                log_audit(conn, admin_user["username"], "TOGGLE_AUTOMATION", "automation", wid, f"Set automation #{wid} enabled={en}", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})
            name = str(body.get("name") or "").strip()
            trig = str(body.get("trigger_event") or "manual_schedule").strip()
            ch = str(body.get("channel") or "email").strip()
            sched = str(body.get("schedule_label") or "Daily").strip()
            desc = str(body.get("description") or "").strip()
            en = 1 if body.get("is_enabled", True) else 0
            if not name:
                return send_json(400, {"ok": False, "error": "Workflow name required"})
            if wid:
                conn.execute("""
                    UPDATE automation_workflows SET name=?, trigger_event=?, channel=?, schedule_label=?, description=?, is_enabled=?, updated_by=?, updated_at=? WHERE id=?
                """, (name, trig, ch, sched, desc, en, admin_user["username"], ts_now, wid))
                log_audit(conn, admin_user["username"], "UPDATE_AUTOMATION", "automation", wid, f"Updated automation: {name}", client_ip)
            else:
                wkey = re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_") + "_" + str(int(time.time()) % 10000)
                cur = conn.execute("""
                    INSERT INTO automation_workflows (workflow_key, name, trigger_event, channel, is_enabled, schedule_label, description, updated_by, updated_at, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (wkey, name, trig, ch, en, sched, desc, admin_user["username"], ts_now, ts_now))
                log_audit(conn, admin_user["username"], "CREATE_AUTOMATION", "automation", cur.lastrowid, f"Created automation: {name}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/automations/run" and method == "POST":
            wid = body.get("id") or body.get("workflow_key")
            with _CATALOG_LOCK:
                prods = load_catalog()
            res = enterprise_suite.run_automation_workflow(conn, prods, wid, actor=admin_user["username"], trigger_source="manual")
            if not res.get("ok"):
                return send_json(400, res)
            log_audit(conn, admin_user["username"], "RUN_AUTOMATION", "automation", wid, res.get("summary", ""), client_ip)
            return send_json(200, res)

        if clean_path == "api/admin/automations" and method == "DELETE":
            wid = body.get("id")
            conn.execute("DELETE FROM automation_workflows WHERE id=?", (wid,))
            log_audit(conn, admin_user["username"], "DELETE_AUTOMATION", "automation", wid, f"Deleted automation #{wid}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        # Module 23: Loyalty & Rewards Program
        if clean_path == "api/admin/loyalty" and method == "GET":
            return send_json(200, enterprise_suite.build_loyalty_dashboard(conn))

        if clean_path == "api/admin/loyalty" and method == "POST":
            action = str(body.get("action") or "save_reward").strip()
            ts_now = now_iso()

            if action == "adjust_points":
                acc_id = body.get("account_id")
                delta = int(body.get("points") or 0)
                desc = str(body.get("description") or "Admin points adjustment").strip()
                acc = conn.execute("SELECT * FROM loyalty_accounts WHERE id=?", (acc_id,)).fetchone()
                if not acc or delta == 0:
                    return send_json(400, {"ok": False, "error": "Valid loyalty account and non-zero points required"})
                new_bal = max(0, int(acc["points_balance"] or 0) + delta)
                new_life = int(acc["lifetime_points"] or 0) + (delta if delta > 0 else 0)
                new_tier = enterprise_suite.compute_loyalty_tier(new_life)
                conn.execute("UPDATE loyalty_accounts SET points_balance=?, lifetime_points=?, tier=?, updated_at=? WHERE id=?", (new_bal, new_life, new_tier, ts_now, acc_id))
                conn.execute("""
                    INSERT INTO loyalty_transactions (account_id, customer_id, customer_name, tx_type, points, balance_after, reference_id, description, actor, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, 'ADMIN', ?, ?, ?)
                """, (acc_id, acc["customer_id"], acc["customer_name"], "bonus" if delta > 0 else "deduct", delta, new_bal, desc, admin_user["username"], ts_now))
                log_audit(conn, admin_user["username"], "LOYALTY_ADJUST", "loyalty", acc_id, f"Adjusted {delta} pts for {acc['customer_name']}", client_ip)
                conn.commit()
                return send_json(200, {"ok": True, "new_balance": new_bal, "tier": new_tier})

            if action == "redeem_reward":
                acc_id = body.get("account_id")
                rew_id = body.get("reward_id")
                acc = conn.execute("SELECT * FROM loyalty_accounts WHERE id=?", (acc_id,)).fetchone()
                rew = conn.execute("SELECT * FROM loyalty_rewards WHERE id=?", (rew_id,)).fetchone()
                if not acc or not rew:
                    return send_json(400, {"ok": False, "error": "Select both a member account and a reward"})
                cost = int(rew["points_cost"] or 0)
                if int(acc["points_balance"] or 0) < cost:
                    return send_json(400, {"ok": False, "error": f"Insufficient points: member has {acc['points_balance']} pts, reward requires {cost} pts"})
                new_bal = int(acc["points_balance"]) - cost
                conn.execute("UPDATE loyalty_accounts SET points_balance=?, updated_at=? WHERE id=?", (new_bal, ts_now, acc_id))
                conn.execute("UPDATE loyalty_rewards SET redemption_count = redemption_count + 1 WHERE id=?", (rew_id,))
                conn.execute("""
                    INSERT INTO loyalty_transactions (account_id, customer_id, customer_name, tx_type, points, balance_after, reference_id, description, actor, created_at)
                    VALUES (?, ?, ?, 'redeem', ?, ?, ?, ?, ?, ?)
                """, (acc_id, acc["customer_id"], acc["customer_name"], -cost, new_bal, f"RWD-{rew_id}", f"Redeemed: {rew['title']}", admin_user["username"], ts_now))
                log_audit(conn, admin_user["username"], "LOYALTY_REDEEM", "loyalty", acc_id, f"{acc['customer_name']} redeemed {rew['title']} (-{cost} pts)", client_ip)
                conn.commit()
                return send_json(200, {"ok": True, "new_balance": new_bal})

            if action == "record_referral":
                acc_id = body.get("referrer_account_id")
                ref_name = str(body.get("referred_name") or "").strip()
                ref_email = str(body.get("referred_email") or "").strip()
                bonus = max(50, int(body.get("bonus_points") or 200))
                acc = conn.execute("SELECT * FROM loyalty_accounts WHERE id=?", (acc_id,)).fetchone()
                if not acc or not ref_name:
                    return send_json(400, {"ok": False, "error": "Referrer account and referred customer name required"})
                new_bal = int(acc["points_balance"] or 0) + bonus
                new_life = int(acc["lifetime_points"] or 0) + bonus
                new_tier = enterprise_suite.compute_loyalty_tier(new_life)
                conn.execute("UPDATE loyalty_accounts SET points_balance=?, lifetime_points=?, tier=?, referrals_count=referrals_count+1, updated_at=? WHERE id=?", (new_bal, new_life, new_tier, ts_now, acc_id))
                conn.execute("""
                    INSERT INTO loyalty_referrals (referrer_account_id, referrer_name, referral_code, referred_name, referred_email, bonus_points, status, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, 'completed', ?)
                """, (acc_id, acc["customer_name"], acc["referral_code"], ref_name, ref_email, bonus, ts_now))
                conn.execute("""
                    INSERT INTO loyalty_transactions (account_id, customer_id, customer_name, tx_type, points, balance_after, reference_id, description, actor, created_at)
                    VALUES (?, ?, ?, 'referral_bonus', ?, ?, ?, ?, ?, ?)
                """, (acc_id, acc["customer_id"], acc["customer_name"], bonus, new_bal, acc["referral_code"], f"Referral bonus for referring {ref_name}", admin_user["username"], ts_now))
                log_audit(conn, admin_user["username"], "LOYALTY_REFERRAL", "loyalty", acc_id, f"Recorded referral by {acc['customer_name']} -> {ref_name} (+{bonus} pts)", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})

            if action == "enroll_member":
                cname = str(body.get("customer_name") or "").strip()
                em = str(body.get("email") or "").strip()
                ph = str(body.get("phone") or "").strip()
                init_pts = max(0, int(body.get("points") or 100))
                if not cname:
                    return send_json(400, {"ok": False, "error": "Member name required"})
                code = f"ARV-{re.sub(r'[^A-Z0-9]', '', cname.upper())[:4] or 'VIP'}{int(time.time()) % 1000:03d}"
                tier = enterprise_suite.compute_loyalty_tier(init_pts)
                cur = conn.execute("""
                    INSERT INTO loyalty_accounts (customer_name, email, phone, points_balance, lifetime_points, tier, referral_code, referrals_count, updated_at, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
                """, (cname, em, ph, init_pts, init_pts, tier, code, ts_now, ts_now))
                conn.execute("""
                    INSERT INTO loyalty_transactions (account_id, customer_name, tx_type, points, balance_after, reference_id, description, actor, created_at)
                    VALUES (?, ?, 'welcome_bonus', ?, ?, 'ENROLL', 'Manual Loyalty Program Enrollment', ?, ?)
                """, (cur.lastrowid, cname, init_pts, init_pts, admin_user["username"], ts_now))
                conn.commit()
                return send_json(200, {"ok": True, "referral_code": code})

            # Save Reward Catalog Item
            rid = body.get("id")
            title = str(body.get("title") or "").strip()
            desc = str(body.get("description") or "").strip()
            cost = max(10, int(body.get("points_cost") or 250))
            rtype = str(body.get("reward_type") or "discount").strip()
            rval = float(body.get("reward_value") or 0)
            mtier = str(body.get("min_tier") or "Bronze").strip()
            if not title:
                return send_json(400, {"ok": False, "error": "Reward title required"})
            if rid:
                conn.execute("UPDATE loyalty_rewards SET title=?, description=?, points_cost=?, reward_type=?, reward_value=?, min_tier=? WHERE id=?", (title, desc, cost, rtype, rval, mtier, rid))
            else:
                conn.execute("INSERT INTO loyalty_rewards (title, description, points_cost, reward_type, reward_value, min_tier, is_active, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)", (title, desc, cost, rtype, rval, mtier, ts_now))
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/loyalty" and method == "DELETE":
            rid = body.get("id")
            conn.execute("DELETE FROM loyalty_rewards WHERE id=?", (rid,))
            conn.commit()
            return send_json(200, {"ok": True})

        # Module 25: Backup & Data Recovery Center
        if clean_path == "api/admin/backups" and method == "GET":
            return send_json(200, enterprise_suite.build_backup_and_health_dashboard(conn))

        if clean_path == "api/admin/backups" and method == "POST":
            if not has_permission(admin_user, "settings.manage") and not has_permission(admin_user, "users.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied: Super Admin required for backup & recovery"})
            action = str(body.get("action") or "create").strip()
            if action == "create":
                btype = str(body.get("backup_type") or "manual").strip()
                notes = str(body.get("notes") or "").strip()
                res = enterprise_suite.create_verified_backup(conn, backup_type=btype, notes=notes, actor=admin_user["username"])
                log_audit(conn, admin_user["username"], "CREATE_BACKUP", "backup", res["filename"], f"Created verified {btype} backup {res['filename']} ({res['file_size']} bytes)", client_ip)
                return send_json(200, res)
            if action == "verify":
                fname = str(body.get("filename") or "").strip()
                res = enterprise_suite.verify_backup_file(conn, fname)
                if not res.get("ok"):
                    return send_json(400, res)
                log_audit(conn, admin_user["username"], "VERIFY_BACKUP", "backup", fname, f"Verified {fname}: integrity={res.get('sqlite_integrity')}, match={res.get('checksum_match')}", client_ip)
                return send_json(200, res)
            if action == "restore":
                fname = str(body.get("filename") or "").strip()
                res = enterprise_suite.restore_backup_file(conn, fname, actor=admin_user["username"])
                if not res.get("ok"):
                    return send_json(400, res)
                log_audit(conn, admin_user["username"], "RESTORE_BACKUP", "backup", fname, f"Restored database & catalog from {fname} (safety snapshot: {res.get('pre_restore_snapshot')})", client_ip)
                return send_json(200, res)
            if action == "save_settings":
                en = 1 if body.get("schedule_enabled", True) else 0
                freq = str(body.get("frequency") or "daily").strip()
                ret = max(1, int(body.get("retention_count") or 15))
                conn.execute("UPDATE backup_settings SET schedule_enabled=?, frequency=?, retention_count=?, updated_by=?, updated_at=? WHERE id=1", (en, freq, ret, admin_user["username"], now_iso()))
                log_audit(conn, admin_user["username"], "UPDATE_BACKUP_SETTINGS", "backup", "settings", f"Backup schedule enabled={en}, freq={freq}, keep={ret}", client_ip)
                conn.commit()
                return send_json(200, {"ok": True})
            return send_json(400, {"ok": False, "error": "Unknown backup action"})

        if clean_path == "api/admin/backups" and method == "DELETE":
            if not has_permission(admin_user, "settings.manage"):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            fname = os.path.basename(str(body.get("filename") or ""))
            if fname:
                fpath = os.path.join(enterprise_suite.BACKUP_DIR, fname)
                if os.path.isfile(fpath):
                    os.remove(fpath)
                conn.execute("DELETE FROM backup_records WHERE filename=?", (fname,))
                log_audit(conn, admin_user["username"], "DELETE_BACKUP", "backup", fname, f"Deleted backup {fname}", client_ip)
                conn.commit()
            return send_json(200, {"ok": True})

        # === PRIVACY & COOKIE MANAGEMENT (ADMIN) ===
        if clean_path == "api/admin/privacy/overview" and method == "GET":
            if not (has_permission(admin_user, "settings.manage") or has_permission(admin_user, "cms.edit") or has_permission(admin_user, "analytics.view")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            return send_json(200, {
                "ok": True,
                "banner": privacy_consent.get_banner_config(conn),
                "policies": privacy_consent.get_all_policies(conn),
                "inventory": privacy_consent.get_cookie_inventory(conn, active_only=False),
                "analytics": privacy_consent.get_consent_analytics(conn),
            })

        if clean_path == "api/admin/privacy/banner" and method == "POST":
            if not (has_permission(admin_user, "settings.manage") or has_permission(admin_user, "cms.edit")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            res = privacy_consent.save_banner_config(conn, body, actor=admin_user["username"])
            log_audit(conn, admin_user["username"], "UPDATE_COOKIE_BANNER", "privacy", "banner_config", f"Updated cookie banner (v{res['banner'].get('policy_version')})", client_ip)
            conn.commit()
            return send_json(200, res)

        if clean_path == "api/admin/privacy/policy" and method == "POST":
            if not (has_permission(admin_user, "settings.manage") or has_permission(admin_user, "cms.edit")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            res = privacy_consent.save_policy(conn, body, actor=admin_user["username"])
            if res.get("ok"):
                log_audit(conn, admin_user["username"], "UPDATE_PRIVACY_POLICY", "privacy", str(body.get("slug")), f"Policy {body.get('mode', 'draft')} v{body.get('version', '1.0')}", client_ip)
                conn.commit()
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/admin/privacy/inventory" and method == "POST":
            if not (has_permission(admin_user, "settings.manage") or has_permission(admin_user, "cms.edit")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            res = privacy_consent.save_inventory_item(conn, body)
            if res.get("ok"):
                log_audit(conn, admin_user["username"], "UPDATE_COOKIE_INVENTORY", "privacy", str(body.get("name") or body.get("id")), f"Action: {body.get('action', 'save')}", client_ip)
                conn.commit()
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/admin/privacy/records" and method == "GET":
            if not (has_permission(admin_user, "settings.manage") or has_permission(admin_user, "analytics.view")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            qs = urllib.parse.parse_qs(query_string or "")
            lim = (qs.get("limit") or ["100"])[0]
            off = (qs.get("offset") or ["0"])[0]
            return send_json(200, privacy_consent.get_consent_records(conn, lim, off))

        if clean_path == "api/admin/partner-enquiries" and method == "GET":
            rows = conn.execute("SELECT * FROM partner_enquiries ORDER BY id DESC LIMIT 200").fetchall()
            return send_json(200, {"ok": True, "enquiries": [dict(r) for r in rows]})

        # === OPTICAL CUSTOMIZATION & PRESCRIPTIONS (ADMIN) ===
        if clean_path == "api/admin/optical-config" and method == "GET":
            if not (has_permission(admin_user, "catalog.manage") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            return send_json(200, {"ok": True, "config": optical_customization.get_optical_config(conn), "products": load_catalog()})

        if clean_path == "api/admin/optical-config" and method == "POST":
            if not (has_permission(admin_user, "catalog.manage") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            mode = str(body.get("_mode") or "publish").strip().lower()
            cfg = optical_customization.save_optical_config(conn, body, actor=admin_user["username"], mode=mode)
            log_audit(conn, admin_user["username"], "UPDATE_OPTICAL_CONFIG", "optical", mode, f"Saved optical config ({mode})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "mode": mode, "config": cfg})

        if clean_path == "api/admin/optical-config/publish" and method == "POST":
            if not (has_permission(admin_user, "catalog.manage") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            cfg = optical_customization.publish_optical_draft(conn, actor=admin_user["username"])
            log_audit(conn, admin_user["username"], "PUBLISH_OPTICAL_CONFIG", "optical", "master", "Published optical customization draft", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "config": cfg})

        if clean_path == "api/admin/prescriptions" and method == "GET":
            if not (has_permission(admin_user, "customers.view") or has_permission(admin_user, "catalog.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            rows = conn.execute(
                "SELECT id, prescription_ref, customer_id, order_number, product_id, lens_type, entry_mode, manual_json, file_name, file_mime, status, review_notes, reviewed_by, reviewed_at, created_at FROM prescription_records ORDER BY id DESC LIMIT 150"
            ).fetchall()
            return send_json(200, {"ok": True, "prescriptions": [dict(r) for r in rows]})

        if clean_path == "api/admin/prescription-status" and method == "POST":
            if not (has_permission(admin_user, "customers.view") or has_permission(admin_user, "catalog.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            res = optical_customization.update_prescription_status(
                conn,
                str(body.get("prescription_ref") or "").strip(),
                body.get("status"),
                body.get("review_notes", ""),
                actor=admin_user["username"],
            )
            if res.get("ok"):
                log_audit(conn, admin_user["username"], "UPDATE_RX_STATUS", "prescription", str(body.get("prescription_ref")), f"Status -> {body.get('status')}", client_ip)
                conn.commit()
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/admin/prescription-file" and method == "GET":
            if not (has_permission(admin_user, "customers.view") or has_permission(admin_user, "catalog.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            qs = urllib.parse.parse_qs(query_string or "")
            ref = (qs.get("ref") or [""])[0].strip()
            r = conn.execute("SELECT file_name, file_path, file_mime FROM prescription_records WHERE prescription_ref=?", (ref,)).fetchone()
            if not r or not r["file_path"] or not os.path.isfile(r["file_path"]):
                return send_json(404, {"ok": False, "error": "Prescription file not found"})
            with open(r["file_path"], "rb") as f:
                data = f.read()
            handler.send_response(200)
            handler.send_header("Content-Type", r["file_mime"] or "application/octet-stream")
            handler.send_header("Content-Length", str(len(data)))
            handler.send_header("Content-Disposition", f'inline; filename="{r["file_name"]}"')
            handler.end_headers()
            if method != "HEAD":
                handler.wfile.write(data)
            return

        if clean_path == "api/admin/whatsapp/status" and method == "GET":
            if not (has_permission(admin_user, "notifications.view") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: notifications.view required"})
            cfg = whatsapp_automation.get_config(conn)
            k = cfg.get("api_key") or ""
            preview = (k[:10] + "..." + k[-4:]) if len(k) > 14 else ("***" if k else "")
            gw = {"status": "unknown", "phone": "", "name": "", "error": ""}
            try:
                req = urllib.request.Request(f"{cfg['api_url']}/api/sessions", headers={"X-API-Key": k}, method="GET")
                with urllib.request.urlopen(req, timeout=5) as resp:
                    sessions = json.loads(resp.read().decode("utf-8", "replace"))
                    if isinstance(sessions, list) and sessions:
                        match = next((s for s in sessions if s.get("id") == cfg["session_id"]), sessions[0])
                        gw = {
                            "status": match.get("status") or "unknown",
                            "phone": match.get("phone") or "",
                            "name": match.get("name") or "",
                            "error": match.get("lastError") or "",
                        }
            except Exception as ex:
                gw = {"status": "unreachable", "phone": "", "name": "", "error": str(ex)[:180]}
            logs = [dict(r) for r in conn.execute("SELECT id, phone, event_type, message, status, created_at FROM whatsapp_logs ORDER BY id DESC LIMIT 40").fetchall()]
            return send_json(200, {
                "ok": True,
                "config": {
                    "enabled": cfg["enabled"],
                    "api_url": cfg["api_url"],
                    "session_id": cfg["session_id"],
                    "api_key_preview": preview,
                },
                "gateway": gw,
                "logs": logs,
            })

        if clean_path == "api/admin/whatsapp/config" and method == "POST":
            if not (has_permission(admin_user, "notifications.settings") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: settings.manage required"})
            whatsapp_automation.ensure_tables(conn)
            ts = now_iso()
            updates = {
                "whatsapp_enabled": "1" if body.get("enabled", True) else "0",
                "whatsapp_api_url": str(body.get("api_url") or "").strip().rstrip("/"),
                "whatsapp_session_id": str(body.get("session_id") or "").strip(),
            }
            new_key = str(body.get("api_key") or "").strip()
            if new_key:
                updates["whatsapp_api_key"] = new_key
            for k, v in updates.items():
                if not v and k != "whatsapp_enabled":
                    continue
                conn.execute(
                    "INSERT INTO cms_settings (key, value_json, updated_by, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_by=excluded.updated_by, updated_at=excluded.updated_at",
                    (k, json.dumps(v), admin_user["username"], ts),
                )
            log_audit(conn, admin_user["username"], "UPDATE_WHATSAPP_CONFIG", "whatsapp", "config", f"Updated WhatsApp settings (enabled={updates['whatsapp_enabled']})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True})

        if clean_path == "api/admin/whatsapp/test" and method == "POST":
            if not (has_permission(admin_user, "notifications.create") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: notifications.create required"})
            t_phone = str(body.get("phone") or "").strip()
            t_msg = str(body.get("message") or "AR VISION Eye Care: Admin test message.").strip()
            res = whatsapp_automation.send_whatsapp_message(conn, t_phone, t_msg, event_type="admin_test", async_send=False)
            return send_json(200 if res.get("ok") else 400, res)

        if clean_path == "api/admin/whatsapp/toggle" and method == "POST":
            if not admin_rbac.is_super_admin(admin_user):
                return send_json(403, {"ok": False, "error": "Forbidden: Only the Main Administrator (Super Admin) can toggle WhatsApp CRM."})
            whatsapp_automation.ensure_tables(conn)
            cfg = whatsapp_automation.get_config(conn)
            if "enabled" in body:
                new_enabled = bool(body.get("enabled"))
            else:
                new_enabled = not bool(cfg.get("enabled"))
            val_str = "1" if new_enabled else "0"
            ts = now_iso()
            conn.execute(
                "INSERT INTO cms_settings (key, value_json, updated_by, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_by=excluded.updated_by, updated_at=excluded.updated_at",
                ("whatsapp_enabled", json.dumps(val_str), admin_user["username"], ts),
            )
            log_audit(conn, admin_user["username"], "TOGGLE_WHATSAPP_CRM", "whatsapp", "whatsapp_enabled", f"Main Admin turned WhatsApp CRM {'ON' if new_enabled else 'OFF'} in real time", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "enabled": new_enabled})

        if clean_path == "api/admin/crm/contacts" and method == "GET":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "crm.view") or has_permission(admin_user, "notifications.view") or has_permission(admin_user, "email.view")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            contacts = {}
            def _add_contact(name, phone, email, source, dt):
                p = re.sub(r"\D", "", str(phone or ""))
                if len(p) > 10:
                    p = p[-10:]
                em = str(email or "").strip().lower()
                key = p or em or str(name or "").strip().lower()
                if not key:
                    return
                if key not in contacts:
                    contacts[key] = {"name": str(name or "Customer").strip(), "whatsapp_number": str(phone or "").strip(), "email": em, "source": source, "last_activity": str(dt or "")[:10]}
                else:
                    if not contacts[key]["whatsapp_number"] and phone:
                        contacts[key]["whatsapp_number"] = str(phone).strip()
                    if not contacts[key]["email"] and em:
                        contacts[key]["email"] = em

            for r in conn.execute("SELECT full_name, mobile, email, created_at FROM customers ORDER BY id DESC LIMIT 300").fetchall():
                _add_contact(r["full_name"], r["mobile"], r["email"], "Customer Account", r["created_at"])
            for r in conn.execute("SELECT customer_name, phone, created_at FROM orders ORDER BY id DESC LIMIT 300").fetchall():
                _add_contact(r["customer_name"], r["phone"], "", "Store Order", r["created_at"])
            try:
                for r in conn.execute("SELECT customer_name, whatsapp_number, email, created_at FROM billing_invoices ORDER BY id DESC LIMIT 300").fetchall():
                    _add_contact(r["customer_name"], r["whatsapp_number"], r["email"], "Billing Desk", r["created_at"])
            except Exception:
                pass
            return send_json(200, {"ok": True, "contacts": list(contacts.values())})

        if clean_path == "api/admin/crm/broadcast" and method == "POST":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "notifications.create") or has_permission(admin_user, "email.manage") or has_permission(admin_user, "crm.create")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            recipients = body.get("recipients") or []
            subject = str(body.get("subject") or "Special Offer from AR VISION Eye Care").strip()
            message = str(body.get("message") or "").strip()
            coupon = str(body.get("coupon_code") or "").strip()
            channels = body.get("channels") or ["whatsapp", "email"]
            if not recipients or not message:
                return send_json(400, {"ok": False, "error": "At least one recipient and a message are required."})
            wa_queued = 0
            wa_failed = 0
            email_sent = 0
            email_failed = 0
            import html as _html_mod
            for rec in recipients:
                cname = str(rec.get("name") or "Customer").strip()
                cphone = str(rec.get("whatsapp_number") or "").strip()
                cemail = str(rec.get("email") or "").strip()
                full_msg = f"Hello {cname},\n\n{message}"
                if coupon:
                    full_msg += f"\n\nUse Offer Code: *{coupon}*"
                full_msg += "\n\nVisit: https://arvisioneyecare.vercel.app\n— AR VISION Eye Care"
                if "whatsapp" in channels and cphone:
                    wr = whatsapp_automation.send_whatsapp_message(conn, cphone, full_msg, event_type="crm_offer_broadcast", async_send=True)
                    if wr.get("ok"):
                        wa_queued += 1
                    else:
                        wa_failed += 1
                if "email" in channels and cemail and "@" in cemail:
                    try:
                        er = email_marketing.dispatch_single_email(
                            conn,
                            cname,
                            cemail,
                            {
                                "subject": subject,
                                "headline": subject,
                                "body_html": (
                                    f"<p>Hello {_html_mod.escape(cname)},</p>"
                                    f"<p>{_html_mod.escape(message).replace(chr(10), '<br/>')}</p>"
                                    + (f"<p style='padding:10px 14px;background:#fef3c7;border-radius:8px;display:inline-block;'><strong>Offer Code: {_html_mod.escape(coupon)}</strong></p>" if coupon else "")
                                    + "<p><a href='https://arvisioneyecare.vercel.app'>Shop AR VISION Eye Care</a></p>"
                                ),
                                "email_class": "promotional",
                            },
                        )
                        if er and er.get("ok"):
                            email_sent += 1
                        else:
                            email_failed += 1
                    except Exception:
                        email_failed += 1
            log_audit(conn, admin_user["username"], "CRM_BROADCAST", "crm", "broadcast", f"Sent CRM offer/update '{subject}' (WA queued={wa_queued}, Email sent={email_sent})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "whatsapp_queued": wa_queued, "whatsapp_failed": wa_failed, "email_sent": email_sent, "email_failed": email_failed})

        if clean_path == "api/admin/buildesk/resend-invoice" and method == "POST":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "orders.view") or has_permission(admin_user, "finance.view") or has_permission(admin_user, "payments.view")):
                return send_json(403, {"ok": False, "error": "Permission denied: orders.view or finance.view required"})
            ord_num = str(body.get("order_number") or "").strip()
            channel = str(body.get("channel") or "both").strip().lower()
            if not ord_num:
                return send_json(400, {"ok": False, "error": "order_number is required"})
            row = conn.execute("SELECT * FROM orders WHERE order_number=?", (ord_num,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": f"Order {ord_num} not found"})
            ord_dict = dict(row)
            cname = ord_dict.get("customer_name") or "Customer"
            cemail = str(ord_dict.get("customer_email") or "").strip()
            cphone = str(ord_dict.get("phone") or "").strip()
            total_amt = float(ord_dict.get("total_amount") or 0)
            email_sent = False
            wa_sent = False
            wa_err = ""
            if channel in ("both", "email") and cemail:
                try:
                    inv_body = ar_vision_upgrade.generate_sales_invoice_html(ord_dict, standalone=False)
                    email_marketing.dispatch_single_email(
                        conn,
                        cname,
                        cemail,
                        {
                            "subject": f"Sales Invoice {ord_num} | AR VISION Eye Care",
                            "headline": f"Bill of Supply — Invoice {ord_num}",
                            "body_html": inv_body,
                            "email_class": "transactional",
                        },
                    )
                    email_sent = True
                except Exception:
                    email_sent = False
            if channel in ("both", "whatsapp") and cphone:
                try:
                    inv_pdf_url = optical_billing_desk.build_signed_pdf_url({
                        "invoice_number": ord_num,
                        "customer_name": cname,
                        "whatsapp_number": cphone,
                        "address": ord_dict.get("address") or "",
                        "city": ord_dict.get("city") or "",
                        "pincode": ord_dict.get("pincode") or "",
                        "subtotal": ord_dict.get("subtotal") or total_amt,
                        "discount_amount": ord_dict.get("discount") or 0,
                        "grand_total": total_amt,
                        "amount_paid": ord_dict.get("paid_now_amount") or total_amt,
                        "items_json": ord_dict.get("items_json") or "[]",
                        "created_at": ord_dict.get("created_at") or now_iso(),
                    })
                    wa_res = whatsapp_automation.send_whatsapp_document(
                        conn,
                        cphone,
                        inv_pdf_url,
                        f"Invoice_{ord_num}.pdf",
                        caption=f"AR VISION Eye Care — Official Bill Invoice {ord_num} (₹{int(round(total_amt))})",
                        event_type="buildesk_invoice_pdf",
                        async_send=False,
                    )
                    wa_sent = bool(wa_res.get("ok"))
                    if not wa_sent:
                        wa_err = str(wa_res.get("error") or "")
                except Exception as ex:
                    wa_err = str(ex)
            log_audit(conn, admin_user["username"], "BUILDESK_RESEND_INVOICE", "buildesk", ord_num, f"Resent invoice {ord_num} via {channel} (email={email_sent}, whatsapp={wa_sent})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "order_number": ord_num, "email_sent": email_sent, "whatsapp_sent": wa_sent, "whatsapp_error": wa_err})

        # Optical Billing Desk, POS & Invoice Template Management
        if clean_path == "api/admin/billing/config" and method == "GET":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.view") or has_permission(admin_user, "orders.view") or has_permission(admin_user, "finance.view")):
                return send_json(403, {"ok": False, "error": "Permission denied: billing_desk.view required"})
            optical_billing_desk.ensure_tables(conn)
            cfg = optical_billing_desk.get_billing_config(conn)
            prods = load_catalog()
            today_str = datetime.datetime.now().strftime("%Y-%m-%d")
            rows = [dict(r) for r in conn.execute("SELECT grand_total, amount_paid, balance_due, payment_status, invoice_status, created_at FROM billing_invoices").fetchall()]
            today_rows = [r for r in rows if str(r.get("created_at") or "").startswith(today_str) and r.get("invoice_status") != "Cancelled"]
            stats = {
                "today_bills": len(today_rows),
                "today_sales": round(sum(float(r.get("grand_total") or 0) for r in today_rows), 2),
                "total_paid": round(sum(float(r.get("amount_paid") or 0) for r in rows if r.get("invoice_status") != "Cancelled"), 2),
                "pending_amount": round(sum(float(r.get("balance_due") or 0) for r in rows if r.get("invoice_status") not in ("Cancelled", "Refunded")), 2),
                "total_invoices": len(rows),
                "cancelled_bills": sum(1 for r in rows if r.get("invoice_status") == "Cancelled"),
            }
            return send_json(200, {"ok": True, "config": cfg, "products": prods, "stats": stats})

        if clean_path == "api/admin/billing/customers" and method == "GET":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.view") or has_permission(admin_user, "customers.view")):
                return send_json(403, {"ok": False, "error": "Permission denied: billing_desk.view required"})
            qs = urllib.parse.parse_qs(query_string or "")
            q = (qs.get("q") or [""])[0].strip().lower()
            out = []
            seen = set()
            for r in conn.execute("SELECT id, full_name, email, mobile FROM customers ORDER BY id DESC LIMIT 200").fetchall():
                d = dict(r)
                hay = f"{d.get('full_name','')} {d.get('mobile','')} {d.get('email','')}".lower()
                if not q or q in hay:
                    key = (d.get("mobile") or d.get("email") or d.get("full_name") or "").lower()
                    if key and key not in seen:
                        seen.add(key)
                        out.append({"customer_id": d["id"], "full_name": d.get("full_name",""), "whatsapp_number": d.get("mobile",""), "mobile_number": d.get("mobile",""), "email": d.get("email",""), "address": "", "city": "", "state": "", "pincode": ""})
            for r in conn.execute("SELECT customer_name, phone, address, city, pincode FROM orders ORDER BY id DESC LIMIT 200").fetchall():
                d = dict(r)
                hay = f"{d.get('customer_name','')} {d.get('phone','')}".lower()
                if not q or q in hay:
                    key = (d.get("phone") or d.get("customer_name") or "").lower()
                    if key and key not in seen:
                        seen.add(key)
                        out.append({"customer_id": 0, "full_name": d.get("customer_name",""), "whatsapp_number": d.get("phone",""), "mobile_number": d.get("phone",""), "email": "", "address": d.get("address",""), "city": d.get("city",""), "state": "", "pincode": d.get("pincode","")})
            return send_json(200, {"ok": True, "customers": out[:40]})

        if clean_path == "api/admin/billing/invoices" and method == "GET":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.view") or has_permission(admin_user, "billing_desk.history") or has_permission(admin_user, "orders.view")):
                return send_json(403, {"ok": False, "error": "Permission denied: billing_desk.view required"})
            optical_billing_desk.ensure_tables(conn)
            qs = urllib.parse.parse_qs(query_string or "")
            q = (qs.get("q") or [""])[0].strip().lower()
            st_f = (qs.get("status") or [""])[0].strip()
            pay_f = (qs.get("payment_status") or [""])[0].strip()
            d_from = (qs.get("date_from") or [""])[0].strip()
            d_to = (qs.get("date_to") or [""])[0].strip()
            rows = [dict(r) for r in conn.execute("SELECT * FROM billing_invoices ORDER BY id DESC LIMIT 300").fetchall()]
            filtered = []
            for r in rows:
                if st_f and r.get("invoice_status") != st_f:
                    continue
                if pay_f and r.get("payment_status") != pay_f:
                    continue
                cdate = str(r.get("created_at") or "")[:10]
                if d_from and cdate < d_from:
                    continue
                if d_to and cdate > d_to:
                    continue
                if q:
                    hay = f"{r.get('invoice_number','')} {r.get('customer_name','')} {r.get('whatsapp_number','')} {r.get('email','')} {r.get('items_json','')}".lower()
                    if q not in hay:
                        continue
                filtered.append(r)
            return send_json(200, {"ok": True, "invoices": filtered})

        if clean_path == "api/admin/billing/calculate" and method == "POST":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.create")):
                return send_json(403, {"ok": False, "error": "Permission denied: billing_desk.create required"})
            optical_billing_desk.ensure_tables(conn)
            allow_override = admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.edit_pricing")
            calc = optical_billing_desk.compute_invoice_totals(conn, body, load_catalog(), allow_price_override=allow_override)
            return send_json(200, {"ok": True, "calculation": calc})

        if clean_path == "api/admin/billing/invoices" and method == "POST":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.create")):
                return send_json(403, {"ok": False, "error": "Permission denied: billing_desk.create required"})
            optical_billing_desk.ensure_tables(conn)
            cname = str(body.get("customer_name") or "").strip()
            wa_num = str(body.get("whatsapp_number") or body.get("mobile_number") or "").strip()
            mob_num = str(body.get("mobile_number") or wa_num).strip()
            cemail = str(body.get("email") or "").strip()
            if not cname or not wa_num:
                return send_json(400, {"ok": False, "error": "Customer Full Name and WhatsApp Number are required."})
            if not body.get("items"):
                return send_json(400, {"ok": False, "error": "At least one product must be added to the bill."})

            inv_status = str(body.get("invoice_status") or "Completed").strip()
            if inv_status not in ("Draft", "Completed"):
                inv_status = "Completed"
            if inv_status == "Completed" and not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.complete")):
                return send_json(403, {"ok": False, "error": "Permission denied: billing_desk.complete required"})

            prods = load_catalog()
            allow_override = admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.edit_pricing")
            calc = optical_billing_desk.compute_invoice_totals(conn, body, prods, allow_price_override=allow_override)

            # Stock validation for catalog products when completing bill
            if inv_status == "Completed":
                prod_map = {str(p.get("id") or ""): p for p in prods}
                for it in calc["items"]:
                    pid = it["product_id"]
                    if pid and pid in prod_map:
                        avail = int(prod_map[pid].get("stock") or 0)
                        if avail < it["qty"] and not (admin_rbac.is_super_admin(admin_user) and body.get("allow_stock_override")):
                            return send_json(400, {"ok": False, "error": f"Insufficient stock for {it['name']} (available: {avail}, requested: {it['qty']})"})

            inv_no = optical_billing_desk.next_invoice_number(conn)
            ts = now_iso()
            grand_total = calc["grand_total"]
            amt_paid = round(max(0.0, float(body.get("amount_paid") if body.get("amount_paid") is not None else grand_total)), 2)
            if amt_paid > grand_total:
                amt_paid = grand_total
            bal_due = round(max(0.0, grand_total - amt_paid), 2)
            pay_status = "Paid" if bal_due <= 0.01 and amt_paid > 0 else ("Partial" if amt_paid > 0 else "Unpaid")
            if grand_total == 0:
                pay_status = "Paid"

            stock_deducted = 0
            if inv_status == "Completed":
                prod_map = {str(p.get("id") or ""): p for p in prods}
                changed = False
                for it in calc["items"]:
                    pid = it["product_id"]
                    if pid and pid in prod_map:
                        prod_map[pid]["stock"] = max(0, int(prod_map[pid].get("stock") or 0) - it["qty"])
                        changed = True
                        conn.execute(
                            "INSERT INTO billing_stock_movements (invoice_number, product_id, sku, product_name, qty_change, reason, actor, created_at) VALUES (?, ?, ?, ?, ?, 'Billing Desk Sale', ?, ?)",
                            (inv_no, pid, it["sku"], it["name"], -int(it["qty"]), admin_user["username"], ts),
                        )
                if changed:
                    save_catalog(prods)
                stock_deducted = 1

            # Create customer if new (dedup by mobile or email)
            cust_id = int(body.get("customer_id") or 0)
            if not cust_id:
                existing_c = conn.execute("SELECT id FROM customers WHERE mobile=? OR (email!='' AND email=?)", (mob_num, cemail)).fetchone()
                if existing_c:
                    cust_id = existing_c["id"]
                else:
                    uname = re.sub(r"[^a-z0-9]", "", cname.lower())[:12] + "_" + uuid.uuid4().hex[:4]
                    cur_c = conn.execute(
                        "INSERT INTO customers (username, full_name, email, mobile, gender, whatsapp_optin, total_orders, status, created_at) VALUES (?, ?, ?, ?, '', 1, 1, 'active', ?)",
                        (uname, cname, cemail, mob_num, ts),
                    )
                    cust_id = cur_c.lastrowid

            rx_data = body.get("prescriptions") or {}
            conn.execute(
                """INSERT INTO billing_invoices (
                    invoice_number, order_number, customer_id, customer_name, whatsapp_number, mobile_number,
                    email, address, city, state, pincode, customer_notes, items_json, prescriptions_json,
                    subtotal, discount_amount, coupon_code, tax_rate, tax_amount, shipping_amount, grand_total,
                    amount_paid, balance_due, payment_method, payment_status, payment_ref, payment_date, payment_notes,
                    invoice_status, billing_notes, whatsapp_status, email_status, stock_deducted,
                    template_snapshot_json, created_by, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', 'Pending', ?, ?, ?, ?, ?)""",
                (
                    inv_no, inv_no, cust_id, cname, wa_num, mob_num,
                    cemail, str(body.get("address") or "").strip(), str(body.get("city") or "").strip(),
                    str(body.get("state") or "").strip(), str(body.get("pincode") or "").strip(),
                    str(body.get("customer_notes") or "").strip(),
                    json.dumps(calc["items"]), json.dumps(rx_data),
                    calc["subtotal"], calc["discount_amount"], str(body.get("coupon_code") or "").strip(),
                    calc["tax_rate"], calc["tax_amount"], calc["shipping_amount"], grand_total,
                    amt_paid, bal_due, str(body.get("payment_method") or "Cash").strip(), pay_status,
                    str(body.get("payment_ref") or "").strip(), str(body.get("payment_date") or ts[:10]).strip(),
                    str(body.get("payment_notes") or "").strip(), inv_status,
                    str(body.get("billing_notes") or "").strip(), stock_deducted,
                    json.dumps(calc["template_snapshot"]), admin_user["username"], ts, ts,
                ),
            )
            # Mirror into orders table so Orders, Buildesk & Customer History stay synchronized
            conn.execute(
                """INSERT OR IGNORE INTO orders (order_number, customer_name, phone, address, city, pincode, payment_method, coupon_code, subtotal, discount, total_amount, items_json, status, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    inv_no, cname, wa_num, str(body.get("address") or "").strip(), str(body.get("city") or "").strip(),
                    str(body.get("pincode") or "").strip(), str(body.get("payment_method") or "Cash").strip(),
                    str(body.get("coupon_code") or "").strip(), calc["subtotal"], calc["discount_amount"], grand_total,
                    json.dumps(calc["items"]), "Confirmed" if inv_status == "Completed" else "Draft", ts,
                ),
            )
            log_audit(conn, admin_user["username"], "CREATE_BILLING_INVOICE", "billing_desk", inv_no, f"Created {inv_status} bill {inv_no} for {cname} (₹{grand_total}, {pay_status})", client_ip)
            conn.commit()

            inv_row = dict(conn.execute("SELECT * FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone())
            optical_billing_desk.store_invoice_pdf(conn, inv_row)
            delivery = {"whatsapp_status": "Pending", "email_status": "Pending", "pdf_saved": True}
            if inv_status == "Completed" and body.get("send_notifications", True):
                delivery = optical_billing_desk.dispatch_invoice_notifications(conn, inv_row, channels=("whatsapp", "email"))
                inv_row = dict(conn.execute("SELECT * FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone())
            return send_json(200, {"ok": True, "invoice": inv_row, "delivery": delivery})

        if clean_path.startswith("api/admin/billing/invoices/") and clean_path.endswith("/view") and method == "GET":
            inv_no = clean_path.split("/")[4]
            row = conn.execute("SELECT * FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invoice not found"})
            html_bytes = optical_billing_desk.render_invoice_html(dict(row), standalone=True).encode("utf-8")
            handler.send_response(200)
            handler.send_header("Content-Type", "text/html; charset=utf-8")
            handler.send_header("Content-Length", str(len(html_bytes)))
            handler.end_headers()
            handler.wfile.write(html_bytes)
            return True

        if clean_path.startswith("api/admin/billing/invoices/") and clean_path.endswith("/pdf") and method == "GET":
            inv_no = clean_path.split("/")[4]
            row = conn.execute("SELECT * FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invoice not found"})
            pdf_bytes, pdf_fname = optical_billing_desk.get_invoice_pdf_bytes(conn, dict(row))
            handler.send_response(200)
            handler.send_header("Content-Type", "application/pdf")
            handler.send_header("Content-Disposition", f'attachment; filename="{pdf_fname}"')
            handler.send_header("Content-Length", str(len(pdf_bytes)))
            handler.end_headers()
            handler.wfile.write(pdf_bytes)
            return True

        if clean_path.startswith("api/admin/billing/invoices/") and clean_path.endswith("/delivery-logs") and method == "GET":
            inv_no = clean_path.split("/")[4]
            logs_data = optical_billing_desk.get_invoice_delivery_logs(conn, inv_no)
            if not logs_data.get("invoice"):
                return send_json(404, {"ok": False, "error": "Invoice not found"})
            return send_json(200, {"ok": True, **logs_data})

        if clean_path.startswith("api/admin/billing/invoices/") and clean_path.endswith("/resend") and method == "POST":
            inv_no = clean_path.split("/")[4]
            ch = str(body.get("channel") or "both").strip().lower()
            channels = ("whatsapp", "email") if ch == "both" else ((ch,) if ch in ("whatsapp", "email") else ("whatsapp", "email"))
            row = conn.execute("SELECT * FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invoice not found"})
            delivery = optical_billing_desk.dispatch_invoice_notifications(conn, dict(row), channels=channels, force=bool(body.get("force", True)))
            log_audit(conn, admin_user["username"], "RESEND_BILLING_INVOICE", "billing_desk", inv_no, f"Resent {inv_no} via {ch}: {delivery}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "delivery": delivery})

        if clean_path.startswith("api/admin/billing/invoices/") and clean_path.endswith("/status") and method == "POST":
            inv_no = clean_path.split("/")[4]
            new_st = str(body.get("invoice_status") or "").strip()
            if new_st not in ("Cancelled", "Refunded"):
                return send_json(400, {"ok": False, "error": "invoice_status must be Cancelled or Refunded"})
            req_perm = "billing_desk.cancel" if new_st == "Cancelled" else "billing_desk.refund"
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, req_perm)):
                return send_json(403, {"ok": False, "error": f"Permission denied: {req_perm} required"})
            row = conn.execute("SELECT * FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone()
            if not row:
                return send_json(404, {"ok": False, "error": "Invoice not found"})
            inv = dict(row)
            if inv.get("stock_deducted") == 1:
                prods = load_catalog()
                prod_map = {str(p.get("id") or ""): p for p in prods}
                changed = False
                for it in json.loads(inv.get("items_json") or "[]"):
                    pid = str(it.get("product_id") or "")
                    q = int(it.get("qty") or 1)
                    if pid and pid in prod_map:
                        prod_map[pid]["stock"] = int(prod_map[pid].get("stock") or 0) + q
                        changed = True
                        conn.execute(
                            "INSERT INTO billing_stock_movements (invoice_number, product_id, sku, product_name, qty_change, reason, actor, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                            (inv_no, pid, it.get("sku", ""), it.get("name", ""), q, f"Bill {new_st} Stock Restore", admin_user["username"], now_iso()),
                        )
                if changed:
                    save_catalog(prods)
            pay_st = "Refunded" if new_st == "Refunded" else inv.get("payment_status")
            conn.execute(
                "UPDATE billing_invoices SET invoice_status=?, payment_status=?, stock_deducted=0, updated_at=? WHERE invoice_number=?",
                (new_st, pay_st, now_iso(), inv_no),
            )
            conn.execute("UPDATE orders SET status=? WHERE order_number=?", (new_st, inv_no))
            log_audit(conn, admin_user["username"], "UPDATE_BILLING_STATUS", "billing_desk", inv_no, f"Marked bill {inv_no} as {new_st}", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "invoice_status": new_st})

        if clean_path == "api/admin/billing/template" and method == "GET":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.view") or has_permission(admin_user, "billing_desk.manage_template")):
                return send_json(403, {"ok": False, "error": "Permission denied"})
            return send_json(200, {"ok": True, "template": optical_billing_desk.get_active_template(conn)})

        if clean_path == "api/admin/billing/template" and method == "POST":
            if not (admin_rbac.is_super_admin(admin_user) or has_permission(admin_user, "billing_desk.manage_template") or has_permission(admin_user, "settings.manage")):
                return send_json(403, {"ok": False, "error": "Permission denied: manage_template required"})
            tpl = optical_billing_desk.save_template(conn, body, admin_user["username"])
            log_audit(conn, admin_user["username"], "UPDATE_INVOICE_TEMPLATE", "billing_desk", "template", f"Updated invoice template ({tpl.get('business_name')})", client_ip)
            conn.commit()
            return send_json(200, {"ok": True, "template": tpl})

        return send_json(404, {"ok": False, "error": f"Unknown API endpoint: {clean_path}"})
    finally:
        conn.close()

