"""Render card.html variants to PNG with Chrome. Usage: render.py OUTDIR v:WxH ..."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', headless=True)
    for spec in sys.argv[2:]:
        v, size = spec.split(':'); w, h = map(int, size.split('x'))
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=1)
        pg.goto(f'{(here / "card.html").as_uri()}?v={v}&w={w}&h={h}')
        pg.on('pageerror', lambda e: print('ERR', e)); pg.wait_for_selector('body[data-ready="1"]', state='attached', timeout=5000)
        f = out / f'card-{v}-{w}x{h}.png'
        pg.screenshot(path=str(f)); print(f)
        pg.close()
    b.close()
