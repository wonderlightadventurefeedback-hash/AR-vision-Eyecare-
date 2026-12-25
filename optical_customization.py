import os
import re
import json
import uuid
import base64
import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
_IS_READONLY = bool(os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME") or not os.access(BASE_DIR, os.W_OK))
RX_UPLOAD_DIR = "/tmp/arvision_prescriptions" if _IS_READONLY else os.path.join(BASE_DIR, "app_data", "prescriptions")
os.makedirs(RX_UPLOAD_DIR, exist_ok=True)


def now_iso():
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


DEFAULT_OPTICAL_CONFIG = {
    "customization_enabled": True,
    "frame_options": {
        "shapes": ["Round", "Rectangle", "Square", "Oval", "Cat-eye", "Aviator", "Geometric"],
        "colours": ["Black", "Brown", "Transparent", "Gold", "Silver", "Blue"],
        "materials": ["Metal", "Plastic", "Acetate", "TR90", "Titanium"],
        "sizes": ["Small", "Medium", "Large"],
    },
    "eye_testing": {
        "enabled": True,
        "services": [
            {"id": "comp_exam", "name": "Comprehensive Eye Examination", "duration": "20-30 mins", "price": 0},
            {"id": "power_check", "name": "Prescription Power Check", "duration": "15 mins", "price": 0},
        ],
        "time_slots": ["10:30 AM", "12:00 PM", "02:30 PM", "04:30 PM", "06:30 PM"],
    },
    "lens_types": [
        {
            "id": "single_vision",
            "name": "Single Vision",
            "description": "For customers requiring one prescription power, such as distance or reading vision.",
            "price": 500,
            "requires_prescription": True,
            "requires_add": False,
            "supports_tint": True,
            "enabled": True,
        },
        {
            "id": "zero_power",
            "name": "Zero Power",
            "description": "Non-prescription lenses for fashion, UV protection, or everyday screen comfort.",
            "price": 0,
            "requires_prescription": False,
            "requires_add": False,
            "supports_tint": True,
            "enabled": True,
        },
        {
            "id": "bifocal",
            "name": "Bifocal",
            "description": "For customers with both distance and near vision requirements with distinct zones.",
            "price": 1000,
            "requires_prescription": True,
            "requires_add": True,
            "supports_tint": True,
            "enabled": True,
        },
        {
            "id": "progressive",
            "name": "Progressive",
            "description": "For customers requiring multiple vision zones without a visible dividing line.",
            "price": 1500,
            "requires_prescription": True,
            "requires_add": True,
            "supports_tint": True,
            "enabled": True,
        },
        {
            "id": "reading",
            "name": "Reading Lenses",
            "description": "Dedicated near-vision correction for reading and close-up work.",
            "price": 600,
            "requires_prescription": True,
            "requires_add": False,
            "supports_tint": False,
            "enabled": True,
        },
        {
            "id": "computer",
            "name": "Computer Lenses",
            "description": "Lenses designed for computer and digital screen use (optional power or zero power).",
            "price": 400,
            "requires_prescription": False,
            "requires_add": False,
            "supports_tint": False,
            "enabled": True,
        },
        {
            "id": "frame_only",
            "name": "Frame Only",
            "description": "Receive the frame with demo lenses only (no prescription fitting).",
            "price": 0,
            "requires_prescription": False,
            "requires_add": False,
            "supports_tint": False,
            "enabled": True,
        },
    ],
    "lens_indices": [
        {
            "id": "index_150",
            "index": "1.50",
            "name": "Standard Index 1.50 (CR-39)",
            "thickness_category": "Standard thickness",
            "description": "Suitable for low prescriptions and everyday optical clarity.",
            "price": 0,
            "available": True,
        },
        {
            "id": "index_156",
            "index": "1.56",
            "name": "Mid-Index 1.56",
            "thickness_category": "Moderately thinner profile",
            "description": "Balanced lightweight lens option for mild to moderate powers.",
            "price": 300,
            "available": True,
        },
        {
            "id": "index_160",
            "index": "1.60",
            "name": "High-Index 1.60",
            "thickness_category": "Thinner & lighter profile",
            "description": "Recommended for moderate prescriptions and rimless/half-rim frames.",
            "price": 800,
            "available": True,
        },
        {
            "id": "index_167",
            "index": "1.67",
            "name": "High-Index 1.67",
            "thickness_category": "Slim high-index profile",
            "description": "Designed to reduce edge thickness for stronger prescriptions.",
            "price": 1500,
            "available": True,
        },
        {
            "id": "index_174",
            "index": "1.74",
            "name": "Ultra-High-Index 1.74",
            "thickness_category": "Ultra-thin profile",
            "description": "Our slimmest high-index lens material for strong prescriptions.",
            "price": 2400,
            "available": True,
        },
        {
            "id": "polycarbonate",
            "index": "1.59",
            "name": "Polycarbonate (Impact-Resistant)",
            "thickness_category": "Lightweight impact-resistant",
            "description": "Durable, shatter-resistant material suited for active lifestyles and kids.",
            "price": 500,
            "available": True,
        },
    ],
    "lens_coatings": [
        {
            "id": "anti_reflective",
            "name": "Anti-Reflective Coating",
            "description": "Reduces surface reflections on front and back lens surfaces.",
            "benefits": "Clearer night driving and reduced glare in photos.",
            "price": 250,
            "incompatible_with": [],
            "enabled": True,
        },
        {
            "id": "blue_light",
            "name": "Blue-Light Filtering",
            "description": "Filters a portion of high-energy visible blue light from digital screens.",
            "benefits": "Designed for extended laptop, tablet, and smartphone viewing.",
            "price": 350,
            "incompatible_with": [],
            "enabled": True,
        },
        {
            "id": "uv_protection",
            "name": "UV Protection",
            "description": "Helps shield eyes from UVA and UVB rays outdoors.",
            "benefits": "Everyday outdoor ultraviolet light filtering.",
            "price": 150,
            "incompatible_with": [],
            "enabled": True,
        },
        {
            "id": "scratch_resistant",
            "name": "Scratch-Resistant Coating",
            "description": "Hard-coat surface layer to resist minor everyday abrasions.",
            "benefits": "Helps extend lens surface durability.",
            "price": 200,
            "incompatible_with": [],
            "enabled": True,
        },
        {
            "id": "photochromic",
            "name": "Photochromic / Transition Lenses",
            "description": "Lenses that darken automatically when exposed to outdoor UV light and clear indoors.",
            "benefits": "2-in-1 indoor/outdoor convenience.",
            "price": 1200,
            "incompatible_with": ["tinted", "polarized"],
            "enabled": True,
        },
        {
            "id": "polarized",
            "name": "Polarized Lenses",
            "description": "Filters intense horizontal reflected glare from water, roads, and glass.",
            "benefits": "Crisp outdoor contrast for driving and bright sunlight.",
            "price": 1100,
            "incompatible_with": ["photochromic"],
            "enabled": True,
        },
        {
            "id": "tinted",
            "name": "Tinted Lenses",
            "description": "Custom sun-tint shading in selected colour tones.",
            "benefits": "Comfortable outdoor brightness reduction.",
            "price": 450,
            "incompatible_with": ["photochromic"],
            "enabled": True,
        },
        {
            "id": "mirror",
            "name": "Mirror Coating",
            "description": "Reflective outer finish layered over tinted or polarized lenses.",
            "benefits": "Stylish reflective look and extra glare reduction.",
            "price": 500,
            "incompatible_with": [],
            "enabled": True,
        },
        {
            "id": "hydrophobic",
            "name": "Hydrophobic Coating",
            "description": "Water-repellent top layer so raindrops bead and roll off easily.",
            "benefits": "Easier visibility in humid or rainy weather.",
            "price": 250,
            "incompatible_with": [],
            "enabled": True,
        },
        {
            "id": "oleophobic",
            "name": "Oleophobic Coating",
            "description": "Smudge- and fingerprint-resistant surface treatment.",
            "benefits": "Keeps lenses cleaner and easier to wipe.",
            "price": 250,
            "incompatible_with": [],
            "enabled": True,
        },
    ],
    "lens_colours": [
        {"id": "clear", "name": "Clear", "hex": "#F8FAFC", "price": 0, "type": "clear", "enabled": True},
        {"id": "grey", "name": "Smoke Grey", "hex": "#64748B", "price": 200, "type": "tint", "enabled": True},
        {"id": "brown", "name": "Warm Brown", "hex": "#92400E", "price": 200, "type": "tint", "enabled": True},
        {"id": "green", "name": "G-15 Green", "hex": "#166534", "price": 200, "type": "tint", "enabled": True},
        {"id": "blue", "name": "Ocean Blue", "hex": "#1D4ED8", "price": 250, "type": "tint", "enabled": True},
        {"id": "transition_grey", "name": "Transition Grey (Photochromic)", "hex": "#475569", "price": 0, "type": "photochromic", "enabled": True},
        {"id": "transition_brown", "name": "Transition Brown (Photochromic)", "hex": "#78350F", "price": 0, "type": "photochromic", "enabled": True},
    ],
    "optical_services": [
        {"id": "rx_fitting", "name": "Precision Prescription Lens Fitting", "price": 0, "included": True, "enabled": True},
        {"id": "frame_adjust", "name": "Pre-Dispatch Frame Alignment Check", "price": 0, "included": True, "enabled": True},
        {"id": "case_cloth", "name": "Hard Protective Case & Microfiber Cloth", "price": 0, "included": True, "enabled": True},
        {"id": "silicone_nosepads", "name": "Extra Soft Silicone Nose Pads Set", "price": 99, "included": False, "enabled": True},
        {"id": "anti_fog_kit", "name": "Anti-Fog Lens Cleaner Spray + Cloth Kit", "price": 199, "included": False, "enabled": True},
    ],
    "product_overrides": {},
}


def init_optical_tables(conn):
    conn.execute("""
        CREATE TABLE IF NOT EXISTS optical_config (
            key TEXT PRIMARY KEY,
            value_json TEXT NOT NULL,
            updated_by TEXT DEFAULT 'system',
            updated_at TEXT NOT NULL
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS prescription_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            prescription_ref TEXT UNIQUE NOT NULL,
            customer_id INTEGER,
            order_number TEXT DEFAULT '',
            product_id TEXT DEFAULT '',
            lens_type TEXT DEFAULT '',
            entry_mode TEXT NOT NULL,
            manual_json TEXT DEFAULT '{}',
            file_name TEXT DEFAULT '',
            file_path TEXT DEFAULT '',
            file_mime TEXT DEFAULT '',
            status TEXT DEFAULT 'Pending',
            review_notes TEXT DEFAULT '',
            reviewed_by TEXT DEFAULT '',
            reviewed_at TEXT DEFAULT '',
            created_at TEXT NOT NULL
        )
    """)
    for col_sql in (
        "ALTER TABLE prescription_records ADD COLUMN status TEXT DEFAULT 'Pending'",
        "ALTER TABLE prescription_records ADD COLUMN review_notes TEXT DEFAULT ''",
        "ALTER TABLE prescription_records ADD COLUMN reviewed_by TEXT DEFAULT ''",
        "ALTER TABLE prescription_records ADD COLUMN reviewed_at TEXT DEFAULT ''",
    ):
        try:
            conn.execute(col_sql)
        except Exception:
            pass
    conn.execute("CREATE INDEX IF NOT EXISTS idx_rx_ref ON prescription_records(prescription_ref)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_rx_order ON prescription_records(order_number)")

    if not conn.execute("SELECT 1 FROM optical_config WHERE key='master'").fetchone():
        conn.execute(
            "INSERT INTO optical_config (key, value_json, updated_by, updated_at) VALUES ('master', ?, 'system', ?)",
            (json.dumps(DEFAULT_OPTICAL_CONFIG), now_iso()),
        )


def get_optical_config(conn):
    row = conn.execute("SELECT value_json FROM optical_config WHERE key='master'").fetchone()
    cfg = json.loads(json.dumps(DEFAULT_OPTICAL_CONFIG))
    if row:
        try:
            saved = json.loads(row["value_json"])
            if isinstance(saved, dict):
                cfg.update(saved)
        except Exception:
            pass
    return cfg


def save_optical_config(conn, updates, actor="admin", mode="publish"):
    cfg = get_optical_config(conn)
    for k in (
        "customization_enabled", "frame_options", "eye_testing", "lens_types", "lens_indices",
        "lens_coatings", "lens_colours", "optical_services", "product_overrides",
    ):
        if k in updates:
            cfg[k] = updates[k]
    ts = now_iso()
    db_key = "draft_master" if mode == "draft" else "master"
    conn.execute(
        """INSERT INTO optical_config (key, value_json, updated_by, updated_at)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json, updated_by=excluded.updated_by, updated_at=excluded.updated_at""",
        (db_key, json.dumps(cfg), actor, ts),
    )
    return cfg


def publish_optical_draft(conn, actor="admin"):
    row = conn.execute("SELECT value_json FROM optical_config WHERE key='draft_master'").fetchone()
    if not row:
        return get_optical_config(conn)
    try:
        cfg = json.loads(row["value_json"])
    except Exception:
        cfg = get_optical_config(conn)
    return save_optical_config(conn, cfg, actor=actor, mode="publish")


def update_prescription_status(conn, rx_ref, status, review_notes="", actor="admin"):
    allowed = {"Pending", "Under Review", "Verified", "Rejected", "Correction Required"}
    st = str(status or "").strip()
    if st not in allowed:
        return {"ok": False, "error": f"Invalid status. Allowed: {', '.join(sorted(allowed))}"}
    row = conn.execute("SELECT id FROM prescription_records WHERE prescription_ref=?", (rx_ref,)).fetchone()
    if not row:
        return {"ok": False, "error": "Prescription record not found"}
    ts = now_iso()
    conn.execute(
        "UPDATE prescription_records SET status=?, review_notes=?, reviewed_by=?, reviewed_at=? WHERE prescription_ref=?",
        (st, str(review_notes or "").strip(), actor, ts, rx_ref),
    )
    return {"ok": True, "prescription_ref": rx_ref, "status": st, "review_notes": str(review_notes or "").strip(), "reviewed_at": ts}


def get_public_optical_config(conn, product_id="", prods=None):
    cfg = get_optical_config(conn)
    product = None
    if product_id and isinstance(prods, list):
        for p in prods:
            if str(p.get("id")) == str(product_id):
                product = p
                break

    # Live active stores for eye testing (never invent fake stores)
    stores = []
    try:
        rows = conn.execute("SELECT id, name, city, address, timings, phone FROM optical_stores WHERE status='active' ORDER BY id ASC").fetchall()
        stores = [dict(r) for r in rows]
    except Exception:
        stores = []

    eye_cfg = dict(cfg.get("eye_testing") or {})
    eye_cfg["stores"] = stores
    eye_cfg["available"] = bool(eye_cfg.get("enabled", True) and len(stores) > 0)

    # Product-specific compatibility filter if admin configured overrides
    overrides = (cfg.get("product_overrides") or {}).get(str(product_id), {}) if product_id else {}

    lens_types = [x for x in (cfg.get("lens_types") or []) if x.get("enabled", True)]
    if overrides.get("disabled_lens_types"):
        dis = set(overrides["disabled_lens_types"])
        lens_types = [x for x in lens_types if x.get("id") not in dis]

    lens_indices = [x for x in (cfg.get("lens_indices") or []) if x.get("available", True)]
    if overrides.get("disabled_indices"):
        dis = set(overrides["disabled_indices"])
        lens_indices = [x for x in lens_indices if x.get("id") not in dis]

    lens_coatings = [x for x in (cfg.get("lens_coatings") or []) if x.get("enabled", True)]
    lens_colours = [x for x in (cfg.get("lens_colours") or []) if x.get("enabled", True)]
    optical_services = [x for x in (cfg.get("optical_services") or []) if x.get("enabled", True)]

    frame_variants = {}
    if product:
        def _split_opts(val):
            if isinstance(val, list):
                return [str(x).strip() for x in val if str(x).strip()]
            return [x.strip() for x in str(val or "").split(",") if x.strip()]

        frame_variants = {
            "shapes": _split_opts(product.get("shape")),
            "colours": _split_opts(product.get("color") or product.get("colour")),
            "materials": _split_opts(product.get("material")),
            "sizes": _split_opts(product.get("size")),
            "specs": {
                "frame_width": product.get("frame_width") or product.get("dimensions") or "",
                "bridge_width": product.get("bridge_width") or "",
                "temple_length": product.get("temple_length") or "",
                "weight": product.get("weight") or "",
                "frame_fit": product.get("frame_fit") or "",
            },
        }

    return {
        "ok": True,
        "customization_enabled": bool(cfg.get("customization_enabled", True)) and not bool(overrides.get("disable_customization")),
        "lens_types": lens_types,
        "lens_indices": lens_indices,
        "lens_coatings": lens_coatings,
        "lens_colours": lens_colours,
        "optical_services": optical_services,
        "eye_testing": eye_cfg,
        "frame_variants": frame_variants,
    }


def _parse_float(v):
    if v is None or str(v).strip() == "":
        return None
    try:
        return float(str(v).strip())
    except ValueError:
        return "INVALID"


def validate_manual_prescription(rx, requires_add=False):
    if not isinstance(rx, dict):
        return False, "Prescription data is required."

    for eye_key, eye_label in (("od", "Right Eye (OD)"), ("os", "Left Eye (OS)")):
        eye = rx.get(eye_key) or {}
        sph = _parse_float(eye.get("sph"))
        cyl = _parse_float(eye.get("cyl"))
        axis = _parse_float(eye.get("axis"))
        add = _parse_float(eye.get("add"))

        if sph == "INVALID" or sph is None:
            return False, f"{eye_label} SPH is required and must be a valid number (e.g. -1.50 or +1.00)."
        if sph < -20.0 or sph > 20.0:
            return False, f"{eye_label} SPH must be between -20.00 and +20.00."
        if cyl == "INVALID":
            return False, f"{eye_label} CYL must be a valid number."
        if cyl is not None:
            if cyl < -6.0 or cyl > 6.0:
                return False, f"{eye_label} CYL must be between -6.00 and +6.00."
            if cyl != 0:
                if axis == "INVALID" or axis is None or axis < 1 or axis > 180:
                    return False, f"{eye_label} AXIS (1–180) is required when CYL is non-zero."
        if add == "INVALID":
            return False, f"{eye_label} ADD must be a valid number."
        if requires_add and add is None:
            return False, f"{eye_label} ADD power is required for Bifocal/Progressive lenses."
        if add is not None and (add < 0.5 or add > 4.0):
            return False, f"{eye_label} ADD must be between +0.50 and +4.00."

    pd_mode = str(rx.get("pd_mode") or "single").lower()
    if pd_mode == "dual":
        pd_r = _parse_float(rx.get("pd_right"))
        pd_l = _parse_float(rx.get("pd_left"))
        if pd_r in (None, "INVALID") or pd_l in (None, "INVALID"):
            return False, "Both Right and Left PD values are required for Dual PD."
        if not (24 <= pd_r <= 42 and 24 <= pd_l <= 42):
            return False, "Each Dual PD value must be between 24mm and 42mm."
    else:
        pd = _parse_float(rx.get("pd"))
        if pd in (None, "INVALID") or not (48 <= pd <= 82):
            return False, "Pupillary Distance (PD) must be between 48mm and 82mm."

    return True, "ok"


def calculate_customization_price(conn, product, cust):
    cfg = get_optical_config(conn)
    frame_price = float((product or {}).get("price") or 0)
    if not isinstance(cust, dict):
        return {"ok": False, "error": "Invalid customization payload"}

    lt_map = {x["id"]: x for x in (cfg.get("lens_types") or []) if x.get("enabled", True)}
    idx_map = {x["id"]: x for x in (cfg.get("lens_indices") or []) if x.get("available", True)}
    coat_map = {x["id"]: x for x in (cfg.get("lens_coatings") or []) if x.get("enabled", True)}
    col_map = {x["id"]: x for x in (cfg.get("lens_colours") or []) if x.get("enabled", True)}
    srv_map = {x["id"]: x for x in (cfg.get("optical_services") or []) if x.get("enabled", True)}

    lt_id = str(cust.get("lens_type_id") or "zero_power")
    lt = lt_map.get(lt_id)
    if not lt:
        return {"ok": False, "error": f"Unsupported lens type: {lt_id}"}

    lens_price = float(lt.get("price") or 0)
    index_price = 0.0
    coatings_price = 0.0
    colour_price = 0.0
    services_price = 0.0

    idx_obj = None
    if lt_id != "frame_only":
        idx_id = str(cust.get("lens_index_id") or "index_150")
        idx_obj = idx_map.get(idx_id)
        if not idx_obj:
            return {"ok": False, "error": f"Unsupported lens index: {idx_id}"}
        index_price = float(idx_obj.get("price") or 0)

    selected_coatings = []
    req_coats = cust.get("coating_ids") or []
    if isinstance(req_coats, list) and lt_id != "frame_only":
        seen = set()
        for cid in req_coats:
            c = coat_map.get(str(cid))
            if not c or cid in seen:
                continue
            for prev_id in seen:
                if prev_id in (c.get("incompatible_with") or []):
                    return {"ok": False, "error": f"{c['name']} is incompatible with another selected coating."}
            seen.add(cid)
            coatings_price += float(c.get("price") or 0)
            selected_coatings.append({"id": c["id"], "name": c["name"], "price": float(c.get("price") or 0)})

    col_obj = None
    col_id = str(cust.get("lens_colour_id") or "clear")
    if col_id in col_map and lt_id != "frame_only":
        col_obj = col_map[col_id]
        colour_price = float(col_obj.get("price") or 0)

    selected_services = []
    for sid in (cust.get("service_ids") or []):
        sv = srv_map.get(str(sid))
        if sv:
            p = 0.0 if sv.get("included") else float(sv.get("price") or 0)
            services_price += p
            selected_services.append({"id": sv["id"], "name": sv["name"], "price": p, "included": bool(sv.get("included"))})

    total_unit = round(frame_price + lens_price + index_price + coatings_price + colour_price + services_price, 2)
    return {
        "ok": True,
        "breakdown": {
            "frame_price": frame_price,
            "lens_price": lens_price,
            "index_price": index_price,
            "coatings_price": coatings_price,
            "colour_price": colour_price,
            "services_price": services_price,
            "total_unit_price": total_unit,
        },
        "resolved": {
            "lens_type": lt["name"],
            "lens_index": idx_obj["name"] if idx_obj else "",
            "coatings": selected_coatings,
            "lens_colour": col_obj["name"] if col_obj else "Clear",
            "services": selected_services,
        },
    }


def save_prescription_record(conn, body, customer_id=None):
    entry_mode = str(body.get("entry_mode") or "manual").strip().lower()
    if entry_mode not in ("manual", "upload", "eye_exam"):
        return {"ok": False, "error": "Invalid prescription entry mode."}

    lens_type = str(body.get("lens_type") or "")
    requires_add = any(k in lens_type.lower() for k in ("bifocal", "progressive"))
    rx_ref = f"RX-{uuid.uuid4().hex[:12].upper()}"
    ts = now_iso()

    if entry_mode == "manual":
        manual = body.get("manual") or {}
        ok, err = validate_manual_prescription(manual, requires_add=requires_add)
        if not ok:
            return {"ok": False, "error": err}
        conn.execute(
            """INSERT INTO prescription_records
               (prescription_ref, customer_id, product_id, lens_type, entry_mode, manual_json, created_at)
               VALUES (?, ?, ?, ?, 'manual', ?, ?)""",
            (rx_ref, customer_id, str(body.get("product_id") or ""), lens_type, json.dumps(manual), ts),
        )
        return {"ok": True, "prescription_ref": rx_ref, "entry_mode": "manual"}

    if entry_mode == "eye_exam":
        conn.execute(
            """INSERT INTO prescription_records
               (prescription_ref, customer_id, product_id, lens_type, entry_mode, manual_json, created_at)
               VALUES (?, ?, ?, ?, 'eye_exam', ?, ?)""",
            (rx_ref, customer_id, str(body.get("product_id") or ""), lens_type, json.dumps(body.get("eye_exam") or {}), ts),
        )
        return {"ok": True, "prescription_ref": rx_ref, "entry_mode": "eye_exam"}

    # Upload mode (JPG, JPEG, PNG, PDF — saved strictly outside public/)
    filename = os.path.basename(str(body.get("file_name") or "prescription.png"))
    ext = os.path.splitext(filename)[1].lower()
    if ext not in (".jpg", ".jpeg", ".png", ".pdf"):
        return {"ok": False, "error": "Only JPG, JPEG, PNG, and PDF files are allowed."}
    b64 = str(body.get("file_base64") or "")
    if "," in b64:
        b64 = b64.split(",", 1)[1]
    try:
        raw = base64.b64decode(b64)
    except Exception:
        return {"ok": False, "error": "Invalid uploaded file encoding."}
    if len(raw) == 0 or len(raw) > 5 * 1024 * 1024:
        return {"ok": False, "error": "Prescription file must be between 1 byte and 5 MB."}

    mime_map = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf"}
    safe_name = f"{rx_ref}{ext}"
    os.makedirs(RX_UPLOAD_DIR, exist_ok=True)
    fpath = os.path.join(RX_UPLOAD_DIR, safe_name)
    with open(fpath, "wb") as f:
        f.write(raw)

    conn.execute(
        """INSERT INTO prescription_records
           (prescription_ref, customer_id, product_id, lens_type, entry_mode, file_name, file_path, file_mime, created_at)
           VALUES (?, ?, ?, ?, 'upload', ?, ?, ?, ?)""",
        (rx_ref, customer_id, str(body.get("product_id") or ""), lens_type, filename, fpath, mime_map[ext], ts),
    )
    return {"ok": True, "prescription_ref": rx_ref, "entry_mode": "upload", "file_name": filename}
