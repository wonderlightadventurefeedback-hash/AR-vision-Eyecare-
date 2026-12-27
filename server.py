import os
import re
import sys
import json
import gzip
import socket
import mimetypes
import urllib.request
import urllib.parse
from http.server import HTTPServer, ThreadingHTTPServer, BaseHTTPRequestHandler
import cms_backend

cms_backend.init_db()

port_val = 8080
if len(sys.argv) > 1 and sys.argv[1].isdigit():
    port_val = int(sys.argv[1])
elif os.environ.get("PORT"):
    port_val = int(os.environ.get("PORT"))

PORT = port_val
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

PROXY_DOMAINS = {
    "static5.lenskart.com",
    "static1.lenskart.com",
    "static.lenskart.com",
    "static-web-prod.lenskart.com",
    "assets.lenskart.com",
    "lookr-static.lenskart.com",
    "static.lenskart.io",
}

mimetypes.init()
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("application/json", ".json")


class LenskartHandler(BaseHTTPRequestHandler):
    server_version = ""
    sys_version = ""

    def version_string(self):
        return ""

    def log_message(self, format, *args):
        sys.stdout.write(f"[{self.log_date_time_string()}] {format % args}\n")
        sys.stdout.flush()

    def do_HEAD(self):
        self.handle_request(send_body=False, method="HEAD")

    def do_GET(self):
        self.handle_request(send_body=True, method="GET")

    def do_POST(self):
        self.handle_request(send_body=True, method="POST")

    def do_PUT(self):
        self.handle_request(send_body=True, method="PUT")

    def do_DELETE(self):
        self.handle_request(send_body=True, method="DELETE")

    def do_OPTIONS(self):
        self.handle_request(send_body=True, method="OPTIONS")

    def handle_request(self, send_body=True, method="GET"):
        parsed = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed.path)
        clean_path = path.lstrip("/\\").replace("&amp;", "&").rstrip("/")

        # 0. Admin Portal UI & Admin/Public CMS APIs
        if clean_path in ("admin", "admin.html"):
            return self.serve_template("views/admin.html", send_body)

        if clean_path.startswith("api/admin") or clean_path.startswith("api/public"):
            clen = int(self.headers.get("Content-Length") or 0)
            body_bytes = self.rfile.read(clen) if clen > 0 else b""
            return cms_backend.handle_api_request(self, method, clean_path, parsed.query, body_bytes)

        # 1. API routes
        if clean_path.startswith("api/products"):
            return self.serve_api_products(parsed.query, send_body)

        # 2. Main Page / Homepage
        if path in ("", "/", "/index.html", "/index"):
            return self.serve_home_index(send_body)

        # 3. Interactive Application Routes
        if clean_path in ("product", "product.html"):
            return self.serve_template("views/product.html", send_body)

        if clean_path in ("cart", "cart.html"):
            return self.serve_template("views/cart.html", send_body)

        if clean_path in ("wishlist", "wishlist.html"):
            return self.serve_template("views/wishlist.html", send_body)

        if clean_path in ("account", "account.html", "profile", "profile.html"):
            return self.serve_template("views/account.html", send_body)

        if clean_path in ("orders", "orders.html", "my-orders"):
            return self.serve_template("views/orders.html", send_body)

        if clean_path in ("stores", "stores.html"):
            return self.serve_template("views/stores.html", send_body)

        if clean_path in ("offers", "offers.html"):
            return self.serve_template("views/offers.html", send_body)

        if clean_path in ("HTO", "HTO.html", "try-at-home"):
            return self.serve_template("views/hto.html", send_body)

        if clean_path in ("privacy-policy", "privacy-policy.html"):
            return self.serve_template("views/privacy_policy.html", send_body)

        if clean_path in ("cookie-policy", "cookie-policy.html"):
            return self.serve_template("views/cookie_policy.html", send_body)

        if clean_path in ("terms-and-conditions", "terms-and-conditions.html", "terms-conditions"):
            return self.serve_template("views/policy_page.html", send_body)

        if clean_path in ("refer-and-earn", "refer-and-earn.html", "paytm-referral", "refer"):
            return self.serve_template("views/refer_and_earn.html", send_body)

        if clean_path in ("partner-with-us", "partner-with-us.html", "franchise_enquiry", "franchise-enquiry", "partner"):
            return self.serve_template("views/partner_with_us.html", send_body)

        if clean_path in (
            "return-refund-policy", "return-refund-policy.html",
            "shipping-policy", "shipping-policy.html",
            "contact-us", "contact-us.html",
            "disclaimer", "disclaimer.html",
        ):
            return self.serve_template("views/policy_page.html", send_body)

        if any(clean_path.startswith(k) for k in ["gfaq", "faq", "buying-guide", "frame-size-guide", "warranty", "emi-terms", "grievance"]):
            return self.serve_template("views/guide.html", send_body)

        if (clean_path.startswith("eyeglasses") or
            clean_path.startswith("sunglasses") or
            clean_path.startswith("contact-lenses") or
            clean_path.startswith("eyewear") or
            clean_path.startswith("search") or
            clean_path.startswith("promotions")):
            return self.serve_template("views/catalog.html", send_body)

        # 4. Public Assets (/public/css/..., /public/js/..., /public/images/..., /public/uploads/...)
        if clean_path.startswith("public/"):
            pub_file = os.path.join(BASE_DIR, clean_path)
            if os.path.isfile(pub_file):
                return self.serve_file(pub_file, send_body)

        # 5. Direct path check in BASE_DIR
        local_file = os.path.join(BASE_DIR, clean_path)
        if os.path.isfile(local_file):
            return self.serve_file(local_file, send_body)

        # 6. Check in BASE_DIR/www.lenskart.com/<clean_path>
        alt_lenskart = os.path.join(BASE_DIR, "www.lenskart.com", clean_path)
        if os.path.isfile(alt_lenskart):
            return self.serve_file(alt_lenskart, send_body)

        # 7. Next.js chunks routing: /_next/... -> static-web-prod.lenskart.com/.../_next/...
        if clean_path.startswith("_next"):
            next_path = os.path.join(
                BASE_DIR,
                "static-web-prod.lenskart.com",
                "EN-IN",
                "desktop",
                "20261105115412-1341930",
                clean_path
            )
            if os.path.isfile(next_path):
                return self.serve_file(next_path, send_body)

        # 8. Proxy & Cache Domains (static5, static1, etc.)
        parts = clean_path.split("/", 1)
        if len(parts) == 2 and parts[0] in PROXY_DOMAINS:
            domain, subpath = parts[0], parts[1]
            return self.proxy_or_cache(domain, subpath, local_file, send_body)

        # 9. Handle analytics or tracking mock endpoints
        if any(k in clean_path for k in ["api-gateway", "collect", "analytics", "signals", "pixel", "cdn-cgi"]):
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            if send_body:
                self.wfile.write(b"{}")
            return

        # 10. Fallback for any other HTML or category route: serve catalog instead of 404!
        if clean_path.endswith(".html") or "/" not in clean_path:
            return self.serve_template("views/catalog.html", send_body)

        # 11. 404 for missing static asset
        self.send_response(404)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        if send_body:
            self.wfile.write(b"Not Found")

    _HOME_CACHE = {"mtime": None, "raw": b"", "gzip": b""}

    def serve_home_index(self, send_body=True):
        home_tpl = os.path.join(BASE_DIR, "views", "home.html")
        if os.path.isfile(home_tpl):
            return self.serve_template("views/home.html", send_body)
        index_file = os.path.join(BASE_DIR, "www.lenskart.com", "index.html")
        if not os.path.isfile(index_file):
            self.send_response(404)
            self.end_headers()
            return

        mtime = os.path.getmtime(index_file)
        if LenskartHandler._HOME_CACHE["mtime"] != mtime:
            with open(index_file, "r", encoding="utf-8", errors="ignore") as f:
                html = f.read()

            # Rewrite static hostnames to local endpoints
            html = html.replace("https://www.lenskart.com/", "/")
            html = html.replace("https://www.lenskart.com", "")
            html = html.replace("https://static-web-prod.lenskart.com", "/static-web-prod.lenskart.com")
            html = html.replace("https://static5.lenskart.com", "/static5.lenskart.com")
            html = html.replace("https://static1.lenskart.com", "/static1.lenskart.com")
            html = html.replace("https://static.lenskart.com", "/static.lenskart.com")
            html = html.replace("https://assets.lenskart.com", "/assets.lenskart.com")
            html = html.replace('data-revealed="false"', 'data-revealed="true"')
            html = html.replace('loading="lazy"', 'loading="eager"')

            # Replace visible Lenskart brand text with AR Vision Eye Care
            html = html.replace("Lenskart.com®", "AR Vision Eye Care")
            html = html.replace("Lenskart Home Page", "AR Vision Eye Care Home Page")
            html = html.replace("Exclusively at Lenskart", "Exclusively at AR Vision Eye Care")
            html = html.replace("Dark Knight x Lenskart", "Dark Knight x AR Vision Eye Care")
            html = html.replace("Lenskart Coupons", "AR Vision Eye Care Coupons")
            html = html.replace('href="/paytm-referral"', 'href="/refer-and-earn"')
            html = html.replace('href="/franchise_enquiry"', 'href="/partner-with-us"')
            html = html.replace('href="/terms-conditions"', 'href="/terms-and-conditions"')

            # Bust browser disk cache for modified Next.js header chunk
            html = html.replace("74539-e2c93b8c8d276a6f.js", "74539-e2c93b8c8d276a6f.js?v=15")
            html = html.replace("wishlist-e8d7b86c81e30486.js", "wishlist-e8d7b86c81e30486.js?v=15")
            html = html.replace("mix-blend-mode: plus-lighter;", "mix-blend-mode: normal;")

            # Replace navbar logo with AR Vision Eye Care logo
            logo_pattern = r'(<div class="sc-37933dc4-2 iCBOgc">)<a [^>]*>.*?</a>(</div>)'
            logo_replacement = (
                r'\1<a aria-label="AR Vision Eye Care" data-analytics-action="logo.click" '
                r'data-analytics-target-id="logo" data-analytics-target-name="AR Vision Eye Care" '
                r'href="/" class="sc-37933dc4-3 lgGWdq ar-vision-logo-link" title="AR Vision Eye Care">'
                r'<img src="/public/images/ar-vision-logo.png?v=10" alt="AR Vision Eye Care" class="ar-vision-logo-img"></a>\2'
            )
            html = re.sub(logo_pattern, logo_replacement, html, flags=re.DOTALL)

            # Inject workable css and inline Flipkart-inspired AR Vision theme styles in <head>
            head_inject = (
                '<link rel="stylesheet" href="/public/css/workable.css?v=23">\n'
                '<link rel="stylesheet" href="/public/css/ar_vision_upgrade.css?v=16">\n'
                '<link rel="stylesheet" href="/public/css/privacy_consent.css?v=1">\n'
                '<style>'
                'html, body, #__next, main#main-content { background-color: #F1F3F6 !important; color: #111827 !important; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important; }'
                'header#header, header[data-analytics-section="header"], .iqmsvF { background: #111827 !important; border-bottom: 2px solid #FF6B00 !important; box-shadow: 0 4px 16px rgba(17, 24, 39, 0.18) !important; }'
                'header#header *, header[data-analytics-section="header"] * { color: #FFFFFF !important; }'
                'header#header input { color: #111827 !important; background: #FFFFFF !important; }'
                'header#header.lk-header-scrolled, header[data-analytics-section="header"].lk-header-scrolled, .iqmsvF.lk-header-scrolled { background: #111827 !important; border-bottom: 2px solid #FF6B00 !important; box-shadow: 0 6px 20px rgba(17, 24, 39, 0.28) !important; }'
                '.dCJlle, .hGVYWZ, .kRZWPg { background: #FFFFFF !important; border-radius: 12px; }'
                '.jIupjo, .hLulyu, .ecYlxC { background: #F1F3F6 !important; }'
                '.kvzLwB { background: linear-gradient(135deg, #111827 0%, #1F2937 60%, #FF6B00 130%) !important; color: #FFFFFF !important; }'
                '.fLykkd, .hZubDx { background-color: #111827 !important; color: #FFFFFF !important; }'
                'footer[data-analytics-section="footer"], .ePWRRt { background: #111827 !important; border-top: 3px solid #FF6B00 !important; color: #F9FAFB !important; }'
                'footer[data-analytics-section="footer"] * { color: #F3F4F6 !important; }'
                '.iCBOgc { mix-blend-mode: normal !important; filter: none !important; }'
                'header#header a[data-analytics-target-id="logo"] svg, .sc-37933dc4-2 a svg, .lgGWdq svg { display: none !important; }'
                '.sc-37933dc4-3.lgGWdq, .ar-vision-logo-link { display: flex !important; align-items: center !important; width: auto !important; height: 46px !important; }'
                '.ar-vision-logo-img { height: 42px !important; width: auto !important; max-width: 120px !important; object-fit: contain !important; border-radius: 6px !important; display: block !important; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35) !important; }'
                '</style>\n'
            )
            if "</head>" in html:
                html = html.replace("</head>", head_inject + "</head>", 1)
            else:
                html = head_inject + html

            # Strip tracking/metadata tags, JSON-LD, Meta/Facebook & GTM trackers, and canonical/alternate links
            html = re.sub(r'<meta\b[^>]*>', '', html, flags=re.IGNORECASE)
            html = re.sub(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(?:(?!</script>).)*?</script>', '', html, flags=re.IGNORECASE | re.DOTALL)
            html = re.sub(r'<noscript\b[^>]*>(?:(?!</noscript>).)*?(?:facebook\.com/tr|googletagmanager\.com)(?:(?!</noscript>).)*?</noscript>', '', html, flags=re.IGNORECASE | re.DOTALL)
            html = re.sub(r'<link\b[^>]*rel=["\'](?:canonical|alternate|manifest|apple-touch-icon)["\'][^>]*>', '', html, flags=re.IGNORECASE)

            # Always preserve charset and mobile viewport meta tags so @media queries work on phones/tablets
            viewport_inject = '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            if re.search(r'<head\b[^>]*>', html, flags=re.IGNORECASE):
                html = re.sub(r'(<head\b[^>]*>)', r'\1\n' + viewport_inject, html, count=1, flags=re.IGNORECASE)
            else:
                html = viewport_inject + html

            # Gate third-party Cloudflare Insights analytics beacon behind Analytics consent
            html = re.sub(
                r'<script\b[^>]*static\.cloudflareinsights\.com/beacon\.min\.js[^>]*>(?:(?!</script>).)*?</script>',
                '',
                html,
                flags=re.IGNORECASE | re.DOTALL,
            )

            # Inject companion js before </body>
            body_inject = (
                '<script src="/public/js/privacy_consent.js?v=2"></script>\n'
                '<script src="/public/js/companion.js?v=39"></script>\n'
                '<script src="/public/js/ar_vision_upgrade.js?v=13"></script>\n'
            )
            if "</body>" in html:
                html = html.replace("</body>", body_inject + "</body>", 1)
            else:
                html = html + body_inject

            raw_bytes = html.encode("utf-8")
            LenskartHandler._HOME_CACHE = {
                "mtime": mtime,
                "raw": raw_bytes,
                "gzip": gzip.compress(raw_bytes, compresslevel=6),
            }

        accept_enc = self.headers.get("Accept-Encoding", "")
        use_gzip = "gzip" in accept_enc
        content = LenskartHandler._HOME_CACHE["gzip"] if use_gzip else LenskartHandler._HOME_CACHE["raw"]

        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        if use_gzip:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.end_headers()
        if send_body:
            try:
                self.wfile.write(content)
            except (ConnectionResetError, BrokenPipeError, OSError):
                pass

    def serve_template(self, rel_template_path, send_body=True):
        filepath = os.path.join(BASE_DIR, rel_template_path)
        if not os.path.isfile(filepath):
            self.send_response(404)
            self.end_headers()
            return

        with open(filepath, "rb") as f:
            raw_html = f.read().decode("utf-8", errors="ignore")
        raw_html = re.sub(r'<meta\b[^>]*>', '', raw_html, flags=re.IGNORECASE)
        raw_html = re.sub(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(?:(?!</script>).)*?</script>', '', raw_html, flags=re.IGNORECASE | re.DOTALL)
        raw_html = re.sub(r'<link\b[^>]*rel=["\'](?:canonical|alternate|manifest|apple-touch-icon)["\'][^>]*>', '', raw_html, flags=re.IGNORECASE)
        viewport_inject = '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        if re.search(r'<head\b[^>]*>', raw_html, flags=re.IGNORECASE):
            raw_html = re.sub(r'(<head\b[^>]*>)', r'\1\n' + viewport_inject, raw_html, count=1, flags=re.IGNORECASE)
        else:
            raw_html = viewport_inject + raw_html
        if "admin.html" not in rel_template_path:
            if "privacy_consent.css" not in raw_html:
                inject_css = '<link rel="stylesheet" href="/public/css/privacy_consent.css?v=1">\n'
                if "</head>" in raw_html:
                    raw_html = raw_html.replace("</head>", inject_css + "</head>", 1)
                else:
                    raw_html = inject_css + raw_html
            if "privacy_consent.js" not in raw_html:
                inject_js = '<script src="/public/js/privacy_consent.js?v=2"></script>\n'
                if "</body>" in raw_html:
                    raw_html = raw_html.replace("</body>", inject_js + "</body>", 1)
                else:
                    raw_html = raw_html + inject_js
        content = raw_html.encode("utf-8")

        accept_enc = self.headers.get("Accept-Encoding", "")
        use_gzip = "gzip" in accept_enc and len(content) > 1024
        if use_gzip:
            content = gzip.compress(content, compresslevel=6)

        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        if use_gzip:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.end_headers()
        if send_body:
            try:
                self.wfile.write(content)
            except (ConnectionResetError, BrokenPipeError, OSError):
                pass

    def serve_api_products(self, query_string, send_body=True):
        with cms_backend._CATALOG_LOCK:
            prods = cms_backend.load_catalog()
        data = json.dumps(prods).encode("utf-8")

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.end_headers()
        if send_body:
            self.wfile.write(data)

    def serve_file(self, filepath, send_body=True):
        try:
            size = os.path.getsize(filepath)
            content_type, _ = mimetypes.guess_type(filepath)
            if not content_type:
                content_type = "application/octet-stream"

            range_header = self.headers.get("Range")
            if range_header and range_header.startswith("bytes="):
                try:
                    byte_range = range_header.split("=")[1].split("-")
                    start = int(byte_range[0]) if byte_range[0] else 0
                    end = int(byte_range[1]) if (len(byte_range) > 1 and byte_range[1]) else size - 1
                    end = min(end, size - 1)
                    length = max(0, end - start + 1)
                    self.send_response(206)
                    self.send_header("Content-Type", content_type)
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                    self.send_header("Content-Length", str(length))
                    self.send_header("Accept-Ranges", "bytes")
                    self.send_header("Access-Control-Allow-Origin", "*")
                    self.end_headers()
                    if send_body and length > 0:
                        with open(filepath, "rb") as f:
                            f.seek(start)
                            remaining = length
                            while remaining > 0:
                                chunk = f.read(min(65536, remaining))
                                if not chunk:
                                    break
                                self.wfile.write(chunk)
                                remaining -= len(chunk)
                    return
                except (ConnectionResetError, BrokenPipeError, OSError):
                    return
                except Exception:
                    pass

            lower_fp = filepath.lower()
            is_compressible = lower_fp.endswith((".js", ".css", ".svg", ".json")) and size > 1024 and size < 5 * 1024 * 1024
            is_static_asset = lower_fp.endswith((".woff", ".woff2", ".ttf", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico", ".mp4")) or ("_next" in lower_fp)
            cache_val = "public, max-age=86400" if is_static_asset else "no-cache"

            accept_enc = self.headers.get("Accept-Encoding", "")
            if is_compressible and "gzip" in accept_enc:
                with open(filepath, "rb") as f:
                    gz = gzip.compress(f.read(), compresslevel=6)
                self.send_response(200)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Encoding", "gzip")
                self.send_header("Content-Length", str(len(gz)))
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", cache_val)
                self.end_headers()
                if send_body:
                    self.wfile.write(gz)
                return

            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(size))
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Cache-Control", cache_val)
            self.end_headers()

            if send_body:
                with open(filepath, "rb") as f:
                    while chunk := f.read(65536):
                        self.wfile.write(chunk)
        except (ConnectionResetError, BrokenPipeError, OSError):
            pass
        except Exception as e:
            try:
                self.send_error(500, f"Error reading file: {e}")
            except Exception:
                pass

    def proxy_or_cache(self, domain, subpath, target_local_file, send_body=True):
        if os.path.isfile(target_local_file) and os.path.getsize(target_local_file) > 0:
            return self.serve_file(target_local_file, send_body)

        remote_url = f"https://{domain}/{subpath}"
        try:
            req = urllib.request.Request(
                remote_url,
                headers={
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                    "Referer": "https://www.lenskart.com/",
                }
            )
            with urllib.request.urlopen(req, timeout=4) as resp:
                data = resp.read()
                content_type = resp.headers.get("Content-Type") or mimetypes.guess_type(target_local_file)[0] or "application/octet-stream"

                try:
                    os.makedirs(os.path.dirname(target_local_file), exist_ok=True)
                    with open(target_local_file, "wb") as f_out:
                        f_out.write(data)
                except Exception:
                    pass

                self.send_response(200)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
                self.end_headers()
                if send_body:
                    self.wfile.write(data)
                return
        except Exception:
            pass

        # Instant local image fallback so no image ever breaks on the website
        lower_sub = subpath.lower()
        if any(lower_sub.endswith(ext) for ext in (".jpg", ".jpeg", ".png", ".webp")):
            fallback_img = os.path.join(
                BASE_DIR,
                "static5.lenskart.com",
                "media",
                "uploads",
                "desktop-home",
                "new-assets",
                "shapes",
                "eyeglasses",
                "aviator.jpg",
            )
            if os.path.isfile(fallback_img):
                return self.serve_file(fallback_img, send_body)
        elif lower_sub.endswith(".svg"):
            fallback_svg = os.path.join(
                BASE_DIR,
                "assets.lenskart.com",
                "images",
                "2026",
                "09",
                "26",
                "social-x-icon.svg",
            )
            if os.path.isfile(fallback_svg):
                return self.serve_file(fallback_svg, send_body)

        self.send_response(404)
        self.end_headers()


class DualStackHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    address_family = socket.AF_INET6

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


def run():
    try:
        httpd = DualStackHTTPServer(("::", PORT), LenskartHandler)
    except Exception:
        httpd = ThreadingHTTPServer(("0.0.0.0", PORT), LenskartHandler)
    print("=====================================================")
    print("  AR Vision Eye Care Fully Workable Server is running!")
    print(f"  Open in your browser: http://localhost:{PORT}")
    print(f"  Admin Portal:         http://localhost:{PORT}/admin")
    print("=====================================================")
    sys.stdout.flush()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        httpd.server_close()


class _WSGIAdapterHandler(LenskartHandler):
    """In-memory adapter allowing LenskartHandler to run as a standard WSGI app."""

    def __init__(self, environ):
        import io
        self._status_code = 200
        self._status_text = "OK"
        self._headers = []
        self._body = io.BytesIO()

        method = environ.get("REQUEST_METHOD", "GET").upper()
        path = environ.get("PATH_INFO", "/") or "/"
        qs = environ.get("QUERY_STRING", "")
        full_path = f"{path}?{qs}" if qs else path

        self.command = method
        self.path = full_path
        self.request_version = environ.get("SERVER_PROTOCOL", "HTTP/1.1")
        self.client_address = (environ.get("REMOTE_ADDR", "127.0.0.1"), 0)

        # Build headers from WSGI environ using standard HTTPMessage (allows duplicate/re-set headers safely)
        import http.client
        hdrs = http.client.HTTPMessage()
        if environ.get("CONTENT_TYPE"):
            hdrs.add_header("Content-Type", str(environ["CONTENT_TYPE"]))
        if environ.get("CONTENT_LENGTH"):
            hdrs.add_header("Content-Length", str(environ["CONTENT_LENGTH"]))
        for k, v in environ.items():
            if k.startswith("HTTP_"):
                name = k[5:].replace("_", "-").title()
                if name.lower() in ("content-type", "content-length") and name in hdrs:
                    continue
                hdrs.add_header(name, str(v))
        self.headers = hdrs

        try:
            clen = int(environ.get("CONTENT_LENGTH") or hdrs.get("Content-Length") or 0)
        except ValueError:
            clen = 0
        raw_input = b""
        if "wsgi.input" in environ and environ["wsgi.input"] is not None:
            try:
                raw_input = environ["wsgi.input"].read(clen) if clen > 0 else environ["wsgi.input"].read()
            except Exception:
                raw_input = b""
        self.rfile = io.BytesIO(raw_input)
        self.wfile = self._body

    def send_response(self, code, message=None):
        import http
        self._status_code = int(code)
        try:
            self._status_text = message or http.HTTPStatus(self._status_code).phrase
        except ValueError:
            self._status_text = message or "OK"

    def send_header(self, keyword, value):
        self._headers.append((str(keyword), str(value)))

    def end_headers(self):
        pass


def wsgi_app(environ, start_response):
    h = _WSGIAdapterHandler(environ)
    method = h.command
    if method == "HEAD":
        h.do_HEAD()
    elif method == "POST":
        h.do_POST()
    elif method == "PUT":
        h.do_PUT()
    elif method == "DELETE":
        h.do_DELETE()
    elif method == "OPTIONS":
        h.do_OPTIONS()
    else:
        h.do_GET()

    status_line = f"{h._status_code} {h._status_text}"
    start_response(status_line, h._headers)
    return [h._body.getvalue()]


app = wsgi_app
application = wsgi_app


if __name__ == "__main__":
    run()

