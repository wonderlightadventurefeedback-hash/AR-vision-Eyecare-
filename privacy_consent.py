import json
import uuid
import datetime


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def today_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d")


DEFAULT_CATEGORIES = [
    {
        "key": "necessary",
        "title": "Strictly Necessary Cookies",
        "purpose": "Required for essential website functionality.",
        "examples": [
            "Login sessions",
            "Shopping cart",
            "Security",
            "Checkout functionality",
            "Authentication",
            "Saving your cookie consent choices",
        ],
        "locked": True,
        "default_enabled": True,
    },
    {
        "key": "functional",
        "title": "Functional Cookies",
        "purpose": "Remember customer preferences to provide a smoother experience.",
        "examples": [
            "Preferred language",
            "Saved website preferences",
            "Membership display state",
            "Location preferences, where applicable",
        ],
        "locked": False,
        "default_enabled": False,
    },
    {
        "key": "analytics",
        "title": "Analytics Cookies",
        "purpose": "Understand website usage and improve performance.",
        "examples": [
            "Page visits",
            "Website navigation",
            "Product browsing statistics",
            "Traffic analytics",
        ],
        "locked": False,
        "default_enabled": False,
    },
    {
        "key": "marketing",
        "title": "Marketing Cookies",
        "purpose": "Support advertising and promotional personalization.",
        "examples": [
            "Relevant product advertisements",
            "Promotional campaign measurement",
            "Advertising performance tracking",
        ],
        "locked": False,
        "default_enabled": False,
    },
]

DEFAULT_BANNER_CONFIG = {
    "enabled": True,
    "policy_version": "1.0",
    "heading": "Your Privacy Matters to Us",
    "description": (
        "We use cookies and similar technologies to improve your browsing experience, "
        "personalize content, analyze website traffic and provide relevant services. "
        "You can choose which cookies you allow."
    ),
    "accept_all_label": "ACCEPT ALL",
    "reject_optional_label": "REJECT OPTIONAL COOKIES",
    "customize_label": "CUSTOMIZE COOKIES",
    "save_preferences_label": "Save My Preferences",
    "categories": DEFAULT_CATEGORIES,
}

# Only actual cookies/storage/scripts discovered in the existing codebase.
DEFAULT_COOKIE_INVENTORY = [
    {
        "name": "ar_vision_user",
        "category": "necessary",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "localStorage",
        "purpose": "Stores signed-in customer session state required for account access and checkout.",
        "duration": "Until logout or browser storage is cleared",
        "consent_required": "No (Strictly Necessary)",
    },
    {
        "name": "ar_vision_consent",
        "category": "necessary",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "localStorage",
        "purpose": "Remembers your cookie consent selections, policy version, and consent ID.",
        "duration": "Until withdrawn or browser storage is cleared",
        "consent_required": "No (Strictly Necessary)",
    },
    {
        "name": "ar_admin_token",
        "category": "necessary",
        "provider": "AR Vision Eye Care (First-Party, Admin Portal only)",
        "technology": "localStorage",
        "purpose": "Authenticates administrators in the Admin Portal.",
        "duration": "Until admin logout or session expiry",
        "consent_required": "No (Strictly Necessary)",
    },
    {
        "name": "ar_vision_inventory_sync_ts",
        "category": "necessary",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "localStorage",
        "purpose": "Tracks the last catalog inventory synchronization timestamp.",
        "duration": "Persistent until browser storage is cleared",
        "consent_required": "No (Strictly Necessary)",
    },
    {
        "name": "ar_vision_membership",
        "category": "functional",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "localStorage",
        "purpose": "Remembers customer membership status and display preferences across visits.",
        "duration": "Persistent until cleared or consent withdrawn",
        "consent_required": "Yes (Functional)",
    },
    {
        "name": "ar_vision_visitor_id",
        "category": "analytics",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "localStorage",
        "purpose": "Anonymous visitor identifier used for first-party page view and browsing analytics (/api/public/track, /api/public/customer-activity).",
        "duration": "Persistent until cleared or consent withdrawn",
        "consent_required": "Yes (Analytics)",
    },
    {
        "name": "ar_vision_session_id",
        "category": "analytics",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "sessionStorage",
        "purpose": "Groups page views within a single browsing session for aggregate analytics.",
        "duration": "Session (cleared when tab/browser closes)",
        "consent_required": "Yes (Analytics)",
    },
    {
        "name": "Cloudflare Web Analytics Beacon (beacon.min.js)",
        "category": "analytics",
        "provider": "Cloudflare (Third-Party, blocked prior to consent)",
        "technology": "External Script",
        "purpose": "Third-party website traffic measurement referenced in the base page markup. Disabled by default until Analytics consent is granted.",
        "duration": "Not specified in local codebase",
        "consent_required": "Yes (Analytics)",
    },
    {
        "name": "First-Party Ad Event Tracking (/api/public/ad-event)",
        "category": "marketing",
        "provider": "AR Vision Eye Care (First-Party)",
        "technology": "API Event Beacon",
        "purpose": "Measures promotional banner impressions and clicks when Marketing consent is granted.",
        "duration": "No browser cookie set; event logged on server",
        "consent_required": "Yes (Marketing)",
    },
]

DEFAULT_PRIVACY_POLICY_HTML = """
<div class="arv-policy-notice">
  <strong>Draft Notice:</strong> This policy reflects the current technical implementation of the AR VISION Eye Care website. Items marked in <code>[BRACKETS]</code> are placeholders that must be replaced with verified business details by an administrator before relying on this document as a finalized legal notice.
</div>

<h2>1. Introduction</h2>
<p>Welcome to <strong>AR VISION Eye Care</strong> ("[LEGAL ENTITY NAME PLACEHOLDER]"). We respect your privacy and are committed to being transparent about how we collect, use, store, and protect information when you visit our website or use our eyewear and eye-care services.</p>

<h2>2. Information We Collect</h2>
<p>Depending on how you interact with our website, we may collect personal information you voluntarily provide, account and order details, communication records, and—only where permitted by your consent choices—basic website usage analytics.</p>

<h2>3. Personal Information</h2>
<p>When you submit forms, create an account, book an eye test, or contact us, we may collect information such as your name, email address, phone number, and delivery address.</p>

<h2>4. Account Registration Information</h2>
<p>If you register an account on AR VISION Eye Care, we collect your name, username or email address, phone number (if provided), and securely hashed authentication credentials. Passwords are stored using cryptographic hashing (PBKDF2-HMAC-SHA256) and are never stored in plain text.</p>

<h2>5. Contact Information</h2>
<p>Contact details such as your email address and phone number are used to respond to inquiries, send order updates, verify sign-up OTP codes, and provide customer support.</p>

<h2>6. Order and Purchase Information</h2>
<p>When you place an order, we record order details including purchased items, quantities, pricing, shipping address, order number, and order status so we can fulfill your purchase and handle support or returns.</p>

<h2>7. Payment Information</h2>
<p>We record transaction metadata (such as payment method, payment status, order reference, and receipt number) to confirm and reconcile orders. <strong>[PAYMENT GATEWAY DETAILS PLACEHOLDER: Insert the verified payment processor name and PCI-DSS details used in production.]</strong></p>

<h2>8. Prescription Information, if applicable</h2>
<p>If you provide eyewear prescription details or book an eye test appointment, that information is collected solely to fulfill your optical order or appointment request. <strong>[OPTICAL/HEALTH DATA HANDLING PLACEHOLDER: Specify any additional clinical storage or regulatory obligations applicable to your business.]</strong></p>

<h2>9. How We Use Your Information</h2>
<ul>
  <li>To operate the website, authenticate accounts, and maintain shopping cart and checkout functionality.</li>
  <li>To process orders, issue receipts, schedule eye test appointments, and deliver customer support.</li>
  <li>To remember your preferences and cookie consent choices.</li>
  <li>To improve website performance and understand browsing patterns (only when Analytics cookies are enabled).</li>
  <li>To measure promotional banner performance and send marketing communications (only where permitted/consented).</li>
</ul>

<h2>10. Website Cookies and Tracking</h2>
<p>We use cookies and browser storage technologies (<code>localStorage</code> and <code>sessionStorage</code>) categorized as Strictly Necessary, Functional, Analytics, and Marketing. Optional categories remain disabled until you explicitly consent. For full details on the exact technologies discovered on this website, visit our <a href="/cookie-policy">Cookie Policy</a> or click <strong>Cookie Settings</strong> in the footer.</p>

<h2>11. Email Notifications and Marketing</h2>
<p>Transactional emails (such as sign-up verification OTPs, order receipts, and restock alerts you request) are sent to fulfill requested actions. Marketing or promotional emails are sent only in accordance with your subscription or consent preferences. You may opt out at any time using the instructions in the message or by contacting us.</p>

<h2>12. Payment Gateway and Third-Party Services</h2>
<p>Our website may interact with external services for email delivery, hosting, or optional analytics. Third-party analytics beacons (such as Cloudflare Web Analytics referenced in the site template) are blocked prior to Analytics consent. <strong>[THIRD-PARTY VENDORS LIST PLACEHOLDER: Insert verified hosting, email, analytics, and payment service providers.]</strong></p>

<h2>13. Data Sharing and Disclosure</h2>
<p>We do not sell your personal information. We share data only as necessary to fulfill orders and services (e.g., delivery or payment providers), comply with legal obligations, or protect the security and rights of AR VISION Eye Care and its customers.</p>

<h2>14. Data Security</h2>
<p>We apply technical measures including password hashing, role-based Admin Portal access controls, and server-side validation of API requests. <strong>[SECURITY CERTIFICATION PLACEHOLDER: Do not claim specific third-party certifications unless formally obtained.]</strong> No online transmission or storage method is 100% immune to risk.</p>

<h2>15. Data Retention</h2>
<p>We retain personal and order records only for as long as needed to provide services, maintain consent audit records, or meet applicable legal and accounting requirements. <strong>[DATA RETENTION PERIOD PLACEHOLDER: Insert specific retention durations for accounts, orders, prescriptions, and logs.]</strong></p>

<h2>16. User Rights and Choices</h2>
<p>Depending on your jurisdiction, you may have the right to access, correct, export, or request deletion of your personal data, and to withdraw your cookie consent at any time using the <strong>Cookie Settings</strong> link in the website footer.</p>

<h2>17. Account Deletion and Data Requests</h2>
<p>To request access to, correction of, or deletion of your account and personal data, contact us using the details in Section 20. <strong>[DSAR RESPONSE WINDOW PLACEHOLDER: Insert your verified response timeframe.]</strong></p>

<h2>18. Children's Privacy</h2>
<p>This website is not intended for children to independently create accounts or submit personal data without parental or guardian involvement. If you believe a child has provided personal information without appropriate consent, please contact us so we can review and remove it.</p>

<h2>19. Changes to This Privacy Policy</h2>
<p>We may update this Privacy Policy as our website, services, or legal requirements evolve. When material changes are made, we will update the version number and effective date and request renewed consent where required.</p>

<h2>20. Contact Information</h2>
<ul>
  <li><strong>Business Name:</strong> AR VISION Eye Care</li>
  <li><strong>Legal Entity / Registration:</strong> [BUSINESS REGISTRATION PLACEHOLDER]</li>
  <li><strong>Registered Address:</strong> [BUSINESS ADDRESS PLACEHOLDER]</li>
  <li><strong>Privacy Email:</strong> [PRIVACY CONTACT EMAIL PLACEHOLDER]</li>
  <li><strong>Phone:</strong> [CONTACT PHONE NUMBER PLACEHOLDER]</li>
</ul>
""".strip()

DEFAULT_COOKIE_POLICY_HTML = """
<div class="arv-policy-notice">
  <strong>Draft Notice:</strong> The inventory table below lists only actual browser storage keys, scripts, and tracking endpoints discovered in the existing AR VISION Eye Care codebase. Business-specific legal contact details marked in <code>[BRACKETS]</code> should be updated by an administrator before publishing as final.
</div>

<h2>1. What Are Cookies?</h2>
<p>Cookies and similar browser storage technologies (such as <code>localStorage</code> and <code>sessionStorage</code>) are small pieces of data stored on your device when you visit a website. They help websites remember your session, preferences, and consent choices.</p>

<h2>2. Why We Use Cookies</h2>
<p>AR VISION Eye Care uses these technologies to keep essential shopping and login features working, remember optional preferences, measure website performance (with your consent), and evaluate promotional campaigns (with your consent).</p>

<h2>3. Types of Cookies</h2>
<p>We organize all browser storage and tracking technologies into four categories: Strictly Necessary, Functional, Analytics, and Marketing. Optional categories are never pre-selected and remain inactive until you opt in.</p>

<h2>4. Strictly Necessary Cookies</h2>
<p>These are essential for core website operation, including login authentication, Admin Portal security, catalog sync, and storing your cookie consent choices. They cannot be disabled through the preference panel.</p>

<h2>5. Functional Cookies</h2>
<p>These remember optional customer preferences such as membership display state, preferred language, or saved website preferences where applicable. You may enable or disable them at any time.</p>

<h2>6. Analytics Cookies</h2>
<p>These help us understand page visits, navigation, and browsing patterns using privacy-respecting aggregate reporting. First-party analytics calls (<code>/api/public/track</code> and <code>/api/public/customer-activity</code>) and third-party analytics beacons remain blocked until you grant Analytics consent.</p>

<h2>7. Marketing Cookies</h2>
<p>These support promotional banner measurement (<code>/api/public/ad-event</code>) and relevant advertising performance tracking. Marketing tracking remains disabled unless you opt in.</p>

<h2>8. First-Party Cookies</h2>
<p>First-party storage items and event endpoints are set and controlled directly by AR VISION Eye Care on this website.</p>

<h2>9. Third-Party Cookies</h2>
<p>The base page markup references Cloudflare Web Analytics (<code>beacon.min.js</code>). It is blocked from loading by the server/consent gate unless you grant Analytics consent. No other active third-party advertising pixel is enabled prior to consent.</p>

<h2>10. Cookie Duration</h2>
<p>Session storage (such as <code>ar_vision_session_id</code>) expires when your browser tab or session ends. Persistent <code>localStorage</code> items remain until you log out, withdraw consent, or clear your browser data.</p>

<h2>11. How to Manage Cookies</h2>
<p>Click <strong>Cookie Settings</strong> in the footer at any time to open the preference panel and enable or disable Functional, Analytics, or Marketing categories. You can also manage or clear browser storage directly through your browser settings.</p>

<h2>12. How to Withdraw Consent</h2>
<p>To withdraw consent, open <strong>Cookie Settings</strong>, toggle off the optional categories you wish to revoke (or click <strong>REJECT OPTIONAL COOKIES</strong>), and save. AR VISION Eye Care immediately stops optional tracking beacons and removes optional client-side identifiers.</p>

<h2>13. Changes to Cookie Policy</h2>
<p>If our cookies, tracking technologies, or consent purposes materially change, we will update this page, increment the policy version, and prompt you to review your preferences again.</p>

<h2>14. Contact Information</h2>
<p>If you have questions about this Cookie Policy, please contact AR VISION Eye Care at <strong>[PRIVACY CONTACT EMAIL PLACEHOLDER]</strong> or <strong>[BUSINESS ADDRESS PLACEHOLDER]</strong>.</p>
""".strip()

DEFAULT_OTHER_POLICIES = {
    "terms-and-conditions": {
        "title": "Terms & Conditions",
        "html": (
            '<div class="arv-policy-notice"><strong>Placeholder Notice:</strong> Update these terms with your verified legal terms via the Admin Portal.</div>'
            '<h2>1. Use of Website</h2><p>By accessing AR VISION Eye Care, you agree to use the website lawfully and provide accurate information when creating an account or placing an order.</p>'
            '<h2>2. Products &amp; Pricing</h2><p><strong>[PRICING &amp; TAX POLICY PLACEHOLDER]</strong></p>'
            '<h2>3. Orders &amp; Prescriptions</h2><p><strong>[ORDER CONFIRMATION &amp; PRESCRIPTION VERIFICATION PLACEHOLDER]</strong></p>'
            '<h2>4. Governing Law</h2><p><strong>[JURISDICTION &amp; GOVERNING LAW PLACEHOLDER]</strong></p>'
        ),
    },
    "return-refund-policy": {
        "title": "Return and Refund Policy",
        "html": (
            '<div class="arv-policy-notice"><strong>Placeholder Notice:</strong> Update this policy with your verified return window, conditions, and refund timelines via the Admin Portal.</div>'
            '<h2>1. Return Window</h2><p><strong>[RETURN WINDOW PLACEHOLDER — e.g., number of days from delivery]</strong></p>'
            '<h2>2. Eligible Items</h2><p><strong>[RETURN ELIGIBILITY CONDITIONS PLACEHOLDER]</strong></p>'
            '<h2>3. Refund Process</h2><p><strong>[REFUND METHOD &amp; PROCESSING TIMELINE PLACEHOLDER]</strong></p>'
        ),
    },
    "shipping-policy": {
        "title": "Shipping Policy",
        "html": (
            '<div class="arv-policy-notice"><strong>Placeholder Notice:</strong> Update this policy with your verified shipping zones, fees, and delivery estimates via the Admin Portal.</div>'
            '<h2>1. Processing Time</h2><p><strong>[ORDER PROCESSING TIME PLACEHOLDER]</strong></p>'
            '<h2>2. Delivery Areas &amp; Charges</h2><p><strong>[SHIPPING ZONES &amp; CHARGES PLACEHOLDER]</strong></p>'
            '<h2>3. Order Tracking</h2><p><strong>[TRACKING &amp; COURIER DETAILS PLACEHOLDER]</strong></p>'
        ),
    },
    "disclaimer": {
        "title": "Disclaimer",
        "html": (
            '<div class="arv-policy-notice"><strong>Placeholder Notice:</strong> Review and update this disclaimer with your verified legal details via the Admin Portal.</div>'
            '<h2>1. General Information</h2><p>The information provided on the AR VISION Eye Care website is for general informational and shopping purposes only. While we strive to keep catalog, pricing, and availability details accurate, occasional typographical or inventory errors may occur.</p>'
            '<h2>2. Optical &amp; Medical Advice</h2><p>Website content, frame guides, and AI assistant responses do not constitute professional medical diagnosis or prescription advice. Please consult a qualified optometrist or eye-care professional for clinical eye examinations and prescriptions.</p>'
            '<h2>3. Product Representation</h2><p>Product images are for illustrative purposes; actual frame colors and finishes may vary slightly depending on your screen settings and lighting conditions.</p>'
            '<h2>4. External Links</h2><p>This website may contain links to third-party sites. AR VISION Eye Care does not control or endorse the content, privacy practices, or availability of external websites.</p>'
        ),
    },
    "contact-us": {
        "title": "Contact Us",
        "html": (
            '<div class="arv-policy-notice"><strong>Placeholder Notice:</strong> Update these fields with your verified business contact information via the Admin Portal.</div>'
            '<h2>AR VISION Eye Care</h2>'
            '<ul>'
            '<li><strong>Address:</strong> [BUSINESS ADDRESS PLACEHOLDER]</li>'
            '<li><strong>Email:</strong> [SUPPORT EMAIL PLACEHOLDER]</li>'
            '<li><strong>Phone:</strong> [SUPPORT PHONE PLACEHOLDER]</li>'
            '<li><strong>Hours:</strong> [OPERATING HOURS PLACEHOLDER]</li>'
            '</ul>'
        ),
    },
}


def init_privacy_tables(conn):
    conn.execute("""
        CREATE TABLE IF NOT EXISTS privacy_settings (
            key TEXT PRIMARY KEY,
            value_json TEXT NOT NULL,
            status TEXT DEFAULT 'published',
            updated_by TEXT DEFAULT 'system',
            updated_at TEXT NOT NULL
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS privacy_policies (
            slug TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            content_html TEXT NOT NULL,
            draft_html TEXT DEFAULT '',
            version TEXT DEFAULT '1.0',
            effective_date TEXT DEFAULT '',
            status TEXT DEFAULT 'published',
            updated_by TEXT DEFAULT 'system',
            updated_at TEXT NOT NULL
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS cookie_inventory (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            provider TEXT DEFAULT '',
            technology TEXT DEFAULT '',
            purpose TEXT NOT NULL,
            duration TEXT DEFAULT '',
            consent_required TEXT DEFAULT '',
            is_active INTEGER DEFAULT 1,
            updated_at TEXT NOT NULL
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS consent_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            consent_id TEXT UNIQUE NOT NULL,
            visitor_id TEXT NOT NULL,
            user_id INTEGER,
            necessary INTEGER DEFAULT 1,
            functional INTEGER DEFAULT 0,
            analytics INTEGER DEFAULT 0,
            marketing INTEGER DEFAULT 0,
            action TEXT NOT NULL,
            policy_version TEXT NOT NULL,
            fingerprint TEXT DEFAULT '',
            consented_at TEXT NOT NULL,
            withdrawn_at TEXT DEFAULT ''
        )
    """)
    conn.execute("CREATE INDEX IF NOT EXISTS idx_consent_visitor ON consent_records(visitor_id)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_consent_version ON consent_records(policy_version)")

    ts = now_iso()
    tday = today_iso()

    # Seed banner settings once
    if not conn.execute("SELECT 1 FROM privacy_settings WHERE key='banner_config'").fetchone():
        conn.execute(
            "INSERT INTO privacy_settings (key, value_json, status, updated_by, updated_at) VALUES (?, ?, 'published', 'system', ?)",
            ("banner_config", json.dumps(DEFAULT_BANNER_CONFIG), ts),
        )

    # Seed Privacy Policy & Cookie Policy & supporting footer pages
    def _seed_policy(slug, title, html):
        if not conn.execute("SELECT 1 FROM privacy_policies WHERE slug=?", (slug,)).fetchone():
            conn.execute(
                """INSERT INTO privacy_policies
                   (slug, title, content_html, draft_html, version, effective_date, status, updated_by, updated_at)
                   VALUES (?, ?, ?, ?, '1.0', ?, 'published', 'system', ?)""",
                (slug, title, html, html, tday, ts),
            )

    _seed_policy("privacy-policy", "Privacy Policy", DEFAULT_PRIVACY_POLICY_HTML)
    _seed_policy("cookie-policy", "Cookie Policy", DEFAULT_COOKIE_POLICY_HTML)
    for slug, info in DEFAULT_OTHER_POLICIES.items():
        _seed_policy(slug, info["title"], info["html"])

    # Seed actual cookie inventory once
    cnt = conn.execute("SELECT COUNT(*) FROM cookie_inventory").fetchone()[0]
    if cnt == 0:
        for item in DEFAULT_COOKIE_INVENTORY:
            conn.execute(
                """INSERT INTO cookie_inventory
                   (name, category, provider, technology, purpose, duration, consent_required, is_active, updated_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)""",
                (
                    item["name"], item["category"], item["provider"], item["technology"],
                    item["purpose"], item["duration"], item["consent_required"], ts,
                ),
            )


def get_banner_config(conn):
    row = conn.execute("SELECT value_json, updated_at FROM privacy_settings WHERE key='banner_config'").fetchone()
    if row:
        try:
            cfg = json.loads(row["value_json"])
            if isinstance(cfg, dict):
                merged = dict(DEFAULT_BANNER_CONFIG)
                merged.update(cfg)
                if not isinstance(merged.get("categories"), list) or not merged["categories"]:
                    merged["categories"] = DEFAULT_CATEGORIES
                # Enforce necessary locked + optional never default enabled
                for cat in merged["categories"]:
                    if cat.get("key") == "necessary":
                        cat["locked"] = True
                        cat["default_enabled"] = True
                    else:
                        cat["locked"] = False
                        cat["default_enabled"] = False
                return merged
        except Exception:
            pass
    return dict(DEFAULT_BANNER_CONFIG)


def get_cookie_inventory(conn, active_only=True):
    q = "SELECT * FROM cookie_inventory"
    if active_only:
        q += " WHERE is_active = 1"
    q += " ORDER BY CASE category WHEN 'necessary' THEN 1 WHEN 'functional' THEN 2 WHEN 'analytics' THEN 3 WHEN 'marketing' THEN 4 ELSE 5 END, id ASC"
    return [dict(r) for r in conn.execute(q).fetchall()]


def get_policy(conn, slug, include_draft=False):
    row = conn.execute("SELECT * FROM privacy_policies WHERE slug=?", (slug,)).fetchone()
    if not row:
        return None
    d = dict(row)
    if not include_draft:
        d.pop("draft_html", None)
    return d


def get_all_policies(conn):
    rows = conn.execute("SELECT * FROM privacy_policies ORDER BY slug ASC").fetchall()
    return [dict(r) for r in rows]


def get_public_privacy_config(conn):
    banner = get_banner_config(conn)
    inventory = get_cookie_inventory(conn, active_only=True)
    priv = get_policy(conn, "privacy-policy")
    cook = get_policy(conn, "cookie-policy")
    return {
        "ok": True,
        "banner": banner,
        "policy_version": str(banner.get("policy_version") or "1.0"),
        "privacy_policy_version": str((priv or {}).get("version") or "1.0"),
        "cookie_policy_version": str((cook or {}).get("version") or "1.0"),
        "inventory": inventory,
    }


def _normalize_bool(v):
    if isinstance(v, bool):
        return 1 if v else 0
    if isinstance(v, (int, float)):
        return 1 if int(v) != 0 else 0
    if isinstance(v, str):
        return 1 if v.strip().lower() in ("1", "true", "yes", "on") else 0
    return 0


def record_consent(conn, body):
    visitor_id = str(body.get("visitor_id") or "").strip()[:128]
    if not visitor_id:
        return {"ok": False, "error": "visitor_id is required"}

    banner = get_banner_config(conn)
    active_version = str(banner.get("policy_version") or "1.0")
    policy_version = str(body.get("policy_version") or active_version).strip()[:32]

    action = str(body.get("action") or "customize").strip().lower()
    if action not in ("accept_all", "reject_optional", "customize", "withdraw"):
        return {"ok": False, "error": "Invalid consent action"}

    # Server-side validation of categories (necessary is always 1)
    necessary = 1
    if action == "accept_all":
        functional, analytics, marketing = 1, 1, 1
    elif action in ("reject_optional", "withdraw"):
        functional, analytics, marketing = 0, 0, 0
    else:
        cats = body.get("categories") if isinstance(body.get("categories"), dict) else body
        functional = _normalize_bool(cats.get("functional"))
        analytics = _normalize_bool(cats.get("analytics"))
        marketing = _normalize_bool(cats.get("marketing"))

    user_id = body.get("user_id")
    try:
        user_id = int(user_id) if user_id not in (None, "", "null") else None
    except (ValueError, TypeError):
        user_id = None

    fingerprint = f"{visitor_id}|{policy_version}|{action}|{functional}{analytics}{marketing}"
    ts = now_iso()

    # Prevent duplicate identical consecutive consent records for same visitor & version
    existing = conn.execute(
        """SELECT consent_id, fingerprint, action, functional, analytics, marketing, policy_version, consented_at, withdrawn_at
           FROM consent_records
           WHERE visitor_id = ?
           ORDER BY id DESC LIMIT 1""",
        (visitor_id,),
    ).fetchone()
    if existing and existing["fingerprint"] == fingerprint:
        return {
            "ok": True,
            "deduplicated": True,
            "consent": {
                "consent_id": existing["consent_id"],
                "visitor_id": visitor_id,
                "action": existing["action"],
                "categories": {
                    "necessary": True,
                    "functional": bool(existing["functional"]),
                    "analytics": bool(existing["analytics"]),
                    "marketing": bool(existing["marketing"]),
                },
                "policy_version": existing["policy_version"],
                "consented_at": existing["consented_at"],
                "withdrawn_at": existing["withdrawn_at"],
            },
        }

    withdrawn_at = ts if action == "withdraw" else ""
    if action == "withdraw" and existing and not existing["withdrawn_at"]:
        conn.execute("UPDATE consent_records SET withdrawn_at=? WHERE consent_id=?", (ts, existing["consent_id"]))

    consent_id = f"CNS-{uuid.uuid4().hex[:12].upper()}"
    conn.execute(
        """INSERT INTO consent_records
           (consent_id, visitor_id, user_id, necessary, functional, analytics, marketing,
            action, policy_version, fingerprint, consented_at, withdrawn_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            consent_id, visitor_id, user_id, necessary, functional, analytics, marketing,
            action, policy_version, fingerprint, ts, withdrawn_at,
        ),
    )
    return {
        "ok": True,
        "deduplicated": False,
        "consent": {
            "consent_id": consent_id,
            "visitor_id": visitor_id,
            "action": action,
            "categories": {
                "necessary": True,
                "functional": bool(functional),
                "analytics": bool(analytics),
                "marketing": bool(marketing),
            },
            "policy_version": policy_version,
            "consented_at": ts,
            "withdrawn_at": withdrawn_at,
        },
    }


def get_latest_consent(conn, visitor_id):
    visitor_id = str(visitor_id or "").strip()[:128]
    if not visitor_id:
        return {"ok": True, "consent": None}
    row = conn.execute(
        """SELECT consent_id, visitor_id, necessary, functional, analytics, marketing, action, policy_version, consented_at, withdrawn_at
           FROM consent_records
           WHERE visitor_id = ?
           ORDER BY id DESC LIMIT 1""",
        (visitor_id,),
    ).fetchone()
    if not row:
        return {"ok": True, "consent": None}
    return {
        "ok": True,
        "consent": {
            "consent_id": row["consent_id"],
            "visitor_id": row["visitor_id"],
            "action": row["action"],
            "categories": {
                "necessary": True,
                "functional": bool(row["functional"]),
                "analytics": bool(row["analytics"]),
                "marketing": bool(row["marketing"]),
            },
            "policy_version": row["policy_version"],
            "consented_at": row["consented_at"],
            "withdrawn_at": row["withdrawn_at"],
        },
    }


def get_consent_analytics(conn):
    # Aggregate latest decision per unique visitor (privacy-respecting)
    rows = conn.execute("""
        SELECT cr.action, cr.functional, cr.analytics, cr.marketing
        FROM consent_records cr
        INNER JOIN (
            SELECT visitor_id, MAX(id) AS max_id
            FROM consent_records
            GROUP BY visitor_id
        ) latest ON cr.id = latest.max_id
    """).fetchall()

    total_visitors = len(rows)
    accept_all = 0
    reject_optional = 0
    customized = 0
    necessary_only = 0
    cat_counts = {"necessary": total_visitors, "functional": 0, "analytics": 0, "marketing": 0}

    for r in rows:
        act = r["action"]
        f, a, m = bool(r["functional"]), bool(r["analytics"]), bool(r["marketing"])
        if act == "accept_all":
            accept_all += 1
        elif act in ("reject_optional", "withdraw"):
            reject_optional += 1
        else:
            customized += 1
        if not f and not a and not m:
            necessary_only += 1
        if f:
            cat_counts["functional"] += 1
        if a:
            cat_counts["analytics"] += 1
        if m:
            cat_counts["marketing"] += 1

    total_records = conn.execute("SELECT COUNT(*) FROM consent_records").fetchone()[0]

    def _pct(n):
        return round((n / total_visitors) * 100, 1) if total_visitors > 0 else 0.0

    return {
        "total_visitors": total_visitors,
        "total_records": total_records,
        "accept_all_count": accept_all,
        "reject_optional_count": reject_optional,
        "customized_count": customized,
        "necessary_only_count": necessary_only,
        "distribution": {
            "accept_all_pct": _pct(accept_all),
            "reject_optional_pct": _pct(reject_optional),
            "customized_pct": _pct(customized),
            "necessary_only_pct": _pct(necessary_only),
        },
        "category_counts": cat_counts,
    }


def save_banner_config(conn, body, actor="admin"):
    current = get_banner_config(conn)
    updated = dict(current)
    for k in ("enabled", "policy_version", "heading", "description", "accept_all_label",
              "reject_optional_label", "customize_label", "save_preferences_label"):
        if k in body:
            updated[k] = bool(body[k]) if k == "enabled" else str(body[k]).strip()

    if isinstance(body.get("categories"), list) and body["categories"]:
        cleaned = []
        for cat in body["categories"]:
            key = str(cat.get("key") or "").strip().lower()
            if key not in ("necessary", "functional", "analytics", "marketing"):
                continue
            examples = cat.get("examples")
            if isinstance(examples, str):
                examples = [x.strip() for x in examples.splitlines() if x.strip()]
            elif not isinstance(examples, list):
                examples = []
            cleaned.append({
                "key": key,
                "title": str(cat.get("title") or key.title()).strip(),
                "purpose": str(cat.get("purpose") or "").strip(),
                "examples": examples,
                "locked": key == "necessary",
                "default_enabled": key == "necessary",  # Optional NEVER pre-selected
            })
        if cleaned:
            updated["categories"] = cleaned

    ts = now_iso()
    conn.execute(
        """INSERT INTO privacy_settings (key, value_json, status, updated_by, updated_at)
           VALUES ('banner_config', ?, 'published', ?, ?)
           ON CONFLICT(key) DO UPDATE SET
             value_json = excluded.value_json,
             updated_by = excluded.updated_by,
             updated_at = excluded.updated_at""",
        (json.dumps(updated), actor, ts),
    )
    return {"ok": True, "banner": updated}


def save_policy(conn, body, actor="admin"):
    slug = str(body.get("slug") or "").strip().lower()
    allowed = {"privacy-policy", "cookie-policy", "terms-and-conditions", "return-refund-policy", "shipping-policy", "disclaimer", "contact-us"}
    if slug not in allowed:
        return {"ok": False, "error": "Invalid policy slug"}

    mode = str(body.get("mode") or "draft").strip().lower()  # draft | publish
    title = str(body.get("title") or slug.replace("-", " ").title()).strip()
    html = str(body.get("content_html") or "")
    version = str(body.get("version") or "1.0").strip()[:32]
    eff_date = str(body.get("effective_date") or today_iso()).strip()[:32]
    ts = now_iso()

    existing = conn.execute("SELECT * FROM privacy_policies WHERE slug=?", (slug,)).fetchone()
    if mode == "publish":
        if existing:
            conn.execute(
                """UPDATE privacy_policies
                   SET title=?, content_html=?, draft_html=?, version=?, effective_date=?, status='published', updated_by=?, updated_at=?
                   WHERE slug=?""",
                (title, html, html, version, eff_date, actor, ts, slug),
            )
        else:
            conn.execute(
                """INSERT INTO privacy_policies
                   (slug, title, content_html, draft_html, version, effective_date, status, updated_by, updated_at)
                   VALUES (?, ?, ?, ?, ?, ?, 'published', ?, ?)""",
                (slug, title, html, html, version, eff_date, actor, ts),
            )
    else:
        if existing:
            conn.execute(
                """UPDATE privacy_policies
                   SET title=?, draft_html=?, version=?, effective_date=?, status='draft', updated_by=?, updated_at=?
                   WHERE slug=?""",
                (title, html, version, eff_date, actor, ts, slug),
            )
        else:
            conn.execute(
                """INSERT INTO privacy_policies
                   (slug, title, content_html, draft_html, version, effective_date, status, updated_by, updated_at)
                   VALUES (?, ?, ?, ?, ?, ?, 'draft', ?, ?)""",
                (slug, title, html, html, version, eff_date, actor, ts),
            )
    return {"ok": True, "policy": get_policy(conn, slug, include_draft=True)}


def save_inventory_item(conn, body):
    action = str(body.get("action") or "save").strip().lower()
    if action == "delete":
        item_id = int(body.get("id") or 0)
        conn.execute("DELETE FROM cookie_inventory WHERE id=?", (item_id,))
        return {"ok": True, "inventory": get_cookie_inventory(conn, active_only=False)}

    name = str(body.get("name") or "").strip()
    category = str(body.get("category") or "necessary").strip().lower()
    purpose = str(body.get("purpose") or "").strip()
    if not name or not purpose:
        return {"ok": False, "error": "Name and purpose are required"}
    if category not in ("necessary", "functional", "analytics", "marketing"):
        return {"ok": False, "error": "Invalid cookie category"}

    provider = str(body.get("provider") or "").strip()
    technology = str(body.get("technology") or "").strip()
    duration = str(body.get("duration") or "").strip()
    consent_req = str(body.get("consent_required") or ("No (Strictly Necessary)" if category == "necessary" else f"Yes ({category.title()})")).strip()
    is_active = _normalize_bool(body.get("is_active", 1))
    ts = now_iso()

    item_id = body.get("id")
    if item_id and str(item_id).isdigit():
        conn.execute(
            """UPDATE cookie_inventory
               SET name=?, category=?, provider=?, technology=?, purpose=?, duration=?, consent_required=?, is_active=?, updated_at=?
               WHERE id=?""",
            (name, category, provider, technology, purpose, duration, consent_req, is_active, ts, int(item_id)),
        )
    else:
        conn.execute(
            """INSERT INTO cookie_inventory
               (name, category, provider, technology, purpose, duration, consent_required, is_active, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (name, category, provider, technology, purpose, duration, consent_req, is_active, ts),
        )
    return {"ok": True, "inventory": get_cookie_inventory(conn, active_only=False)}


def get_consent_records(conn, limit=100, offset=0):
    limit = max(1, min(int(limit or 100), 500))
    offset = max(0, int(offset or 0))
    rows = conn.execute(
        """SELECT consent_id, visitor_id, user_id, necessary, functional, analytics, marketing,
                  action, policy_version, consented_at, withdrawn_at
           FROM consent_records
           ORDER BY id DESC LIMIT ? OFFSET ?""",
        (limit, offset),
    ).fetchall()
    total = conn.execute("SELECT COUNT(*) FROM consent_records").fetchone()[0]
    return {"ok": True, "total": total, "records": [dict(r) for r in rows]}
