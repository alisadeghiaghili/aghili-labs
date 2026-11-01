# Aghili Labs — deploy to a single (shared) Linux host

Everything in Aghili Labs is **static and client-side**. The landing page is plain
HTML/JS/CSS, and every course is a Vite build that runs entirely in the browser
(WebAssembly / Pyodide / WASM SQLite). There is **no backend, no database, no
server-side language** — so a shared Linux host (cPanel / Plesk / Apache / LiteSpeed)
is a perfect fit. You just serve a folder of static files.

The live visitor counters (`countapi.mileshilliard.com`, `api.visitorbadge.io`,
`raw.githubusercontent.com`) are requested **from each visitor's browser**, not from
your server, so they keep working on your host with no extra setup.

## 1. Build the bundle (on your machine, needs Node 20+ and git)

From the repo root:

```bash
# default: published + near_complete courses
python tools/build_deploy.py

# or build specific courses only
python tools/build_deploy.py --slug learn-dvc learn-sql learn-r

# or attempt every course in the catalog
python tools/build_deploy.py --all
```

This clones each course repo, runs `npm run build`, and assembles a single folder
`deploy/`:

```
deploy/
  index.html  app.js  styles.css  assets/  favicon.ico   # landing page
  learn-dvc/                                                  # built course
  learn-sql/
  ...
```

The landing page's course cards point at the same origin by default (app.js `BASE`
is rewritten to `""`). If you host the landing page under a subfolder or a different
scheme, set it explicitly:

```bash
python tools/build_deploy.py --base-url "https://your-domain.com"
```

Only the courses you actually build get bundled; the rest stay as links.

## 2. Upload to the host

**Option A — cPanel File Manager (easiest):**
1. Zip the *contents* of `deploy/` (not the `deploy` folder itself).
2. Upload the zip to your document root (usually `public_html/`).
3. Extract it **into** `public_html/` so the layout becomes:

```
public_html/
  index.html  app.js  styles.css  assets/  favicon.ico
  learn-dvc/  learn-sql/  ...
```

**Option B — SFTP / git:**
```bash
# with rsync, overwriting existing files
rsync -avz --delete deploy/ user@your-domain.com:public_html/
```

The document root must contain `index.html` at its top level so the landing page
loads at `https://your-domain.com/`.

## 3. Make the course subfolders serve cleanly (optional but recommended)

Courses are single-page apps. Deep links / refreshes inside a course should fall back
to that course's `index.html`. On **LiteSpeed/Apache**, drop this `.htaccess` at the
top level of the uploaded files (in `public_html/`). It sends `/<course>/...` to the
course and falls back to the course `index.html`, while the root keeps the landing page:

```apache
RewriteEngine On

# Landing page stays at / (index.html is already the directory index).

# Any request that is a real file or directory: leave it alone.
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Course route: /learn-<slug>/<anything>  ->  /learn-<slug>/index.html
RewriteRule ^learn-([a-z0-9-]+)/.*$  /learn-$1/  [L]
```

If a course is only ever opened by clicking its card (the SPA handles its own routing
client-side), you can skip this entirely. Add the rule only if you hit 404s on refresh
inside a course.

## 4. Subdomain vs root (optional)

If you'd rather keep the landing page at the domain root *and* put all courses under a
subdomain, point the subdomain's document root at the same `public_html/` folder (or a
copy of the `learn-*/` folders) and build with:

```bash
python tools/build_deploy.py --base-url "https://courses.your-domain.com"
```

Then course cards point at the subdomain while the landing page stays at the main domain.

## Updating a course later

Re-run the build for that one course (it reuses the existing clone and is fast):

```bash
python tools/build_deploy.py --slug learn-dvc
```

Re-upload just that course folder (`deploy/learn-dvc/`) over the existing one.

## Notes

- **Only build courses that have real content.** `planned` repos are often empty or
  scaffolds — the default (`published` + `near_complete`) builds the ones that are
  actually shipped. Use `--all` only when you've filled them in.
- A course whose build fails is skipped (logged) unless you pass `--fail-fast`.
- The clone cache lives in `_build_work/`; delete it to force fresh clones.
- `graphify` note: this deploy tooling is new surface — if you run
  `graphify update .` it will pick up `tools/build_deploy.py` and this doc.
