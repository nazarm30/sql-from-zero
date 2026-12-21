"""Draws the app icons and the link-preview image into public/.

Run from the repository root after changing the logo or the course's headline numbers:

    python3 scripts/social_images.py

Needs Python Playwright with Chrome (`pip install playwright`). The output PNGs are committed,
so building the site doesn't need this.
"""

from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
FONTS = ROOT / 'node_modules' / '@fontsource-variable'
FERN, INK, TINT = '#1e5a3c', '#16211b', '#f1f6f2'

LEAF = (
    '<g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l8-8"/></g>'
)

FONT_CSS = f"""
@font-face {{ font-family: Manrope; font-weight: 200 800;
  src: url('file://{FONTS}/manrope/files/manrope-latin-wght-normal.woff2') format('woff2'); }}
@font-face {{ font-family: Manrope; font-weight: 200 800; unicode-range: U+0400-04FF;
  src: url('file://{FONTS}/manrope/files/manrope-cyrillic-wght-normal.woff2') format('woff2'); }}
@font-face {{ font-family: JBMono; font-weight: 100 800;
  src: url('file://{FONTS}/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2') format('woff2'); }}
"""


def icon(size: int, maskable: bool) -> str:
    # A maskable icon fills the whole square; launchers crop it, so the leaf keeps to the middle.
    if maskable:
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 32 32">'
            f'<rect width="32" height="32" fill="{FERN}"/><g transform="translate(8.8 8.8) scale(0.6)">{LEAF}</g></svg>'
        )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 32 32">'
        f'<rect width="32" height="32" rx="{0 if size == 180 else 9}" fill="{FERN}"/>'
        f'<g transform="translate(4 4)">{LEAF}</g></svg>'
    )


PREVIEW = f"""<!doctype html><html><head><style>{FONT_CSS}
* {{ box-sizing: border-box; margin: 0; }}
body {{ width: 1200px; height: 630px; font-family: Manrope; color: {INK}; background: #fff;
  display: grid; grid-template-columns: 1.08fr 1fr; overflow: hidden; }}
.left {{ padding: 64px 40px 56px 72px; display: flex; flex-direction: column; }}
.brand {{ display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 800; }}
.brand svg {{ width: 56px; height: 56px; }}
h1 {{ margin-top: 56px; font-size: 58px; line-height: 1.06; font-weight: 800; letter-spacing: -0.02em; }}
.sub {{ margin-top: 22px; font-size: 25px; line-height: 1.4; color: #3a4a40; }}
.chips {{ margin-top: auto; display: flex; gap: 12px; flex-wrap: wrap; }}
.chip {{ padding: 9px 18px; border-radius: 999px; background: {TINT}; color: {FERN};
  font-size: 21px; font-weight: 700; }}
.right {{ background: {FERN}; padding: 72px 60px 0 52px; display: flex; flex-direction: column; gap: 22px; }}
.card {{ background: #fff; border-radius: 22px; overflow: hidden; box-shadow: 0 20px 50px rgb(0 0 0 / 25%); }}
.code {{ padding: 26px 30px; font-family: JBMono; font-size: 23px; line-height: 1.55; background: #f7faf8; }}
.kw {{ color: {FERN}; font-weight: 700; }} .num {{ color: #a34a12; }}
table {{ width: 100%; border-collapse: collapse; font-size: 21px; }}
th, td {{ padding: 11px 30px; text-align: left; border-top: 1px solid #edf2ee; }}
th {{ font-family: JBMono; font-weight: 500; font-size: 17px; color: #56645b; }}
td:last-child, th:last-child {{ text-align: right; }}
.note {{ color: #cfe3d6; font-size: 20px; font-weight: 600; }}
</style></head><body>
<div class="left">
  <div class="brand"><svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="{FERN}"/>
    <g transform="translate(4 4)">{LEAF}</g></svg>SQL from Zero</div>
  <h1>Learn SQL from zero by working at a plant shop</h1>
  <p class="sub">A free, story-driven course for complete beginners. Every query runs in your browser.</p>
  <div class="chips"><span class="chip">9 levels</span><span class="chip">140 tasks</span>
    <span class="chip">English · Українська</span></div>
</div>
<div class="right">
  <div class="card">
    <div class="code"><span class="kw">SELECT</span> name, price<br><span class="kw">FROM</span> products<br>
      <span class="kw">ORDER BY</span> price <span class="kw">DESC</span><br><span class="kw">LIMIT</span> <span class="num">3</span>;</div>
    <table><tr><th>name</th><th>price</th></tr>
      <tr><td>Bonsai Starter Kit</td><td>89.0</td></tr>
      <tr><td>Bird of Paradise</td><td>58.0</td></tr>
      <tr><td>Fiddle Leaf Fig</td><td>48.0</td></tr></table>
  </div>
  <p class="note">Maya, Leo and Priya have questions. The answers are in the data.</p>
</div>
</body></html>"""


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for name, size, maskable in [
            ('apple-touch-icon.png', 180, False),
            ('icon-192.png', 192, False),
            ('icon-512.png', 512, False),
            ('icon-maskable-512.png', 512, True),
        ]:
            page = browser.new_page(viewport={'width': size, 'height': size})
            page.set_content(f'<body style="margin:0;background:transparent">{icon(size, maskable)}</body>')
            page.screenshot(path=str(PUBLIC / name), omit_background=not maskable and size != 180)
            page.close()
        page = browser.new_page(viewport={'width': 1200, 'height': 630})
        (ROOT / 'node_modules' / '.og-preview.html').write_text(PREVIEW)
        page.goto(f"file://{ROOT / 'node_modules' / '.og-preview.html'}")
        page.wait_for_timeout(500)
        page.screenshot(path=str(PUBLIC / 'og-image.png'))
        browser.close()


if __name__ == '__main__':
    main()
