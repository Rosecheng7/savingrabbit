"""Self-check for the price build: blend math, exact joins, BlockRun never pinned, every page complete.
Also runs test_functions.mjs (API, MCP, negotiation) against the same fixture when node is installed.
Run: python3 test_build_prices.py"""
import glob, json, os, re, shutil, subprocess, tempfile
import xml.etree.ElementTree as ET
from decimal import Decimal
import build_prices as B

T0 = "2026-12-08T03:00:00Z"
T1 = "2026-12-09T06:17:00Z"
BR_PAGE = "https://blockrun.ai/models/deepseek-deepseek-v4.1-flash"
LINKS = {BR_PAGE: 200, "https://blockrun.ai/free": 200}  # cached check list: no network in tests

def listing(mid, inp, out, cache=None, canon=None, name=None, ctx=1048576, tools=None, vision=None):
    m = {"id": mid, "name": name or mid, "open_weights": True, "limit": {"context": ctx},
         "cost": {"input": inp, "output": out, **({"cache_read": cache} if cache is not None else {})}}
    if tools is not None:
        m["tool_call"] = tools
    if vision is not None:
        m["modalities"] = {"input": ["text", "image"] if vision else ["text"], "output": ["text"]}
    if canon:
        m["canonical_model_id"] = canon
    return m

def fixture(blockrun_price, t=T0):
    F, F1017 = "deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash-1017"
    md = {
        "deepseek": {"name": "DeepSeek", "doc": "https://api-docs.deepseek.com", "models": {
            "deepseek-flash": listing("deepseek-flash", 0.15, 0.6, 0.003, F1017, "DeepSeek V4.1 Flash 1017")}},
        "openrouter": {"name": "OpenRouter", "doc": "https://openrouter.ai/models", "api": "https://openrouter.ai/api/v1",
                       "npm": "@openrouter/ai-sdk-provider", "env": ["OPENROUTER_API_KEY"], "models": {
            "deepseek/deepseek-v4.1-flash": listing("deepseek/deepseek-v4.1-flash", 0.05, 0.48, 0.018, F, "DeepSeek V4.1 Flash", tools=True, vision=True),
            "deepseek/deepseek-v4.1-flash:free": listing("deepseek/deepseek-v4.1-flash:free", 0, 0, None, F),
            "deepseek/deepseek-v4.1-flash-1017": listing("deepseek/deepseek-v4.1-flash-1017", 0.02, 0.2, 0.001, F1017)}},
        "deepinfra": {"name": "Deep Infra", "doc": "https://deepinfra.com/models", "models": {
            # no canonical id: attaches by exact normalized id
            "deepseek-ai/DeepSeek-V4.1-Flash": listing("deepseek-ai/DeepSeek-V4.1-Flash", 0.14, 0.42, 0.0042, tools=True, vision=False),
            # no canonical id and not an exact id: must never reach a page
            "deepseek-ai/DeepSeek-V4.1-Flash-Turbo-X": listing("deepseek-ai/DeepSeek-V4.1-Flash-Turbo-X", 0.001, 0.001),
            "deepseek-ai/DeepSeek-V4.1-Flash-1017": listing("deepseek-ai/DeepSeek-V4.1-Flash-1017", 0.098, 0.294, 0.00294, F1017)}},
        "fireworks-ai": {"name": "Fireworks AI", "doc": "https://fireworks.ai/docs", "api": "https://api.fireworks.ai/inference/v1/",
                         "npm": "@ai-sdk/openai-compatible", "env": ["FIREWORKS_API_KEY"], "models": {
            "accounts/fireworks/models/deepseek-v4p1-flash": listing("accounts/fireworks/models/deepseek-v4p1-flash", 0.3, 1.2, 0.006, F, ctx=131072, tools=True),
            "accounts/fireworks/routers/deepseek-v4p1-flash-us": listing("accounts/fireworks/routers/deepseek-v4p1-flash-us", 0.45, 1.8, 0.009, F)}},
        "nano-gpt": {"name": "NanoGPT", "doc": "https://docs.nano-gpt.com", "models": {
            "deepseek-v4.1-flash-uncensored": listing("deepseek-v4.1-flash-uncensored", 0.0001, 0.0001)}},
        "sketchy-relay": {"name": "Relay", "doc": "https://relay.example", "models": {   # not an established provider
            "deepseek-v4.1-flash": listing("deepseek-v4.1-flash", 0.0001, 0.0001, None, F)}},
    }
    br = {"object": "list", "data": [
        {"id": "deepseek/deepseek-v4.1-flash", "name": "DeepSeek V4.1 Flash", "categories": ["chat", "vision"], "billing_mode": "paid",
         "available": True, "context_window": 1048576, "pricing": blockrun_price},
        {"id": "deepseek/deepseek-v4.1-flash-1017", "name": "DeepSeek V4.1 Flash 1017 (Free)", "categories": ["chat"],
         "billing_mode": "free", "available": True, "context_window": 1048576},
        {"id": "nvidia/not-in-models-dev-9b", "name": "Mystery 9B (Free)", "categories": ["chat"], "billing_mode": "free", "available": True},
        {"id": "deepseek/deepseek-chat", "name": "DeepSeek Chat (V4.1 Flash)", "categories": ["chat"], "billing_mode": "paid",
         "available": True, "pricing": {"input": 0.001, "output": 0.001}}]}
    return {"models.dev": {"url": B.MODELS_DEV, "fetchedAt": t, "body": md},
            "blockrun": {"url": B.BLOCKRUN, "fetchedAt": t, "body": br}}

def build(snap, links=LINKS, site=None):
    site = site or os.path.join(tempfile.mkdtemp(), "site")
    return site, B.build(snap, site=site, links=links)

def test():
    # blended math: (75*0.05 + 25*0.48)/100 etc.
    r = {"input": Decimal("0.05"), "output": Decimal("0.48"), "cacheRead": Decimal("0.018")}
    assert B.blend(r, "chat") == Decimal("0.1575")
    assert B.blend(r, "coding") == Decimal("0.0706")
    assert B.blend(r, "long_output") == Decimal("0.3295")
    assert B.blend({**r, "cacheRead": None}, "coding") is None and B.blend({**r, "cacheRead": None}, "chat") == Decimal("0.1575")
    assert B.s(Decimal("4.2E-3")) == "0.0042" and B.s(Decimal("2.000")) == "2"
    assert B.tail("accounts/fireworks/models/deepseek-v4p1-flash", "fireworks-ai") == "deepseek-v4.1-flash"
    assert B.tail("x/model-v4p1", "openrouter") == "model-v4p1"

    # --- scenario 1: BlockRun is expensive
    site, (models, unmatched, stats, version, free) = build(fixture({"input": 0.6, "output": 2.0}))
    by = {m["slug"]: m for m in models}
    assert set(by) == {"deepseek-v4.1-flash", "deepseek-v4.1-flash-1017"}, set(by)  # checkpoints stay separate
    flash = by["deepseek-v4.1-flash"]
    got = [(r["providerId"], r["modelId"]) for r in flash["providers"]]
    assert got == [("openrouter", "deepseek/deepseek-v4.1-flash"), ("deepinfra", "deepseek-ai/DeepSeek-V4.1-Flash"),
                   ("fireworks-ai", "accounts/fireworks/models/deepseek-v4p1-flash"), ("blockrun", "deepseek/deepseek-v4.1-flash")], got
    assert [r["rank"]["chat"] for r in flash["providers"]] == [1, 2, 3, 4]
    br = flash["providers"][-1]
    assert br["isBlockRun"] and br["rank"]["coding"] is None  # no cache price listed -> unranked, never guessed
    assert [f["providerId"] for f in flash["freeTiers"]] == ["openrouter"]
    reasons = {(u["providerId"], u["modelId"]): u["reason"] for u in unmatched}
    assert reasons[("deepinfra", "deepseek-ai/DeepSeek-V4.1-Flash-Turbo-X")] == "NO_EXACT_ID_MATCH"
    assert reasons[("fireworks-ai", "accounts/fireworks/routers/deepseek-v4p1-flash-us")] == "SUPERSEDED_BY_EXACT_ID"
    assert reasons[("nano-gpt", "deepseek-v4.1-flash-uncensored")] == "EXCLUDED_UNCENSORED"
    # deepseek-chat is a published alias of V4.1 Flash; BlockRun's exact-id row wins, the alias never shows its own price
    assert reasons[("blockrun", "deepseek/deepseek-chat")] == "SUPERSEDED_BY_EXACT_ID"
    al = json.load(open(os.path.join(site, "prices/aliases.json")))
    assert {a["blockrunId"] for a in al["aliases"]} == set(B.ALIASES) and all(a["justification"] and a["source"] for a in al["aliases"])
    assert "nvidia/nemotron-3-super-120b" in {a["blockrunId"] for a in al["rejected"]}
    assert "China region" in B.cn_tag({"providerId": "alibaba-cn"}) and B.cn_tag({"providerId": "alibaba"}) == ""
    assert "BlockRun aliases" in open(os.path.join(site, "prices/methodology/index.html")).read()

    # join exactness: nothing unmatched or from an unlisted provider appears on any page
    pages = {p: open(p).read() for p in glob.glob(os.path.join(site, "**", "*.html"), recursive=True)
             + glob.glob(os.path.join(site, "**", "*.md"), recursive=True)}
    for path_, text in pages.items():
        for bad in ("Turbo-X", "flash-uncensored", "Relay", "routers/deepseek", "0.0001", "0.001/"):
            assert bad not in text, bad
        if "methodology" not in path_:  # the alias table names deepseek-chat; no price page may
            assert "deepseek-chat" not in text, path_
    model_html = open(os.path.join(site, "prices/deepseek-v4.1-flash/index.html")).read()
    lead = re.search(r'<p class="lead">(.*?)</p>', model_html).group(1)
    assert lead == ("As of 2026-12-08, the cheapest listed price for DeepSeek V4.1 Flash is $0.05/$0.48 per million "
                    "input/output tokens on OpenRouter; 4 providers listed."), lead

    # BlockRun is not pinned and not called cheapest when it is not #1; the call link is on its row only
    rows = [r for r in re.findall(r"<tr[^>]*>.*?</tr>", model_html.split("<tbody>")[1], re.S) if 'tag free' not in r]
    assert "BlockRun" in rows[-1] and "BlockRun" not in "".join(rows[:-1])
    assert "cheapest" not in rows[-1] and "cheapest" in rows[0]
    assert model_html.count("Call via BlockRun") == 1 and "Call via BlockRun" in rows[-1]

    # every page: unique title, canonical, JSON-LD, .md and .json twins, BlockRun footer
    titles = set()
    for p in glob.glob(os.path.join(site, "prices", "**", "index.html"), recursive=True):
        h = open(p).read()
        path = "/" + os.path.relpath(os.path.dirname(p), site) + "/"
        t = re.search(r"<title>(.+?)</title>", h).group(1)
        assert t not in titles, t
        titles.add(t)
        assert f'<link rel="canonical" href="{B.BASE}{path}">' in h, path
        assert '<meta name="description" content="' in h and 'application/ld+json' in h, path
        assert "SavingRabbit is run by" in h and "BlockRun" in h
        for twin in B.twins(path):
            assert os.path.exists(os.path.join(site, twin.lstrip("/"))), twin
    assert len(titles) == 5  # index, free, methodology, two models (zh pages live under /zh/)
    ld = [json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>', model_html)]
    assert {j["@type"] for j in ld} == {"Product", "FAQPage", "WebPage"} and ld[0]["offers"]["@type"] == "AggregateOffer"
    assert next(j for j in ld if j["@type"] == "WebPage")["dateModified"] == T0
    idx = open(os.path.join(site, "prices/index.html")).read()
    assert '"@type":"Dataset"' in idx

    data = json.load(open(os.path.join(site, "prices.json")))
    assert data["version"]["id"] == version and data["schema"] == "savingrabbit.prices-dataset/v1"
    p0 = data["models"][0]["providers"][0]
    assert isinstance(p0["input"], str) and p0["source"]["fetchedAt"] == T0 and p0["source"]["url"]
    assert "Content-Signal: search=yes, ai-input=yes" in open(os.path.join(site, "robots.txt")).read()
    llms = open(os.path.join(site, "llms.txt")).read()
    auth = open(os.path.join(site, "auth.md")).read()
    assert "| What you have | What to do |" in auth and "x402" in auth and "Short answer: none" in auth
    assert "/auth.md" in llms[:2048] and "/auth.md" in open(os.path.join(site, "AGENTS.md")).read()
    assert "User asks → call this" in llms[:2048] and "/api/v1/resolve" in llms[:2048]
    assert "<lastmod>2026-12-08</lastmod>" in open(os.path.join(site, "sitemap.xml")).read()

    # free tiers: listed with a badge, never ranked; BlockRun's free row carries the no-key call
    fl = {e["slug"]: e for e in free}
    assert [r["providerId"] for r in fl["deepseek-v4.1-flash"]["providers"]] == ["openrouter"]
    assert [r["providerId"] for r in fl["deepseek-v4.1-flash-1017"]["providers"]] == ["blockrun"]
    assert fl["not-in-models-dev-9b"]["canonicalId"] is None and fl["not-in-models-dev-9b"]["openWeights"] is None
    h1017 = open(os.path.join(site, "prices/deepseek-v4.1-flash-1017/index.html")).read()
    frow = [r for r in re.findall(r"<tr[^>]*>.*?</tr>", h1017.split("<tbody>")[1], re.S) if "BlockRun" in r]
    assert len(frow) == 1 and 'tag free">free' in frow[0] and "Call free, no key" in frow[0] and "cheapest" not in frow[0]
    assert frow[0].startswith('<tr class="br"><td class="mono">—')
    assert 'tag free">free' in model_html and "OpenRouter" in model_html  # OpenRouter's :free tier on the V4.1 Flash page
    fj = json.load(open(os.path.join(site, "prices/free.json")))
    assert fj["schema"] == "savingrabbit.free/v1" and len(fj["models"]) == 3
    assert "Mystery 9B" in open(os.path.join(site, "prices/free/index.html")).read()
    assert "free <model> API" in llms[:2048]
    # Hugging Face files sit next to site/
    hf = os.path.join(os.path.dirname(site), "hf")
    card = open(os.path.join(hf, "dataset/README.md")).read()
    assert version in card and "/prices/methodology/" in card
    csv_rows = open(os.path.join(hf, "dataset/data/prices.csv")).read().splitlines()
    assert len(csv_rows) == 1 + stats["listingsRanked"] + stats["freeListings"]
    assert "sdk: static" in open(os.path.join(hf, "space/README.md")).read()
    assert "savingrabbit.com/prices/" in open(os.path.join(hf, "space/index.html")).read()

    # HF Space models: only ids whose HEAD returned 200 (directly or after a case-only redirect)
    cache = {"deepseek-ai/DeepSeek-V4.1-Flash": {"status": 200}, "deepseek-ai/DeepSeek-V4.1-Flash-1017": {"status": 401}}
    assert B.hf_space_models(models, cache) == ["deepseek-ai/DeepSeek-V4.1-Flash"]
    assert B.hf_space_models(models, {}) == []
    assert "models:" not in open(os.path.join(hf, "space/README.md")).read()  # nothing confirmed in the fixture build


    # call recipes: documented base URL or null, never guessed
    pj = {r["providerId"]: r for r in data["models"][[m["slug"] for m in data["models"]].index("deepseek-v4.1-flash")]["providers"]}
    assert pj["openrouter"]["call"] == {"baseUrl": "https://openrouter.ai/api/v1", "model": "deepseek/deepseek-v4.1-flash",
                                        "apiKeyEnv": "OPENROUTER_API_KEY", "auth": "bearer", "docs": B.OPENAI_DOCS["openrouter"], "source": "models.dev"}
    assert pj["fireworks-ai"]["call"]["baseUrl"] == "https://api.fireworks.ai/inference/v1"  # trailing slash trimmed
    assert pj["deepinfra"]["call"] is None  # models.dev gives no base URL for DeepInfra
    assert pj["blockrun"]["call"]["baseUrl"] == "https://api.blockrun.ai/v1" and pj["blockrun"]["call"]["apiKeyEnv"] == "BLOCKRUN_API_KEY"
    assert pj["openrouter"]["capabilities"] == {"tools": True, "vision": True, "reasoning": None}
    assert pj["blockrun"]["capabilities"] == {"tools": None, "vision": True, "reasoning": None}  # feed has no tools flag
    assert "<code>https://openrouter.ai/api/v1</code>" in model_html and "`https://openrouter.ai/api/v1`" in open(os.path.join(site, "prices/deepseek-v4.1-flash.md")).read()
    br_free = [r for e in fj["models"] for r in e["providers"] if r["isBlockRun"]][0]
    assert br_free["call"]["baseUrl"] == B.BR_FREE_API and br_free["call"]["apiKeyEnv"] is None and br_free["call"]["auth"] == "none"
    assert "How do I call DeepSeek V4.1 Flash on the cheapest provider?" in model_html

    # BlockRun links: only targets the cached check list says return 200
    assert BR_PAGE in model_html and "https://blockrun.ai/models" in open(os.path.join(site, "prices/methodology/index.html")).read()
    assert "Some of these models can be called through one API at <a href=\"https://blockrun.ai\">blockrun.ai</a>." in model_html
    site3, _ = build(fixture({"input": 0.6, "output": 2.0}), links={BR_PAGE: 404})
    h3 = open(os.path.join(site3, "prices/deepseek-v4.1-flash/index.html")).read()
    assert BR_PAGE not in h3 and "Call via BlockRun" not in h3 and "Call free, no key" not in open(os.path.join(site3, "prices/free/index.html")).read()
    shutil.rmtree(os.path.dirname(site3))

    # Chinese pages: hreflang pairs point at each other, x-default is English
    zh = open(os.path.join(site, "zh/prices/deepseek-v4.1-flash/index.html")).read()
    pair = [f'hreflang="en" href="{B.BASE}/prices/deepseek-v4.1-flash/"', f'hreflang="zh-Hans" href="{B.BASE}/zh/prices/deepseek-v4.1-flash/"',
            f'hreflang="x-default" href="{B.BASE}/prices/deepseek-v4.1-flash/"']
    for h in (zh, model_html):
        assert all(x in h for x in pair), [x for x in pair if x not in h]
    assert '<html lang="zh-Hans">' in zh and "API 价格：4 家服务商对比" in zh and "截至 2026-12-08" in zh
    assert "DeepSeek V4.1 Flash 哪家服务商最便宜？" in zh and "OpenRouter" in zh  # names untranslated
    assert f'<link rel="canonical" href="{B.BASE}/zh/prices/deepseek-v4.1-flash/">' in zh
    zi = open(os.path.join(site, "zh/prices/index.html")).read()
    assert 'href="/zh/prices/deepseek-v4.1-flash/"' in zi and 'hreflang="en" href="https://savingrabbit.com/prices/"' in zi
    assert os.path.exists(os.path.join(site, "zh/prices/deepseek-v4.1-flash.md"))
    sm = open(os.path.join(site, "sitemap.xml")).read()
    ET.fromstring(sm)
    assert f"<loc>{B.BASE}/zh/prices/deepseek-v4.1-flash/</loc>" in sm and 'hreflang="zh-Hans"' in sm

    # skill files: served copy and repo copy are the same text
    root = os.path.dirname(site)
    assert open(os.path.join(site, "SKILL.md")).read() == open(os.path.join(root, "skills/savingrabbit-prices/SKILL.md")).read()
    assert open(os.path.join(site, "SKILL.md")).read().startswith("---\nname: savingrabbit-prices\ndescription: ")
    assert "/SKILL.md" in llms and "/AGENTS.md" in llms and "/api/v1/cheapest" in llms[:3000] and "find_cheapest" in llms
    assert open(os.path.join(site, f"{B.INDEXNOW_KEY}.txt")).read() == B.INDEXNOW_KEY

    # freshness: a rebuild with new prices logs the change, feeds Atom, and moves lastmod only for changed pages
    first_state = json.load(open(os.path.join(root, "data/price_state.json")))
    assert first_state["events"] == [] and first_state["pages"]["/prices/deepseek-v4.1-flash/"]["changedAt"] == T0
    build(fixture({"input": 0.6, "output": 2.0}), site=site)  # same data: nothing new
    assert json.load(open(os.path.join(site, "prices/changes.json")))["events"] == []
    build(fixture({"input": 0.5, "output": 2.0}, t=T1), site=site)
    ch = json.load(open(os.path.join(site, "prices/changes.json")))
    assert ch["schema"] == "savingrabbit.changes/v1" and ch["trackingSince"] == T0
    assert [(e["slug"], e["providerId"], e["type"], e["before"]["input"], e["after"]["input"]) for e in ch["events"]] == \
        [("deepseek-v4.1-flash", "blockrun", "changed", "0.6", "0.5")]
    sm2 = open(os.path.join(site, "sitemap.xml")).read()
    assert f"<loc>{B.BASE}/prices/deepseek-v4.1-flash/</loc><lastmod>2026-12-09</lastmod>" in sm2
    assert f"<loc>{B.BASE}/prices/deepseek-v4.1-flash-1017/</loc><lastmod>2026-12-08</lastmod>" in sm2
    feed = ET.fromstring(open(os.path.join(site, "prices/changes.atom")).read())
    A = "{http://www.w3.org/2005/Atom}"
    assert feed.tag == A + "feed" and feed.find(A + "updated").text == T1 and feed.find(A + "id").text and feed.find(A + "author/" + A + "name").text
    entries = feed.findall(A + "entry")
    assert len(entries) == 1 and entries[0].find(A + "link").get("href") == f"{B.BASE}/prices/deepseek-v4.1-flash/"
    assert "input $0.6 → $0.5" in entries[0].find(A + "content").text and entries[0].find(A + "updated").text == T1
    nu = json.load(open(os.path.join(root, "data/indexnow_urls.json")))
    assert f"{B.BASE}/prices/deepseek-v4.1-flash/" in nu["urls"] and f"{B.BASE}/zh/prices/deepseek-v4.1-flash/" in nu["urls"]
    assert f"{B.BASE}/prices/deepseek-v4.1-flash-1017/" not in nu["urls"]
    shutil.rmtree(root)
    site, (models, unmatched, stats, version, free) = build(fixture({"input": 0.6, "output": 2.0}))  # fresh site for the node tests

    # committed site: every BlockRun link is in the cached check list with a 200
    repo = os.path.dirname(os.path.abspath(__file__))
    live = os.path.join(repo, "site/prices.json")
    if os.path.exists(live) and os.path.exists(os.path.join(repo, "data/blockrun_links.json")):
        checked = json.load(open(os.path.join(repo, "data/blockrun_links.json")))
        lj = json.load(open(live))
        linked = [r["callUrl"] for m in lj["models"] for r in m["providers"] if r.get("callUrl")] + \
                 [r["callUrl"] for e in lj["free"] for r in e["providers"] if r.get("callUrl")]
        assert linked and all(checked.get(u, {}).get("status") == 200 for u in linked), [u for u in linked if checked.get(u, {}).get("status") != 200]

    # --- the data version moves when only a capability or call recipe changes (a pin must not drift)
    import copy as _copy
    m2 = _copy.deepcopy(models)
    v0 = B.version_of(m2)
    m2[0]["providers"][0]["capabilities"] = {**(m2[0]["providers"][0]["capabilities"] or {}), "tools": not (m2[0]["providers"][0]["capabilities"] or {}).get("tools")}
    assert B.version_of(m2) != v0
    m3 = _copy.deepcopy(models)
    m3[0]["providers"][0]["call"] = {"baseUrl": "https://changed.example/v1", "model": "x", "apiKeyEnv": None, "auth": "none", "docs": "https://changed.example", "source": "models.dev"}
    assert B.version_of(m3) != B.version_of(models)

    # --- scenario 2: BlockRun is cheapest -> it ranks first and only then gets the word
    site2, (models2, *_rest) = build(fixture({"input": 0.01, "output": 0.1, "cache_read": 0.001}))
    f2 = next(m for m in models2 if m["slug"] == "deepseek-v4.1-flash")
    assert f2["providers"][0]["isBlockRun"] and f2["providers"][0]["rank"]["chat"] == 1
    h2 = open(os.path.join(site2, "prices/deepseek-v4.1-flash/index.html")).read()
    first = re.findall(r"<tr[^>]*>.*?</tr>", h2.split("<tbody>")[1], re.S)[0]
    assert "BlockRun" in first and "cheapest" in first

    # API, MCP and negotiation run in node against the scenario-1 site
    if shutil.which("node"):
        subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "test_functions.mjs"), site], check=True)
    else:
        print("node not found: skipped test_functions.mjs")
    for d in (site, site2):
        shutil.rmtree(os.path.dirname(d))
    # the MCP server reports the same version as its card (/.well-known/mcp.json)
    js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lib", "prices_api.mjs"), encoding="utf-8").read()
    assert f'const SERVER_VERSION = "{B.SERVER_VERSION}";' in js, "SERVER_VERSION differs between build_prices.py and lib/prices_api.mjs"
    print("ok: blend math, exact joins, BlockRun unpinned, pages complete")

if __name__ == "__main__":
    test()
