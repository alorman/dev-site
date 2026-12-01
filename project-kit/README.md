# Project page kit

Files to copy into another repo so that repo publishes a page at
`alexlorman.com/<repo-name>/` in the same look as the main site.

**Prerequisite:** the main site must be the repo named `alorman.github.io`, because
these pages load `/assets/site.css` and `/assets/site.js` from the domain root. Until
that rename, project pages will render unstyled.

## Option A: the README becomes the page (recommended)

Copy into the **root** of the project repo:

```
_config.yml
_layouts/default.html
```

Then in the project repo: Settings → Pages → Build and deployment → *Deploy from a
branch* → `main`, folder `/ (root)` → Save.

GitHub runs Jekyll for you: `README.md` becomes `index.html`, wrapped in the site
header and stylesheet. Images and links in the README that use relative paths
keep working. The page title comes from the README's first `#` heading. Nothing
needs maintaining: edit the README and push.

* Add any build-output folders to `exclude:` in `_config.yml` so they aren't published.
* If a markdown file contains `{{` or `{%` (Liquid syntax), wrap that part in
  `{% raw %}` … `{% endraw %}`, otherwise the Pages build fails.
* Other `.md` files in the repo are published too, as `<name>.html`, with the same look.

## Option B: hand-built page in `docs/`

For a page laid out like the existing project pages (columns, galleries, captions):

1. Copy `docs/index.html` to `docs/index.html` in the project repo and put the images in `docs/images/`.
2. Settings → Pages → *Deploy from a branch* → `main`, folder `/docs`.
3. Add an empty `docs/.nojekyll` so GitHub serves the files as they are.

The building blocks (rows, `span-N` columns, image blocks, `gallery-grid`,
`gallery-stacked`, `slideshow`, `video`) are the same as the main site's pages and
are listed in the main README.

## Link it from the main site

In this repo's `index/index.html`, copy a tile in the right section and change the link and image:

```html
<div class="slide"><div class="thumb">
  <a href="/REPO-NAME/"><img src="../images/REPO-NAME-thumb.jpg" alt="PROJECT TITLE" loading="lazy" decoding="async"></a>
</div><div class="slide-title">PROJECT TITLE</div></div>
```

Use a link starting with `/` (`/REPO-NAME/`) so it works on both
`alorman.github.io` and `alexlorman.com`. Square thumbnails around 750px fit best.

## Things to know

* The repo name is the URL. Don't reuse a folder name from the main site
  (`about`, `index`, `seamachines`, …).
* Pages needs the project repo to be public unless you have a paid GitHub plan.
