# alexlorman.com

Static rebuild of the former Squarespace site, served by GitHub Pages. No build step:
the files in this repo are the website.

## Layout

```
index.html              home page (banner + Research / Work / Play / About tiles)
index/                  project listing (old URL /index, sections #research #work #play)
about/
<project-slug>/index.html   one folder per project page, same slugs as the old site
home/                   redirect: old /home -> /
images/                 all images (originals capped at 2500px, plus -750w thumbnails)
s/                      downloadable files (resume PDF, STL, Grasshopper), same /s/ paths as before
assets/site.css         the whole look (fonts, grid, captions, galleries)
assets/site.js          slideshow galleries + click-to-enlarge lightbox
404.html, favicon.ico, .nojekyll
```

All links are relative, so the site works both at `https://alorman.github.io/<repo>/`
and at the root of `alexlorman.com`.

## Editing a page

Each page is plain HTML built from rows (`<div class="row">`) of 12-column grid
columns (`<div class="col span-N">`), each holding blocks:

| block | markup |
| --- | --- |
| text | `<div class="block b-text"><div class="text">…html…</div></div>` |
| image | `<figure class="img-block cap-below">` (or `cap-overlay` for hover captions) |
| title art | `<div class="block b-code"><div class="code"><svg>…</svg></div></div>` |
| grid gallery | `<div class="gallery-grid" style="--cols:4;--gap:20px;--aspect:1">` |
| stacked gallery | `<div class="gallery-stacked">` |
| slideshow | `<div class="slideshow" style="aspect-ratio:4/3" data-autoplay="1">` |
| video | `<div class="video" style="padding-bottom:56.25%"><iframe …></div>` |

Add `data-full="…"` to an `<img>` to make it open full size when clicked.

## Future project pages

Any other repo of yours with GitHub Pages turned on is served at
`alexlorman.com/<repo-name>/` once this site holds the custom domain. See
[project-kit/](project-kit/README.md) for files to copy into a project repo (either its
README rendered in this site's look, or a hand-built `docs/` page) and for how to add
its tile to `index/index.html`.

## Going live on alexlorman.com

1. Rename this repo to `alorman.github.io` (or copy the files into one).
2. GitHub → Settings → Pages: add custom domain `alexlorman.com` (this writes a `CNAME`
   file). Verify the domain under your account's Settings → Pages first.
3. DNS: A records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153`; CNAME `www` → `alorman.github.io`. Remove the Squarespace
   records. Leave any MX (email) records alone.
4. When the certificate is issued, tick **Enforce HTTPS**.

## Font

The original used Futura PT through Squarespace's Adobe Fonts kit, which can't be
reused off Squarespace. The CSS lists `futura-pt` first, then falls back to **Jost**
(free, Google Fonts, Futura-style). To get real Futura PT back, create an Adobe Fonts
web project with futura-pt (weights 400 and 500), allow your domain, and add its
`<link>` tag to the page heads.
