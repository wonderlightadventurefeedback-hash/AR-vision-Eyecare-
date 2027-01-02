import json
import time
import secrets
import datetime

ADMIN_MODULES = [
    {"key": "dashboard", "label": "Dashboard Management", "actions": ["view", "export"], "legacy": ["dashboard.view"]},
    {"key": "products", "label": "Product Management", "actions": ["view", "create", "edit", "delete", "publish"], "legacy": ["catalog.manage"]},
    {"key": "frames", "label": "Frame Management", "actions": ["view", "create", "edit", "delete"], "legacy": ["catalog.manage"]},
    {"key": "lenses", "label": "Lens Management", "actions": ["view", "create", "edit", "delete"], "legacy": ["catalog.manage"]},
    {"key": "prescriptions", "label": "Prescription Management", "actions": ["view", "approve", "edit", "settings"], "legacy": ["customers.view", "catalog.manage"]},
    {"key": "pricing", "label": "Pricing Management", "actions": ["view", "create", "edit", "approve"], "legacy": ["catalog.manage", "finance.manage"]},
    {"key": "inventory", "label": "Inventory Management", "actions": ["view", "create", "edit", "export"], "legacy": ["catalog.manage"]},
    {"key": "orders", "label": "Order Management", "actions": ["view", "edit", "approve", "delete", "export"], "legacy": ["shipping.manage", "finance.view"]},
    {"key": "customers", "label": "Customer Management", "actions": ["view", "edit", "export"], "legacy": ["customers.view", "customers.manage"]},
    {"key": "crm", "label": "CRM & Support Management", "actions": ["view", "create", "edit", "approve"], "legacy": ["support.manage", "customers.view"]},
    {"key": "banners", "label": "Banner & Ad Management", "actions": ["view", "create", "edit", "delete", "publish"], "legacy": ["ads.manage", "media.manage"]},
    {"key": "homepage", "label": "Homepage Management", "actions": ["view", "edit", "publish"], "legacy": ["cms.edit", "cms.publish"]},
    {"key": "offers", "label": "Offers & Coupon Management", "actions": ["view", "create", "edit", "delete", "publish"], "legacy": ["ads.manage", "cms.edit"]},
    {"key": "reviews", "label": "Reviews & Ratings", "actions": ["view", "approve", "delete", "edit"], "legacy": ["cms.approve"]},
    {"key": "payments", "label": "Payment Management", "actions": ["view", "approve", "export"], "legacy": ["finance.view", "finance.manage"]},
    {"key": "shipping", "label": "Shipping Management", "actions": ["view", "edit", "settings"], "legacy": ["shipping.manage"]},
    {"key": "notifications", "label": "Notification & WhatsApp", "actions": ["view", "create", "settings"], "legacy": ["support.manage", "settings.manage"]},
    {"key": "whatsapp_crm", "label": "WhatsApp CRM & Session", "actions": ["view", "edit", "settings"], "legacy": ["support.manage", "settings.manage"]},
    {"key": "email", "label": "Email Automation", "actions": ["view", "create", "edit", "publish"], "legacy": ["email.manage", "email.send"]},
    {"key": "analytics", "label": "Reports & Analytics", "actions": ["view", "export"], "legacy": ["analytics.view"]},
    {"key": "seo_content", "label": "Website Content & SEO", "actions": ["view", "edit", "publish"], "legacy": ["cms.edit", "cms.publish"]},
    {"key": "billing_desk", "label": "Optical Billing Desk & POS", "actions": ["view", "create", "search_products", "edit_customer", "enter_rx", "view_rx", "edit_pricing", "apply_discount", "collect_payment", "complete", "download", "print", "resend_whatsapp", "resend_email", "history", "cancel", "refund", "manage_template"], "legacy": ["orders.view", "finance.view"]},
    {"key": "settings", "label": "Website Settings (Restricted)", "actions": ["view", "edit", "settings"], "legacy": ["settings.manage"]},
]

PREDEFINED_ROLES = {
    "Product Manager": {
        "description": "Manage products, frames, lenses, and view inventory.",
        "perms": [
            "products.view", "products.create", "products.edit", "products.delete", "products.publish",
            "frames.view", "frames.edit", "lenses.view", "inventory.view", "dashboard.view",
            "catalog.manage", "media.manage", "cms.edit",
        ],
    },
    "Product Upload Executive": {
        "description": "Upload and edit product listings and images without deleting or publishing.",
        "perms": ["products.view", "products.create", "products.edit", "frames.view", "dashboard.view", "catalog.manage", "media.manage"],
    },
    "Inventory Manager": {
        "description": "Full inventory control, view products, and export inventory reports.",
        "perms": ["inventory.view", "inventory.create", "inventory.edit", "inventory.export", "products.view", "analytics.view", "dashboard.view", "catalog.manage", "shipping.manage"],
    },
    "Order Processing Manager": {
        "description": "View and process customer orders, invoices, and shipping.",
        "perms": ["orders.view", "orders.edit", "orders.approve", "orders.export", "shipping.view", "shipping.edit", "dashboard.view", "shipping.manage", "customers.view", "finance.view"],
    },
    "CRM Manager": {
        "description": "Manage CRM leads, customer profiles, and support tickets.",
        "perms": ["crm.view", "crm.create", "crm.edit", "crm.approve", "customers.view", "customers.edit", "dashboard.view", "support.manage", "customers.manage"],
    },
    "Customer Support Executive": {
        "description": "Handle customer support tickets and AI chat escalations.",
        "perms": ["crm.view", "crm.edit", "customers.view", "orders.view", "dashboard.view", "support.manage"],
    },
    "Marketing Manager": {
        "description": "Manage banners, homepage sections, offers, email campaigns, and marketing analytics.",
        "perms": [
            "banners.view", "banners.create", "banners.edit", "banners.delete", "banners.publish",
            "homepage.view", "homepage.edit", "homepage.publish",
            "offers.view", "offers.create", "offers.edit", "offers.publish",
            "email.view", "email.create", "email.edit", "email.publish",
            "analytics.view", "dashboard.view", "ads.manage", "email.manage", "email.send", "cms.edit", "cms.publish",
        ],
    },
    "Optical Prescription Specialist": {
        "description": "Review, verify, and manage customer eye prescriptions and lens compatibility.",
        "perms": ["prescriptions.view", "prescriptions.approve", "prescriptions.edit", "lenses.view", "orders.view", "dashboard.view", "customers.view", "catalog.manage"],
    },
    "Pricing Manager": {
        "description": "Configure frame pricing, lens pricing, and promotional discounts.",
        "perms": ["pricing.view", "pricing.create", "pricing.edit", "pricing.approve", "products.view", "lenses.view", "dashboard.view", "catalog.manage", "finance.manage"],
    },
    "Accounts Manager": {
        "description": "View payments, transactions, invoices, and financial reports.",
        "perms": ["payments.view", "payments.export", "orders.view", "orders.export", "analytics.view", "analytics.export", "dashboard.view", "finance.view", "finance.manage"],
    },
    "Shipping Manager": {
        "description": "Manage courier tracking, shipment statuses, and delivery zones.",
        "perms": ["shipping.view", "shipping.edit", "shipping.settings", "orders.view", "orders.edit", "dashboard.view", "shipping.manage"],
    },
    "Content Manager": {
        "description": "Manage homepage sections, CMS pages, reviews, and media library.",
        "perms": ["homepage.view", "homepage.edit", "homepage.publish", "reviews.view", "reviews.approve", "reviews.edit", "banners.view", "dashboard.view", "cms.edit", "cms.publish", "media.manage", "cms.approve"],
    },
    "Optical Billing Executive": {
        "description": "Dedicated Optical Billing Desk & POS counter access without access to website settings or staff management.",
        "perms": [
            "billing_desk.view", "billing_desk.create", "billing_desk.search_products",
            "billing_desk.edit_customer", "billing_desk.enter_rx", "billing_desk.view_rx",
            "billing_desk.apply_discount", "billing_desk.collect_payment", "billing_desk.complete",
            "billing_desk.download", "billing_desk.print", "billing_desk.resend_whatsapp",
            "billing_desk.resend_email", "billing_desk.history",
        ],
    },
}


def _now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def ensure_rbac_schema(conn):
    cur = conn.cursor()
    cols = {r[1] for r in cur.execute("PRAGMA table_info(admins)").fetchall()}
    add_cols = [
        ("employee_code", "TEXT NOT NULL DEFAULT ''"),
        ("joining_date", "TEXT NOT NULL DEFAULT ''"),
        ("department", "TEXT NOT NULL DEFAULT 'General'"),
        ("designation", "TEXT NOT NULL DEFAULT 'Administrator'"),
        ("phone", "TEXT NOT NULL DEFAULT ''"),
        ("avatar_url", "TEXT NOT NULL DEFAULT ''"),
        ("invite_token", "TEXT NOT NULL DEFAULT ''"),
        ("invite_expires_at", "REAL NOT NULL DEFAULT 0"),
        ("invite_status", "TEXT NOT NULL DEFAULT ''"),
        ("invite_sent_at", "TEXT NOT NULL DEFAULT ''"),
        ("invite_message_id", "TEXT NOT NULL DEFAULT ''"),
        ("invite_error", "TEXT NOT NULL DEFAULT ''"),
        ("assigned_sections_json", "TEXT NOT NULL DEFAULT '[]'"),
        ("reset_token", "TEXT NOT NULL DEFAULT ''"),
        ("reset_expires_at", "REAL NOT NULL DEFAULT 0"),
        ("is_primary_owner", "INTEGER NOT NULL DEFAULT 0"),
    ]
    for cname, cdef in add_cols:
        if cname not in cols:
            cur.execute(f"ALTER TABLE admins ADD COLUMN {cname} {cdef}")

    for row in cur.execute("SELECT id, employee_code FROM admins").fetchall():
        if not row[1]:
            cur.execute("UPDATE admins SET employee_code=? WHERE id=?", (f"ARV-EMP-{int(row[0]):04d}", row[0]))

    # Ensure primary Super Admin is marked as is_primary_owner=1
    owner = cur.execute("SELECT id FROM admins WHERE is_primary_owner=1 LIMIT 1").fetchone()
    if not owner:
        sa = cur.execute("SELECT id FROM admins WHERE role='Super Admin' ORDER BY id ASC LIMIT 1").fetchone()
        if sa:
            cur.execute("UPDATE admins SET is_primary_owner=1, department='Executive', designation='Super Admin (Owner)' WHERE id=?", (sa[0],))

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS admin_roles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            description TEXT NOT NULL DEFAULT '',
            permissions_json TEXT NOT NULL DEFAULT '[]',
            is_system INTEGER NOT NULL DEFAULT 0,
            created_by TEXT NOT NULL DEFAULT 'system',
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )
        """
    )

    ts = _now_iso()
    for rname, rdata in PREDEFINED_ROLES.items():
        existing = cur.execute("SELECT id FROM admin_roles WHERE name=?", (rname,)).fetchone()
        if not existing:
            cur.execute(
                """
                INSERT INTO admin_roles (name, description, permissions_json, is_system, created_by, created_at, updated_at)
                VALUES (?, ?, ?, 1, 'system', ?, ?)
                """,
                (rname, rdata["description"], json.dumps(rdata["perms"]), ts, ts),
            )
    conn.commit()


def expand_legacy_permissions(perms):
    """Map granular module.action permissions to legacy flat permissions and vice versa."""
    out = set(str(p).strip() for p in (perms or []) if p)
    mod_map = {m["key"]: m for m in ADMIN_MODULES}
    for p in list(out):
        if "." in p:
            mod_k, act = p.split(".", 1)
            m = mod_map.get(mod_k)
            if m and act in ("view", "create", "edit", "delete", "publish", "approve", "export", "settings"):
                for leg in m.get("legacy", []):
                    if act == "view" and leg.endswith(".manage"):
                        continue
                    out.add(leg)
    return sorted(out)


def check_permission(admin_user, required_perm):
    if not admin_user:
        return False
    if admin_user.get("role") == "Super Admin":
        return True
    try:
        perms = set(json.loads(admin_user.get("permissions_json") or "[]"))
    except Exception:
        perms = set()
    if required_perm in perms:
        return True
    try:
        secs = set(json.loads(admin_user.get("assigned_sections_json") or "[]"))
    except Exception:
        secs = set()
    if required_perm.startswith("section.") and required_perm.split(".", 1)[1] in secs:
        return True
    # Check module prefix match if granular permission granted
    if "." in required_perm:
        mod_k, act = required_perm.split(".", 1)
        for m in ADMIN_MODULES:
            if m["key"] == mod_k and any(leg in perms for leg in m.get("legacy", [])):
                return True
    return False


def is_super_admin(admin_user):
    return bool(admin_user and admin_user.get("role") == "Super Admin")


def create_invite_token(conn, admin_id, ttl_seconds=86400 * 3):
    tok = secrets.token_urlsafe(32)
    exp = time.time() + ttl_seconds
    conn.execute(
        "UPDATE admins SET invite_token=?, invite_expires_at=?, status='pending_invitation' WHERE id=?",
        (tok, exp, admin_id),
    )
    conn.commit()
    return tok, exp


def create_reset_token(conn, admin_id, ttl_seconds=3600):
    tok = secrets.token_urlsafe(32)
    exp = time.time() + ttl_seconds
    conn.execute(
        "UPDATE admins SET reset_token=?, reset_expires_at=? WHERE id=?",
        (tok, exp, admin_id),
    )
    conn.commit()
    return tok, exp


def revoke_admin_sessions(conn, admin_id):
    conn.execute("DELETE FROM sessions WHERE admin_id=?", (admin_id,))
    conn.commit()
