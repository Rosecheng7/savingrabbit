#!/usr/bin/env python3
"""Turn the pipeline's curated public files into a case snapshot the site build reads (preview only).

    python3 import_curated.py --cases <dir>/cases.public.jsonl [--negatives <dir>/agent_action.public.jsonl] --out <dir outside the repo>
    python3 build_preview.py --cases <that out dir> --out <preview dir>

Reads only *.public.jsonl (our own titles and summaries, post links, no author, no original text); never the internal files.
Until the pipeline exports site_cases snapshots, this is how a curated batch reaches the preview. Every row is marked
unconfirmed: the preview banner says so. Amounts come from amount_note (only what the post states); anything that does not
parse is left out rather than guessed. Failures (negatives) only feed the failure and outcome counts, never cards.
"""
import argparse, datetime as dt, json, os, re, sys, uuid

import seed_cases as S

HERE = os.path.dirname(os.path.abspath(__file__))
EXTRA_AGENTS = {"taobao-ai": ("Taobao AI", "淘宝 AI"), "instinct": ("Instinct", "Instinct")}
CUR = [(r"\$|usd\b|dollars?", "USD"), (r"¥|cny\b|rmb\b|元|块", "CNY"), (r"€|eur\b", "EUR"), (r"£|gbp\b", "GBP")]
NUM = re.compile(r"(?:[$€£¥]\s*)?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?\s*(k\b)?", re.I)


def amount(note):
    """'$40/month ($480/year)' -> {amount: 40, currency: USD, period: per month}; None when nothing clear."""
    note = (note or "").strip()
    if not note:
        return None
    # ranges, per-unit rates, unsupported periods and percentages are not one amount: leave them out rather than guess
    if re.search(r"\d\s*(?:to|–|-)\s*[$€£¥]?\s*\d|per (?:lead|unit|item|task|order|week|day)|/\s*(?:wk|week|day)\b|%|percent", note, re.I):
        return None
    m = NUM.search(note)
    if not m:
        return None
    val = float(m.group(1).replace(",", "") + ("." + m.group(2) if m.group(2) else ""))
    if m.group(3):
        val *= 1000
    head = note[: m.end() + 12].lower()
    cur = next((c for pat, c in CUR if re.search(pat, head)), None)
    if not cur or val <= 0:
        return None
    rest = re.sub(r"^\s*(?:usd|eur|gbp|cny|rmb|dollars?|euros?)\b", "", note[m.end(): m.end() + 32].lower())
    period = ("per month" if re.match(r"\s*(?:/\s*mo(?:nth)?|per month|a month|monthly|每月|/月)", rest)
              else "per year" if re.match(r"\s*(?:/\s*y(?:ea)?r|per year|a year|annually|yearly|每年|/年)", rest) else "one-time")
    out = S.money({"amount": int(val) if val == int(val) else val, "currency": cur}, period)
    return out


def row(r, now):
    agent = S.ALIASES.get(r["agent"], r["agent"])
    name, name_zh = {**S.AGENTS, **S.AGENTS_EXTRA, **EXTRA_AGENTS}.get(agent, (agent.replace("-", " ").title(), agent.replace("-", " ").title()))
    rid = str(uuid.uuid5(uuid.NAMESPACE_URL, "savingrabbit-curated:" + r["post_id"]))
    prov = {"outcome": "observed", "user_need": "observed", "process_summary": "observed"}
    impact = {}
    kinds = [k for k in (r.get("money_types") or "").split(";") if k in S.KINDS]
    m = amount(r.get("amount_note"))
    if kinds and m:
        impact[kinds[0]] = m
        prov[f"money_impact.{kinds[0]}"] = "observed"
    modes = [x for x in (r.get("failure_modes") or "").split(";") if x]
    if modes:
        prov["failure_modes"] = "observed"
    ts = r.get("source_timestamp")
    return {
        "slug": f"{agent}-{r['topic'].replace('_', '-')}-{rid.replace('-', '')[:8]}", "id": rid,
        "agent_slug": agent, "agent_name": name, "agent_name_zh": name_zh, "agent_surface": None,
        "task_type": r.get("task_type") if r.get("task_type") in S.TASKS else "other", "topic": r["topic"], "category": None,
        "source_lang": "en", "title_en": r.get("title_en"), "title_zh": r.get("title_zh"),
        # one summary per case: the title is the need, the summary is what happened
        "user_need_en": r.get("title_en"), "user_need_zh": r.get("title_zh"),
        "process_summary_en": r.get("summary_en"), "process_summary_zh": r.get("summary_zh"),
        "agent_questions": [], "constraints": {}, "purchase": None,
        "outcome": r["outcome"], "failure_modes": modes, "money_impact": impact or None, "field_provenance": prov,
        "assist_type": r.get("assist_type") if r.get("assist_type") in ("executed", "advised") else None,
        "context": r.get("context") if r.get("context") in ("personal", "business") else None,
        "source_timestamp": ts if isinstance(ts, str) and re.fullmatch(r"(?:\d{1,2}:)?\d{1,2}:\d{2}", ts) else None,
        "platform": r["platform"], "post_url": r["post_url"],
        "posted_at": (r["posted_at"] + "T00:00:00Z") if r.get("posted_at") else None,
        "public_author": None, "consent_scope": None, "source_type": "social", "approved_at": now, "report_count": None,
        "user_confirmed": bool(r.get("user_confirmed")),
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--cases", required=True, help="cases.public.jsonl")
    ap.add_argument("--negatives", help="agent_action.public.jsonl (failures: counted, never shown)")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    out = os.path.abspath(args.out)
    if os.path.realpath(out).startswith(os.path.realpath(HERE) + os.sep):
        sys.exit("--out must be outside the repository: case content never enters its git history")
    for f in (args.cases, args.negatives):
        if f and ".internal." in os.path.basename(f):
            sys.exit(f"{f}: internal files are never read here")
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    read = lambda f: [json.loads(line) for line in open(f, encoding="utf-8") if line.strip()]
    cases = [row(r, now) for r in read(args.cases) if r.get("outcome") in ("success", "partial")]
    fails = [dict(row(r, now), outcome="failure") for r in read(args.negatives)] if args.negatives else []
    fs, os_ = S.stats(cases + fails)
    snap = f"curated-{dt.date.today().isoformat()}"
    os.makedirs(out, exist_ok=True)
    for name, rows in (("cases", cases), ("failure_stats", fs), ("outcome_stats", os_)):
        json.dump({"schema_version": "1", "snapshot_id": snap, "generated_at": now, "_seed": True,
                   "_note": "curated batch, not yet confirmed by a person", "rows": rows},
                  open(os.path.join(out, f"{name}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(cases)} cases, {len(fails)} failures counted -> {out}", file=sys.stderr)


if __name__ == "__main__":
    main()
