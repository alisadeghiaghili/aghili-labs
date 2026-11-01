"""Assemble a single, upload-ready static bundle of Aghili Labs for a shared host.

The landing page in this repo is static (index.html + app.js + styles.css + assets/).
Every course is a *separate* Vite + TypeScript repo that must be built (`npm run build`
-> dist/). This script clones each course, builds it, and copies the built output into
one folder you can upload straight to your host's document root:

    deploy/
      index.html  app.js  styles.css  assets/  favicon.ico   <- landing page
      learn-dvc/                                              <- dist/ of learn-dvc
      learn-sql/                                              <- dist/ of learn-sql
      ...

Usage (from the repo root):

    python tools/build_deploy.py                      # published + near_complete
    python tools/build_deploy.py --all                # every course that has a repo
    python tools/build_deploy.py --slug learn-dvc learn-sql
    python tools/build_deploy.py --base-url ""        # cards link to your own host (default)
    python tools/build_deploy.py --keep-base          # keep the public github.io links

Then upload the contents of deploy/ to your host (see docs/DEPLOY.md).
"""

import argparse
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OWNER = "alisadeghiaghili"
DEFAULT_BASE = "https://alisadeghiaghili.github.io"

# Landed files that index.html references at the root of the site.
LANDING_FILES = ["index.html", "app.js", "styles.css", "favicon.ico"]
LANDING_DIRS = ["assets"]

# Pair each course slug with the status that follows it in app.js.
COURSE_RE = re.compile(r'slug:\s*"(learn-[\w-]+)".*?status:\s*"(\w+)"', re.DOTALL)


def parse_catalog():
    """Return an ordered list of (slug, status) read from app.js."""
    text = (ROOT / "app.js").read_text(encoding="utf-8")
    seen, courses = set(), []
    for slug, status in COURSE_RE.findall(text):
        if slug not in seen:
            seen.add(slug)
            courses.append((slug, status))
    return courses


def run(cmd, cwd):
    """Run a command, stream nothing, raise on failure with the tail of output."""
    print("    $ " + " ".join(str(c) for c in cmd))
    proc = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True)
    if proc.returncode != 0:
        tail = (proc.stderr or proc.stdout or "").strip().splitlines()[-25:]
        raise RuntimeError(f"command failed ({proc.returncode}): {' '.join(tail)}")


def find_npm():
    npm = shutil.which("npm")
    if not npm:
        sys.exit("npm not found on PATH. Install Node.js 20+ and re-run.")
    return npm


def has_build_script(work):
    """True if the course's package.json declares a `build` script (Vite/TS course)."""
    pkg = work / "package.json"
    if not pkg.exists():
        return False
    try:
        import json
        scripts = json.loads(pkg.read_text(encoding="utf-8")).get("scripts", {})
    except Exception:
        return False
    return "build" in scripts


# Dev/build artifacts that are never part of a served static site.
def _ignore(dirpath, names):
    skip = {
        ".git", "node_modules", ".github", "tests", "__tests__", "scripts", "build",
        # Node/dev metadata that a static site never serves
        "package.json", "package-lock.json", "package-lock.yaml", "yarn.lock",
        "tsconfig.json", "vite.config.js", "vite.config.ts", "vite.config.mjs",
    }
    return sorted(n for n in names if n in skip or n.startswith("."))


def build_course(slug, branch, owner, work_root, out_root, npm):
    work = work_root / slug
    if not (work / ".git").exists():
        print(f"  cloning {slug}")
        cmd = ["git", "clone", "--depth", "1"]
        if branch:  # None -> let git check out the repo's default branch
            cmd += ["--branch", branch]
        cmd += [f"https://github.com/{owner}/{slug}.git", str(work)]
        run(cmd, cwd=ROOT)
    else:
        print(f"  reusing existing clone of {slug}")

    dest = out_root / slug
    # Start from a clean target so re-runs don't leave stale files behind.
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True, exist_ok=True)

    if has_build_script(work):
        # Vite/TypeScript course: install + build -> dist/
        install = "ci" if (work / "package-lock.json").exists() else "install"
        run([npm, install], cwd=work)
        run([npm, "run", "build"], cwd=work)
        src = work / "dist"
        if not src.exists():
            raise RuntimeError("build succeeded but no dist/ directory was produced")
        shutil.copytree(src, dest, dirs_exist_ok=True)
    elif (work / "index.html").exists():
        # Plain static site: copy the web files straight from the repo root.
        print("  (static site - copying files, no build step)")
        shutil.copytree(work, dest, ignore=_ignore, dirs_exist_ok=True)
    elif (work / "public" / "index.html").exists():
        # Static site living in a public/ folder.
        print("  (static site in public/ - copying, no build step)")
        shutil.copytree(work / "public", dest, dirs_exist_ok=True)
    else:
        raise RuntimeError("no build script and no index.html found; cannot deploy")


def copy_landing(out_root, base):
    for name in LANDING_FILES:
        shutil.copy2(ROOT / name, out_root / name)
    for name in LANDING_DIRS:
        shutil.copytree(ROOT / name, out_root / name, dirs_exist_ok=True)

    if base is not None:  # patch the course-link base URL
        app = out_root / "app.js"
        text = app.read_text(encoding="utf-8")
        new = re.sub(r'const BASE = ".*?";', f'const BASE = "{base}";', text, count=1)
        if new == text:
            print("  WARNING: could not find `const BASE = ...` in app.js to patch")
        else:
            app.write_text(new, encoding="utf-8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--slug", nargs="*", help="explicit course slugs to build (e.g. learn-dvc)")
    ap.add_argument("--status", nargs="*", help="build courses with these statuses "
                                                "(default: published near_complete)")
    ap.add_argument("--all", action="store_true", help="attempt every course in the catalog")
    ap.add_argument("--branch", default=None,
                    help="course branch to build (default: each repo's default branch)")
    ap.add_argument("--owner", default=OWNER, help="github owner of the course repos")
    ap.add_argument("--out", default=str(ROOT / "deploy"), help="output folder to upload")
    ap.add_argument("--work", default=str(ROOT / "_build_work"), help="where to clone course repos")
    ap.add_argument("--base-url", default=None,
                    help='set app.js BASE to this (use "" for same-origin). Default: "".')
    ap.add_argument("--keep-base", action="store_true", help="do not patch app.js BASE")
    ap.add_argument("--fail-fast", action="store_true", help="stop on the first failing course")
    ap.add_argument("--no-landing", action="store_true", help="do not copy the landing page")
    args = ap.parse_args()

    owner = args.owner
    courses = parse_catalog()
    if args.slug:
        wanted = {s for s in args.slug}
        chosen = [c for c in courses if c[0] in wanted]
        missing = wanted - {c[0] for c in chosen}
        if missing:
            print(f"  note: not found in catalog: {', '.join(sorted(missing))}")
    elif args.all:
        chosen = courses
    else:
        statuses = set(args.status or ["published", "near_complete"])
        chosen = [c for c in courses if c[1] in statuses]

    out_root = Path(args.out)
    work_root = Path(args.work)
    work_root.mkdir(parents=True, exist_ok=True)
    base = None if args.keep_base else (args.base_url if args.base_url is not None else "")

    print(f"Building {len(chosen)} course(s) -> {out_root}")
    for slug, status in chosen:
        print(f"\n[{status}] {slug}")
        try:
            build_course(slug, args.branch, owner, work_root, out_root, find_npm())
            print(f"  OK -> {out_root / slug}")
        except Exception as exc:  # keep going unless --fail-fast
            print(f"  FAILED: {exc}")
            if args.fail_fast:
                sys.exit(1)

    if not args.no_landing:
        print("\nCopying landing page")
        copy_landing(out_root, base)

    built = sorted(p.name for p in out_root.iterdir() if p.is_dir() and p.name.startswith("learn-"))
    print("\n" + "=" * 60)
    print(f"Deploy folder ready: {out_root}")
    print(f"Courses bundled: {len(built)}")
    for b in built:
        print(f"  /{b}/")
    print("=" * 60)
    print("Next: upload the CONTENTS of that folder to your host's document root")
    print("      (public_html/). See docs/DEPLOY.md for cPanel/LiteSpeed steps.")
    if base is not None and base == "":
        print("app.js BASE set to \"\" -> course cards link to the same origin as the landing page.")


if __name__ == "__main__":
    main()
