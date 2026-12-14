#!/usr/bin/env python3
"""Build a complete preview of savingrabbit.com (prices + cases + agent surface) into one directory, for a
Cloudflare Pages preview branch. Never touches site/.

    python3 build_preview.py --cases data/cases_seed --out /tmp/sr-preview
    npx wrangler pages deploy /tmp/sr-preview/site --project-name savingrabbit --branch cases-preview

Cases are built from a fixture-shaped snapshot with --agent-preview (preview banner, noindex, case MCP tools on), then the
price build runs offline into the same directory, so llms.txt, llms-full.txt, robots.txt, AGENTS.md, openapi.json,
the MCP card and _routes.json all announce the cases exactly as a listed launch build would.
"""
import argparse, os, shutil, sys

# Machine-readable files on the preview point at the preview, not production (set before the builders import BASE).
os.environ.setdefault("SAVINGRABBIT_BASE", "https://cases-preview.savingrabbit.pages.dev")
os.environ.setdefault("SAVINGRABBIT_ACCOUNTS", "1")   # the preview has the agent accounts database bound (wrangler.toml [env.preview])

import build_cases as C
import build_prices as B

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--cases", default=os.path.join(HERE, "data", "cases_seed"), help="fixture-shaped case snapshot directory")
    ap.add_argument("--out", required=True, help="output root; the site goes to <out>/site")
    args = ap.parse_args()
    out = os.path.abspath(args.out)
    if os.path.realpath(out).startswith(os.path.realpath(HERE) + os.sep) or os.path.realpath(out) == os.path.realpath(HERE):
        sys.exit("--out must be outside the repository")
    site = os.path.join(out, "site")
    shutil.rmtree(out, ignore_errors=True)
    shutil.copytree(B.SITE, site)
    os.makedirs(os.path.join(out, "data"), exist_ok=True)
    for f in ("price_state.json",):          # same change history as the repo, so the preview shows no spurious changes
        if os.path.exists(os.path.join(B.DATA, f)):
            shutil.copyfile(os.path.join(B.DATA, f), os.path.join(out, "data", f))
    data = C.as_data(C.read_dir(args.cases))
    # the preview banner says "invented sample data" only for the invented fixtures; a real snapshot is "real cases, preview"
    data["seed"] = data["seed"] or os.path.realpath(args.cases) != os.path.realpath(os.path.join(HERE, "data", "cases_fixture"))
    r = C.build(data, site, fixture=True, agent_preview=True)
    snap = B.snapshot(offline=True)
    models, _, _, free = B.join(snap)
    B.build(snap, site=site, hf_cache=B.hf_confirm(models, True), links=B.check_links(B.blockrun_urls(models, free), True))
    print(f"preview: {r['cases']} cases, {r['agents']} agents -> {site}", file=sys.stderr)


if __name__ == "__main__":
    main()
