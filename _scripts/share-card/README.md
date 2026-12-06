# Share image

Source for `assets/images/share-{16x9,4x3,1x1}.jpg`: the link-preview image
(`og:image`, `twitter:image`) and the `image` in the Article structured data.

`card.html` lays out the card (Inter from Google Fonts, the site's blue-to-gray
gradient, the favicon's open book). `?v=d` is the chosen design: the wordmark
with a plain underline. Variants a–c (step under the M) were drafts.

Regenerate (needs Google Chrome and uv):

    cd _scripts/share-card
    uv run --with playwright python render.py out d:1200x675 d:1200x900 d:1200x1200
    uv run --with pillow python -c "
    from PIL import Image
    for s, d in [('1200x675', '16x9'), ('1200x900', '4x3'), ('1200x1200', '1x1')]:
        Image.open(f'out/card-d-{s}.png').convert('RGB').save(
            f'../../assets/images/share-{d}.jpg', 'JPEG', quality=90,
            optimize=True, progressive=True, subsampling=0)"
