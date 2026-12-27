"""
AR VISION Eye Care — Optical Billing Desk, POS & Automated Invoice System
Integrated with existing product catalog, optical_customization, orders, customers,
whatsapp_automation, email_marketing, and admin_rbac.
"""

import os
import json
import base64
import datetime
import html as _html

import ar_vision_upgrade
import optical_customization
import whatsapp_automation
import email_marketing

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
_IS_READONLY = bool(os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME") or not os.access(BASE_DIR, os.W_OK))
TEMPLATE_UPLOAD_DIR = "/tmp/arvision_templates" if _IS_READONLY else os.path.join(BASE_DIR, "public", "uploads", "invoice_templates")
os.makedirs(TEMPLATE_UPLOAD_DIR, exist_ok=True)

DEFAULT_TERMS = (
    "1. Goods once sold will not be taken back or exchanged\n"
    "2. 1 year warranty for FRAME damage\n"
    "3. No returns allowed, once the invoice is generated.\n"
    "4. Change to order not allowed.\n"
    "5. Lens coating guaranty 6 month\n"
    "6. Sunglass damage no guarantee no warranty\n"
    "7. Lifetime services FREE"
)

DEFAULT_SERVICES = [
    {"id": "srv_eye_exam", "name": "Comprehensive Eye Examination", "price": 200, "description": "Complete optometrist vision & refraction check"},
    {"id": "srv_frame_adj", "name": "Frame Adjustment & Alignment", "price": 50, "description": "Nose-pad, temple & bridge precision adjustment"},
    {"id": "srv_lens_fit", "name": "Precision Lens Fitting", "price": 150, "description": "Custom edging & mounting into customer frame"},
    {"id": "srv_repair", "name": "Frame Repair Service", "price": 100, "description": "Hinge, screw or solder repair"},
    {"id": "srv_case", "name": "Hard Protective Eyeglasses Case", "price": 120, "description": "Shockproof AR VISION protective case"},
    {"id": "srv_cloth", "name": "Microfiber Cleaning Kit & Spray", "price": 80, "description": "Anti-static lens spray + microfiber cloth"},
]


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def ensure_tables(conn):
    conn.executescript(
        """
        CREATE TABLE IF NOT EXISTS billing_invoices (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_number TEXT UNIQUE NOT NULL,
            order_number TEXT UNIQUE NOT NULL,
            customer_id INTEGER DEFAULT 0,
            customer_name TEXT NOT NULL,
            whatsapp_number TEXT NOT NULL DEFAULT '',
            mobile_number TEXT NOT NULL DEFAULT '',
            email TEXT NOT NULL DEFAULT '',
            address TEXT NOT NULL DEFAULT '',
            city TEXT NOT NULL DEFAULT '',
            state TEXT NOT NULL DEFAULT '',
            pincode TEXT NOT NULL DEFAULT '',
            customer_notes TEXT NOT NULL DEFAULT '',
            items_json TEXT NOT NULL DEFAULT '[]',
            prescriptions_json TEXT NOT NULL DEFAULT '{}',
            subtotal REAL NOT NULL DEFAULT 0.0,
            discount_amount REAL NOT NULL DEFAULT 0.0,
            coupon_code TEXT NOT NULL DEFAULT '',
            tax_rate REAL NOT NULL DEFAULT 0.0,
            tax_amount REAL NOT NULL DEFAULT 0.0,
            shipping_amount REAL NOT NULL DEFAULT 0.0,
            grand_total REAL NOT NULL DEFAULT 0.0,
            amount_paid REAL NOT NULL DEFAULT 0.0,
            balance_due REAL NOT NULL DEFAULT 0.0,
            payment_method TEXT NOT NULL DEFAULT 'cash',
            payment_status TEXT NOT NULL DEFAULT 'Paid',
            payment_ref TEXT NOT NULL DEFAULT '',
            payment_date TEXT NOT NULL DEFAULT '',
            payment_notes TEXT NOT NULL DEFAULT '',
            invoice_status TEXT NOT NULL DEFAULT 'Completed',
            billing_notes TEXT NOT NULL DEFAULT '',
            whatsapp_status TEXT NOT NULL DEFAULT 'Pending',
            whatsapp_error TEXT NOT NULL DEFAULT '',
            email_status TEXT NOT NULL DEFAULT 'Pending',
            email_error TEXT NOT NULL DEFAULT '',
            stock_deducted INTEGER NOT NULL DEFAULT 0,
            template_snapshot_json TEXT NOT NULL DEFAULT '{}',
            created_by TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS billing_stock_movements (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_number TEXT NOT NULL,
            product_id TEXT NOT NULL,
            sku TEXT NOT NULL DEFAULT '',
            product_name TEXT NOT NULL DEFAULT '',
            qty_change INTEGER NOT NULL,
            reason TEXT NOT NULL,
            actor TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS invoice_templates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL DEFAULT 'Default AR VISION Template',
            business_name TEXT NOT NULL DEFAULT 'AR VISION Eye Care [Bater Vision Parfect Look]',
            business_address TEXT NOT NULL DEFAULT 'block chaka , Udala, Odisha, 757041',
            business_phone TEXT NOT NULL DEFAULT '9742769431',
            business_email TEXT NOT NULL DEFAULT 'skahammed007@gmail.com',
            gst_label TEXT NOT NULL DEFAULT 'BILL OF SUPPLY',
            logo_url TEXT NOT NULL DEFAULT '/public/images/ar-vision-storefront.jpg',
            bg_image_url TEXT NOT NULL DEFAULT '',
            terms_text TEXT NOT NULL DEFAULT '',
            footer_text TEXT NOT NULL DEFAULT 'AUTHORISED SIGNATORY FOR AR VISION Eye Care [Bater Vision Parfect Look]',
            tax_percent REAL NOT NULL DEFAULT 0.0,
            payment_info TEXT NOT NULL DEFAULT '',
            is_active INTEGER NOT NULL DEFAULT 1,
            updated_by TEXT NOT NULL DEFAULT '',
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS billing_invoice_files (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_id INTEGER DEFAULT 0,
            invoice_number TEXT UNIQUE NOT NULL,
            customer_id INTEGER DEFAULT 0,
            filename TEXT NOT NULL,
            file_location TEXT NOT NULL,
            mime_type TEXT NOT NULL DEFAULT 'application/pdf',
            file_size INTEGER NOT NULL DEFAULT 0,
            pdf_b64 TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Saved',
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS billing_delivery_jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_id INTEGER DEFAULT 0,
            invoice_number TEXT NOT NULL,
            channel TEXT NOT NULL,
            recipient TEXT NOT NULL DEFAULT '',
            status TEXT NOT NULL DEFAULT 'Pending',
            provider_message_id TEXT NOT NULL DEFAULT '',
            attempt_count INTEGER NOT NULL DEFAULT 0,
            max_attempts INTEGER NOT NULL DEFAULT 3,
            error_message TEXT NOT NULL DEFAULT '',
            idempotency_key TEXT UNIQUE NOT NULL,
            last_attempt_at TEXT NOT NULL DEFAULT '',
            succeeded_at TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL
        );
        """
    )
    row = conn.execute("SELECT id FROM invoice_templates LIMIT 1").fetchone()
    if not row:
        conn.execute(
            """INSERT INTO invoice_templates
               (name, business_name, business_address, business_phone, business_email, gst_label, logo_url, bg_image_url, terms_text, footer_text, tax_percent, payment_info, is_active, updated_by, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'system', ?)""",
            (
                "Default AR VISION Template",
                "AR VISION Eye Care [Bater Vision Parfect Look]",
                "block chaka , Udala, Odisha, 757041",
                "9742769431",
                "skahammed007@gmail.com",
                "BILL OF SUPPLY",
                "/public/images/ar-vision-storefront.jpg",
                "",
                DEFAULT_TERMS,
                "AUTHORISED SIGNATORY FOR AR VISION Eye Care [Bater Vision Parfect Look]",
                0.0,
                "UPI / Cash / Card Accepted at AR VISION Eye Care",
                now_iso(),
            ),
        )
    conn.commit()


def get_active_template(conn):
    ensure_tables(conn)
    row = conn.execute("SELECT * FROM invoice_templates WHERE is_active=1 ORDER BY id DESC LIMIT 1").fetchone()
    if not row:
        row = conn.execute("SELECT * FROM invoice_templates ORDER BY id DESC LIMIT 1").fetchone()
    return dict(row) if row else {}


def save_template(conn, data, actor):
    ensure_tables(conn)
    tpl = get_active_template(conn)
    ts = now_iso()
    bg_url = str(data.get("bg_image_url") or tpl.get("bg_image_url") or "").strip()
    logo_url = str(data.get("logo_url") or tpl.get("logo_url") or "/public/images/ar-vision-storefront.jpg").strip()

    if data.get("bg_image_data"):
        raw = str(data["bg_image_data"])
        if "," in raw:
            hdr, b64 = raw.split(",", 1)
            ext = "png" if "png" in hdr.lower() else ("webp" if "webp" in hdr.lower() else "jpg")
        else:
            b64, ext = raw, "png"
        fname = f"tpl_bg_{datetime.datetime.now().strftime('%Y%m%d%H%M%S')}.{ext}"
        fpath = os.path.join(TEMPLATE_UPLOAD_DIR, fname)
        with open(fpath, "wb") as f:
            f.write(base64.b64decode(b64))
        bg_url = f"/public/uploads/invoice_templates/{fname}" if not _IS_READONLY else raw

    if data.get("logo_image_data"):
        raw = str(data["logo_image_data"])
        if "," in raw:
            hdr, b64 = raw.split(",", 1)
            ext = "png" if "png" in hdr.lower() else "jpg"
        else:
            b64, ext = raw, "png"
        fname = f"tpl_logo_{datetime.datetime.now().strftime('%Y%m%d%H%M%S')}.{ext}"
        fpath = os.path.join(TEMPLATE_UPLOAD_DIR, fname)
        with open(fpath, "wb") as f:
            f.write(base64.b64decode(b64))
        logo_url = f"/public/uploads/invoice_templates/{fname}" if not _IS_READONLY else raw

    if tpl and tpl.get("id"):
        conn.execute(
            """UPDATE invoice_templates SET
               name=?, business_name=?, business_address=?, business_phone=?, business_email=?,
               gst_label=?, logo_url=?, bg_image_url=?, terms_text=?, footer_text=?,
               tax_percent=?, payment_info=?, updated_by=?, updated_at=?
               WHERE id=?""",
            (
                str(data.get("name") or tpl.get("name") or "AR VISION Template").strip(),
                str(data.get("business_name") or tpl.get("business_name") or "").strip(),
                str(data.get("business_address") or tpl.get("business_address") or "").strip(),
                str(data.get("business_phone") or tpl.get("business_phone") or "").strip(),
                str(data.get("business_email") or tpl.get("business_email") or "").strip(),
                str(data.get("gst_label") or tpl.get("gst_label") or "BILL OF SUPPLY").strip(),
                logo_url,
                bg_url,
                str(data.get("terms_text") if data.get("terms_text") is not None else tpl.get("terms_text") or DEFAULT_TERMS),
                str(data.get("footer_text") or tpl.get("footer_text") or "").strip(),
                float(data.get("tax_percent") if data.get("tax_percent") is not None else tpl.get("tax_percent") or 0.0),
                str(data.get("payment_info") or tpl.get("payment_info") or "").strip(),
                actor,
                ts,
                tpl["id"],
            ),
        )
    conn.commit()
    return get_active_template(conn)


def next_invoice_number(conn):
    ensure_tables(conn)
    yr = datetime.datetime.now().strftime("%Y")
    prefix = f"ARV-INV-{yr}-"
    rows = conn.execute("SELECT invoice_number FROM billing_invoices WHERE invoice_number LIKE ?", (prefix + "%",)).fetchall()
    max_seq = 0
    for r in rows:
        try:
            seq = int(str(r["invoice_number"]).split("-")[-1])
            if seq > max_seq:
                max_seq = seq
        except Exception:
            pass
    return f"{prefix}{max_seq + 1:04d}"


def get_billing_config(conn):
    ensure_tables(conn)
    opt_cfg = optical_customization.get_optical_config(conn)
    tpl = get_active_template(conn)
    return {
        "optical": opt_cfg,
        "services": DEFAULT_SERVICES,
        "template": tpl,
        "payment_methods": ["Cash", "UPI", "Card", "Bank Transfer", "Online Gateway"],
    }


def compute_invoice_totals(conn, payload, prods, allow_price_override=False):
    """Server-side authoritative calculation of every item, optical feature, service, discount & tax."""
    opt_cfg = optical_customization.get_optical_config(conn)
    prod_map = {str(p.get("id") or ""): p for p in prods}
    lens_map = {l["id"]: l for l in opt_cfg.get("lens_types", [])}
    idx_map = {i["id"]: i for i in opt_cfg.get("lens_indices", [])}
    coat_map = {c["id"]: c for c in opt_cfg.get("lens_coatings", [])}
    srv_map = {s["id"]: s for s in DEFAULT_SERVICES}
    colour_map = {c["id"]: c for c in opt_cfg.get("lens_colours", [])}
    opt_srv_map = {s["id"]: s for s in opt_cfg.get("optical_services", [])}

    raw_items = payload.get("items") or []
    computed_items = []
    subtotal = 0.0

    for it in raw_items:
        pid = str(it.get("product_id") or "").strip()
        prod = prod_map.get(pid)
        qty = max(1, int(it.get("qty") or 1))

        if prod:
            base_frame_price = float(prod.get("price") or 0)
            pname = prod.get("name") or it.get("name") or "Eyewear Frame"
            sku = prod.get("sku") or it.get("sku") or ""
            image = prod.get("image") or it.get("image") or ""
            avail_stock = int(prod.get("stock") or 0)
        else:
            base_frame_price = float(it.get("frame_price") or 0)
            pname = str(it.get("name") or "Custom Optical Item").strip()
            sku = str(it.get("sku") or "").strip()
            image = str(it.get("image") or "").strip()
            avail_stock = 999

        if allow_price_override and it.get("frame_price_override") is not None:
            frame_price = max(0.0, float(it["frame_price_override"]))
        else:
            frame_price = base_frame_price

        # Lens configuration
        lens_id = str(it.get("lens_type_id") or "frame_only").strip()
        lens_obj = lens_map.get(lens_id) or {"id": lens_id, "name": it.get("lens_type_name") or "Frame Only", "price": 0}
        lens_price = float(lens_obj.get("price") or 0)
        if allow_price_override and it.get("lens_price_override") is not None:
            lens_price = max(0.0, float(it["lens_price_override"]))

        # Lens index / material
        idx_id = str(it.get("lens_index_id") or "").strip()
        idx_obj = idx_map.get(idx_id)
        idx_price = float(idx_obj.get("price") or 0) if idx_obj else 0.0

        # Coatings / features
        coat_ids = it.get("coating_ids") or []
        coatings_out = []
        coatings_total = 0.0
        for cid in coat_ids:
            c_obj = coat_map.get(str(cid))
            if c_obj:
                cp = float(c_obj.get("price") or 0)
                coatings_out.append({"id": c_obj["id"], "name": c_obj["name"], "price": cp})
                coatings_total += cp

        # Lens colour
        lcol_id = str(it.get("lens_colour_id") or "clear").strip()
        lcol_obj = colour_map.get(lcol_id)
        lcol_price = float(lcol_obj.get("price") or 0) if lcol_obj else 0.0

        # Additional optical requirements & accessories (from optical_config)
        opt_srv_ids = it.get("optical_service_ids") or []
        opt_srvs_out = []
        opt_srvs_total = 0.0
        for osid in opt_srv_ids:
            os_obj = opt_srv_map.get(str(osid))
            if os_obj:
                osp = float(os_obj.get("price") or 0)
                opt_srvs_out.append({"id": os_obj["id"], "name": os_obj["name"], "price": osp})
                opt_srvs_total += osp

        # Additional services per item or order
        srv_ids = it.get("service_ids") or []
        services_out = []
        services_total = 0.0
        for sid in srv_ids:
            s_obj = srv_map.get(str(sid))
            if s_obj:
                sp = float(s_obj.get("price") or 0)
                services_out.append({"id": s_obj["id"], "name": s_obj["name"], "price": sp})
                services_total += sp

        unit_total = frame_price + lens_price + idx_price + coatings_total + lcol_price + opt_srvs_total + services_total
        line_total = unit_total * qty
        subtotal += line_total

        computed_items.append({
            "product_id": pid,
            "sku": sku,
            "name": pname,
            "image": image,
            "qty": qty,
            "available_stock": avail_stock,
            "frame_shape": str(it.get("frame_shape") or (prod.get("shape") if prod else "") or ""),
            "frame_colour": str(it.get("frame_colour") or (prod.get("color") if prod else "") or ""),
            "frame_material": str(it.get("frame_material") or (prod.get("material") if prod else "") or ""),
            "frame_size": str(it.get("frame_size") or (prod.get("size") if prod else "") or "Medium"),
            "frame_price": frame_price,
            "lens_type_id": lens_obj.get("id"),
            "lens_type_name": lens_obj.get("name"),
            "lens_price": lens_price,
            "lens_index_id": idx_obj.get("id") if idx_obj else "",
            "lens_index_name": idx_obj.get("name") if idx_obj else "",
            "lens_index_price": idx_price,
            "lens_colour_id": lcol_obj.get("id") if lcol_obj else "clear",
            "lens_colour_name": lcol_obj.get("name") if lcol_obj else "Clear",
            "lens_colour_price": lcol_price,
            "optical_services": opt_srvs_out,
            "optical_services_total": opt_srvs_total,
            "coatings": coatings_out,
            "coatings_total": coatings_total,
            "services": services_out,
            "services_total": services_total,
            "price": unit_total,
            "line_total": line_total,
        })

    # Order-level additional services
    order_srv_ids = payload.get("order_service_ids") or []
    order_services = []
    for sid in order_srv_ids:
        s_obj = srv_map.get(str(sid))
        if s_obj:
            sp = float(s_obj.get("price") or 0)
            order_services.append({"id": s_obj["id"], "name": s_obj["name"], "price": sp})
            subtotal += sp

    discount_amt = max(0.0, float(payload.get("discount_amount") or 0.0))
    if discount_amt > subtotal:
        discount_amt = subtotal
    taxable = max(0.0, subtotal - discount_amt)
    tpl = get_active_template(conn)
    tax_rate = float(payload.get("tax_rate") if payload.get("tax_rate") is not None else tpl.get("tax_percent") or 0.0)
    tax_amt = round(taxable * (tax_rate / 100.0), 2)
    shipping_amt = max(0.0, float(payload.get("shipping_amount") or 0.0))
    grand_total = round(taxable + tax_amt + shipping_amt, 2)

    return {
        "items": computed_items,
        "order_services": order_services,
        "subtotal": round(subtotal, 2),
        "discount_amount": round(discount_amt, 2),
        "tax_rate": tax_rate,
        "tax_amount": tax_amt,
        "shipping_amount": round(shipping_amt, 2),
        "grand_total": grand_total,
        "template_snapshot": tpl,
    }


def render_invoice_html(inv_dict, standalone=True):
    """Render dynamic invoice HTML using the configured template snapshot."""
    tpl = inv_dict.get("template_snapshot")
    if not tpl:
        raw_tpl = inv_dict.get("template_snapshot_json") or "{}"
        try:
            tpl = json.loads(raw_tpl) if isinstance(raw_tpl, str) else raw_tpl
        except Exception:
            tpl = {}
    if not tpl or not tpl.get("business_name"):
        return ar_vision_upgrade.generate_sales_invoice_html(inv_dict, standalone=standalone)

    inv_no = _html.escape(str(inv_dict.get("invoice_number") or inv_dict.get("order_number") or "INV-1001"))
    created_raw = str(inv_dict.get("created_at") or now_iso())[:10]
    try:
        inv_date = datetime.datetime.strptime(created_raw, "%Y-%m-%d").strftime("%d/%m/%Y")
    except Exception:
        inv_date = datetime.datetime.now().strftime("%d/%m/%Y")

    cname = _html.escape(str(inv_dict.get("customer_name") or "Customer"))
    cphone = _html.escape(str(inv_dict.get("whatsapp_number") or inv_dict.get("phone") or inv_dict.get("mobile_number") or ""))
    cemail = _html.escape(str(inv_dict.get("email") or ""))
    caddr = _html.escape(", ".join(p for p in [inv_dict.get("address"), inv_dict.get("city"), inv_dict.get("state"), inv_dict.get("pincode")] if p))

    items = inv_dict.get("items") or inv_dict.get("items_json") or []
    if isinstance(items, str):
        try:
            items = json.loads(items)
        except Exception:
            items = []

    rx = inv_dict.get("prescriptions") or inv_dict.get("prescriptions_json") or {}
    if isinstance(rx, str):
        try:
            rx = json.loads(rx)
        except Exception:
            rx = {}

    subtotal = float(inv_dict.get("subtotal") or 0)
    discount = float(inv_dict.get("discount_amount") or inv_dict.get("discount") or 0)
    tax_amt = float(inv_dict.get("tax_amount") or 0)
    grand_total = float(inv_dict.get("grand_total") or inv_dict.get("total_amount") or 0)
    paid = float(inv_dict.get("amount_paid") or 0)
    bal = max(0.0, grand_total - paid)
    words = _html.escape(ar_vision_upgrade._num_to_words_en(grand_total))

    bg_style = ""
    if tpl.get("bg_image_url"):
        bg_style = f"background-image:linear-gradient(rgba(255,255,255,0.92),rgba(255,255,255,0.92)),url('{_html.escape(tpl['bg_image_url'])}');background-size:cover;background-position:center;"

    rows_html = []
    total_qty = 0
    for it in items:
        q = max(1, int(it.get("qty") or 1))
        total_qty += q
        rate = float(it.get("price") or 0)
        amt = float(it.get("line_total") or (rate * q))
        nm = _html.escape(str(it.get("name") or "Eyewear"))
        details = []
        if it.get("frame_colour") or it.get("frame_size"):
            details.append(f"Frame: {_html.escape(str(it.get('frame_colour') or ''))} / {_html.escape(str(it.get('frame_size') or ''))}")
        if it.get("lens_type_name"):
            details.append(f"Lens: {_html.escape(str(it['lens_type_name']))}")
        if it.get("lens_index_name"):
            details.append(f"Index: {_html.escape(str(it['lens_index_name']))}")
        if it.get("coatings"):
            details.append("Features: " + ", ".join(_html.escape(str(c.get("name"))) for c in it["coatings"]))
        sub_txt = f"<div style='font-size:11px;color:#475569;margin-top:3px;'>{' | '.join(details)}</div>" if details else ""
        rows_html.append(
            f"<tr>"
            f"<td style='padding:10px 8px;border-bottom:1px solid #E5E7EB;color:#111827;'><strong>{nm}</strong>{sub_txt}</td>"
            f"<td style='padding:10px 8px;border-bottom:1px solid #E5E7EB;text-align:center;'>{q} PCS</td>"
            f"<td style='padding:10px 8px;border-bottom:1px solid #E5E7EB;text-align:right;'>₹{int(round(rate)):,}</td>"
            f"<td style='padding:10px 8px;border-bottom:1px solid #E5E7EB;text-align:right;font-weight:700;'>₹{int(round(amt)):,}</td>"
            f"</tr>"
        )

    rx_block = ""
    if rx and (rx.get("od") or rx.get("os")):
        od = rx.get("od") or {}
        os_e = rx.get("os") or {}
        rx_block = f"""
        <div style="margin:14px 0;padding:10px 12px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;font-size:12px;">
          <strong style="color:#1E4E79;">OPTICAL PRESCRIPTION</strong>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px;">
            <div><strong>OD (Right):</strong> SPH {_html.escape(str(od.get('sph') or '-'))} | CYL {_html.escape(str(od.get('cyl') or '-'))} | AXIS {_html.escape(str(od.get('axis') or '-'))} | ADD {_html.escape(str(od.get('add') or '-'))}</div>
            <div><strong>OS (Left):</strong> SPH {_html.escape(str(os_e.get('sph') or '-'))} | CYL {_html.escape(str(os_e.get('cyl') or '-'))} | AXIS {_html.escape(str(os_e.get('axis') or '-'))} | ADD {_html.escape(str(os_e.get('add') or '-'))}</div>
          </div>
          <div style="margin-top:4px;color:#475569;">PD: {_html.escape(str(rx.get('pd') or '-'))} | Optometrist: {_html.escape(str(rx.get('optometrist') or '-'))}</div>
        </div>"""

    terms_lines = [f"<div>{_html.escape(ln)}</div>" for ln in str(tpl.get("terms_text") or DEFAULT_TERMS).splitlines() if ln.strip()]

    body_html = f"""
    <div style="max-width:790px;margin:0 auto;background:#FFFFFF;{bg_style}color:#111827;font-family:Arial,Helvetica,sans-serif;padding:28px;border:1px solid #E5E7EB;">
      <div style="font-size:12px;font-weight:700;color:#4B5563;margin-bottom:12px;letter-spacing:0.04em;">
        {_html.escape(str(tpl.get('gst_label') or 'BILL OF SUPPLY'))} &nbsp;
        <span style="border:1px solid #9CA3AF;padding:2px 6px;font-size:10px;color:#374151;font-weight:600;">ORIGINAL FOR RECIPIENT</span>
      </div>
      <div style="display:flex;align-items:flex-start;gap:16px;padding-bottom:14px;border-bottom:4px solid #1E4E79;">
        <img src="{_html.escape(str(tpl.get('logo_url') or '/public/images/ar-vision-storefront.jpg'))}" alt="Logo" style="width:90px;height:84px;object-fit:cover;border-radius:4px;border:1px solid #CBD5E1;flex-shrink:0;" />
        <div>
          <div style="font-size:21px;font-weight:800;color:#1E4E79;">{_html.escape(str(tpl.get('business_name') or 'AR VISION Eye Care'))}</div>
          <div style="font-size:12.5px;color:#1F2937;margin-top:4px;line-height:1.55;">
            {_html.escape(str(tpl.get('business_address') or ''))}<br/>
            <strong>Mobile:</strong> {_html.escape(str(tpl.get('business_phone') or ''))}<br/>
            <strong>Email:</strong> {_html.escape(str(tpl.get('business_email') or ''))}
          </div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;background:#F1F5F9;padding:10px 12px;margin:14px 0;font-size:13px;">
        <div><strong>Invoice No.:</strong> {inv_no}</div>
        <div><strong>Invoice Date:</strong> {inv_date}</div>
      </div>
      <div style="margin-bottom:14px;font-size:13px;line-height:1.55;">
        <div style="font-size:11px;font-weight:700;color:#475569;text-transform:uppercase;">BILL TO</div>
        <div style="font-weight:700;font-size:14px;">{cname}</div>
        <div>Mobile / WhatsApp: {cphone} {('| Email: ' + cemail) if cemail else ''}</div>
        {f'<div>{caddr}</div>' if caddr else ''}
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:14px;">
        <thead>
          <tr style="background:#F8FAFC;border-top:2px solid #1E4E79;border-bottom:2px solid #1E4E79;color:#1E4E79;">
            <th style="padding:10px 8px;text-align:left;">ITEMS &amp; OPTICAL DETAILS</th>
            <th style="padding:10px 8px;text-align:center;">QTY.</th>
            <th style="padding:10px 8px;text-align:right;">RATE</th>
            <th style="padding:10px 8px;text-align:right;">AMOUNT</th>
          </tr>
        </thead>
        <tbody>{''.join(rows_html)}</tbody>
      </table>
      {rx_block}
      <div style="display:flex;justify-content:space-between;gap:20px;margin-top:16px;flex-wrap:wrap;">
        <div style="flex:1;min-width:260px;font-size:11.5px;color:#374151;line-height:1.55;">
          <div style="font-weight:700;margin-bottom:4px;color:#111827;">TERMS AND CONDITIONS</div>
          {''.join(terms_lines)}
        </div>
        <div style="min-width:250px;font-size:13px;">
          <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Subtotal ({total_qty} PCS)</span><strong>₹{int(round(subtotal)):,}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Discount</span><span>- ₹{int(round(discount)):,}</span></div>
          {f'<div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Tax ({inv_dict.get("tax_rate", 0)}%)</span><span>₹{int(round(tax_amt)):,}</span></div>' if tax_amt > 0 else ''}
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-top:2px solid #1E4E79;border-bottom:1px solid #CBD5E1;font-size:15px;font-weight:800;color:#1E4E79;"><span>Total Amount</span><span>₹{int(round(grand_total)):,}</span></div>
          <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>Received Amount</span><span>₹{int(round(paid)):,}</span></div>
          <div style="display:flex;justify-content:space-between;padding:4px 0;font-weight:700;"><span>Balance Due</span><span>₹{int(round(bal)):,}</span></div>
          <div style="margin-top:8px;font-size:11.5px;color:#374151;"><strong>In Words:</strong> {words}</div>
        </div>
      </div>
      <div style="margin-top:36px;text-align:right;font-size:12px;font-weight:700;color:#1E4E79;">
        {_html.escape(str(tpl.get('footer_text') or 'AUTHORISED SIGNATORY FOR AR VISION Eye Care'))}
      </div>
    </div>
    """
    if not standalone:
        return body_html
    return f"<!DOCTYPE html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Invoice {inv_no}</title><style>@media print{{.no-print{{display:none!important;}}body{{margin:0;}}}}</style></head><body style='background:#F3F4F6;padding:20px;margin:0;'><div class='no-print' style='max-width:790px;margin:0 auto 12px;text-align:right;'><button onclick='window.print()' style='padding:8px 16px;background:#1E4E79;color:#fff;border:0;border-radius:6px;font-weight:700;cursor:pointer;'>🖨 Print Invoice</button></div>{body_html}</body></html>"


def generate_billing_pdf_bytes(inv_row):
    """Generate Bill of Supply PDF-1.4 matching the AR VISION template with all Billing Desk details."""
    tpl = inv_row.get("template_snapshot")
    if not tpl:
        try:
            tpl = json.loads(inv_row.get("template_snapshot_json") or "{}")
        except Exception:
            tpl = {}

    inv_no = str(inv_row.get("invoice_number") or inv_row.get("order_number") or "INV-1001")
    created_raw = str(inv_row.get("created_at") or now_iso())[:10]
    try:
        inv_date = datetime.datetime.strptime(created_raw, "%Y-%m-%d").strftime("%d/%m/%Y")
    except Exception:
        inv_date = datetime.datetime.now().strftime("%d/%m/%Y")

    bname = str(tpl.get("business_name") or "AR VISION Eye Care [Bater Vision Parfect Look]")
    baddr = str(tpl.get("business_address") or "block chaka , Udala, Odisha, 757041")
    bphone = str(tpl.get("business_phone") or "9742769431")
    bemail = str(tpl.get("business_email") or "skahammed007@gmail.com")
    gst_lbl = str(tpl.get("gst_label") or "BILL OF SUPPLY")
    footer_txt = str(tpl.get("footer_text") or f"AUTHORISED SIGNATORY FOR {bname}")

    cname = str(inv_row.get("customer_name") or "Customer")
    cphone = str(inv_row.get("whatsapp_number") or inv_row.get("mobile_number") or inv_row.get("phone") or "")
    cemail = str(inv_row.get("email") or "")
    caddr = ", ".join(p for p in [inv_row.get("address"), inv_row.get("city"), inv_row.get("state"), inv_row.get("pincode")] if p)

    items = inv_row.get("items") or inv_row.get("items_json") or []
    if isinstance(items, str):
        try:
            items = json.loads(items)
        except Exception:
            items = []

    rx = inv_row.get("prescriptions") or inv_row.get("prescriptions_json") or {}
    if isinstance(rx, str):
        try:
            rx = json.loads(rx)
        except Exception:
            rx = {}

    subtotal = float(inv_row.get("subtotal") or 0)
    discount = float(inv_row.get("discount_amount") or inv_row.get("discount") or 0)
    tax_amt = float(inv_row.get("tax_amount") or 0)
    ship_amt = float(inv_row.get("shipping_amount") or 0)
    total_amt = float(inv_row.get("grand_total") or inv_row.get("total_amount") or 0)
    paid_amt = float(inv_row.get("amount_paid") or 0)
    bal_amt = max(0.0, total_amt - paid_amt)
    words = ar_vision_upgrade._num_to_words_en(total_amt)

    cmds = []
    def _txt(x, y, text, size=9, bold=False, color=(0.07, 0.09, 0.15)):
        font = "/F2" if bold else "/F1"
        r, g, b = color
        safe = ar_vision_upgrade._pdf_escape(str(text).replace("\u2022", "-").replace("\u20b9", "Rs."))
        cmds.append(f"BT {r:.3f} {g:.3f} {b:.3f} rg {font} {size} Tf 1 0 0 1 {x} {y} Tm ({safe}) Tj ET")

    def _rect(x, y, w, h, fill=None, stroke=None, lw=0.8):
        if fill:
            cmds.append(f"{fill[0]:.3f} {fill[1]:.3f} {fill[2]:.3f} rg {x} {y} {w} {h} re f")
        if stroke:
            cmds.append(f"{lw} w {stroke[0]:.3f} {stroke[1]:.3f} {stroke[2]:.3f} RG {x} {y} {w} {h} re S")

    def _line(x1, y1, x2, y2, color=(0.88, 0.90, 0.93), lw=0.8):
        cmds.append(f"{lw} w {color[0]:.3f} {color[1]:.3f} {color[2]:.3f} RG {x1} {y1} m {x2} {y2} l S")

    NAVY = (0.118, 0.306, 0.475)   # #1E4E79
    SLATE = (0.294, 0.333, 0.388)
    LIGHT_BG = (0.945, 0.961, 0.976) # #F1F5F9

    # Header: BILL OF SUPPLY + [ORIGINAL FOR RECIPIENT]
    _txt(38, 804, gst_lbl, 9.5, True, SLATE)
    _rect(132, 800, 126, 14, stroke=(0.61, 0.64, 0.69), lw=0.6)
    _txt(138, 804, "ORIGINAL FOR RECIPIENT", 7.5, True, SLATE)

    # Store badge box + Business Name & Contact
    _rect(38, 738, 52, 52, fill=LIGHT_BG, stroke=NAVY, lw=1.0)
    _txt(44, 766, "AR VISION", 8, True, NAVY)
    _txt(45, 755, "EYE CARE", 7.5, True, NAVY)
    _txt(102, 774, bname[:56], 13.5, True, NAVY)
    _txt(102, 759, baddr[:72], 8.5, False, SLATE)
    _txt(102, 747, f"Mobile: {bphone}   |   Email: {bemail}", 8.5, False, SLATE)
    _line(38, 728, 557, 728, color=NAVY, lw=2.8)

    # Invoice No. & Date Bar (#F1F5F9)
    _rect(38, 700, 519, 20, fill=LIGHT_BG)
    _txt(46, 707, f"Invoice No.: {inv_no}", 9.5, True)
    _txt(430, 707, f"Invoice Date: {inv_date}", 9.5, True)

    # BILL TO
    _txt(38, 680, "BILL TO", 8.5, True, SLATE)
    _txt(38, 666, cname[:60], 10.5, True)
    _txt(38, 653, f"Mobile / WhatsApp: {cphone}" + (f"   |   Email: {cemail}" if cemail else ""), 8.5, False, SLATE)
    y = 640
    if caddr:
        _txt(38, y, f"Address: {caddr[:82]}", 8.5, False, SLATE)
        y -= 14

    # Items Table Header
    y -= 6
    _line(38, y + 14, 557, y + 14, color=NAVY, lw=1.4)
    _rect(38, y - 4, 519, 18, fill=(0.973, 0.98, 0.988))
    _txt(44, y + 2, "ITEMS & OPTICAL DETAILS", 8.5, True, NAVY)
    _txt(342, y + 2, "QTY.", 8.5, True, NAVY)
    _txt(412, y + 2, "RATE", 8.5, True, NAVY)
    _txt(495, y + 2, "AMOUNT", 8.5, True, NAVY)
    _line(38, y - 4, 557, y - 4, color=NAVY, lw=1.4)
    y -= 18

    total_qty = 0
    for it in items[:8]:
        if y < 230:
            break
        nm = str(it.get("name") or "Eyewear Frame")[:44]
        q = max(1, int(it.get("qty") or 1))
        total_qty += q
        rate = float(it.get("price") or 0)
        amt = float(it.get("line_total") or (rate * q))
        _txt(44, y, nm, 9, True)
        _txt(342, y, f"{q} PCS", 9, False)
        _txt(412, y, f"Rs. {int(round(rate)):,}", 9, False)
        _txt(495, y, f"Rs. {int(round(amt)):,}", 9, True)
        y -= 12

        parts_frame = []
        if it.get("frame_shape") or it.get("frame_colour") or it.get("frame_size"):
            sz = str(it.get("frame_size") or "").replace("\u2022", "-")
            parts_frame.append(f"Frame: {it.get('frame_shape','')}/{it.get('frame_colour','')}/{sz}")
        if it.get("frame_material"):
            parts_frame.append(f"Material: {it.get('frame_material')}")
        if parts_frame:
            _txt(50, y, " | ".join(parts_frame)[:78], 7.8, False, SLATE)
            y -= 10
        parts_lens = []
        if it.get("lens_type_name"):
            parts_lens.append(f"Lens: {it.get('lens_type_name')}")
        if it.get("lens_index_name"):
            parts_lens.append(f"Index: {it.get('lens_index_name')}")
        if it.get("lens_colour_name") and it.get("lens_colour_name") != "Clear":
            parts_lens.append(f"Colour: {it.get('lens_colour_name')}")
        if parts_lens:
            _txt(50, y, " | ".join(parts_lens)[:78], 7.8, False, SLATE)
            y -= 10
        coats = it.get("coatings") or []
        if coats:
            c_txt = ", ".join(str(c.get("name") if isinstance(c, dict) else c) for c in coats[:5])
            _txt(50, y, f"Features: {c_txt[:70]}", 7.8, False, SLATE)
            y -= 10
        opt_srvs = it.get("optical_services") or []
        if opt_srvs:
            s_txt = ", ".join(str(s.get("name") if isinstance(s, dict) else s) for s in opt_srvs[:5])
            _txt(50, y, f"Services: {s_txt[:70]}", 7.8, False, SLATE)
            y -= 10
        _line(38, y + 4, 557, y + 4, color=(0.90, 0.91, 0.92), lw=0.5)
        y -= 6

    if rx and (rx.get("od") or rx.get("os")) and y > 195:
        od = rx.get("od") or {}
        os_e = rx.get("os") or {}
        _rect(38, y - 34, 519, 44, fill=(0.973, 0.98, 0.988), stroke=(0.88, 0.91, 0.94), lw=0.6)
        _txt(44, y - 2, "OPTICAL PRESCRIPTION", 8, True, NAVY)
        _txt(44, y - 13, f"OD (Right): SPH {od.get('sph','-')} | CYL {od.get('cyl','-')} | AXIS {od.get('axis','-')} | ADD {od.get('add','-')}", 7.8, False)
        _txt(305, y - 13, f"OS (Left): SPH {os_e.get('sph','-')} | CYL {os_e.get('cyl','-')} | AXIS {os_e.get('axis','-')} | ADD {os_e.get('add','-')}", 7.8, False)
        _txt(44, y - 24, f"PD: {rx.get('pd','-')} ({rx.get('pd_type','Single PD')})   |   Optometrist: {rx.get('optometrist','-')}", 7.8, False, SLATE)
        y -= 48

    # SUBTOTAL Bar
    y = max(y, 178)
    _line(38, y + 14, 557, y + 14, color=(0.20, 0.25, 0.33), lw=1.0)
    _txt(44, y + 2, "SUBTOTAL", 9, True)
    _txt(342, y + 2, f"{total_qty or 1} PCS", 9, True)
    _txt(495, y + 2, f"Rs. {int(round(subtotal)):,}", 9, True)
    _line(38, y - 4, 557, y - 4, color=(0.20, 0.25, 0.33), lw=1.0)

    # Bottom Two-Column Section: Terms (left) + Totals (right)
    ty = y - 20
    _txt(38, ty, "TERMS AND CONDITIONS", 8, True)
    t_y = ty - 12
    for tline in str(tpl.get("terms_text") or DEFAULT_TERMS).splitlines()[:7]:
        if tline.strip():
            _txt(38, t_y, tline.strip()[:58], 7.5, False, SLATE)
            t_y -= 10

    _txt(360, ty, "Discount", 8.5, False)
    _txt(495, ty, f"- Rs. {int(round(discount)):,}", 8.5, False)
    r_y = ty - 13
    if tax_amt > 0:
        _txt(360, r_y, f"Tax ({inv_row.get('tax_rate', 0)}%)", 8.5, False)
        _txt(495, r_y, f"Rs. {int(round(tax_amt)):,}", 8.5, False)
        r_y -= 13
    if ship_amt > 0:
        _txt(360, r_y, "Shipping", 8.5, False)
        _txt(495, r_y, f"Rs. {int(round(ship_amt)):,}", 8.5, False)
        r_y -= 13
    _line(360, r_y + 9, 557, r_y + 9, color=NAVY, lw=1.0)
    _txt(360, r_y - 2, "Total Amount", 9.5, True, NAVY)
    _txt(495, r_y - 2, f"Rs. {int(round(total_amt)):,}", 9.5, True, NAVY)
    _line(360, r_y - 7, 557, r_y - 7, color=(0.80, 0.84, 0.88), lw=0.6)
    _txt(360, r_y - 18, "Received Amount", 8.5, False)
    _txt(495, r_y - 18, f"Rs. {int(round(paid_amt)):,}", 8.5, False)
    _txt(360, r_y - 30, "Balance", 8.5, True)
    _txt(495, r_y - 30, f"Rs. {int(round(bal_amt)):,}", 8.5, True)
    _txt(360, r_y - 43, f"Payment: {inv_row.get('payment_method') or 'Cash'} ({inv_row.get('payment_status') or 'Paid'})", 7.8, False, SLATE)
    _txt(360, r_y - 56, f"In Words: {words[:42]}", 7.8, True)

    _txt(320, 42, footer_txt[:56], 8.5, True, NAVY)
    stream_data = "\n".join(cmds).encode("latin-1", "replace")

    objs = [
        b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj\n",
        b"4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
        b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n",
        f"6 0 obj << /Length {len(stream_data)} >>\nstream\n".encode("ascii") + stream_data + b"\nendstream\nendobj\n",
    ]
    buf = bytearray(b"%PDF-1.4\n")
    offsets = []
    for o in objs:
        offsets.append(len(buf))
        buf.extend(o)
    xref_start = len(buf)
    buf.extend(f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode("ascii"))
    for off in offsets:
        buf.extend(f"{off:010d} 00000 n \n".encode("ascii"))
    buf.extend(f"trailer << /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{xref_start}\n%%EOF\n".encode("ascii"))
    return bytes(buf)


def store_invoice_pdf(conn, inv_row):
    """Generate and persist invoice PDF in billing_invoice_files so it survives restarts/redeploys."""
    ensure_tables(conn)
    inv_no = inv_row["invoice_number"]
    filename = f"AR-VISION-Invoice-{inv_no}.pdf"
    pdf_bytes = generate_billing_pdf_bytes(inv_row)
    pdf_b64 = base64.b64encode(pdf_bytes).decode("ascii")
    ts = now_iso()
    loc = f"db://billing_invoice_files/{inv_no}"
    conn.execute(
        """INSERT INTO billing_invoice_files (invoice_id, invoice_number, customer_id, filename, file_location, mime_type, file_size, pdf_b64, status, created_at)
           VALUES (?, ?, ?, ?, ?, 'application/pdf', ?, ?, 'Saved', ?)
           ON CONFLICT(invoice_number) DO UPDATE SET filename=excluded.filename, file_size=excluded.file_size, pdf_b64=excluded.pdf_b64, status='Saved'""",
        (int(inv_row.get("id") or 0), inv_no, int(inv_row.get("customer_id") or 0), filename, loc, len(pdf_bytes), pdf_b64, ts),
    )
    conn.commit()
    return pdf_bytes, filename, loc


def get_invoice_pdf_bytes(conn, inv_row):
    """Retrieve persisted invoice PDF or generate & persist it if missing."""
    ensure_tables(conn)
    inv_no = inv_row["invoice_number"]
    row = conn.execute("SELECT filename, pdf_b64 FROM billing_invoice_files WHERE invoice_number=?", (inv_no,)).fetchone()
    if row and row["pdf_b64"]:
        return base64.b64decode(row["pdf_b64"]), row["filename"]
    pdf_bytes, filename, _ = store_invoice_pdf(conn, inv_row)
    return pdf_bytes, filename


def build_signed_pdf_url(inv_row, base_url="https://arvisioneyecare.vercel.app"):
    """Create a stateless HMAC-signed HTTPS URL so OpenWA can fetch the exact A4 PDF from any Vercel instance."""
    import zlib, hmac, hashlib, urllib.parse, cms_backend
    compact = {
        "invoice_number": inv_row.get("invoice_number"),
        "created_at": inv_row.get("created_at"),
        "customer_name": inv_row.get("customer_name"),
        "whatsapp_number": inv_row.get("whatsapp_number") or inv_row.get("mobile_number"),
        "email": inv_row.get("email"),
        "address": inv_row.get("address"),
        "city": inv_row.get("city"),
        "state": inv_row.get("state"),
        "pincode": inv_row.get("pincode"),
        "items_json": inv_row.get("items_json"),
        "prescriptions_json": inv_row.get("prescriptions_json"),
        "subtotal": inv_row.get("subtotal"),
        "discount_amount": inv_row.get("discount_amount"),
        "tax_rate": inv_row.get("tax_rate"),
        "tax_amount": inv_row.get("tax_amount"),
        "shipping_amount": inv_row.get("shipping_amount"),
        "grand_total": inv_row.get("grand_total"),
        "amount_paid": inv_row.get("amount_paid"),
        "payment_method": inv_row.get("payment_method"),
        "payment_status": inv_row.get("payment_status"),
        "template_snapshot_json": inv_row.get("template_snapshot_json"),
    }
    raw = zlib.compress(json.dumps(compact, separators=(",", ":")).encode("utf-8"), level=9)
    p = base64.urlsafe_b64encode(raw).decode("ascii")
    sig = hmac.new(cms_backend._admin_token_secret(), p.encode("ascii"), hashlib.sha256).hexdigest()
    return f"{base_url.rstrip('/')}/api/public/billing-pdf?p={urllib.parse.quote(p)}&s={sig}"


def verify_and_render_signed_pdf(p_b64, sig):
    """Verify HMAC signature and render the signed invoice PDF bytes."""
    import zlib, hmac, hashlib, cms_backend
    if not p_b64 or not sig:
        return None, None
    expected = hmac.new(cms_backend._admin_token_secret(), p_b64.encode("ascii"), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, sig):
        return None, None
    try:
        data = json.loads(zlib.decompress(base64.urlsafe_b64decode(p_b64.encode("ascii"))).decode("utf-8"))
        pdf_bytes = generate_billing_pdf_bytes(data)
        fname = f"AR-VISION-Invoice-{data.get('invoice_number') or 'INV'}.pdf"
        return pdf_bytes, fname
    except Exception:
        return None, None


def get_invoice_delivery_logs(conn, inv_no):
    ensure_tables(conn)
    inv = conn.execute("SELECT invoice_number, customer_name, whatsapp_number, email, grand_total, amount_paid, balance_due, payment_status, invoice_status, whatsapp_status, whatsapp_error, email_status, email_error, created_at FROM billing_invoices WHERE invoice_number=?", (inv_no,)).fetchone()
    f_row = conn.execute("SELECT filename, file_location, file_size, status, created_at FROM billing_invoice_files WHERE invoice_number=?", (inv_no,)).fetchone()
    jobs = [dict(r) for r in conn.execute("SELECT * FROM billing_delivery_jobs WHERE invoice_number=? ORDER BY id ASC", (inv_no,)).fetchall()]
    return {
        "invoice": dict(inv) if inv else None,
        "pdf_file": dict(f_row) if f_row else {"status": "Not Saved"},
        "jobs": jobs,
    }


def dispatch_invoice_notifications(conn, inv_row, channels=("whatsapp", "email"), force=False):
    """Persist PDF, create independent WhatsApp & Email delivery jobs, execute in parallel, and record real provider status."""
    from concurrent.futures import ThreadPoolExecutor
    import cms_backend

    ensure_tables(conn)
    inv_no = inv_row["invoice_number"]
    inv_id = int(inv_row.get("id") or 0)
    cname = inv_row["customer_name"]
    wa_phone = str(inv_row.get("whatsapp_number") or inv_row.get("mobile_number") or "").strip()
    cemail = str(inv_row.get("email") or "").strip()
    inv_date = str(inv_row.get("created_at") or now_iso())[:10]
    total_amt = int(round(float(inv_row.get("grand_total") or 0)))
    paid_amt = int(round(float(inv_row.get("amount_paid") or 0)))
    bal_amt = int(round(float(inv_row.get("balance_due") or 0)))

    pdf_bytes, pdf_filename = get_invoice_pdf_bytes(conn, inv_row)
    pdf_b64_raw = base64.b64encode(pdf_bytes).decode("ascii")

    try:
        items_list = json.loads(inv_row.get("items_json") or "[]")
    except Exception:
        items_list = []

    ts = now_iso()
    for ch, rec in (("whatsapp", wa_phone), ("email", cemail)):
        if ch in channels:
            conn.execute(
                """INSERT OR IGNORE INTO billing_delivery_jobs
                   (invoice_id, invoice_number, channel, recipient, status, attempt_count, idempotency_key, created_at)
                   VALUES (?, ?, ?, ?, 'Pending', 0, ?, ?)""",
                (inv_id, inv_no, ch, rec, f"{inv_no}:{ch}", ts),
            )
    conn.commit()

    def _run_whatsapp():
        jconn = cms_backend.get_db()
        try:
            job = dict(jconn.execute("SELECT * FROM billing_delivery_jobs WHERE idempotency_key=?", (f"{inv_no}:whatsapp",)).fetchone())
            if job["status"] == "Sent" and not force:
                return {"status": "Sent", "error": "", "message_id": job["provider_message_id"]}
            if not wa_phone:
                jconn.execute(
                    "UPDATE billing_delivery_jobs SET status='Failed', attempt_count=attempt_count+1, error_message=?, last_attempt_at=? WHERE id=?",
                    ("Customer WhatsApp number missing", now_iso(), job["id"]),
                )
                jconn.commit()
                return {"status": "Failed", "error": "Customer WhatsApp number missing", "message_id": ""}

            first_img_url = ""
            first_caption = ""
            for it in items_list:
                raw_img = str(it.get("image") or "").strip()
                if raw_img and not first_img_url:
                    first_img_url = ("https://arvisioneyecare.vercel.app" + raw_img) if raw_img.startswith("/") else raw_img
                    p_nm = str(it.get("name") or "Eyewear")
                    p_id = str(it.get("product_id") or "")
                    p_ltot = int(round(float(it.get("line_total") or it.get("price") or 0)))
                    p_link = f"https://arvisioneyecare.vercel.app/product?id={p_id}" if p_id else "https://arvisioneyecare.vercel.app"
                    first_caption = f"*AR VISION Eye Care — {p_nm}*\nQty: {max(1, int(it.get('qty') or 1))} PCS | Price: *₹{p_ltot:,}*\nProduct Link: {p_link}"
                    break
            if first_img_url:
                whatsapp_automation.send_whatsapp_image(jconn, wa_phone, first_img_url, caption=first_caption, event_type="billing_product_image", async_send=True)

            wa_msg = (
                f"Hello {cname},\n\n"
                f"Thank you for shopping with AR VISION Eye Care!\n\n"
                f"Your invoice has been generated successfully.\n\n"
                f"Invoice Number: {inv_no}\n"
                f"Invoice Date: {inv_date}\n"
                f"Total Amount: ₹{total_amt:,}\n"
                f"Amount Paid: ₹{paid_amt:,}\n"
                f"Balance Due: ₹{bal_amt:,}\n\n"
                f"Your invoice PDF is attached below.\n\n"
                f"Please click the attached PDF to open or download your complete invoice.\n\n"
                f"Thank you for choosing AR VISION Eye Care."
            )
            whatsapp_automation.send_whatsapp_message(jconn, wa_phone, wa_msg, event_type="billing_invoice_text", async_send=True)

            inv_pdf_url = build_signed_pdf_url(inv_row)
            r_doc = whatsapp_automation.send_whatsapp_document(
                jconn,
                wa_phone,
                inv_pdf_url,
                pdf_filename,
                caption=f"AR VISION Eye Care — Invoice {inv_no} (₹{total_amt:,})",
                event_type="billing_invoice_pdf",
                async_send=False,
            )
            now_t = now_iso()
            if r_doc.get("ok"):
                mid = str(r_doc.get("message_id") or r_doc.get("log_id") or "")
                jconn.execute(
                    "UPDATE billing_delivery_jobs SET status='Sent', provider_message_id=?, attempt_count=attempt_count+1, error_message='', last_attempt_at=?, succeeded_at=? WHERE id=?",
                    (mid, now_t, now_t, job["id"]),
                )
                jconn.commit()
                return {"status": "Sent", "error": "", "message_id": mid}
            err = str(r_doc.get("error") or r_doc.get("status") or "WhatsApp document delivery failed")[:280]
            jconn.execute(
                "UPDATE billing_delivery_jobs SET status='Failed', attempt_count=attempt_count+1, error_message=?, last_attempt_at=? WHERE id=?",
                (err, now_t, job["id"]),
            )
            jconn.commit()
            return {"status": "Failed", "error": err, "message_id": ""}
        except Exception as ex:
            err = str(ex)[:280]
            try:
                jconn.execute(
                    "UPDATE billing_delivery_jobs SET status='Failed', attempt_count=attempt_count+1, error_message=?, last_attempt_at=? WHERE idempotency_key=?",
                    (err, now_iso(), f"{inv_no}:whatsapp"),
                )
                jconn.commit()
            except Exception:
                pass
            return {"status": "Failed", "error": err, "message_id": ""}
        finally:
            jconn.close()

    def _run_email():
        jconn = cms_backend.get_db()
        try:
            job = dict(jconn.execute("SELECT * FROM billing_delivery_jobs WHERE idempotency_key=?", (f"{inv_no}:email",)).fetchone())
            if job["status"] == "Sent" and not force:
                return {"status": "Sent", "error": "", "message_id": job["provider_message_id"]}
            if not cemail or "@" not in cemail:
                jconn.execute(
                    "UPDATE billing_delivery_jobs SET status='Failed', attempt_count=attempt_count+1, error_message=?, last_attempt_at=? WHERE id=?",
                    ("Customer email address missing or invalid", now_iso(), job["id"]),
                )
                jconn.commit()
                return {"status": "Failed", "error": "Customer email address missing or invalid", "message_id": ""}

            body_html = render_invoice_html(inv_row, standalone=False)
            em_res = email_marketing.dispatch_single_email(
                jconn,
                cname,
                cemail,
                {
                    "subject": f"AR VISION Eye Care – Your Invoice {inv_no}",
                    "headline": f"AR VISION Eye Care Invoice {inv_no}",
                    "body_html": (
                        f"<p>Hello {_html.escape(cname)},</p>"
                        f"<p>Thank you for choosing AR VISION Eye Care.</p>"
                        f"<p>Your invoice has been generated successfully.</p>"
                        f"<p><strong>Invoice Number:</strong> {inv_no}<br/>"
                        f"<strong>Invoice Date:</strong> {inv_date}<br/>"
                        f"<strong>Total Amount:</strong> ₹{total_amt:,}<br/>"
                        f"<strong>Amount Paid:</strong> ₹{paid_amt:,}<br/>"
                        f"<strong>Balance Due:</strong> ₹{bal_amt:,}</p>"
                        f"<p>Please find your invoice PDF attached to this email. You can open the attached PDF to view or download your complete invoice.</p>"
                        + body_html
                    ),
                    "email_class": "transactional",
                },
                attachments=[{
                    "filename": pdf_filename,
                    "data_base64": pdf_b64_raw,
                    "content_type": "application/pdf",
                }],
            )
            now_t = now_iso()
            if em_res and em_res.get("ok"):
                mid = str(em_res.get("tracking_token") or em_res.get("id") or "")
                jconn.execute(
                    "UPDATE billing_delivery_jobs SET status='Sent', provider_message_id=?, attempt_count=attempt_count+1, error_message='', last_attempt_at=?, succeeded_at=? WHERE id=?",
                    (mid, now_t, now_t, job["id"]),
                )
                jconn.commit()
                return {"status": "Sent", "error": "", "message_id": mid}
            err = str((em_res or {}).get("error") or "Email dispatch failed")[:280]
            jconn.execute(
                "UPDATE billing_delivery_jobs SET status='Failed', attempt_count=attempt_count+1, error_message=?, last_attempt_at=? WHERE id=?",
                (err, now_t, job["id"]),
            )
            jconn.commit()
            return {"status": "Failed", "error": err, "message_id": ""}
        except Exception as ex:
            err = str(ex)[:280]
            try:
                jconn.execute(
                    "UPDATE billing_delivery_jobs SET status='Failed', attempt_count=attempt_count+1, error_message=?, last_attempt_at=? WHERE idempotency_key=?",
                    (err, now_iso(), f"{inv_no}:email"),
                )
                jconn.commit()
            except Exception:
                pass
            return {"status": "Failed", "error": err, "message_id": ""}
        finally:
            jconn.close()

    wa_out = {"status": inv_row.get("whatsapp_status") or "Pending", "error": inv_row.get("whatsapp_error") or "", "message_id": ""}
    em_out = {"status": inv_row.get("email_status") or "Pending", "error": inv_row.get("email_error") or "", "message_id": ""}

    with ThreadPoolExecutor(max_workers=2) as pool:
        f_wa = pool.submit(_run_whatsapp) if "whatsapp" in channels else None
        f_em = pool.submit(_run_email) if "email" in channels else None
        if f_wa:
            wa_out = f_wa.result()
        if f_em:
            em_out = f_em.result()

    conn.execute(
        "UPDATE billing_invoices SET whatsapp_status=?, whatsapp_error=?, email_status=?, email_error=?, updated_at=? WHERE invoice_number=?",
        (wa_out["status"], wa_out["error"], em_out["status"], em_out["error"], now_iso(), inv_no),
    )
    conn.commit()
    return {
        "whatsapp_status": wa_out["status"],
        "whatsapp_error": wa_out["error"],
        "whatsapp_message_id": wa_out.get("message_id", ""),
        "email_status": em_out["status"],
        "email_error": em_out["error"],
        "email_message_id": em_out.get("message_id", ""),
        "pdf_saved": True,
        "pdf_filename": pdf_filename,
    }
