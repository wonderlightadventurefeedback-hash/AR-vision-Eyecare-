import os
import re
import io
import csv
import json
import time
import zlib
import math
import uuid
import base64
import zipfile
import datetime
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

try:
    from pypdf import PdfReader as _PdfReader
except Exception:
    try:
        from PyPDF2 import PdfReader as _PdfReader
    except Exception:
        _PdfReader = None


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


KB_CATEGORIES = [
    "Company Information",
    "Business Details",
    "Product Catalog",
    "Product Specifications",
    "Product Warranty",
    "Shipping & Delivery Policies",
    "Return & Refund Policies",
    "Payment Methods",
    "FAQs",
    "Terms & Conditions",
    "Customer Support Information",
    "Offers & Discounts",
    "Uploaded Document",
    "Approved Answer",
]

DEFAULT_AI_SETTINGS = {
    "enabled": True,
    "bot_name": "AR Vision AI Assistant",
    "welcome_message_en": "Hello! 👋 I'm the AR Vision AI Shopping Assistant. Ask me about eyeglasses, sunglasses, live prices, stock availability, discounts, eye tests, delivery, or your orders!",
    "welcome_message_hi": "नमस्ते! 👋 मैं AR Vision AI असिस्टेंट हूँ। आप मुझसे चश्मे, सनग्लासेस, कीमत, स्टॉक, ऑफ़र, डिलीवरी या अपने ऑर्डर के बारे में पूछ सकते हैं!",
    "business_hours": "10:00 AM – 09:30 PM IST (Monday to Sunday)",
    "human_support_available": True,
    "escalation_confidence_threshold": 0.42,
    "auto_escalate_keywords": "human,agent,representative,executive,manager,call me,speak to someone,real person,complaint,escalate,talk to support",
    "default_language": "auto",
    "personality_tone": "friendly_professional",
    "max_response_length": 750,
    "auto_sync_products": True,
    "retention_days": 90,
    "llm_provider": "builtin_hybrid",
    "llm_api_key": "",
    "llm_model": "gemini-2.0-flash",
}

DEFAULT_KB_ENTRIES = [
    (
        "Company Information",
        "About AR Vision Eye Care",
        "AR Vision Eye Care is India's premier omni-channel optical and eyewear destination offering handcrafted prescription eyeglasses, polarized UV400 sunglasses, blue-cut computer glasses, kids eyewear, contact lenses, and certified 12-step computerized eye examinations across flagship optical stores and online.",
        "about,company,who are you,ar vision,eye care,brand,overview,store",
        "manual",
        "en",
    ),
    (
        "Business Details",
        "Business Hours, Headquarters & Contact Details",
        "Our online storefront and AI assistant operate 24/7. Flagship optical stores & human customer support are open 10:00 AM to 09:30 PM IST, 7 days a week. Toll-Free Helpline: 1800-111-111 | Email: support@arvisioneyecare.com | Flagship Store: F-14, Inner Circle, Connaught Place, New Delhi - 110001.",
        "hours,timings,open,contact,phone,email,helpline,address,headquarters,business details,call",
        "manual",
        "en",
    ),
    (
        "Shipping & Delivery Policies",
        "Shipping Charges & Delivery Timelines",
        "Standard Shipping is FREE on all orders above ₹999 (₹99 flat delivery charge on orders below ₹999). Non-prescription sunglasses and frames dispatch within 24 hours and deliver in 2–4 business days across metro cities (4–6 days pan-India). Custom prescription eyeglasses take 3–5 business days after lab lens fitting. Express insured delivery is available via Delhivery, BlueDart, and Shiprocket with live tracking.",
        "shipping,delivery,charges,fee,cost,free shipping,how long,days,dispatch,courier,tracking,deliver,time",
        "manual",
        "en",
    ),
    (
        "Return & Refund Policies",
        "14-Day Hassle-Free Return, Exchange & Refund Policy",
        "AR Vision Eye Care offers a 14-day No-Questions-Asked Return & Exchange policy from the date of delivery for all eyeglasses and sunglasses (unused, in original case with cloth and tags). Refunds for prepaid orders are credited back to the original payment method within 5–7 business days after quality check; COD refunds are processed via UPI/bank transfer. Contact lenses are returnable only if the box seal is unopened.",
        "return,refund,exchange,money back,replace,cancellation,cancel,policy,damaged,wrong item",
        "manual",
        "en",
    ),
    (
        "Product Warranty",
        "1-Year Comprehensive Frame & Lens Warranty",
        "Every pair of AR Vision Eye Care eyeglasses and sunglasses includes a 1-Year Manufacturer Warranty covering frame manufacturing defects, hinge issues, and anti-glare/blue-cut lens coating peeling. Free lifetime nose-pad replacement, screw tightening, and ultrasonic frame cleaning are available at all AR Vision stores.",
        "warranty,guarantee,repair,broken,coating,peeling,service,hinge,nose pad,replacement",
        "manual",
        "en",
    ),
    (
        "Payment Methods",
        "Accepted Payment Options & Security",
        "We accept UPI (GPay, PhonePe, Paytm), Credit & Debit Cards (Visa, Mastercard, RuPay, Amex), Net Banking, Wallets, No-Cost EMI on orders above ₹3,000, and Cash on Delivery (COD) on eligible pincodes. All online payments are 256-bit SSL encrypted and PCI-DSS compliant.",
        "payment,pay,upi,gpay,phonepe,paytm,card,credit,debit,cod,cash on delivery,emi,net banking,secure",
        "manual",
        "en",
    ),
    (
        "FAQs",
        "Free Computerized Eye Test & Home Try-On (HTO)",
        "You can book a FREE 12-Step Computerized Eye Exam at any of our stores (/stores) or schedule a Home Eye Test & Try-On (/HTO) where a certified optometrist visits your doorstep with portable laser testing equipment and 100+ bestselling frames to try on.",
        "eye test,checkup,optometrist,home try on,hto,prescription,power,book appointment,free eye exam",
        "manual",
        "en",
    ),
    (
        "FAQs",
        "Prescription Lens Options & Blue-Cut Protection",
        "All eyeglasses can be ordered as Frame Only, Zero Power Computer Blue-Cut Glasses, Single Vision Prescription (Anti-Glare or Hydrophobic Blue-Cut), or Progressive Bifocal lenses. Blue-cut lenses block harmful HEV blue light from laptops and smartphones to reduce digital eye strain and headaches.",
        "lens,blue cut,anti glare,computer glasses,screen,prescription,single vision,progressive,zero power,eye strain",
        "manual",
        "en",
    ),
    (
        "Offers & Discounts",
        "Gold Membership & Active Promo Offers",
        "Join AR Vision Gold Membership for Buy 1 Get 1 Free (BOGO) across Vincent Chase, John Jacobs, and AR Vision Air collections! Use code WELCOME20 for Flat 20% OFF on your first order, ARVISIONGOLD for ₹500 OFF + BOGO perks, or FREESHIP for free express delivery & ₹100 cashback. Visit /offers for all current deals.",
        "gold,membership,bogo,buy 1 get 1,offer,discount,coupon,promo,code,sale,cashback,deal",
        "manual",
        "en",
    ),
    (
        "Terms & Conditions",
        "Terms of Service & Privacy Policy",
        "All listed prices are inclusive of applicable GST (12% on eyewear frames & lenses). Orders are confirmed subject to real-time inventory verification. Customer personal data, prescriptions, and order records are strictly confidential and accessible only to the authenticated customer and authorized administrators.",
        "terms,conditions,privacy,gst,tax,invoice,bill,legal,data security,policy",
        "manual",
        "en",
    ),
    (
        "Customer Support Information",
        "How to Reach Human Support & Raise a Ticket",
        "If you need human assistance for complex prescription advice, bulk corporate orders, order modifications, or complaints, simply type 'talk to human' or click the 'Human Support' button in this chat. Our support desk is reachable at 1800-111-111 or support@arvisioneyecare.com (10:00 AM – 09:30 PM IST).",
        "support,helpdesk,ticket,complaint,human,agent,customer care,helpline,escalate",
        "manual",
        "en",
    ),
]


def init_ai_tables(conn):
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS ai_knowledge_base (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category TEXT NOT NULL DEFAULT 'FAQs',
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            keywords TEXT DEFAULT '',
            source_type TEXT DEFAULT 'manual',
            source_file TEXT DEFAULT '',
            language TEXT DEFAULT 'en',
            is_active INTEGER DEFAULT 1,
            updated_by TEXT DEFAULT 'admin',
            updated_at TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS ai_uploaded_docs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL,
            file_type TEXT NOT NULL,
            file_size INTEGER DEFAULT 0,
            extracted_chunks INTEGER DEFAULT 0,
            status TEXT DEFAULT 'indexed',
            uploaded_by TEXT DEFAULT 'admin',
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS ai_chat_sessions (
            session_id TEXT PRIMARY KEY,
            customer_id INTEGER,
            customer_name TEXT DEFAULT 'Website Visitor',
            email TEXT DEFAULT '',
            phone TEXT DEFAULT '',
            status TEXT DEFAULT 'ai_active',
            assigned_agent TEXT DEFAULT '',
            escalated_ticket_no TEXT DEFAULT '',
            language TEXT DEFAULT 'en',
            satisfaction_rating INTEGER,
            satisfaction_feedback TEXT DEFAULT '',
            total_messages INTEGER DEFAULT 0,
            ai_handled_count INTEGER DEFAULT 0,
            escalation_reason TEXT DEFAULT '',
            converted_order_number TEXT DEFAULT '',
            last_message TEXT DEFAULT '',
            last_active_at TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS ai_chat_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            sender_role TEXT NOT NULL,
            sender_name TEXT DEFAULT '',
            message TEXT NOT NULL,
            intent TEXT DEFAULT '',
            confidence REAL DEFAULT 1.0,
            response_time_ms INTEGER DEFAULT 0,
            products_json TEXT DEFAULT '[]',
            kb_sources_json TEXT DEFAULT '[]',
            is_unanswered INTEGER DEFAULT 0,
            is_read INTEGER DEFAULT 1,
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS ai_unanswered_questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            customer_name TEXT DEFAULT 'Website Visitor',
            question TEXT NOT NULL,
            ai_response TEXT DEFAULT '',
            status TEXT DEFAULT 'pending',
            approved_answer TEXT DEFAULT '',
            approved_category TEXT DEFAULT 'FAQs',
            resolved_by TEXT DEFAULT '',
            resolved_at TEXT DEFAULT '',
            created_at TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS ai_settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            settings_json TEXT NOT NULL,
            updated_by TEXT DEFAULT 'admin',
            updated_at TEXT NOT NULL
        )
    """)

    # Seed settings
    if cur.execute("SELECT COUNT(*) FROM ai_settings").fetchone()[0] == 0:
        cur.execute(
            "INSERT INTO ai_settings (id, settings_json, updated_by, updated_at) VALUES (1, ?, 'system', ?)",
            (json.dumps(DEFAULT_AI_SETTINGS), now_iso()),
        )

    # Seed accurate website & policy knowledge base entries when KB is empty
    if cur.execute("SELECT COUNT(*) FROM ai_knowledge_base").fetchone()[0] == 0:
        ts = now_iso()
        website_kb = [
            (
                "Company Information",
                "About AR Vision Eye Care",
                "AR Vision Eye Care offers eyeglasses, sunglasses, computer/blue-cut lenses, contact lenses, online ordering, Wishlist, Cart, and eye test / Home Try-On booking. Browse collections at /eyeglasses, /sunglasses, /contact-lenses, /offers, and /stores.",
                "about,company,who are you,ar vision,eye care,brand,overview,website",
                "manual",
                "en",
            ),
            (
                "FAQs",
                "Sign Up, Sign In & Email OTP Verification",
                "Click Login / Sign Up in the top navigation bar to create an account or sign in. During Sign-Up, verify your email using the One-Time Password (OTP) sent to your inbox. If the OTP does not arrive, check your Spam/Junk folder, verify the email address spelling, and retry after a few seconds.",
                "sign up,signup,sign in,signin,login,log in,register,account,otp,verification,password,not coming,email code",
                "manual",
                "en",
            ),
            (
                "Terms & Conditions",
                "Privacy Policy & Data Protection",
                "You can view our latest Privacy Policy at /privacy-policy. It covers information we collect, account/order data, cookies, user rights, account deletion requests, and contact placeholders. Any business-specific details marked in [BRACKETS] can be updated by an administrator in Admin Portal → Privacy & Cookie Management.",
                "privacy,privacy policy,personal data,data protection,delete account,gdpr,data request",
                "manual",
                "en",
            ),
            (
                "Terms & Conditions",
                "Cookie Policy & Cookie Settings",
                "AR Vision Eye Care uses a Cookie Consent popup on first visit with three equal options: Accept All, Reject Optional Cookies, and Customize Cookies. You can change or withdraw consent anytime via Cookie Settings in the footer. Full details and the actual cookie/storage inventory are available at /cookie-policy.",
                "cookie,cookies,cookie policy,cookie settings,consent,tracking,disable cookies,withdraw consent,opt out",
                "manual",
                "en",
            ),
            (
                "Shipping & Delivery Policies",
                "Shipping Policy & Order Tracking",
                "Review our Shipping Policy at /shipping-policy for processing times, delivery areas, charges, and courier tracking details. Signed-in customers can ask me 'where is my order?' to check live order status from their account.",
                "shipping,delivery,charges,fee,cost,dispatch,courier,tracking,deliver,time",
                "manual",
                "en",
            ),
            (
                "Return & Refund Policies",
                "Return and Refund Policy",
                "Review our Return and Refund Policy at /return-refund-policy for return window, eligibility, and refund processing details. If you need assistance with a specific order, sign in and ask me about your order or click Human Support.",
                "return,refund,exchange,money back,replace,cancel,cancellation,policy,damaged,wrong item",
                "manual",
                "en",
            ),
            (
                "Product Warranty",
                "Product Warranty & Care Support",
                "For frame or lens warranty, repair, or coating inquiries, please contact our support team via /contact-us or click Human Support in this chat with your order number and product name.",
                "warranty,guarantee,repair,broken,coating,peeling,service,hinge,nose pad,replacement",
                "manual",
                "en",
            ),
            (
                "Payment Methods",
                "Payment Methods & Receipts",
                "You can complete checkout on /cart using the available payment options shown at checkout. Payment receipts can be viewed and downloaded from your order confirmation/receipt flow.",
                "payment,pay,upi,gpay,phonepe,paytm,card,credit,debit,cod,cash on delivery,emi,net banking,receipt,invoice,bill",
                "manual",
                "en",
            ),
            (
                "FAQs",
                "Free Eye Test & Home Try-On (HTO)",
                "You can book an eye test or Home Try-On at /HTO or browse store locations at /stores. If you have questions about power, prescription lenses, or frame sizing, check /buying-guide or ask our team via Human Support.",
                "eye test,checkup,optometrist,home try on,hto,prescription,power,book appointment,free eye exam",
                "manual",
                "en",
            ),
            (
                "FAQs",
                "Back-in-Stock Alerts, Wishlist & Membership",
                "Save favorite frames on /wishlist. If a product is out of stock, you can subscribe to Back-in-Stock email alerts on that product. Active promotions and membership perks are available on /offers.",
                "wishlist,favorite,out of stock,notify me,restock,back in stock,alert,membership,gold,bogo,offers",
                "manual",
                "en",
            ),
            (
                "Customer Support Information",
                "Contact Us & Human Support",
                "Visit /contact-us for store contact details, or type 'talk to human' / click the Human Support button in this chat to create a support ticket with your full conversation history preserved.",
                "contact,support,helpdesk,ticket,complaint,human,agent,customer care,helpline,escalate",
                "manual",
                "en",
            ),
            (
                "FAQs",
                "Latest Website Updates & Features",
                "Recent AR Vision Eye Care website updates include: (1) Cookie Consent Popup & Customization Panel with persistent Cookie Settings in the footer, (2) dedicated /privacy-policy, /cookie-policy, /terms-and-conditions, /return-refund-policy, /shipping-policy, and /contact-us pages, (3) Email OTP Sign-Up verification, (4) Back-in-Stock notifications & payment receipts, and (5) upgraded Admin Portal Privacy & Cookie Management.",
                "update,updates,new,features,latest,what's new,changes,changelog,website update,recent",
                "manual",
                "en",
            ),
        ]
        for cat, title, content, kw, stype, lng in website_kb:
            cur.execute(
                """INSERT INTO ai_knowledge_base
                   (category, title, content, keywords, source_type, source_file, language, is_active, updated_by, updated_at, created_at)
                   VALUES (?, ?, ?, ?, ?, '', ?, 1, 'system', ?, ?)""",
                (cat, title, content, kw, stype, lng, ts, ts),
            )
    conn.commit()


def get_ai_settings(conn, include_secret=False):
    row = conn.execute("SELECT settings_json, updated_by, updated_at FROM ai_settings WHERE id=1").fetchone()
    cfg = dict(DEFAULT_AI_SETTINGS)
    if row and row["settings_json"]:
        try:
            saved = json.loads(row["settings_json"])
            if isinstance(saved, dict):
                cfg.update(saved)
        except Exception:
            pass
    if not include_secret:
        has_key = bool(str(cfg.get("llm_api_key") or "").strip())
        cfg["has_llm_api_key"] = has_key
        cfg["llm_api_key"] = "••••••••" if has_key else ""
    cfg["updated_by"] = row["updated_by"] if row else "system"
    cfg["updated_at"] = row["updated_at"] if row else now_iso()
    return cfg


def save_ai_settings(conn, updates, actor="admin"):
    current = get_ai_settings(conn, include_secret=True)
    current.pop("updated_by", None)
    current.pop("updated_at", None)
    current.pop("has_llm_api_key", None)

    for k in DEFAULT_AI_SETTINGS.keys():
        if k in updates:
            val = updates[k]
            if k == "llm_api_key":
                # Keep existing key if masked placeholder submitted
                if str(val or "").strip() in ("••••••••", "********"):
                    continue
                current[k] = str(val or "").strip()
            elif k in ("enabled", "human_support_available", "auto_sync_products"):
                current[k] = bool(val)
            elif k in ("max_response_length", "retention_days"):
                try:
                    current[k] = max(100 if k == "max_response_length" else 1, int(val))
                except Exception:
                    pass
            elif k == "escalation_confidence_threshold":
                try:
                    current[k] = min(0.95, max(0.1, float(val)))
                except Exception:
                    pass
            else:
                current[k] = str(val or "").strip()

    ts = now_iso()
    conn.execute(
        "INSERT OR REPLACE INTO ai_settings (id, settings_json, updated_by, updated_at) VALUES (1, ?, ?, ?)",
        (json.dumps(current), actor, ts),
    )
    conn.commit()
    return get_ai_settings(conn, include_secret=False)


def get_public_ai_config(conn):
    cfg = get_ai_settings(conn, include_secret=False)
    return {
        "ok": True,
        "enabled": bool(cfg.get("enabled", True)),
        "bot_name": cfg.get("bot_name") or "AR Vision AI Assistant",
        "welcome_message_en": cfg.get("welcome_message_en"),
        "welcome_message_hi": cfg.get("welcome_message_hi"),
        "business_hours": cfg.get("business_hours"),
        "human_support_available": bool(cfg.get("human_support_available", True)),
        "default_language": cfg.get("default_language") or "auto",
        "quick_prompts": [
            "Show me products under ₹2,000",
            "Which sunglasses are in stock?",
            "What discounts or coupons are available?",
            "What are your delivery & return policies?",
            "Which eyeglasses are best for office/computer?",
            "Track my order status",
        ],
    }


# ==============================================================================
# DOCUMENT PARSER FOR PDF, DOCX, TXT, CSV UPLOADS
# ==============================================================================
def _extract_pdf_text(raw_bytes):
    if _PdfReader is not None:
        try:
            reader = _PdfReader(io.BytesIO(raw_bytes))
            parts = []
            for pg in reader.pages:
                txt = pg.extract_text() or ""
                if txt.strip():
                    parts.append(txt.strip())
            if parts:
                return "\n\n".join(parts)
        except Exception:
            pass
    # Pure-Python fallback PDF text extraction (FlateDecode streams + Tj/TJ operators)
    texts = []
    for match in re.finditer(rb"stream\r?\n(.*?)\r?\nendstream", raw_bytes, re.DOTALL):
        chunk = match.group(1)
        try:
            chunk = zlib.decompress(chunk)
        except Exception:
            pass
        for t in re.findall(rb"\(([^()]{2,200})\)\s*Tj", chunk):
            try:
                s = t.decode("latin-1", errors="ignore").replace(r"\(", "(").replace(r"\)", ")").strip()
                if any(c.isalnum() for c in s):
                    texts.append(s)
            except Exception:
                pass
    if texts:
        return " ".join(texts)
    # Last resort printable ASCII extraction
    ascii_runs = re.findall(rb"[A-Za-z0-9][A-Za-z0-9 ,.:;!?/@%$()-]{8,}", raw_bytes)
    cleaned = [r.decode("latin-1", errors="ignore").strip() for r in ascii_runs[:200]]
    return "\n".join(cleaned)


def _extract_docx_text(raw_bytes):
    parts = []
    with zipfile.ZipFile(io.BytesIO(raw_bytes)) as zf:
        if "word/document.xml" in zf.namelist():
            xml_bytes = zf.read("word/document.xml")
            root = ET.fromstring(xml_bytes)
            for p in root.iter():
                if p.tag.endswith("}p"):
                    runs = [t.text for t in p.iter() if t.tag.endswith("}t") and t.text]
                    line = "".join(runs).strip()
                    if line:
                        parts.append(line)
    return "\n".join(parts)


def parse_and_index_document(conn, filename, raw_bytes, category="Uploaded Document", language="en", actor="admin"):
    ext = os.path.splitext(filename or "")[1].lower().lstrip(".")
    if ext not in ("pdf", "docx", "txt", "csv"):
        return {"ok": False, "error": "Unsupported file type. Allowed: PDF, DOCX, TXT, CSV."}

    entries_to_insert = []
    if ext == "txt":
        text = raw_bytes.decode("utf-8", errors="ignore").strip()
        # Split into paragraphs/sections
        blocks = [b.strip() for b in re.split(r"\n\s*\n+", text) if len(b.strip()) >= 15]
        if not blocks and text:
            blocks = [text]
        for idx, blk in enumerate(blocks[:40], 1):
            lines = [l.strip() for l in blk.splitlines() if l.strip()]
            title = lines[0][:90] if len(lines) > 1 and len(lines[0]) < 95 else f"{filename} — Section {idx}"
            body = "\n".join(lines[1:]) if len(lines) > 1 and len(lines[0]) < 95 else blk
            entries_to_insert.append((title, body))

    elif ext == "csv":
        text = raw_bytes.decode("utf-8-sig", errors="ignore")
        reader = csv.DictReader(io.StringIO(text))
        if reader.fieldnames:
            for idx, row in enumerate(reader, 1):
                if idx > 80:
                    break
                title = (
                    row.get("title") or row.get("Title") or row.get("question") or row.get("Question")
                    or row.get("name") or row.get("Name") or row.get("Product Name")
                    or f"{filename} — Row {idx}"
                )
                content = (
                    row.get("content") or row.get("Content") or row.get("answer") or row.get("Answer")
                    or row.get("description") or row.get("Description")
                )
                if not content:
                    content = " | ".join(f"{k}: {v}" for k, v in row.items() if v is not None and str(v).strip())
                if str(content or "").strip():
                    entries_to_insert.append((str(title)[:110], str(content).strip()))
        else:
            for idx, line in enumerate(text.splitlines()[:60], 1):
                if line.strip():
                    entries_to_insert.append((f"{filename} — Line {idx}", line.strip()))

    elif ext == "docx":
        try:
            text = _extract_docx_text(raw_bytes)
        except Exception as e:
            return {"ok": False, "error": f"Failed to parse DOCX file: {e}"}
        blocks = [b.strip() for b in text.split("\n") if len(b.strip()) >= 12]
        chunk = []
        chunk_idx = 1
        for line in blocks:
            chunk.append(line)
            if sum(len(x) for x in chunk) >= 420:
                entries_to_insert.append((f"{filename} — Part {chunk_idx}", "\n".join(chunk)))
                chunk = []
                chunk_idx += 1
        if chunk:
            entries_to_insert.append((f"{filename} — Part {chunk_idx}", "\n".join(chunk)))

    elif ext == "pdf":
        text = _extract_pdf_text(raw_bytes)
        if not text.strip():
            return {"ok": False, "error": "No readable text found in PDF (scanned image-only PDFs require OCR or TXT/DOCX)."}
        paras = [p.strip() for p in re.split(r"\n\s*\n+", text) if len(p.strip()) >= 15]
        if not paras:
            paras = [text[i:i + 600].strip() for i in range(0, min(len(text), 18000), 600)]
        for idx, p in enumerate(paras[:40], 1):
            entries_to_insert.append((f"{filename} — Excerpt {idx}", p))

    if not entries_to_insert:
        return {"ok": False, "error": "Document contained no extractable knowledge entries."}

    ts = now_iso()
    for title, content in entries_to_insert:
        kws = ",".join(sorted(set(re.findall(r"[a-zA-Z0-9]{3,}", (title + " " + content).lower())))[:20])
        conn.execute(
            """
            INSERT INTO ai_knowledge_base (category, title, content, keywords, source_type, source_file, language, is_active, updated_by, updated_at, created_at)
            VALUES (?, ?, ?, ?, 'upload', ?, ?, 1, ?, ?, ?)
            """,
            (category or "Uploaded Document", title, content, kws, filename, language or "en", actor, ts, ts),
        )

    conn.execute(
        """
        INSERT INTO ai_uploaded_docs (filename, file_type, file_size, extracted_chunks, status, uploaded_by, created_at)
        VALUES (?, ?, ?, ?, 'indexed', ?, ?)
        """,
        (filename, ext, len(raw_bytes), len(entries_to_insert), actor, ts),
    )
    conn.commit()
    return {
        "ok": True,
        "filename": filename,
        "file_type": ext,
        "extracted_chunks": len(entries_to_insert),
    }


# ==============================================================================
# SMART HYBRID NLU + LIVE DATABASE RAG CHATBOT ENGINE
# ==============================================================================
STOPWORDS = {
    "the", "is", "are", "was", "were", "a", "an", "of", "to", "in", "on", "for", "with", "at", "by", "from",
    "this", "that", "these", "those", "it", "its", "i", "me", "my", "we", "our", "you", "your", "can", "could",
    "would", "should", "do", "does", "did", "have", "has", "had", "be", "been", "being", "what", "which", "who",
    "whom", "where", "when", "why", "how", "please", "plz", "pls", "tell", "show", "give", "want", "need",
    "looking", "find", "get", "any", "some", "about", "there", "here", "and", "or", "but", "not", "if", "so",
    "hai", "hain", "ka", "ki", "ke", "ko", "mein", "me", "se", "kya", "mujhe", "chahiye", "batao", "dikhao",
    "product", "products", "item", "items",
}

HINDI_HINT_WORDS = {
    "namaste", "namaskar", "kya", "kitne", "kitna", "price kya", "stock hai", "chashma", "dikhao",
    "batao", "sasta", "chahiye", "kaise", "kab", "milega", "available hai", "order mera", "delivery kab",
    "return kaise", "hindi", "hinglish", "ke andar", "se kam",
}


def _detect_language(text, requested_lang="auto", default_lang="auto"):
    if requested_lang and requested_lang not in ("auto", ""):
        return requested_lang
    if any("\u0900" <= ch <= "\u097f" for ch in text):
        return "hi"
    low = text.lower()
    if any(w in low for w in HINDI_HINT_WORDS):
        return "hi"
    if default_lang and default_lang != "auto":
        return default_lang
    return "en"


def _tokenize(text):
    raw = re.findall(r"[a-z0-9\u0900-\u097f]+", (text or "").lower())
    return [t for t in raw if len(t) >= 2 and t not in STOPWORDS]


def _product_url(p):
    cat = str(p.get("category") or "eyeglasses").lower()
    base = "/sunglasses.html" if "sun" in cat else ("/contact-lenses" if "contact" in cat else "/eyeglasses.html")
    q = urllib.parse.quote_plus(str(p.get("name") or ""))
    return f"{base}?q={q}&pid={urllib.parse.quote_plus(str(p.get('id') or ''))}"


def _format_product_card(p):
    price = float(p.get("price") or 0)
    mrp = float(p.get("mrp") or price)
    disc = int(round(((mrp - price) / mrp) * 100)) if mrp > price and mrp > 0 else 0
    stock = max(0, int(p.get("stock") or 0))
    specs = " • ".join(filter(None, [
        str(p.get("shape") or "").strip(),
        str(p.get("frameType") or "").strip(),
        str(p.get("material") or "").strip(),
        str(p.get("color") or "").strip(),
    ]))
    return {
        "id": str(p.get("id") or ""),
        "sku": str(p.get("sku") or ""),
        "name": str(p.get("name") or "Eyewear"),
        "brand": str(p.get("brand") or "AR Vision"),
        "category": str(p.get("category") or "eyeglasses"),
        "gender": str(p.get("gender") or "Unisex"),
        "price": int(price) if price == int(price) else round(price, 2),
        "mrp": int(mrp) if mrp == int(mrp) else round(mrp, 2),
        "discount_pct": disc,
        "stock": stock,
        "available": stock > 0,
        "rating": float(p.get("rating") or 4.5),
        "image": str(p.get("image") or "/public/images/ar-vision-logo.png"),
        "description": str(p.get("description") or "")[:140],
        "specs": specs,
        "size": str(p.get("size") or ""),
        "tag": str(p.get("tag") or ""),
        "url": _product_url(p),
    }


def _extract_price_bounds(q_low):
    min_p = None
    max_p = None
    cleaned = q_low.replace(",", "").replace("₹", " ").replace("rs.", " ").replace("rs ", " ").replace("inr ", " ")
    m_between = re.search(r"(?:between|from)\s+(\d{3,6})\s+(?:and|to|-)\s+(\d{3,6})", cleaned)
    if m_between:
        a, b = int(m_between.group(1)), int(m_between.group(2))
        return min(a, b), max(a, b)
    m_under = re.search(r"(?:under|below|less than|within|upto|up to|max|budget|ke andar|se kam)\s*(\d{3,6})", cleaned)
    if m_under:
        max_p = int(m_under.group(1))
    m_under_hi = re.search(r"(\d{3,6})\s*(?:ke andar|se kam|rupees? or less|or less)", cleaned)
    if m_under_hi and max_p is None:
        max_p = int(m_under_hi.group(1))
    m_above = re.search(r"(?:above|over|more than|greater than|min|starting|se zyada)\s*(\d{3,6})", cleaned)
    if m_above:
        min_p = int(m_above.group(1))
    return min_p, max_p


def _score_product(p, q_low, tokens):
    name = str(p.get("name") or "").lower()
    brand = str(p.get("brand") or "").lower()
    cat = str(p.get("category") or "").lower()
    color = str(p.get("color") or "").lower()
    shape = str(p.get("shape") or "").lower()
    mat = str(p.get("material") or "").lower()
    ftype = str(p.get("frameType") or "").lower()
    gender = str(p.get("gender") or "").lower()
    desc = str(p.get("description") or "").lower()
    tag = str(p.get("tag") or "").lower()
    sku = str(p.get("sku") or "").lower()
    pid = str(p.get("id") or "").lower()

    score = 0.0
    if pid and pid in q_low:
        score += 20
    if sku and sku in q_low:
        score += 20
    if name and name in q_low:
        score += 18
    if brand and brand in q_low:
        score += 8

    # Category & synonym boosts
    if any(w in q_low for w in ("sunglass", "shades", "goggles", "uv", "polarized", "dhup")) and "sun" in cat:
        score += 6
    if any(w in q_low for w in ("eyeglass", "spectacle", "chashma", "optical", "power glass", "reading")) and "eye" in cat:
        score += 5
    if any(w in q_low for w in ("screen", "computer", "laptop", "blue cut", "blue-cut", "office", "gaming")) and ("screen" in cat or "blue" in desc or "computer" in desc or "tr90" in mat):
        score += 6
    if any(w in q_low for w in ("contact lens", "contact lenses", "lenses")) and "contact" in cat:
        score += 7
    if any(w in q_low for w in ("kid", "child", "children", "boy", "girl")) and "kid" in gender:
        score += 7
    if re.search(r"\b(women|woman|female|ladies|lady)\b", q_low) and ("women" in gender or "unisex" in gender):
        score += 5
    if re.search(r"\b(men|man|male|gents)\b", q_low) and ("men" in gender and "women" not in gender):
        score += 4

    for t in tokens:
        if len(t) < 2:
            continue
        if t in name:
            score += 4.5
        if t in brand:
            score += 3.5
        if t in color:
            score += 4.0
        if t in shape:
            score += 4.0
        if t in cat:
            score += 3.0
        if t in mat or t in ftype:
            score += 3.0
        if t in gender:
            score += 2.5
        if t in desc or t in tag:
            score += 1.5
    return score


def _find_similar_available(target_prod, all_prods, limit=3):
    t_cat = str(target_prod.get("category") or "").lower()
    t_shape = str(target_prod.get("shape") or "").lower()
    t_brand = str(target_prod.get("brand") or "").lower()
    t_price = float(target_prod.get("price") or 0)
    scored = []
    for p in all_prods:
        if str(p.get("id")) == str(target_prod.get("id")):
            continue
        if int(p.get("stock") or 0) <= 0:
            continue
        s = 0.0
        if str(p.get("category") or "").lower() == t_cat:
            s += 6
        if str(p.get("shape") or "").lower() == t_shape:
            s += 4
        if str(p.get("brand") or "").lower() == t_brand:
            s += 2
        p_diff = abs(float(p.get("price") or 0) - t_price)
        s += max(0.0, 3.0 - (p_diff / 1000.0))
        s += float(p.get("rating") or 4.0) * 0.3
        scored.append((s, p))
    scored.sort(key=lambda x: x[0], reverse=True)
    return [p for _, p in scored[:limit]]


def _search_kb(conn, q_low, tokens):
    rows = conn.execute("SELECT * FROM ai_knowledge_base WHERE is_active=1").fetchall()
    scored = []
    for r in rows:
        title = str(r["title"] or "").lower()
        cat = str(r["category"] or "").lower()
        content = str(r["content"] or "").lower()
        kws = [k.strip().lower() for k in str(r["keywords"] or "").split(",") if k.strip()]

        score = 0.0
        # Exact keyword phrase hit
        for k in kws:
            if k in q_low:
                score += 4.5 if " " in k else 3.2
        for t in tokens:
            if t in title:
                score += 3.0
            if t in cat:
                score += 2.0
            if any(t == k or (len(t) >= 4 and t in k) for k in kws):
                score += 2.5
            if t in content:
                score += 1.0
        if score > 0:
            # Normalize to confidence 0..1
            denom = max(4.5, len(tokens) * 2.8)
            conf = min(0.98, round(score / denom, 2))
            scored.append((score, conf, dict(r)))
    scored.sort(key=lambda x: x[0], reverse=True)
    return scored[:3]


def _apply_tone_and_length(text, tone, max_len, lang="en"):
    if tone == "luxury_concierge" and lang == "en" and not text.startswith("Certainly"):
        pass
    if max_len and len(text) > max_len:
        cut = text[: max_len - 3].rsplit(" ", 1)[0]
        return cut + "..."
    return text


def _optional_llm_polish(cfg, user_msg, grounded_facts, lang):
    """Optional backend-only LLM polish if admin explicitly configures an API key.
    Never called unless llm_provider != 'builtin_hybrid' and llm_api_key is configured."""
    provider = str(cfg.get("llm_provider") or "builtin_hybrid").strip()
    api_key = str(cfg.get("llm_api_key") or "").strip()
    if provider == "builtin_hybrid" or not api_key:
        return None
    sys_prompt = (
        "You are the official AR Vision Eye Care AI shopping assistant. "
        "ONLY use the verified database facts provided below. NEVER invent prices, stock quantities, discounts, or policies. "
        f"Respond concisely in {'Hindi' if lang == 'hi' else 'English'} using a {cfg.get('personality_tone', 'friendly_professional')} tone. "
        f"Maximum {cfg.get('max_response_length', 700)} characters.\n\nVERIFIED FACTS:\n{grounded_facts}"
    )
    try:
        if provider == "gemini":
            model = cfg.get("llm_model") or "gemini-2.0-flash"
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{urllib.parse.quote(model)}:generateContent?key={urllib.parse.quote(api_key)}"
            payload = json.dumps({
                "contents": [{"role": "user", "parts": [{"text": sys_prompt + "\n\nCUSTOMER QUESTION:\n" + user_msg}]}],
                "generationConfig": {"temperature": 0.2, "maxOutputTokens": 300},
            }).encode("utf-8")
            req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
            with urllib.request.urlopen(req, timeout=6) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return data["candidates"][0]["content"]["parts"][0]["text"].strip()
        elif provider == "openai":
            model = cfg.get("llm_model") or "gpt-4o-mini"
            payload = json.dumps({
                "model": model,
                "messages": [
                    {"role": "system", "content": sys_prompt},
                    {"role": "user", "content": user_msg},
                ],
                "temperature": 0.2,
                "max_tokens": 300,
            }).encode("utf-8")
            req = urllib.request.Request(
                "https://api.openai.com/v1/chat/completions",
                data=payload,
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=6) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return data["choices"][0]["message"]["content"].strip()
    except Exception:
        return None
    return None


def _create_escalation_ticket(conn, session_id, customer_id, cname, email, phone, reason, last_q):
    ts = now_iso()
    # Reuse existing open ticket for this session if already escalated
    sess_row = conn.execute("SELECT escalated_ticket_no FROM ai_chat_sessions WHERE session_id=?", (session_id,)).fetchone()
    if sess_row and sess_row["escalated_ticket_no"]:
        tno = sess_row["escalated_ticket_no"]
        conn.execute(
            "UPDATE ai_chat_sessions SET status='human_escalated', escalation_reason=?, last_active_at=? WHERE session_id=?",
            (reason, ts, session_id),
        )
        return tno

    tno = f"TKT-{int(time.time()) % 1000000}"
    # Preserve full conversation transcript inside ticket description
    hist = conn.execute(
        "SELECT sender_role, sender_name, message, created_at FROM ai_chat_messages WHERE session_id=? ORDER BY id ASC LIMIT 30",
        (session_id,),
    ).fetchall()
    transcript = "\n".join(f"[{h['created_at']}] {h['sender_role'].upper()} ({h['sender_name']}): {h['message']}" for h in hist)
    full_desc = f"Escalated from AI Live Chat ({session_id}).\nReason: {reason}\nLatest Query: {last_q}\n\n--- Chat History ---\n{transcript}"

    cur = conn.execute(
        """
        INSERT INTO support_tickets (ticket_no, customer_id, customer_name, email, phone, order_number, category, priority, subject, description, status, updated_at, created_at)
        VALUES (?, ?, ?, ?, ?, '', 'AI Escalation', 'high', ?, ?, 'open', ?, ?)
        """,
        (tno, customer_id, cname or "Website Visitor", email or "", phone or "", f"AI Chat Escalation: {last_q[:70]}", full_desc, ts, ts),
    )
    tid = cur.lastrowid
    conn.execute(
        "INSERT INTO support_messages (ticket_id, sender_role, sender_name, message, created_at) VALUES (?, 'customer', ?, ?, ?)",
        (tid, cname or "Website Visitor", full_desc, ts),
    )
    conn.execute(
        """
        INSERT INTO reviews_notifications (kind, author, rating, content, status, page_target, created_at)
        VALUES ('notification', 'AI Escalation Alert', 5, ?, 'unread', '/admin', ?)
        """,
        (f"AI Chat Escalation {tno} from {cname or 'Visitor'}: {last_q[:120]}", ts),
    )
    conn.execute(
        "UPDATE ai_chat_sessions SET status='human_escalated', escalated_ticket_no=?, escalation_reason=?, last_active_at=? WHERE session_id=?",
        (tno, reason, ts, session_id),
    )

    target_email = (email or "").strip()
    if not target_email and (customer_id or cname):
        try:
            crow = conn.execute(
                "SELECT email FROM customers WHERE id=? OR LOWER(username)=LOWER(?) LIMIT 1",
                (customer_id or -1, cname or ""),
            ).fetchone()
            if crow and crow["email"]:
                target_email = str(crow["email"]).strip()
        except Exception:
            pass

    if target_email and "@" in target_email:
        try:
            import email_marketing
            html_body = (
                f"<p>Hello <strong>{cname or 'Customer'}</strong>,</p>"
                f"<p>Your conversation with the AR VISION AI Assistant has been connected to our human support team.</p>"
                f"<p>Your Support Ticket ID is:</p>"
                f"<div style='font-size:26px;font-weight:800;letter-spacing:2px;color:#131A26;"
                f"background:#FAF8F5;border:1.5px solid #8C5835;padding:12px 20px;border-radius:10px;"
                f"display:inline-block;margin:10px 0;'>{tno}</div>"
                f"<p><strong>Reason:</strong> {reason or 'Human support requested'}</p>"
                f"<p>Please keep this Ticket ID for your reference. Our support specialist will respond to you shortly.</p>"
                f"<p><strong>AR VISION Eye Care Support</strong></p>"
            )
            email_marketing.dispatch_single_email(
                conn,
                cname or "Customer",
                target_email,
                {
                    "subject": f"Support Ticket {tno} Created | AR VISION Eye Care",
                    "headline": "Human Support Ticket Created",
                    "body_html": html_body,
                    "email_class": "transactional",
                },
            )
        except Exception:
            pass

    return tno


def generate_ai_reply(
    conn,
    catalog_prods,
    user_message,
    session_id="",
    customer_id=None,
    customer_name="Website Visitor",
    email="",
    phone="",
    requested_lang="auto",
    dry_run=False,
):
    t0 = time.perf_counter()
    cfg = get_ai_settings(conn, include_secret=True)
    q = (user_message or "").strip()
    q_low = q.lower()
    lang = _detect_language(q, requested_lang, cfg.get("default_language", "auto"))
    tokens = _tokenize(q)

    reply = ""
    intent = "general"
    confidence = 0.0
    product_cards = []
    kb_sources = []
    escalated_ticket = ""
    is_unanswered = False

    # 1. Explicit Human Escalation Keywords
    esc_words = [w.strip().lower() for w in str(cfg.get("auto_escalate_keywords") or "").split(",") if w.strip()]
    if any(w in q_low for w in esc_words):
        intent = "human_escalation"
        confidence = 0.99
        if not dry_run and session_id:
            escalated_ticket = _create_escalation_ticket(
                conn, session_id, customer_id, customer_name, email, phone, "Customer requested human support", q
            )
        else:
            escalated_ticket = "TKT-PREVIEW"
        if lang == "hi":
            reply = (
                f"बिल्कुल! मैंने आपकी चैट को हमारी ह्यूमन सपोर्ट टीम को ट्रांसफर कर दिया है और टिकट **{escalated_ticket}** बना दिया है। "
                f"आपकी पूरी चैट हिस्ट्री सुरक्षित रखी गई है। हमारे सपोर्ट घंटे: {cfg.get('business_hours')}।"
            )
        else:
            reply = (
                f"Of course! I have transferred your conversation to our human support team and created Support Ticket **{escalated_ticket}**. "
                f"Your complete chat history has been preserved so you won't have to repeat anything. "
                f"Support hours: {cfg.get('business_hours')} (Helpline: 1800-111-111)."
            )

    # 2. Greetings & Pleasantries
    elif re.match(r"^(hi+|hello+|hey+|hlo+|good\s*(morning|afternoon|evening)|namaste|namaskar|hola|bonjour)[!.\s]*$", q_low):
        intent = "greeting"
        confidence = 0.99
        reply = cfg.get("welcome_message_hi") if lang == "hi" else cfg.get("welcome_message_en")

    elif re.match(r"^(thanks?|thank you|thx|ty|dhanyawad|shukriya|bye|goodbye|ok|okay|great|awesome)[!.\s]*$", q_low):
        intent = "closing"
        confidence = 0.98
        reply = (
            "आपका स्वागत है! 😊 यदि आपको किसी भी चश्मे, स्टॉक, या ऑर्डर के बारे में मदद चाहिए, तो कभी भी पूछें।"
            if lang == "hi"
            else "You're very welcome! 😊 Let me know anytime if you need product recommendations, live stock checks, or order help."
        )

    # 3. Order Status / Tracking / Personal Order Queries (STRICT AUTH CHECK)
    elif any(w in q_low for w in ("my order", "order status", "track my order", "track order", "where is my order", "mera order", "ord-", "cancel my order", "order history")):
        intent = "order_inquiry"
        confidence = 0.95
        ord_match = re.search(r"(ord-[a-z0-9-]+)", q_low, re.IGNORECASE)
        req_ord_no = ord_match.group(1).upper() if ord_match else ""

        if not customer_id and not email:
            if lang == "hi":
                reply = (
                    "आपकी सुरक्षा के लिए, मैं केवल लॉग-इन किए गए ग्राहक के ही ऑर्डर की जानकारी दिखा सकता हूँ। "
                    "कृपया वेबसाइट पर अपने अकाउंट से **Sign In** करें और फिर मुझसे अपने ऑर्डर का स्टेटस पूछें!"
                )
            else:
                reply = (
                    "For your account security and privacy, I can only access order details after you sign in. "
                    "Please click **Sign In** at the top of the page, then ask me again to view your live order status, tracking ID, or cancellation options!"
                )
        else:
            # Strict authorization: ONLY query orders belonging to THIS authenticated customer
            rows = []
            if customer_id:
                rows = conn.execute(
                    "SELECT * FROM orders WHERE customer_id=? ORDER BY id DESC LIMIT 5",
                    (int(customer_id),),
                ).fetchall()
            if not rows and email:
                rows = conn.execute(
                    "SELECT * FROM orders WHERE LOWER(email)=LOWER(?) ORDER BY id DESC LIMIT 5",
                    (email,),
                ).fetchall()

            if req_ord_no:
                rows = [r for r in rows if str(r["order_number"] or "").upper() == req_ord_no]

            if not rows:
                if req_ord_no:
                    reply = (
                        f"I couldn't find order **{req_ord_no}** under your signed-in account. "
                        "For security, I can only retrieve orders belonging to your own account. Please double-check your Order ID or request human support if you need help."
                    )
                else:
                    reply = (
                        "You haven't placed any orders under this account yet! 🛍️ "
                        "Ask me for product recommendations (e.g., *'Show me eyeglasses under ₹2,000'*) and I'll help you find the perfect pair."
                    )
            else:
                lines = []
                for r in rows[:3]:
                    trk = r["tracking_id"] or "Generating at dispatch"
                    partner = r["shipping_partner"] or "AR Vision Logistics"
                    lines.append(
                        f"• **{r['order_number']}** — Status: **{r['status']}** | Total: **₹{int(float(r['total_amount'] or 0)):,}** | Payment: {r['payment_method']} | Tracking: `{trk}` ({partner})"
                    )
                reply = (
                    ("आपके ऑर्डर की ताज़ा जानकारी:\n" if lang == "hi" else "Here is your latest authorized order information:\n")
                    + "\n".join(lines)
                    + "\n\nNeed to cancel, return, or raise a refund request? Ask about our 14-day return policy or click **Human Support**."
                )

    # 3B. Priority Check: High-confidence Admin-Approved Answers or Uploaded Documents
    elif (
        len(tokens) >= 2
        and (lambda _hits: bool(_hits and _hits[0][2].get("source_type") in ("upload", "approved_answer") and _hits[0][1] >= 0.72))(_search_kb(conn, q_low, tokens))
    ):
        _top_hit = _search_kb(conn, q_low, tokens)[0]
        best_kb = _top_hit[2]
        intent = "knowledge_base_trained"
        confidence = max(0.88, _top_hit[1])
        kb_sources = [{"id": best_kb["id"], "title": best_kb["title"], "category": best_kb["category"]}]
        reply = f"**{best_kb['title']}**\n{best_kb['content']}"

    # 3C. Live Website Updates, Privacy Policy, Cookie Policy, Auth/OTP & Eye Test Intents
    elif any(w in q_low for w in ("privacy policy", "privacy", "personal data", "data protection", "delete my account", "account deletion", "gdpr")):
        intent = "privacy_policy"
        confidence = 0.96
        pol = None
        try:
            pol = conn.execute("SELECT title, version, effective_date, status FROM privacy_policies WHERE slug='privacy-policy'").fetchone()
        except Exception:
            pass
        ver = f"v{pol['version']}" if pol else "v1.0"
        eff = f" (Effective: {pol['effective_date']})" if (pol and pol["effective_date"]) else ""
        reply = (
            f"You can read the latest **AR Vision Eye Care Privacy Policy ({ver})**{eff} at **/privacy-policy**.\n\n"
            "It explains what information we collect, account & order data, prescription handling, cookies/tracking, "
            "user rights, account deletion requests, and contact details. You can also manage your cookie choices anytime "
            "via **Cookie Settings** in the footer."
        )

    elif any(w in q_low for w in ("cookie", "cookies", "cookie policy", "cookie settings", "consent", "withdraw consent", "disable tracking", "opt out")):
        intent = "cookie_policy"
        confidence = 0.96
        inv_count = 0
        ver = "v1.0"
        try:
            inv_count = conn.execute("SELECT COUNT(*) FROM cookie_inventory WHERE is_active=1").fetchone()[0]
            pol = conn.execute("SELECT version FROM privacy_policies WHERE slug='cookie-policy'").fetchone()
            if pol and pol["version"]:
                ver = f"v{pol['version']}"
        except Exception:
            pass
        reply = (
            f"Our **Cookie Policy ({ver})** is available at **/cookie-policy** and lists **{inv_count} actual storage/tracking items** discovered on the website.\n\n"
            "**How to manage or disable cookies:**\n"
            "• Click **Cookie Settings** in the website footer at any time.\n"
            "• **Strictly Necessary** cookies stay active for login, cart, and security.\n"
            "• **Functional**, **Analytics**, and **Marketing** cookies are optional — you can enable, disable, or withdraw consent anytime."
        )

    elif any(w in q_low for w in ("sign up", "signup", "sign in", "signin", "login", "log in", "register", "create account", "otp", "verification code", "forgot password")):
        intent = "account_auth_help"
        confidence = 0.95
        reply = (
            "Here's how **Sign Up, Sign In & Email OTP Verification** work on AR Vision Eye Care:\n"
            "• Click **Login / Sign Up** in the top navigation bar.\n"
            "• To register, fill in your details and verify your email using the **OTP** sent to your inbox.\n"
            "• **Not receiving the OTP?** Check your **Spam / Junk** folder, double-check the email spelling, wait a few seconds, and try requesting a new OTP.\n"
            "• Still stuck? Click **Human Support** below and our team will assist you right away."
        )

    elif any(w in q_low for w in ("eye test", "eye exam", "checkup", "optometrist", "home try on", "home try-on", "hto", "book appointment", "appointment")):
        intent = "eye_test_hto"
        confidence = 0.95
        reply = (
            "You can easily book an **Eye Test or Home Try-On (HTO)** on AR Vision Eye Care! 👁️\n"
            "• **Home Try-On / Eye Test:** Visit **/HTO** to schedule a visit.\n"
            "• **In-Store Eye Exam:** Browse our store locations at **/stores**.\n"
            "• Need help choosing lenses or frame sizes? Check **/buying-guide** or ask me!"
        )

    elif any(w in q_low for w in ("website update", "website updates", "what's new", "whats new", "new feature", "new features", "latest update", "recent changes", "changelog")):
        intent = "website_updates"
        confidence = 0.96
        prod_cnt = len(catalog_prods or [])
        cp_cnt = 0
        st_cnt = 0
        priv_ver = "1.0"
        cook_ver = "1.0"
        try:
            cp_cnt = conn.execute("SELECT COUNT(*) FROM promo_coupons WHERE status='active'").fetchone()[0]
            st_cnt = conn.execute("SELECT COUNT(*) FROM optical_stores WHERE status='active'").fetchone()[0]
            pr = conn.execute("SELECT version FROM privacy_policies WHERE slug='privacy-policy'").fetchone()
            cr = conn.execute("SELECT version FROM privacy_policies WHERE slug='cookie-policy'").fetchone()
            if pr: priv_ver = pr["version"]
            if cr: cook_ver = cr["version"]
        except Exception:
            pass
        reply = (
            "Here are the latest **AR Vision Eye Care website updates** (synced live):\n"
            f"• **Privacy Policy (v{priv_ver})** & **Cookie Policy (v{cook_ver})** with full Cookie Consent Popup and footer **Cookie Settings**.\n"
            "• Dedicated legal & info pages: **/privacy-policy**, **/cookie-policy**, **/terms-and-conditions**, **/return-refund-policy**, **/shipping-policy**, and **/contact-us**.\n"
            "• **Email OTP Sign-Up verification**, **Back-in-Stock alerts**, and **payment receipts**.\n"
            f"• **Live catalog & offers:** {prod_cnt} active product(s), {cp_cnt} active coupon(s), and {st_cnt} active store(s).\n\n"
            "Ask me about any feature, policy, or product!"
        )

    elif any(w in q_low for w in ("shipping policy", "shipping charge", "shipping charges", "delivery charge", "delivery charges", "delivery time", "how long to deliver")):
        intent = "shipping_policy"
        confidence = 0.94
        reply = (
            "You can view our latest **Shipping Policy** at **/shipping-policy** for processing times, delivery areas, charges, and courier tracking details.\n\n"
            "Already placed an order? Sign in and ask me **'where is my order?'** to check your live order status!"
        )

    elif any(w in q_low for w in ("return policy", "refund policy", "return and refund", "exchange policy", "how to return", "money back")):
        intent = "return_refund_policy"
        confidence = 0.94
        reply = (
            "You can view our latest **Return and Refund Policy** at **/return-refund-policy** for return window, eligibility, and refund processing details.\n\n"
            "Need help with a specific order? Sign in and share your order number, or click **Human Support** to open a ticket."
        )

    elif any(w in q_low for w in ("terms and conditions", "terms & conditions", "terms of service")):
        intent = "terms_conditions"
        confidence = 0.94
        reply = "You can read our current **Terms & Conditions** at **/terms-and-conditions**."

    # 4. Discounts, Coupons & Offers (Live DB promo_coupons + discounted products)
    elif any(w in q_low for w in ("discount", "coupon", "promo", "offer", "bogo", "gold membership", "deal", "sale", "chhoot", "sasta offer")):
        intent = "discounts_offers"
        confidence = 0.94
        coupons = conn.execute("SELECT code, title, description FROM promo_coupons WHERE status='active' ORDER BY id ASC").fetchall()
        cp_lines = [f"• **`{c['code']}`** — {c['title']} ({c['description']})" for c in coupons]
        # Also recommend top discounted available products
        avail = [p for p in catalog_prods if int(p.get("stock") or 0) > 0]
        avail.sort(
            key=lambda p: ((float(p.get("mrp") or p.get("price") or 0) - float(p.get("price") or 0)) / max(1.0, float(p.get("mrp") or 1))),
            reverse=True,
        )
        product_cards = [_format_product_card(p) for p in avail[:3]]
        if lang == "hi":
            reply = (
                "जी हाँ! हमारे पास अभी ये एक्टिव डिस्काउंट और कूपन कोड उपलब्ध हैं:\n"
                + ("\n".join(cp_lines) if cp_lines else "• सभी फ़्रेम पर 40% तक की छूट!")
                + "\n\nनीचे हमारे सबसे ज़्यादा डिस्काउंट वाले इन-स्टॉक प्रोडक्ट्स देखें:"
            )
        else:
            reply = (
                "Yes! Here are our live active promo codes & offers right now:\n"
                + ("\n".join(cp_lines) if cp_lines else "• Up to 45% OFF across eyewear!")
                + "\n\nYou can also view all deals at **/offers**. Here are top discounted products currently in stock:"
            )

    # 5. Store Locator & Eye Test / Home Try-On (Live optical_stores DB)
    elif any(w in q_low for w in ("store", "shop near", "branch", "location", "showroom", "delhi", "mumbai", "bengaluru", "bangalore", "hyderabad", "chennai", "pune")):
        intent = "store_locator"
        confidence = 0.93
        stores = conn.execute("SELECT name, city, address, timings, phone FROM optical_stores WHERE status='active'").fetchall()
        matched_stores = [s for s in stores if str(s["city"] or "").lower() in q_low or ("bangalore" in q_low and "bengaluru" in str(s["city"] or "").lower())]
        show_stores = matched_stores[:3] if matched_stores else stores[:3]
        st_lines = [f"• **{s['name']}** ({s['city']}) — {s['address']} | ⏰ {s['timings']} | 📞 {s['phone']}" for s in show_stores]
        reply = (
            f"We have **{len(stores)} AR Vision Eye Care flagship stores** with Free 12-Step Computerized Eye Exams:\n"
            + "\n".join(st_lines)
            + "\n\nView all locations & book a free eye test at **/stores** or schedule a doorstep Home Try-On at **/HTO**."
        )

    # 6. Cart & Checkout Assistance
    elif any(w in q_low for w in ("checkout", "how to buy", "how to order", "my cart", "shopping cart", "add to cart")):
        intent = "cart_checkout"
        confidence = 0.91
        reply = (
            "Shopping with AR Vision Eye Care is super easy! 🛒\n"
            "1. Click **Add to Cart** on any product card right here in chat or browse **/eyeglasses.html** & **/sunglasses.html**.\n"
            "2. Open your Cart at **/cart** to apply promo codes (`WELCOME20`, `ARVISIONGOLD`, `FREESHIP`).\n"
            "3. Complete checkout using UPI, Credit/Debit Card, Net Banking, No-Cost EMI, or Cash on Delivery (COD).\n"
            "Need help picking a frame first? Tell me your budget or preferred style!"
        )

    else:
        # 7. Check Product Search / Price Filter / Stock Availability / Recommendation / Comparison
        min_p, max_p = _extract_price_bounds(q_low)
        asks_stock = any(w in q_low for w in ("stock", "available", "availability", "in stock", "out of stock", "have", "left", "quantity", "qty", "hai kya", "milega"))
        asks_price = any(w in q_low for w in ("price", "cost", "how much", "rate", "rupee", "₹", "rs", "budget", "cheap", "under", "below", "between", "kitne", "kitna", "daam"))
        asks_list = any(w in q_low for w in ("which products", "what products", "all products", "show me", "recommend", "best", "suggest", "compare", "catalog", "collection", "dikhao", "frame", "glasses", "eyeglass", "sunglass", "aviator", "square", "round", "cat eye", "wayfarer", "titanium", "acetate", "polarized", "black", "gold", "vincent", "john jacobs", "lenskart", "ar vision air", "contact lens", "kids", "men", "women", "computer", "office", "screen"))

        # Check KB simultaneously so policy questions (e.g., "what is delivery cost?" or "return policy") don't get hijacked by price word!
        kb_hits = _search_kb(conn, q_low, tokens)
        top_kb_conf = kb_hits[0][1] if kb_hits else 0.0
        is_policy_query = any(w in q_low for w in (
            "delivery", "shipping", "return", "refund", "exchange", "warranty", "guarantee", "payment",
            "upi", "cod", "emi", "policy", "terms", "privacy", "hours", "timing", "helpline", "contact",
            "eye test", "optometrist", "hto", "home try", "about", "company", "who are you", "gst", "cancel",
        ))

        if is_policy_query and kb_hits and top_kb_conf >= 0.35:
            intent = "knowledge_base"
            confidence = max(0.82, top_kb_conf)
            best_kb = kb_hits[0][2]
            kb_sources = [{"id": best_kb["id"], "title": best_kb["title"], "category": best_kb["category"]}]
            reply = f"**{best_kb['title']}**\n{best_kb['content']}"
            if len(kb_hits) > 1 and kb_hits[1][1] >= 0.45:
                second = kb_hits[1][2]
                kb_sources.append({"id": second["id"], "title": second["title"], "category": second["category"]})
                reply += f"\n\n**{second['title']}**\n{second['content']}"
        else:
            # Score every product against the live catalog
            scored_prods = []
            for p in catalog_prods:
                sc = _score_product(p, q_low, tokens)
                price_val = float(p.get("price") or 0)
                if min_p is not None and price_val < min_p:
                    continue
                if max_p is not None and price_val > max_p:
                    continue
                if sc > 0 or (min_p is not None or max_p is not None) or any(w in q_low for w in ("which products", "what products", "all products", "available products", "best product", "recommend", "cheapest")):
                    scored_prods.append((sc, p))

            scored_prods.sort(key=lambda x: (x[0], 1 if int(x[1].get("stock") or 0) > 0 else 0, float(x[1].get("rating") or 0)), reverse=True)
            top_prod_score = scored_prods[0][0] if scored_prods else 0.0

            is_product_intent = (
                (min_p is not None or max_p is not None)
                or top_prod_score >= 4.0
                or (asks_list and len(scored_prods) > 0)
                or ((asks_stock or asks_price) and top_prod_score >= 2.5)
            )

            if is_product_intent and scored_prods:
                intent = "product_search"
                confidence = 0.94
                top_match = scored_prods[0][1]
                top_stock = int(top_match.get("stock") or 0)

                # Case A: Specific product inquiry where best match is OUT OF STOCK
                if top_prod_score >= 6.0 and top_stock <= 0 and (asks_stock or asks_price or "is " in q_low):
                    intent = "inventory_out_of_stock"
                    sim = _find_similar_available(top_match, catalog_prods, limit=3)
                    product_cards = [_format_product_card(p) for p in sim]
                    if lang == "hi":
                        reply = (
                            f"**{top_match['name']}** (₹{int(float(top_match['price'])):,}) अभी **आउट ऑफ़ स्टॉक (0 यूनिट)** है। "
                            f"आप इन मिलते-जुलते **उपलब्ध (In-Stock)** प्रोडक्ट्स को देख सकते हैं:"
                        )
                    else:
                        reply = (
                            f"**{top_match['name']}** (₹{int(float(top_match['price'])):,}) is currently **Out of Stock** (0 units available). "
                            f"However, you can explore these similar products that are **in stock right now**:"
                        )

                # Case B: Specific product stock/price check where product IS IN STOCK
                elif top_prod_score >= 7.5 and (asks_stock or asks_price) and min_p is None and max_p is None:
                    intent = "inventory_price_check"
                    in_stock_matches = [p for sc, p in scored_prods if int(p.get("stock") or 0) > 0 and sc >= max(4.0, top_prod_score * 0.55)][:3]
                    if not in_stock_matches:
                        in_stock_matches = [top_match]
                    product_cards = [_format_product_card(p) for p in in_stock_matches]
                    mrp_val = int(float(top_match.get("mrp") or top_match.get("price") or 0))
                    price_val = int(float(top_match.get("price") or 0))
                    disc_txt = f" (MRP ₹{mrp_val:,}, save ₹{mrp_val - price_val:,}!)" if mrp_val > price_val else ""
                    if lang == "hi":
                        reply = (
                            f"जी हाँ! **{top_match['name']}** अभी उपलब्ध है। हमारे पास इसके **{top_stock} यूनिट स्टॉक** में हैं। "
                            f"मौजूदा कीमत **₹{price_val:,}**{disc_txt} है।"
                        )
                    else:
                        reply = (
                            f"Yes! **{top_match['name']}** is currently available. We have **{top_stock} units in stock** right now. "
                            f"Current live price: **₹{price_val:,}**{disc_txt}."
                        )

                # Case C: Budget / Comparison / Recommendations / General Catalog Search (ONLY recommend available stock!)
                else:
                    in_stock = [p for _, p in scored_prods if int(p.get("stock") or 0) > 0]
                    if "cheap" in q_low or "lowest" in q_low or "sasta" in q_low:
                        in_stock.sort(key=lambda p: float(p.get("price") or 0))
                    if not in_stock:
                        # All matching items are out of stock — recommend similar available items!
                        sim = _find_similar_available(top_match, catalog_prods, limit=3)
                        product_cards = [_format_product_card(p) for p in sim]
                        reply = (
                            "All exact matches for your filter are currently out of stock. "
                            "Here are our closest available in-stock alternatives:"
                        )
                    else:
                        picked = in_stock[:4]
                        product_cards = [_format_product_card(p) for p in picked]
                        if "compare" in q_low and len(picked) >= 2:
                            intent = "product_comparison"
                            a, b = picked[0], picked[1]
                            reply = (
                                f"Here's a quick live comparison:\n"
                                f"• **{a['name']}** — ₹{int(float(a['price'])):,} | {a.get('material','')} {a.get('shape','')} | ⭐ {a.get('rating',4.5)} | **{a['stock']} in stock**\n"
                                f"• **{b['name']}** — ₹{int(float(b['price'])):,} | {b.get('material','')} {b.get('shape','')} | ⭐ {b.get('rating',4.5)} | **{b['stock']} in stock**\n"
                                f"Tap any card below to inspect specs or add to cart!"
                            )
                        elif max_p is not None or min_p is not None:
                            intent = "price_filter"
                            rng = (
                                f"between ₹{min_p:,} and ₹{max_p:,}" if (min_p and max_p)
                                else (f"under ₹{max_p:,}" if max_p else f"above ₹{min_p:,}")
                            )
                            if lang == "hi":
                                reply = f"आपके बजट (**{rng}**) में अभी **{len(in_stock)} इन-स्टॉक प्रोडक्ट्स** उपलब्ध हैं। सबसे बेहतरीन विकल्प नीचे देखें:"
                            else:
                                reply = f"I found **{len(in_stock)} available products {rng}** in our live inventory! Here are the top picks you can shop right now:"
                        else:
                            if lang == "hi":
                                reply = f"हमारे लाइव स्टॉक में आपके लिए **{len(in_stock)} बेहतरीन विकल्प** उपलब्ध हैं। कीमत, स्टॉक और डायरेक्ट लिंक नीचे देखें:"
                            else:
                                reply = f"Here are the best matching products currently **in stock** from our live catalog (showing {len(picked)} of {len(in_stock)} available):"

            # 8. Knowledge Base Fallback (Custom FAQs, Uploaded PDF/DOCX/CSV/TXT, Approved Admin Answers)
            elif kb_hits and top_kb_conf >= float(cfg.get("escalation_confidence_threshold") or 0.42):
                intent = "knowledge_base"
                confidence = max(0.75, top_kb_conf)
                best_kb = kb_hits[0][2]
                kb_sources = [{"id": best_kb["id"], "title": best_kb["title"], "category": best_kb["category"]}]
                reply = f"**{best_kb['title']}**\n{best_kb['content']}"

            # 9. Low Confidence / Unanswered Query -> Honest Escalation + Log to Training Center!
            else:
                intent = "unanswered_escalation"
                confidence = round(top_kb_conf, 2)
                is_unanswered = True
                if not dry_run and session_id:
                    escalated_ticket = _create_escalation_ticket(
                        conn, session_id, customer_id, customer_name, email, phone, "AI confidence below threshold — escalated to human support", q
                    )
                else:
                    escalated_ticket = "TKT-PREVIEW"

                if lang == "hi":
                    reply = (
                        f"मैं गलत जानकारी नहीं देना चाहता। इस प्रश्न के सटीक उत्तर के लिए मैंने हमारी ह्यूमन सपोर्ट टीम को सूचित कर दिया है "
                        f"और टिकट **{escalated_ticket}** बना दिया है। आपकी पूरी चैट हिस्ट्री सेव है और एक विशेषज्ञ जल्द ही आपसे जुड़ेंगे।"
                    )
                else:
                    reply = (
                        f"I want to make sure you get 100% accurate information rather than guessing. "
                        f"I've escalated your question to our human support team under Support Ticket **{escalated_ticket}** with your full chat history preserved. "
                        f"A representative will assist you shortly (Hours: {cfg.get('business_hours')})."
                    )

    # Optional backend LLM polish (ONLY if admin explicitly configured Gemini/OpenAI key)
    if cfg.get("llm_provider") != "builtin_hybrid" and cfg.get("llm_api_key") and not is_unanswered and intent not in ("human_escalation", "greeting", "closing"):
        polished = _optional_llm_polish(cfg, q, reply, lang)
        if polished:
            reply = polished

    reply = _apply_tone_and_length(
        reply,
        cfg.get("personality_tone", "friendly_professional"),
        int(cfg.get("max_response_length") or 750),
        lang,
    )
    elapsed_ms = max(1, int((time.perf_counter() - t0) * 1000))

    return {
        "reply": reply,
        "intent": intent,
        "confidence": round(float(confidence), 2),
        "language": lang,
        "products": product_cards,
        "kb_sources": kb_sources,
        "is_unanswered": is_unanswered,
        "escalated_ticket": escalated_ticket,
        "response_time_ms": elapsed_ms,
        "bot_name": cfg.get("bot_name") or "AR Vision AI Assistant",
    }


def process_customer_chat_message(conn, catalog_prods, payload):
    sess = str(payload.get("session_id") or "").strip()
    msg = str(payload.get("message") or "").strip()
    if not sess or not msg:
        return {"ok": False, "error": "Session ID and message are required"}

    cfg = get_ai_settings(conn, include_secret=False)
    cid = payload.get("customer_id")
    cname = str(payload.get("customer_name") or "Website Visitor").strip()[:100]
    email = str(payload.get("email") or "").strip()[:120]
    phone = str(payload.get("phone") or "").strip()[:30]
    req_lang = str(payload.get("language") or "auto").strip()
    ts = now_iso()

    # Upsert AI chat session
    existing = conn.execute("SELECT * FROM ai_chat_sessions WHERE session_id=?", (sess,)).fetchone()
    if not existing:
        conn.execute(
            """
            INSERT INTO ai_chat_sessions (session_id, customer_id, customer_name, email, phone, status, language, total_messages, ai_handled_count, last_message, last_active_at, created_at)
            VALUES (?, ?, ?, ?, ?, 'ai_active', ?, 1, 0, ?, ?, ?)
            """,
            (sess, cid, cname, email, phone, req_lang if req_lang != "auto" else "en", msg[:240], ts, ts),
        )
        sess_status = "ai_active"
    else:
        sess_status = existing["status"] or "ai_active"
        conn.execute(
            """
            UPDATE ai_chat_sessions
            SET customer_id=COALESCE(?, customer_id),
                customer_name=CASE WHEN ? != '' AND ? != 'Website Visitor' THEN ? ELSE customer_name END,
                email=CASE WHEN ? != '' THEN ? ELSE email END,
                phone=CASE WHEN ? != '' THEN ? ELSE phone END,
                total_messages=total_messages + 1,
                last_message=?,
                last_active_at=?
            WHERE session_id=?
            """,
            (cid, cname, cname, cname, email, email, phone, phone, msg[:240], ts, sess),
        )

    # Save customer message in ai_chat_messages AND mirror into legacy live_chat_messages so Tab 7 stays in sync!
    conn.execute(
        """
        INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, is_read, created_at)
        VALUES (?, 'customer', ?, ?, 'customer_query', 1.0, 0, ?)
        """,
        (sess, cname, msg, ts),
    )
    conn.execute(
        """
        INSERT INTO live_chat_messages (session_id, customer_id, customer_name, email, sender_role, message, is_read, created_at)
        VALUES (?, ?, ?, ?, 'customer', ?, 0, ?)
        """,
        (sess, cid, cname, email, msg, ts),
    )

    # If AI is disabled OR a human agent has taken over this conversation, do not auto-reply with AI
    if not cfg.get("enabled", True) or sess_status == "human_takeover":
        conn.commit()
        return {
            "ok": True,
            "mode": "human_takeover" if sess_status == "human_takeover" else "ai_disabled",
            "session_status": sess_status,
            "ai_reply": None,
        }

    # Generate AI reply grounded in LIVE catalog + LIVE SQLite DB
    ai_res = generate_ai_reply(
        conn,
        catalog_prods,
        msg,
        session_id=sess,
        customer_id=cid,
        customer_name=cname,
        email=email,
        phone=phone,
        requested_lang=req_lang,
        dry_run=False,
    )

    ts2 = now_iso()
    conn.execute(
        """
        INSERT INTO ai_chat_messages (session_id, sender_role, sender_name, message, intent, confidence, response_time_ms, products_json, kb_sources_json, is_unanswered, is_read, created_at)
        VALUES (?, 'ai', ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
        """,
        (
            sess,
            ai_res["bot_name"],
            ai_res["reply"],
            ai_res["intent"],
            ai_res["confidence"],
            ai_res["response_time_ms"],
            json.dumps(ai_res["products"]),
            json.dumps(ai_res["kb_sources"]),
            1 if ai_res["is_unanswered"] else 0,
            ts2,
        ),
    )

    conn.execute(
        """
        UPDATE ai_chat_sessions
        SET total_messages=total_messages + 1,
            ai_handled_count=ai_handled_count + 1,
            language=?,
            last_message=?,
            last_active_at=?
        WHERE session_id=?
        """,
        (ai_res["language"], ai_res["reply"][:240], ts2, sess),
    )

    if ai_res["is_unanswered"]:
        conn.execute(
            """
            INSERT INTO ai_unanswered_questions (session_id, customer_name, question, ai_response, status, created_at)
            VALUES (?, ?, ?, ?, 'pending', ?)
            """,
            (sess, cname, msg, ai_res["reply"], ts2),
        )

    conn.commit()
    new_st_row = conn.execute("SELECT status, escalated_ticket_no FROM ai_chat_sessions WHERE session_id=?", (sess,)).fetchone()
    return {
        "ok": True,
        "mode": "ai",
        "session_status": new_st_row["status"] if new_st_row else "ai_active",
        "escalated_ticket": new_st_row["escalated_ticket_no"] if new_st_row else ai_res["escalated_ticket"],
        "ai_reply": ai_res,
    }


def record_chat_conversion(conn, order_number, customer_id=None, email="", session_id=""):
    """Automatically links completed e-commerce orders to recent AI chat sessions for conversion analytics."""
    try:
        if session_id:
            cur = conn.execute(
                "UPDATE ai_chat_sessions SET converted_order_number=? WHERE session_id=? AND (converted_order_number IS NULL OR converted_order_number='')",
                (order_number, session_id),
            )
            if cur.rowcount > 0:
                return
        if customer_id:
            row = conn.execute(
                "SELECT session_id FROM ai_chat_sessions WHERE customer_id=? ORDER BY last_active_at DESC LIMIT 1",
                (int(customer_id),),
            ).fetchone()
            if row:
                conn.execute("UPDATE ai_chat_sessions SET converted_order_number=? WHERE session_id=?", (order_number, row["session_id"]))
                return
        if email:
            row = conn.execute(
                "SELECT session_id FROM ai_chat_sessions WHERE LOWER(email)=LOWER(?) ORDER BY last_active_at DESC LIMIT 1",
                (email,),
            ).fetchone()
            if row:
                conn.execute("UPDATE ai_chat_sessions SET converted_order_number=? WHERE session_id=?", (order_number, row["session_id"]))
    except Exception:
        pass


# ==============================================================================
# ADMIN ANALYTICS BUILDER (DAILY / WEEKLY / MONTHLY)
# ==============================================================================
def build_ai_analytics(conn, period="monthly"):
    today = datetime.date.today()
    days_map = {"daily": 1, "weekly": 7, "monthly": 30}
    days = days_map.get(str(period or "monthly").lower(), 30)
    cutoff = (today - datetime.timedelta(days=days - 1)).strftime("%Y-%m-%d 00:00:00")
    active_cutoff = (datetime.datetime.now() - datetime.timedelta(minutes=30)).strftime("%Y-%m-%d %H:%M:%S")

    sessions = [dict(r) for r in conn.execute("SELECT * FROM ai_chat_sessions WHERE created_at >= ? ORDER BY last_active_at DESC", (cutoff,)).fetchall()]
    all_msgs = [dict(r) for r in conn.execute("SELECT * FROM ai_chat_messages WHERE created_at >= ? ORDER BY id ASC", (cutoff,)).fetchall()]

    total_conversations = len(sessions)
    active_conversations = sum(1 for s in sessions if s["status"] in ("ai_active", "human_escalated", "human_takeover") and str(s["last_active_at"] or "") >= active_cutoff)
    ai_msgs = [m for m in all_msgs if m["sender_role"] == "ai"]
    cust_msgs = [m for m in all_msgs if m["sender_role"] == "customer"]
    total_ai_queries = len(ai_msgs)
    unanswered_count = sum(1 for m in ai_msgs if int(m.get("is_unanswered") or 0) == 1)
    resolved_queries = max(0, total_ai_queries - unanswered_count)
    escalations = sum(1 for s in sessions if s["status"] in ("human_escalated", "human_takeover") or bool(s.get("escalated_ticket_no")))
    avg_resp_ms = round(sum(int(m.get("response_time_ms") or 0) for m in ai_msgs) / max(1, len(ai_msgs)), 1)

    rated = [int(s["satisfaction_rating"]) for s in sessions if s.get("satisfaction_rating") is not None]
    csat_avg = round(sum(rated) / len(rated), 2) if rated else 0.0
    csat_pct = round((csat_avg / 5.0) * 100.0, 1) if rated else 0.0

    converted_sessions = sum(1 for s in sessions if str(s.get("converted_order_number") or "").strip())
    conv_rate = round((converted_sessions / total_conversations) * 100.0, 1) if total_conversations > 0 else 0.0

    # Most Asked Questions
    q_counts = {}
    for m in cust_msgs:
        norm = re.sub(r"\s+", " ", str(m["message"] or "").strip())
        if len(norm) >= 3:
            key = norm.lower()
            entry = q_counts.setdefault(key, {"question": norm, "count": 0})
            entry["count"] += 1
    most_asked = sorted(q_counts.values(), key=lambda x: x["count"], reverse=True)[:10]

    # Most Requested / Recommended Products
    p_counts = {}
    for m in ai_msgs:
        try:
            prods = json.loads(m.get("products_json") or "[]")
        except Exception:
            prods = []
        for p in prods:
            pid = str(p.get("id") or p.get("name") or "")
            if not pid:
                continue
            entry = p_counts.setdefault(pid, {
                "id": pid,
                "name": p.get("name") or pid,
                "brand": p.get("brand") or "",
                "price": p.get("price") or 0,
                "requests": 0,
            })
            entry["requests"] += 1
    most_requested_products = sorted(p_counts.values(), key=lambda x: x["requests"], reverse=True)[:10]

    # Intent breakdown
    intent_counts = {}
    for m in ai_msgs:
        it = m.get("intent") or "general"
        intent_counts[it] = intent_counts.get(it, 0) + 1

    # Daily trend for chart (last 7 or 14 days)
    trend_days = min(14, max(7, days))
    trend = []
    for offset in range(trend_days - 1, -1, -1):
        d = (today - datetime.timedelta(days=offset)).strftime("%Y-%m-%d")
        d_sess = sum(1 for s in sessions if str(s["created_at"] or "")[:10] == d)
        d_ai = sum(1 for m in ai_msgs if str(m["created_at"] or "")[:10] == d)
        d_esc = sum(1 for s in sessions if str(s["created_at"] or "")[:10] == d and bool(s.get("escalated_ticket_no")))
        trend.append({"date": d, "label": d[5:], "conversations": d_sess, "ai_queries": d_ai, "escalations": d_esc})

    pending_unanswered = conn.execute("SELECT COUNT(*) FROM ai_unanswered_questions WHERE status='pending'").fetchone()[0]
    kb_total = conn.execute("SELECT COUNT(*) FROM ai_knowledge_base WHERE is_active=1").fetchone()[0]

    return {
        "ok": True,
        "period": period,
        "kpis": {
            "total_conversations": total_conversations,
            "active_conversations": active_conversations,
            "total_ai_queries": total_ai_queries,
            "resolved_queries": resolved_queries,
            "resolution_rate": round((resolved_queries / max(1, total_ai_queries)) * 100.0, 1) if total_ai_queries else 0.0,
            "human_escalations": escalations,
            "unanswered_questions": unanswered_count,
            "pending_unanswered": pending_unanswered,
            "avg_response_time_ms": avg_resp_ms,
            "csat_avg": csat_avg,
            "csat_pct": csat_pct,
            "rated_count": len(rated),
            "converted_sessions": converted_sessions,
            "conversion_rate": conv_rate,
            "kb_articles_count": kb_total,
        },
        "most_asked_questions": most_asked,
        "most_requested_products": most_requested_products,
        "intent_breakdown": [{"intent": k, "count": v} for k, v in sorted(intent_counts.items(), key=lambda x: x[1], reverse=True)],
        "trend": trend,
    }
