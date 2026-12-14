#!/usr/bin/env python3
"""Cold-start seed for the case library: researched public cases -> DeepSeek classification -> pipeline-shaped snapshot.

Input: JSON arrays of researched cases (one object per case: source_url, title_en/zh, user_need_en/zh,
process_summary_en/zh, agent_name_raw, money_result, outcome, field_provenance, ...), written by research agents
that opened every source and recorded only what it states.

Each case is classified by DeepSeek (alpha.sh, OpenAI-compatible; key file ~/.blockrun/amb-alpha.key) into one
of the 10 topics, with the agent normalized to a slug, and converted into rows shaped exactly like the pipeline's
export (site_cases / site_failure_stats / site_outcome_stats envelopes, schema_version "1"), so the site build applies
the same publication rules to it as to pipeline data. Output goes to data/cases_seed/ (gitignored); build it with
    python3 build_cases.py --fixtures data/cases_seed --out <preview dir>
It is a preview seed: rows are marked _seed, nothing here is reviewed, and it never goes into site/.

    python3 seed_cases.py --in <dir with research *.json> [--out data/cases_seed]

Standard library only.
"""
import argparse, concurrent.futures as cf, datetime as dt, glob, hashlib, json, os, re, sys, threading, time, urllib.error, urllib.parse, urllib.request, uuid
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ENDPOINT = "https://alpha.sh/v1/chat/completions"
MODEL = "deepseek-ai/DeepSeek-V4.1-Flash-1017"
KEY_FILE = os.environ.get("ALPHA_KEY_FILE", os.path.expanduser("~/.blockrun/amb-alpha.key"))
TOPICS = ["earn_money", "medical", "insurance", "tuition", "travel", "cashback", "price_match", "credit_card", "bills_subscriptions", "other"]
TASKS = ["shopping", "food_delivery", "travel", "tickets", "subscription", "other"]
KINDS = ["saved", "earned", "refunded", "recovered", "avoided"]
MODES = ["wrong_item", "overspend", "price_hallucination", "unauthorized_action", "blocked", "loop_or_abandon",
         "bad_merchant", "fulfillment_issue", "refund_pain", "privacy_concern"]
AGENTS = {  # slug: (name, name_zh). Personal agent market as of 2026-12; check vendors' sites before adding.
    "chatgpt-dots": ("ChatGPT Dots", "ChatGPT Dots"),          # OpenAI's always-on personal agents (Plus since 2026-12-02)
    "claude-duet": ("Claude Duet", "Claude Duet"),              # Anthropic's always-on personal agent (GA 2026-12-10)
    "meta-muse": ("Meta Muse", "Meta Muse"),                    # free, in WhatsApp
    "grok-bot": ("Grok Bot", "Grok Bot"),                       # xAI's multi-agent personal bots
    "gemini-spark": ("Gemini Spark", "Gemini Spark"),           # Google
    "microsoft-scout": ("Microsoft Scout", "Microsoft Scout"),
    "chatgpt-agent": ("ChatGPT Agent", "ChatGPT Agent"), "chatgpt-operator": ("ChatGPT Operator", "ChatGPT Operator"),
    "chatgpt": ("ChatGPT", "ChatGPT"), "grok": ("Grok", "Grok"), "gemini": ("Gemini", "Gemini"),
    "claude": ("Claude", "Claude"), "claude-cowork": ("Claude Cowork", "Claude Cowork"), "claude-in-chrome": ("Claude in Chrome", "Claude in Chrome"),
    "claude-code": ("Claude Code", "Claude Code"), "perplexity-comet": ("Perplexity Comet", "Perplexity Comet"),
    "perplexity": ("Perplexity", "Perplexity"), "alexa-plus": ("Alexa+", "Alexa+"), "manus": ("Manus", "Manus"),
    "openclaw": ("OpenClaw", "OpenClaw"), "hermes-agent": ("Hermes Agent", "Hermes Agent"), "lindy": ("Lindy", "Lindy"),
    "doubao": ("Doubao", "豆包"), "qwen": ("Qwen", "千问"), "lingguang": ("Lingguang", "灵光"), "kimi": ("Kimi", "Kimi"),
    "donotpay": ("DoNotPay", "DoNotPay"), "custom-agent": ("Custom agent", "自建 agent"),
}
# DeepSeek sometimes coins a slug for a product variant; fold those into the canonical agent.
ALIASES = {"qwen-go": "qwen", "qianwen-go": "qwen", "qianwen": "qwen", "chatgpt-pro": "chatgpt", "chatgpt-plus": "chatgpt",
           "grok-chatbot": "grok", "meta-ai-muse": "meta-muse", "muse": "meta-muse", "dots": "chatgpt-dots", "duet": "claude-duet",
           "opencode-deepseek-research-agent": "custom-agent", "counterforce-health-ai-assistant": "custom-agent",
           "clawdbot": "openclaw", "perplexity-computer": "perplexity-computer"}
AGENTS_EXTRA = {"perplexity-computer": ("Perplexity Computer", "Perplexity Computer")}

FX_USD = {"USD": 1.0, "EUR": 1.08, "GBP": 1.27, "CNY": 0.14, "CAD": 0.73, "AUD": 0.66, "INR": 0.012, "JPY": 0.0067, "HKD": 0.128, "SGD": 0.74}
FX_DATE = "2026-12-13"   # approximate rates, for budget bands and sorting only
SLUG = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
HOSTS = {"x": ("x.com", "twitter.com"), "reddit": ("reddit.com",), "tiktok": ("tiktok.com",), "xhs": ("xiaohongshu.com", "xhslink.com")}

PROMPT = """Classify one real case where a person used a personal AI agent to save or make money.

Topics (pick exactly one, by what the agent did for the person's money):
- earn_money: income in: selling, side income, unclaimed money or property, airdrops, gig work
- medical: medical, hospital, dental or vet bills checked, disputed, negotiated; medical reimbursements
- insurance: cheaper insurance found; insurance claims filed, contested or won
- tuition: scholarships, financial aid, student loans, school or course fees
- travel: flights, hotels, trains, car rental booked cheaper; delay or cancellation compensation
- cashback: cashback, rebates, coupons, loyalty rewards turned into money
- price_match: prices compared across sellers, price-drop or price-match refunds, buying at a target price
- credit_card: choosing cards, rewards and points, disputing card charges, card fees or APR
- bills_subscriptions: negotiating utility, phone, internet, rent or other bills; cancelling subscriptions and refunds
- other: none of the above

Known agents (slug: name): {agents}
Use one of these slugs when the case names that agent. "Dots" is OpenAI's ChatGPT Dots (chatgpt-dots). "Duet" is Anthropic's Claude Duet (claude-duet). "Grok Bot" is xAI's agent product (grok-bot); use grok only for the plain Grok chatbot. If the case names an agent not listed, make a new lowercase-hyphen slug and give its name. If no agent is named, use custom-agent.

task_type: shopping | food_delivery | travel | tickets | subscription | other

Case:
{case}

Reply with JSON only: {{"topic": "...", "agent_slug": "...", "agent_name": "...", "agent_name_zh": "...", "task_type": "...", "confidence": 0.0}}"""


def case_key(c):
    """Stable id for a case: source URL plus its title (one article can carry two cases)."""
    return hashlib.sha256(f"{c['source_url']}|{(c.get('title_en') or '').strip().lower()}".encode()).hexdigest()


def deepseek(case_text, key):
    body = {"model": MODEL, "temperature": 0, "max_tokens": 2000, "response_format": {"type": "json_object"},
            "messages": [{"role": "user", "content": PROMPT.format(agents=", ".join(f"{k}: {v[0]}" for k, v in AGENTS.items()), case=case_text)}]}
    req = urllib.request.Request(ENDPOINT, data=json.dumps(body).encode(), method="POST",
                                 headers={"Authorization": f"Bearer {key}", "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        d = json.load(r)
    return json.loads(d["choices"][0]["message"]["content"]), d.get("usage", {}).get("cost") or 0.0


def classify(case, key):
    text = json.dumps({k: case.get(k) for k in ("agent_name_raw", "title_en", "user_need_en", "process_summary_en", "money_result", "source_title")},
                      ensure_ascii=False)
    last = None
    for attempt in range(6):
        try:
            out, cost = deepseek(text, key)
        except urllib.error.HTTPError as e:
            last = f"HTTP {e.code}"
            if e.code in (401, 408, 429) or e.code >= 500:   # alpha.sh answers 401/429 under parallel load: back off and retry
                time.sleep(2 ** attempt)
            continue
        except (urllib.error.URLError, TimeoutError, ValueError, KeyError) as e:
            last = str(e)
            time.sleep(2 ** attempt)
            continue
        if out.get("topic") in TOPICS and SLUG.match(str(out.get("agent_slug", ""))) and out.get("task_type") in TASKS:
            return out, cost
        last = f"invalid: {out}"
    raise RuntimeError(f"classification failed for {case.get('source_url')}: {last}")


def money(m, period=None):
    if not isinstance(m, dict) or not isinstance(m.get("amount"), (int, float)) or isinstance(m.get("amount"), bool) or m["amount"] <= 0:
        return None
    cur = str(m.get("currency") or "USD").upper()
    if not re.fullmatch(r"[A-Z]{3}", cur):
        return None
    rate = FX_USD.get(cur)
    out = {"amount": m["amount"], "currency": cur, "amount_usd": round(m["amount"] * rate, 2) if rate else None, "fx_date": FX_DATE}
    p = period or m.get("period")
    if p in ("per month", "per year", "one-time"):
        out["period"] = p
    return out


def platform_of(case):
    url = case.get("source_url") or ""
    host = (urllib.parse.urlsplit(url).hostname or "").lower()
    p = case.get("source_platform")
    if p in HOSTS and any(host == h or host.endswith("." + h) for h in HOSTS[p]):
        return p
    return "web"


def row(case, cls):
    url = case["source_url"]
    rid = str(uuid.uuid5(uuid.NAMESPACE_URL, url + "|" + (case.get("title_en") or "").strip().lower()))
    agent = ALIASES.get(cls["agent_slug"], cls["agent_slug"])
    name, name_zh = {**AGENTS, **AGENTS_EXTRA}.get(agent, (cls.get("agent_name") or agent, cls.get("agent_name_zh") or cls.get("agent_name") or agent))
    prov = dict(case.get("field_provenance") or {})
    mr = case.get("money_result") or None
    impact, mprov = {}, prov.pop("money_result", None)
    if isinstance(mr, dict) and mr.get("kind") in KINDS:
        m = money(mr)
        if m:
            impact[mr["kind"]] = m
            prov[f"money_impact.{mr['kind']}"] = mprov or "inferred"
    cons = {}
    for k, v in (case.get("constraints") or {}).items():
        if k == "budget":
            m = money(v)
            if m:
                cons[k] = m
        elif v not in (None, "", [], {}):
            cons[k] = v
    pur = case.get("purchase") if isinstance(case.get("purchase"), dict) else None
    if pur:
        pur = {"item": pur.get("item"), "merchant": pur.get("merchant"), "price": money(pur.get("price"))}
    return {
        "slug": f"{agent}-{cls['topic'].replace('_', '-')}-{rid.replace('-', '')[:8]}", "id": rid,
        "agent_slug": agent, "agent_name": name, "agent_name_zh": name_zh, "agent_surface": None,
        "task_type": cls["task_type"], "topic": cls["topic"], "category": None, "source_lang": case.get("source_lang") or "en",
        "title_en": case.get("title_en"), "title_zh": case.get("title_zh"),
        "user_need_zh": case.get("user_need_zh"), "user_need_en": case.get("user_need_en"),
        "process_summary_zh": case.get("process_summary_zh"), "process_summary_en": case.get("process_summary_en"),
        "worth_knowing_en": case.get("worth_knowing_en"), "worth_knowing_zh": case.get("worth_knowing_zh"),
        "constraints": cons, "agent_questions": [q for q in (case.get("agent_questions") or []) if isinstance(q, str) and q.strip()],
        "purchase": pur, "outcome": case.get("outcome"), "failure_modes": [m for m in (case.get("failure_modes") or []) if m in MODES],
        "money_impact": impact or None, "field_provenance": prov,
        "platform": platform_of(case), "post_url": url, "posted_at": (case.get("posted_at") + "T00:00:00Z") if case.get("posted_at") else None,
        "public_author": None, "consent_scope": None, "source_type": "social",
        "approved_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "report_count": None,
    }


def stats(rows):
    """Same rules as the pipeline's views: failure cells < 3 folded into other, still < 3 dropped; outcome periods < 3 dropped."""
    base = [r for r in rows if r["posted_at"] and r["outcome"] in ("success", "partial", "failure") and r["field_provenance"].get("outcome") == "observed"]
    month = lambda r: r["posted_at"][:7] + "-01"
    totals = Counter((r["agent_slug"], month(r)) for r in base)
    cells = defaultdict(set)                     # (agent, month, mode) -> case ids; only modes the source states
    for r in base:
        if r["field_provenance"].get("failure_modes") == "observed":
            for m in set(r["failure_modes"]):
                cells[(r["agent_slug"], month(r), m)].add(r["id"])
    folded_ids = defaultdict(set)                 # rare modes fold into 'other' by distinct case, so one case never counts twice
    for (a, mo, m), ids in cells.items():
        folded_ids[(a, mo, m if len(ids) >= 3 else "other")] |= ids
    folded = Counter({k: len(v) for k, v in folded_ids.items()})
    names = {r["agent_slug"]: (r["agent_name"], r["agent_name_zh"]) for r in rows}
    fs = [{"agent_slug": a, "agent_name": names[a][0], "agent_name_zh": names[a][1], "month": mo, "failure_mode": m, "cases": n,
           "agent_month_cases": totals[(a, mo)]} for (a, mo, m), n in sorted(folded.items()) if n >= 3]
    os_ = []
    for key in sorted({(r["agent_slug"], None) for r in base} | {(r["agent_slug"], month(r)) for r in base}, key=lambda k: (k[0], k[1] is not None, k[1] or "")):
        a, mo = key
        group = [r for r in base if r["agent_slug"] == a and (mo is None or month(r) == mo)]
        if len(group) < 3:
            continue
        c = Counter(r["outcome"] for r in group)
        os_ += [{"agent_slug": a, "agent_name": names[a][0], "agent_name_zh": names[a][1], "month": mo, "outcome": o, "cases": n,
                 "period_cases": len(group)} for o, n in sorted(c.items())]
    return fs, os_


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--in", dest="src", required=True)
    ap.add_argument("--out", default=os.path.join(HERE, "data", "cases_seed"))
    ap.add_argument("--workers", type=int, default=1)
    args = ap.parse_args()
    key = open(KEY_FILE).read().strip()
    cases, seen, dropped = [], set(), Counter()
    for f in sorted(glob.glob(os.path.join(args.src, "*.json"))):
        try:
            items = json.load(open(f))
        except ValueError as e:
            sys.exit(f"{f}: {e}")
        for c in items if isinstance(items, list) else []:
            url = c.get("source_url") or ""
            if not url.startswith("https://"):
                dropped["no_https_source"] += 1
                continue
            if c.get("is_promotional"):
                dropped["promotional"] += 1
                continue
            norm = urllib.parse.urlunsplit(urllib.parse.urlsplit(url)._replace(query="", fragment=""))
            dedupe = (norm, (c.get("title_en") or "").strip().lower())    # one article can report two different cases
            if dedupe in seen:
                dropped["duplicate_case"] += 1
                continue
            seen.add(dedupe)
            c["source_url"] = norm
            cases.append(c)
    os.makedirs(args.out, exist_ok=True)
    cache_path = os.path.join(args.out, "classify_cache.json")
    cache = json.load(open(cache_path)) if os.path.exists(cache_path) else {}
    todo = [c for c in cases if case_key(c) not in cache]
    cost, lock, failed = [0.0], threading.Lock(), []
    def work(c):
        try:
            cls, usd = classify(c, key)
        except RuntimeError as e:
            failed.append(str(e))
            return
        with lock:                                    # save as we go: a failure later does not lose finished work
            cache[case_key(c)] = cls
            cost[0] += usd
            json.dump(cache, open(cache_path, "w"), indent=1, ensure_ascii=False)
    with cf.ThreadPoolExecutor(args.workers) as ex:              # alpha.sh keys answer 401 to concurrent calls: default 1
        list(ex.map(work, todo))
    if failed:
        sys.exit("classification failed (rerun to retry; finished ones are cached):\n  " + "\n  ".join(failed))
    cost = cost[0]
    rows, disagree = [], []
    for c in cases:
        cls = cache[case_key(c)]
        if c.get("category_guess") and c["category_guess"] != cls["topic"]:
            disagree.append((c.get("title_en"), c["category_guess"], cls["topic"]))
        rows.append(row(c, cls))
    rows.sort(key=lambda r: r["slug"])
    fs, os_ = stats(rows)
    sid = "seed-" + dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H%MZ")
    gen = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    note = "Preview seed: real public cases researched from their sources, summarised in our words, classified by DeepSeek. Not reviewed."
    for name, data in (("cases.json", rows), ("failure_stats.json", fs), ("outcome_stats.json", os_)):
        with open(os.path.join(args.out, name), "w") as f:
            json.dump({"schema_version": "1", "snapshot_id": sid, "generated_at": gen, "_seed": True, "_note": note, "rows": data}, f, indent=1, ensure_ascii=False)
            f.write("\n")
    print(f"{len(rows)} cases -> {args.out} (classified {len(todo)} new, DeepSeek cost ${cost:.4f}); dropped {dict(dropped)}", file=sys.stderr)
    print("  topics: " + ", ".join(f"{k} {n}" for k, n in Counter(r["topic"] for r in rows).most_common()), file=sys.stderr)
    print("  agents: " + ", ".join(f"{k} {n}" for k, n in Counter(r["agent_slug"] for r in rows).most_common()), file=sys.stderr)
    print("  outcomes: " + ", ".join(f"{k} {n}" for k, n in Counter(r["outcome"] for r in rows).most_common()), file=sys.stderr)
    for t, g, d in disagree:
        print(f"  researcher said {g}, DeepSeek said {d}: {t}", file=sys.stderr)


if __name__ == "__main__":
    main()
