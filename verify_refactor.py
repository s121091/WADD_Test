import os
import re
import glob
import subprocess

print("==================================================")
print("     PETSUPPER FULL SITE AUDIT & VERIFICATION       ")
print("==================================================")

# 1. JS Syntax Check
js_files = [
    "shared/site-data.js",
    "shared/global-ui.js",
    "home/home.js",
    "product/product.js",
    "retail/retail.js",
    "retail/store.js",
    "event/event.js",
    "reservation/reservation.js",
    "account/account.js"
]
js_errors = []
for js in js_files:
    if not os.path.exists(js):
        js_errors.append((js, "File not found"))
        continue
    res = subprocess.run(["node", "--check", js], capture_output=True, text=True)
    if res.returncode != 0:
        js_errors.append((js, res.stderr.strip()))

print(f"\n[Check 1] JS Syntax Check (node --check): {'PASS' if not js_errors else 'FAIL'}")
if js_errors:
    for f, err in js_errors:
        print(f"  ❌ {f}: {err}")
else:
    for js in js_files:
        print(f"  ✓ {js}: valid syntax")

# 2. Emoji Check
emoji_pattern = re.compile(r"[\U0001F000-\U0010FFFF\u2600-\u27BF]")
emoji_hits = []
code_files = []
for pattern in ["*.html", "*/*.html", "*.css", "*/*.css", "*.js", "*/*.js"]:
    for path in glob.glob(pattern):
        if "node_modules" in path or ".git" in path or "verify_refactor.py" in path:
            continue
        code_files.append(path)

for path in sorted(code_files):
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        for idx, line in enumerate(f, 1):
            m = emoji_pattern.search(line)
            if m:
                emoji_hits.append((path, idx, m.group(0), line.strip()[:60]))

print(f"\n[Check 2] Zero Native Emoji Check: {'PASS' if not emoji_hits else 'FAIL'}")
if emoji_hits:
    for h in emoji_hits:
        print(f"  ❌ {h[0]}:{h[1]} -> Found emoji '{h[2]}' in: {h[3]}")
else:
    print(f"  ✓ Scanned {len(code_files)} files: 0 system emojis detected.")

# 3. Old Tags & Legacy PawOne Check
forbidden_strings = ["PawOne", "theUltimateBanner", "meddianBanner", "<dictionary", "dictionary>"]
string_hits = []
for path in sorted(code_files):
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        for idx, line in enumerate(f, 1):
            for s in forbidden_strings:
                if s.lower() in line.lower():
                    string_hits.append((path, idx, s, line.strip()[:60]))

print(f"\n[Check 3] Zero Legacy Tags & Old Brand Check: {'PASS' if not string_hits else 'FAIL'}")
if string_hits:
    for h in string_hits:
        print(f"  ❌ {h[0]}:{h[1]} -> Found '{h[2]}' in: {h[3]}")
else:
    print(f"  ✓ Zero occurrences of PawOne, theUltimateBanner, meddianBanner, or dictionary tags.")

# 4. Nav & Footer Structure & stroke-width=18
bubble_hits = []
html_files = [
    "index.html",
    "product/product.html",
    "retail/retail.html",
    "retail/store.html",
    "event/event.html",
    "reservation/reservation.html",
    "giveback/giveback.html",
    "account/account.html",
    "policy/refund.html",
    "policy/privacy.html",
    "policy/terms.html",
    "policy/shipping.html"
]
for hf in html_files:
    with open(hf, "r", encoding="utf-8") as f:
        content = f.read()
        if 'stroke-width="18"' in content or "stroke-width='18'" in content:
            bubble_hits.append((hf, 'stroke-width="18" bubble font found'))
        if "<nav" not in content or "nav-left" not in content or "nav-right" not in content or "nav-hamburger-btn" not in content:
            bubble_hits.append((hf, "missing standard nav structure"))
        if "footer-grid" not in content:
            bubble_hits.append((hf, "missing standard footer-grid"))

print(f"\n[Check 4] Unified Nav, Footer & Clean Typography Check: {'PASS' if not bubble_hits else 'FAIL'}")
if bubble_hits:
    for h in bubble_hits:
        print(f"  ❌ {h[0]}: {h[1]}")
else:
    for hf in html_files:
        print(f"  ✓ {hf}: Standardized semantic <nav> & <footer>, zero stroke-width=18 bubble font")

# 5. font-weight 800/900 Check
css_pattern = re.compile(r"font-weight\s*:\s*(800|900)\b")
fw_hits = []
css_files = [p for p in code_files if p.endswith(".css")]
for path in sorted(css_files):
    with open(path, "r", encoding="utf-8") as f:
        for idx, line in enumerate(f, 1):
            m = css_pattern.search(line)
            if m:
                fw_hits.append((path, idx, line.strip()))

print(f"\n[Check 5] Zero 800/900 Font Weight Check: {'PASS' if not fw_hits else 'FAIL'}")
if fw_hits:
    for h in fw_hits:
        print(f"  ❌ {h[0]}:{h[1]} -> {h[2]}")
else:
    for path in sorted(css_files):
        print(f"  ✓ {path}: Complies with <= 700 typography hierarchy")

# 6. Asset Link Validity Check (relative path existence)
asset_re = re.compile(r'(?:src|href)=["\']([^"\'#?]+)["\']')
broken_links = []
for hf in html_files:
    dir_name = os.path.dirname(hf)
    with open(hf, "r", encoding="utf-8") as f:
        content = f.read()
        for link in asset_re.findall(content):
            if link.startswith("http://") or link.startswith("https://") or link.startswith("data:") or link.startswith("mailto:") or link.startswith("tel:"):
                continue
            resolved = os.path.normpath(os.path.join(dir_name, link))
            if not os.path.exists(resolved):
                broken_links.append((hf, link, resolved))

print(f"\n[Check 6] Offline Asset & Relative Link Integrity Check (file:// compatible): {'PASS' if not broken_links else 'FAIL'}")
if broken_links:
    for h in broken_links:
        print(f"  ❌ {h[0]} references {h[1]} -> NOT FOUND at {h[2]}")
else:
    for hf in html_files:
        print(f"  ✓ {hf}: All local CSS, JS, and image assets resolved successfully")

print("\n==================================================")
