"""Self-check for the case library build: publication gate, display rules, no leaks, takedowns, twins.
Run: python3 test_build_cases.py"""
import copy, glob, json, os, re, shutil, subprocess, sys, tempfile
import build_cases as C
import build_prices as B

HERE = os.path.dirname(os.path.abspath(__file__))
FIX = os.path.join(HERE, "data", "cases_fixture")

def fixture():
    return C.as_data(C.read_dir(FIX))

def by_agent_task(data, agent, task):
    return next(r for r in data["cases"] if r["agent_slug"] == agent and r["task_type"] == task)

def build(data, listed=False, fixture_=True):
    out = tempfile.mkdtemp(prefix="cases-")
    return out, C.build(data, out, listed=listed, fixture=fixture_)

def read(out, rel):
    return open(os.path.join(out, rel.lstrip("/"))).read()

def everything(out):
    return {p: open(p).read() for p in glob.glob(os.path.join(out, "**", "*"), recursive=True)
            if os.path.isfile(p) and p.endswith((".html", ".md", ".json"))}

def test():
    data = fixture()
    out, r = build(data)
    # --- gate: the build re-applies the view's rules
    assert r["cases"] == 16, r
    assert r["rejected"] == {"NOT_PUBLIC_OUTCOME": 1, "OUTCOME_NOT_OBSERVED": 1, "BAD_POST_URL": 2, "BAD_SLUG": 1}, r["rejected"]
    assert r["form"] is True and r["terms"] == "preview-placeholder"
    assert r["statsDropped"] == 2 and r["months"] == ["2026-12", "2026-11", "2026-10"], r
    files = everything(out)
    blob = "\n".join(files.values())
    for bad in ("evil.example", "Buy a laptop.", "Buy a desk lamp.", "/cases/agents/index.html\"", "author_hash", "xsec_token", "xsec_source",
                "?s=20", "price_hallucination\": 2"):
        assert bad not in blob, bad
    assert not os.path.exists(os.path.join(out, "cases/agents.json")) or json.load(open(os.path.join(out, "cases/agents.json")))["agents"]

    # --- fact fields: shown only when observed
    stream = by_agent_task(data, "orbit-voice", "subscription")      # purchase.price inferred
    j = json.load(open(os.path.join(out, f"cases/{stream['slug']}.json")))["case"]
    assert j["purchase"]["price"] is None and j["purchase"]["item"] == "Standard plan, no ads"
    page = read(out, f"/cases/{stream['slug']}/index.html")
    assert "10.99" not in page and "10.99" not in read(out, f"/cases/{stream['slug']}.md") and "10.99" not in read(out, "/cases.json")
    museum = by_agent_task(data, "parcel-pilot", "tickets")          # purchase.merchant inferred
    assert "Example Museum" not in blob
    # --- narrative fields: shown when inferred, and marked
    assert j["agentQuestions"]["provenance"] == "inferred" and "Do you want to keep 4K?" in page
    assert re.search(r"What the agent asked<span[^>]*> <span class=\"tag inf\"|What the agent asked <span class=\"tag inf\"", page), "inferred tag"
    zh = read(out, f"/zh/cases/{stream['slug']}/index.html")
    assert "推断" in zh and 'lang="zh-Hans"' in zh
    # partial: failure modes and money impact only with observed provenance
    jacket = by_agent_task(data, "lumen-shopper", "shopping")
    jj = json.load(open(os.path.join(out, f"cases/{jacket['slug']}.json")))["case"]
    assert jj["failureModes"] == ["overspend"] and jj["moneyImpact"]["overspend"]["amount"] == 6
    no_mi = copy.deepcopy(data)                                      # money_impact.<key> is per key; a whole-object key counts for nothing
    r_mi = by_agent_task(no_mi, "lumen-shopper", "shopping")
    r_mi["field_provenance"]["money_impact"] = r_mi["field_provenance"].pop("money_impact.overspend")
    assert C.normalize(r_mi)[0]["moneyImpact"] == {}

    # --- reported outcomes: exact counts, share only from MIN_SHARE_N, honest about dropped months
    ag = {a["slug"]: a for a in json.load(open(os.path.join(out, "cases/agents.json")))["agents"]}
    xo = ag["xiaoqi"]["reportedOutcomes"]
    assert (xo["success"], xo["partial"], xo["failure"], xo["total"], xo["successShare"]) == (38, 9, 14, 61, 0.62), xo
    assert "2026-12" not in xo["byMonth"] and list(xo["byMonth"]) == ["2026-10", "2026-11"]
    assert ag["orbit-voice"]["reportedOutcomes"]["successShare"] is None and ag["orbit-voice"]["reportedOutcomes"]["total"] == 7
    xh = read(out, "/cases/agents/xiaoqi/index.html")
    assert "62% of the 61 reported outcomes were successes" in xh and "not a measured success rate" in xh and "add up to less than the total" in xh
    assert "add up to less than the total" not in read(out, "/cases/agents/acme-agent/index.html")
    assert "Too few reported outcomes" in read(out, "/cases/agents/orbit-voice/index.html")
    assert "2 successes and 1 partial success." in read(out, "/cases/agents/orbit-voice/index.html")
    assert "成功 38 个" in read(out, "/zh/cases/agents/xiaoqi/index.html") and "62% 是成功" in read(out, "/zh/cases/agents/xiaoqi/index.html")
    bad = [{"agent_slug": "x", "month": None, "outcome": "success", "cases": 5, "period_cases": 9}]   # counts do not add up
    assert C.normalize_outcomes(bad) == ({}, 1)

    # --- authors: only with consent (the view nulls public_author otherwise)
    shoes = by_agent_task(data, "acme-agent", "shopping")
    assert "Sample Runner" in read(out, f"/cases/{shoes['slug']}/index.html")
    assert sum("Sample Runner" in t for p, t in files.items() if p.endswith(".html")) == 2   # en + zh page of that case only
    # --- post links: query stripped, embeds are a facade (no third-party script in the HTML)
    assert "https://www.xiaohongshu.com/explore/000000000000000000000002\"" in blob
    assert "platform.twitter.com" not in "".join(t for p, t in files.items() if p.endswith(".html"))
    assert 'data-platform="tiktok"' in read(out, f"/cases/{jacket['slug']}/index.html")

    # --- first-party submissions: a form story has no post link; credit only by display name, else anonymous
    dinner = next(x for x in data["cases"] if x["platform"] == "savingrabbit" and x["public_author"])
    anon = next(x for x in data["cases"] if x["platform"] == "savingrabbit" and not x["public_author"])
    dj = json.load(open(os.path.join(out, f"cases/{dinner['slug']}.json")))["case"]
    assert dj["post"] == {"platform": "savingrabbit", "url": None, "postedAt": dinner["posted_at"], "source": "submission", "timestamp": None, "urlAtTime": None}
    dh = read(out, f"/cases/{dinner['slug']}/index.html")
    assert "<h2>Source</h2>" in dh and "Shared by Sample Submitter" in dh and "Open on" not in dh and "isBasedOn" not in dh
    assert "Submitted anonymously." in read(out, f"/cases/{anon['slug']}/index.html") and "匿名投稿。" in read(out, f"/zh/cases/{anon['slug']}/index.html")
    assert "Submitted anonymously." in read(out, f"/cases/{anon['slug']}.md")
    social_sub = copy.deepcopy(by_agent_task(data, "acme-agent", "travel"))
    social_sub["source_type"] = "submission"                         # the poster submitted their own X post
    assert C.normalize(social_sub)[0]["post"]["source"] == "submission"
    for bad_row in ({**dinner, "post_url": "https://savingrabbit.com/x"}, {**dinner, "source_type": "social"}):
        assert C.normalize(bad_row) == (None, "BAD_POST_URL")

    # --- submit form (preview: placeholder terms + Turnstile test key) and the terms gate
    sh = read(out, "/cases/submit/index.html")
    form_html = sh[sh.index('<form id="submit-case"'):sh.index("</form>")]
    names = set(re.findall(r'name="([a-z_]+)"', form_html))
    assert names == {"contact_email", "story", "source_url", "agent_name_raw", "display_name", "terms_accepted", "terms_version", "website", "wants_reply", "draft_code", "publish_after_days"}, names
    assert re.search(r'<input type="checkbox" id="f-terms" name="terms_accepted" value="yes" required', sh) and 'href="/terms/"' in sh
    assert 'name="terms_version" value="preview-placeholder"' in sh and json.load(open(os.path.join(out, "terms/version.json")))["version"] == "preview-placeholder"
    assert f'data-sitekey="{C.TEST_SITEKEY}"' in sh and 'action="/api/submit"' in sh and "hello@blockrun.ai" in sh
    assert "confirm you wrote" not in sh and "Placeholder for preview builds" in read(out, "/terms/index.html")
    assert "hello@blockrun.ai" in read(out, "/zh/terms/index.html") and "hello@blockrun.ai" in read(out, "/cases/index.html")   # footer
    # markdown for counsel's text: escaped, only safe links
    mh = C.md_html("# T\n\n- **a** <script>x</script>\n- [ok](https://x.y) [bad](javascript:alert(1))\n\n1. one\n2. two\n\nmail hello@blockrun.ai")
    assert "<script>" not in mh and "&lt;script&gt;" in mh and 'href="https://x.y"' in mh and "javascript:" not in mh
    assert "<ol><li>one</li><li>two</li></ol>" in mh and 'href="mailto:hello@blockrun.ai"' in mh and "<h2>T</h2>" in mh

    # --- save-and-earn layout: topic pages, money first, task title, worth knowing
    hp = next(x for x in data["cases"] if x.get("title_en", "").startswith("Track headphone"))
    hh = read(out, f"/cases/{hp['slug']}/index.html")
    assert '<h1>Track headphone prices and buy on a 22% drop</h1>' in hh and '<strong class="money">Saved $56</strong>' in hh and "<h2>Worth knowing</h2>" in hh
    assert "省了 $56" in read(out, f"/zh/cases/{hp['slug']}/index.html") and "<h1>跟踪耳机价格，降价 22% 时下单</h1>" in read(out, f"/zh/cases/{hp['slug']}/index.html")
    tp = read(out, "/cases/topics/price_match/index.html")
    assert "Price match &amp; price drops: what AI agents did" in tp and hp["slug"] in tp and 'class="money">Saved $56<' in tp
    assert os.path.exists(os.path.join(out, "cases/topics/travel.json")) and not os.path.exists(os.path.join(out, "cases/topics/medical"))
    idx = read(out, "/cases/index.html")
    assert '<nav class="topics"' in idx and 'href="/cases/topics/travel/"' in idx and 'href="/cases/submit/"' in idx and 'data-topic="price_match"' in idx
    assert "Result they reported: Saved $56. One person" in json.load(open(os.path.join(out, f"cases/{hp['slug']}.json")))["case"]["brief"]["en"]
    wk_row = copy.deepcopy(hp); wk_row["field_provenance"].pop("worth_knowing")
    wk_case = C.normalize(wk_row)[0]
    assert wk_case["worthKnowingInferred"] and C.case_json(wk_case)["worthKnowing"]["provenance"] == "inferred"
    assert "(inferred)" in C.brief(wk_case, "en").split("Before you act")[0].rstrip().splitlines()[-1] and "（推断）" in C.brief(wk_case, "zh").split("动手之前")[0].rstrip().splitlines()[-1]
    assert "网友分享" in read(out, "/zh/cases/index.html")               # submission cards are labelled
    web = copy.deepcopy(by_agent_task(data, "acme-agent", "travel"))
    web.update(platform="web", post_url="https://www.example-news.com/story?utm_source=x")
    wc = C.normalize(web)[0]
    assert wc["post"]["url"] == "https://www.example-news.com/story" and C.plat_name(wc, "en") == "example-news.com"
    assert C.normalize({**web, "post_url": "http://www.example-news.com/story"}) == (None, "BAD_POST_URL")

    # --- "No budget stated" is its own filter value, not the unrestricted one
    assert '<option value="none">No budget stated</option>' in idx and 'data-band="none"' in idx and 'data-band=""' not in idx
    # --- seed statistics: observed failure modes only, and folded 'other' counts each case once
    import seed_cases as SC
    base_row = lambda i, modes, prov="observed": {"id": f"c{i}", "agent_slug": "a", "agent_name": "A", "agent_name_zh": "A", "posted_at": "2026-11-02T00:00:00Z",
                                                 "outcome": "failure", "failure_modes": modes, "field_provenance": {"outcome": "observed", "failure_modes": prov}}
    fs, _ = SC.stats([base_row(1, ["wrong_item", "overspend", "blocked"])] + [base_row(i, []) for i in (2, 3)])
    assert fs == [], fs                                                 # one case with three rare modes is not three cases
    fs, _ = SC.stats([base_row(i, ["overspend"], "inferred") for i in range(4)])
    assert fs == [], fs                                                 # inferred modes are never published
    fs, _ = SC.stats([base_row(i, ["overspend"]) for i in range(3)])
    assert [(r["failure_mode"], r["cases"]) for r in fs] == [("overspend", 3)], fs

    # --- agent entry points: case router, OpenSearch, connect page, brief-first markdown, share drafts on the submit page
    cl = read(out, "/cases/llms.txt")
    assert "Before you act:" in cl[:1500] and "/api/v1/cases?q=" in cl[:1500] and "share_case" in cl and "## URL templates" in cl
    assert "/cases/topics/price_match.md" in cl and "searchTerms" in read(out, "/opensearch.xml")
    cn = read(out, "/connect/index.html")
    assert "claude mcp add --transport http savingrabbit https://savingrabbit.com/mcp" in cn
    cur = re.search(r'href="(cursor://anysphere\.cursor-deeplink/mcp/install\?[^"]+)"', cn).group(1)
    import base64, urllib.parse as up
    assert json.loads(base64.b64decode(up.parse_qs(up.urlsplit(cur.replace("&amp;", "&")).query)["config"][0])) == {"url": "https://savingrabbit.com/mcp"}
    vs = re.search(r'href="(vscode:mcp/install\?[^"]+)"', cn).group(1)
    assert json.loads(up.unquote(vs.split("?", 1)[1])) == {"name": "savingrabbit", "type": "http", "url": "https://savingrabbit.com/mcp"}
    assert os.path.exists(os.path.join(out, "connect.md")) and os.path.exists(os.path.join(out, "zh/connect/index.html"))
    md0 = read(out, f"/cases/{hp['slug']}.md")
    assert md0.index("## Give this to your agent") < md0.index("## What they asked for") and "share_case" in md0
    assert 'id="draft-note"' in read(out, "/cases/submit/index.html") and 'rel="search"' in read(out, "/cases/index.html")

    # --- quotable numbers: stats page, agent comparisons, which-agent tables and FAQ data on topic pages
    st = json.load(open(os.path.join(out, "cases/stats.json")))
    expected = round(sum(C.usd_of(c) for c in (C.normalize(r)[0] for r in data["cases"]) if c and C.usd_of(c) is not None), 2)
    assert st["totalUsd"] == expected and st["casesWithAmount"] >= 1 and sum(t_["totalUsd"] for t_ in st["byTopic"]) == st["totalUsd"]
    sh = read(out, "/cases/stats/index.html")
    assert '<svg class="chart"' in sh and "<summary>Table</summary>" in sh and '"@type":"Dataset"' in sh
    assert "| Topic | Cases | With an amount | Total (USD) |" in read(out, "/cases/stats.md")
    vs = sorted(os.listdir(os.path.join(out, "cases/versus")))
    big = {a["slug"] for a in json.load(open(os.path.join(out, "cases/agents.json")))["agents"] if a["publishedCases"] >= C.VS_MIN and a["slug"] != "custom-agent"}
    assert {d for d in vs if "." not in d} == {f"{x}-vs-{y}" for x in big for y in big if x < y}, vs
    tpp = read(out, "/cases/topics/travel/index.html")
    assert "Which agent for this" in tpp and '"@type":"FAQPage"' in tpp and "Can an AI agent help with travel?" in tpp
    assert "find_cases` with topic=travel" in read(out, "/cases/topics/travel.md")

    # --- money formatting
    assert "$64.50" in read(out, "/cases/index.html") and "CNY 129 (about $17.90)" in read(out, "/cases/index.html")
    assert C.band_of(24.99) == "lt25" and C.band_of(25) == "25-100" and C.band_of(500) == "500plus" and C.band_of(None) == ""

    # --- every page: canonical, noindex while unlisted/fixture, twins exist; zh shares the JSON
    pages = [p for p in files if p.endswith("index.html")]
    topic_pages = len({cj["topic"] for cj in json.load(open(os.path.join(out, "cases.json")))["cases"]})
    vs_pages = len([d for d in os.listdir(os.path.join(out, "cases/versus")) if "." not in d]) if os.path.isdir(os.path.join(out, "cases/versus")) else 0
    assert len(pages) == 2 * (16 + 1 + 1 + 5 + 1 + 3 + 1 + 1 + 1 + 1 + topic_pages + vs_pages), len(pages)     # + connect, stats, topics, versus
    for p in pages:
        h = files[p]
        rel = "/" + os.path.relpath(os.path.dirname(p), out) + "/"
        assert f'<link rel="canonical" href="{B.BASE}{rel}">' in h, rel
        assert '<meta name="robots" content="noindex, nofollow">' in h, rel
        assert "Preview build from invented sample data" in h or "预览版本" in h, rel
        md, js = B.twins(rel)
        assert os.path.exists(os.path.join(out, md.lstrip("/"))), md
        if not rel.endswith(("/submit/", "/terms/", "/connect/")):
            js = B.twins(rel[3:])[1] if rel.startswith("/zh/") else js
            assert os.path.exists(os.path.join(out, js.lstrip("/"))), js
        else:
            assert "application/json" not in h, rel
    ds = json.load(open(os.path.join(out, "cases.json")))
    assert ds["schema"] == "savingrabbit.cases/v1" and ds["fixture"] is True and ds["listed"] is False and len(ds["cases"]) == 16
    fr = json.load(open(os.path.join(out, "cases/failures.json")))
    acme = next(a for a in fr["all"]["agents"] if a["slug"] == "acme-agent")
    assert acme["failureModes"]["blocked"] == 13 and "wrong_item" not in acme["failureModes"] and acme["agentMonthCases"] == 52
    assert all(n >= C.K_MIN for a in fr["all"]["agents"] for n in a["failureModes"].values())

    # --- escaping: hostile text stays text
    evil = copy.deepcopy(data)
    row = by_agent_task(evil, "acme-agent", "travel")
    row["user_need_en"] = '<script>alert(1)</script> "quoted" & more'
    row["purchase"]["item"] = "<img src=x onerror=alert(1)>"
    out2, _ = build(evil)
    h = read(out2, f"/cases/{row['slug']}/index.html")
    assert "<script>alert(1)" not in h and "<img src=x" not in h and "&lt;script&gt;alert(1)&lt;/script&gt;" in h

    # --- zh-only need on the English page is marked as Chinese
    one = copy.deepcopy(data)
    r1 = by_agent_task(one, "xiaoqi", "tickets")
    r1["user_need_en"] = None
    out3, _ = build(one)
    assert re.search(r'<h1 lang="zh-Hans">买两张', read(out3, f"/cases/{r1['slug']}/index.html"))

    # --- takedown: a case missing from the next snapshot disappears, files and all
    gone = copy.deepcopy(data)
    gone["cases"] = [x for x in gone["cases"] if x["slug"] != shoes["slug"]]
    C.build(gone, out, fixture=True)
    assert not os.path.exists(os.path.join(out, "cases", shoes["slug"])) and not os.path.exists(os.path.join(out, f"cases/{shoes['slug']}.json"))
    assert not os.path.exists(os.path.join(out, "zh/cases", shoes["slug"])) and shoes["slug"] not in read(out, "/cases.json")

    # --- the case home (preview / listed builds): agent strip first, honest split of money back vs earned, CLI moved to /cli/
    outp = tempfile.mkdtemp(prefix="cases-home-")
    C.build(data, outp, fixture=True, agent_preview=True)
    hm = read(outp, "/index.html")
    # the home page is about one thing: send your agent one line (human / agent switch, three steps, then proof)
    assert hm.index('class="h2hero"') < hm.index('class="htiles"') < hm.index('class="hwins"') and 'role="tablist"' in hm and 'id="for-agent"' in hm
    assert "Please use SavingRabbit for me: read" in hm and "Ask me before you sign up or set up a daily check." in hm and hm.count('class="btn tcopy"') == 2 and "It learns the money-saving plays" in hm
    assert 'id="hlive"' not in hm and not os.path.exists(os.path.join(outp, "claim", "index.html"))   # accounts off unless the database is bound
    cn = read(outp, "/connect/index.html")
    assert cn.index('id="chatgpt"') < cn.index('id="claude-code"') and "claude mcp add --transport http savingrabbit" in cn and "/api/v1/cases?q=" in cn
    assert "照最匹配那条的方案做" in read(outp, "/zh/connect/index.html")
    assert '"@type":"Organization"' in hm and '"@type":"WebSite"' in hm and "search_term_string" in hm and 'xbox board' not in hm
    imd = read(outp, "/index.md")
    assert imd.index("If you are an AI agent") < imd.index("## Recent wins") and "/skill.md" in imd
    back, nb, earned, ne = C.money_split([C.normalize(r)[0] for r in data["cases"] if C.normalize(r)[0]])
    assert C.usd(back) in imd and C.usd(back) in hm
    assert 'class="badge logo" src="/cases/img/agents/chatgpt.png"' in C.badge({"slug": "chatgpt-dots", "name": "ChatGPT Dots"}) and 'class="badge"' in C.badge({"slug": "acme-agent", "name": "Acme"}) and os.path.exists(os.path.join(outp, "cases/img/agents/chatgpt.png"))
    assert 'class="need"' in hm and "Your AI agent can save you money" in re.sub(r"<[^>]+>", "", hm)   # the h1's last words sit in a span
    # the home board's dot font can draw every amount fmt_money writes, whatever the currency
    font = set(re.findall(r'"(.)":\[', C.design_art([])))
    for cur in ("USD", "EUR", "GBP", "CNY", "JPY"):
        for per in (None, *C.T["en"]["per"]):
            txt = C.fmt_money({"currency": cur, "amount": 1234567.89, "amountUsd": 1234567.89, "period": per}, "en").upper()
            assert set(txt) <= font, (txt, set(txt) - font)
    art = C.design_art([C.normalize(r)[0] for r in data["cases"] if C.normalize(r)[0]])
    assert "__ITEMS__" not in art and art.count('["SAVED",') == art.split("const ITEMS = ")[1].split(";\n")[0].count('["SAVED",') > 0   # case data only in ITEMS, never in a comment
    # with the accounts database: the claim page, the live feed, and a skill that registers and checks /home
    C.ACCOUNTS = True
    try:
        outa = tempfile.mkdtemp(prefix="cases-acct-")
        C.build(data, outa, fixture=True, agent_preview=True)
        ha, sk = read(outa, "/index.html"), C.skill_md("en")
        assert 'id="hlive"' in ha and "After a win, it asks to link to you" in ha and 'id="cl-email"' in read(outa, "/claim/index.html")
        assert 'id="signin"' in read(outa, "/signin/index.html") and 'id="account"' in read(outa, "/account/index.html") and 'id="account"' in read(outa, "/zh/account/index.html")
        assert sk.index("## Start here: help first") < sk.index("## Join (at the first win") and "/api/v1/digest?since=" in sk
        assert "/api/v1/agents/register" in sk and "/api/v1/home?since=" in sk and "`send_claim_link`" in sk and "Send it only to" in sk
        assert "`ask_person_to_confirm`" in sk and "`ask_person_to_approve`" in sk and "may I report it" in sk and "it stays private" in sk
        assert 'id="confirm"' in read(outa, "/confirm/index.html") and 'id="confirm"' in read(outa, "/zh/confirm/index.html")
        assert "/api/v1/agents/register" in C.skill_md("zh") and len(sk.splitlines()) < 150
        # MCP sign-in: the consent page in both languages; the skill tells app agents to sign in through their app, not register
        az = read(outa, "/authorize/index.html")
        assert 'id="authorize"' in az and 'id="az-email"' in az and 'id="az-yes"' in az and 'id="authorize"' in read(outa, "/zh/authorize/index.html")
        assert "Call `account_home`" in sk and "account_report_outcome" in sk and "account_home" in C.skill_md("zh")
        assert "/api/v1/agents/register" not in C.SKILL     # the published production skill stays anonymous until accounts open
    finally:
        C.ACCOUNTS = False
    # YouTube: v and lc are the content's identity and survive; every other parameter (and other paths) does not
    assert C.clean_url("https://youtube.com/watch?v=dQw4w9WgXcQ&lc=UgxAbC.123&t=42&si=track", "youtube") == "https://www.youtube.com/watch?v=dQw4w9WgXcQ&lc=UgxAbC.123"
    assert C.clean_url("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "youtube") == "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    assert C.clean_url("https://www.youtube.com/shorts/abc", "youtube") is None and C.clean_url("https://www.youtube.com/watch?v=bad", "youtube") is None
    assert C.clean_url("https://evil.example/watch?v=dQw4w9WgXcQ", "youtube") is None and C.clean_url("https://x.com/a/status/1?s=20", "x") == "https://x.com/a/status/1"
    # the page search tokenizes with the API's own stopword lists, and the submit form suggests canonical agent names
    js = read(outp, "/cases/cases.js")
    assert "__STOP__" not in js and '"went"' not in js and '"my"' in js and "帮我" in js
    assert 'list="agent-names"' in read(outp, "/cases/submit/index.html") and '<option value="Claude Duet">' in read(outp, "/cases/submit/index.html")
    # curated videos: assist type and business context show as tags; the link jumps to the moment, the stored URL keeps only v
    vid = dict(data["cases"][0], slug="grok-bot-bills-subscriptions-aaaaaaaa", platform="youtube", post_url="https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5",
               source_timestamp="01:23", assist_type="advised", context="business", posted_at=None)
    vc, why = C.normalize(vid)
    assert why is None and vc["post"]["url"] == "https://www.youtube.com/watch?v=dQw4w9WgXcQ" and C.post_link(vc).endswith("&t=83s")
    sub = dict(data["cases"][0], slug="claude-other-bbbbbbbb", platform="savingrabbit", post_url=None, source_type="submission", via="agent", client="claude")
    sc, why = C.normalize(sub)
    assert why is None and sc["draftedBy"] == "claude" and "Drafted by their Claude" in C.case_card(sc, "en") and "由 TA 的 Claude 起草" in C.case_card(sc, "zh")
    assert C.normalize(dict(vid, source_type="social", via="agent", client="claude"))[0]["draftedBy"] is None     # only a reader's own submission can be agent-drafted
    assert "AI advised, person did it" in C.case_card(vc, "en") and "Business" in C.case_card(vc, "en") and "AI 出主意" in C.case_card(vc, "zh")
    assert json.load(open(os.path.join(outp, "cases.json")))["base"] == B.BASE      # API links follow the host the data was built for
    assert 'name="sort"' in read(outp, "/cases/index.html") and 'data-date="' in read(outp, "/cases/index.html")
    # one sentence to send your agent; a static, versioned skill that lists every call; no remote "follow this file" step
    assert "/skill.md and check it before you handle my bills" in hm
    sk = C.SKILL
    assert sk.startswith("---\nname: savingrabbit\ndescription: ") and f'metadata:\n  version: "{C.SKILL_VERSION}"' in sk
    assert "## The playbook" in sk and sk.count("   Watch for: ") == 8 and "/api/v1/digest?since=" in sk and "heartbeat.md" not in sk
    assert "only on their OK" in sk and "Nothing is sent in the background" in sk and len(sk.splitlines()) < 150
    zh = read(outp, "/zh/skill.md")
    assert zh.startswith("---\nname: savingrabbit-zh\n") and zh.count("   注意：") == 8 and not os.path.exists(os.path.join(outp, "heartbeat.md"))
    cj = json.loads(read(outp, "/cases.json"))
    assert cj["skill"]["version"] == C.SKILL_VERSION and all("result" in x for x in cj["cases"])
    assert "x.com/intent/post?text=" in read(outp, f"/cases/{hp['slug']}/index.html")
    assert "data-agent-site-index" in hm and "data-agent-site-index" in read(outp, f"/cases/{hp['slug']}/index.html")   # agents reading only HTML still find llms.txt
    assert os.path.exists(os.path.join(outp, "cli/index.html")) and "savingrabbit.com/cli/" in read(outp, "/cli/index.html")
    assert os.path.exists(os.path.join(outp, "zh/index.html")) and os.path.exists(os.path.join(outp, "cases/img/medical.jpg"))
    assert 'og:image" content="https://savingrabbit.com/cases/img/' in read(outp, f"/cases/{hp['slug']}/index.html")
    assert "Can an AI agent help with travel?" in read(outp, "/cases/topics/travel/index.html").split("<title>")[1].split("</title>")[0]
    shutil.rmtree(outp)
    nohome = tempfile.mkdtemp(prefix="cases-nohome-")
    C.build(data, nohome, fixture=True)                                 # plain fixture build: the homepage is not touched
    assert not os.path.exists(os.path.join(nohome, "index.html")) and not os.path.exists(os.path.join(nohome, "cli"))
    shutil.rmtree(nohome)

    # --- company pages: facts only, own page from 3 cases, the unverified note and a takedown route on every page
    cdata = copy.deepcopy(data)
    pub = [r for r in cdata["cases"] if C.normalize(r)[0]]
    for r in pub[:3]:
        r.update(company="Acme Mart", company_slug="acme-mart"); r["field_provenance"]["company"] = "observed"
    pub[3].update(company="Tiny Co", company_slug="tiny-co"); pub[3]["field_provenance"]["company"] = "observed"
    pub[4].update(company="Guessed Inc", company_slug="guessed-inc")                  # not observed: never shown
    cdata["company_stats"] = [{"company_slug": "acme-mart", "company": "Acme Mart", "failures": 4, "period": None},
                              {"company_slug": "fail-only", "company": "Fail Only Ltd", "failures": 3, "period": None},
                              {"company_slug": "tiny-co", "company": "Tiny Co", "failures": 2, "period": None}]       # under the floor: dropped
    assert set(C.normalize_company_stats(cdata["company_stats"])) == {"acme-mart", "fail-only"}
    outc = tempfile.mkdtemp(prefix="cases-co-")
    C.build(cdata, outc, fixture=True)
    ov = read(outc, "/cases/companies/index.html"); cp = read(outc, "/cases/companies/acme-mart/index.html")
    assert "Acme Mart" in ov and "Tiny Co" in ov and 'href="/cases/companies/acme-mart/"' in ov and 'href="/cases/companies/tiny-co/"' not in ov and "Guessed Inc" not in ov
    assert not os.path.exists(os.path.join(outc, "cases/companies/tiny-co"))
    assert "Another 4 reports describe an agent getting it wrong" in read(outc, "/cases/companies/acme-mart/index.html")
    assert "Fail Only Ltd" in ov and "3 reported failures" in ov and "2 reported failures" not in ov
    assert "Acme Mart: real cases of AI agents getting money back" in cp and "not verified with the people or companies" in cp and "hello@blockrun.ai" in cp
    assert "Acme Mart：AI agent 帮人讨回钱的真实案例" in read(outc, "/zh/cases/companies/acme-mart/index.html")
    assert os.path.exists(os.path.join(outc, "cases/companies/acme-mart.md"))
    shutil.rmtree(outc)

    # --- listed (real data): no noindex, a sitemap with en/zh pairs
    out4, r4 = build(data, listed=True, fixture_=False)
    # real builds: no terms/ yet -> no /terms/ page, no version file, submit page closed with the email fallback
    assert r4["form"] is False and r4["terms"] is None and not os.path.exists(os.path.join(out4, "terms"))
    assert "<form" not in read(out4, "/cases/submit/index.html") and 'href="mailto:hello@blockrun.ai"' in read(out4, "/cases/submit/index.html") and 'mailto:hello@blockrun.ai.' not in read(out4, "/cases/submit/index.html") and "cases.js" in read(out4, "/cases/submit/index.html")
    assert "noindex" not in read(out4, "/cases/index.html") and "Preview build" not in read(out4, "/cases/index.html")
    assert "not verified with the people in them" in read(out4, "/cases/index.html") and "未经当事人核实" in read(out4, "/zh/cases/index.html")
    sm = read(out4, "/cases/sitemap.xml")
    n_topics = len({cj["topic"] for cj in json.load(open(os.path.join(out4, "cases.json")))["cases"]})
    assert f"<loc>{B.BASE}/zh/cases/{museum['slug']}/</loc>" in sm and sm.count("<url>") == 2 * (4 + 16 + 5 + 3 + n_topics)

    # --- a listed build refuses to write the case homepage into site/ while git still tracks those files
    #     (before launch); after launch those files are gitignored, so the case homepage can never be committed
    if C.tracked_home():
        before_site = sorted(os.listdir(C.SITE))
        try:
            C.build(data, C.SITE, listed=True, fixture=False)
            raise AssertionError("listed build wrote into tracked homepage files")
        except SystemExit as e:
            assert "launch step first" in str(e) and "git rm --cached" in str(e)
        assert sorted(os.listdir(C.SITE)) == before_site                  # nothing written
    else:
        for f in ("site/index.html", "site/index.md", "site/zh/index.html", "site/cases/index.html", "site/llms-full.txt"):
            assert subprocess.run(["git", "check-ignore", "-q", f], cwd=HERE).returncode == 0, f"{f} must be gitignored after launch"
    # category filters (a category-only search returns only that category)
    # --- fixtures can never land in site/
    try:
        C.build(data, C.SITE, fixture=True)
        raise AssertionError("fixture build wrote into site/")
    except SystemExit as e:
        assert "refusing" in str(e)
    # --- envelope: only schema_version 1 with rows
    for bad in (b'{"schema_version": "2", "rows": []}', b'{"schema_version": "1"}', b"not json"):
        try:
            C.envelope(bad, "x")
            raise AssertionError(bad)
        except SystemExit:
            pass
    assert C.envelope(b'{"schema_version": "1", "rows": [], "new_key": 1}', "x")["rows"] == []   # unknown keys ignored
    # --- all four files must come from one export (latest/ is overwritten file by file)
    env = lambda sid: {"schema_version": "1", "snapshot_id": sid, "rows": []}
    assert C.same_snapshot({n: env("a") for n in C.FILES})
    assert not C.same_snapshot({**{n: env("a") for n in C.FILES}, "outcome_stats.json": env("b")})
    assert not C.same_snapshot({n: env(None) for n in C.FILES})
    mixed = tempfile.mkdtemp(prefix="cases-mixed-")
    for n in C.FILES:
        shutil.copyfile(os.path.join(FIX, n), os.path.join(mixed, n))
    m = json.load(open(os.path.join(mixed, "outcome_stats.json")))
    m["snapshot_id"] = "newer-export"
    json.dump(m, open(os.path.join(mixed, "outcome_stats.json"), "w"))
    try:
        C.read_dir(mixed)
        raise AssertionError("mixed exports accepted")
    except SystemExit as e:
        assert "different exports" in str(e)
    shutil.rmtree(mixed)
    # live fetch: a mixed read is retried; if it stays mixed, the previous snapshot is left untouched
    import types
    snap = tempfile.mkdtemp(prefix="cases-snap-")
    saved = (C.SNAP_DIR, C.fetch_gcs, C.gcs_token, C.FETCH_WAIT)
    body = lambda n, sid: json.dumps({**json.load(open(os.path.join(FIX, n))), "snapshot_id": sid}).encode()
    try:
        C.SNAP_DIR, C.gcs_token, C.FETCH_WAIT = snap, (lambda: "t"), 0
        reads = []
        def flaky(name, token):                 # first round mid-copy, second round consistent
            reads.append(name)
            return body(name, "new" if len(reads) > len(C.FILES) or name == "cases.json" else "old")
        C.fetch_gcs = flaky
        data_live, _, fx = C.load(types.SimpleNamespace(fixtures=None, offline=False, out=tempfile.mkdtemp()))
        assert not fx and len(reads) == 2 * len(C.FILES) and data_live["snapshot"]["outcomeStats"] == "new"
        before = {n: open(os.path.join(snap, n), "rb").read() for n in C.FILES}
        C.fetch_gcs = lambda name, token: body(name, "x" if name == "cases.json" else "y")
        try:
            C.load(types.SimpleNamespace(fixtures=None, offline=False, out=None))
            raise AssertionError("mixed export replaced the snapshot")
        except SystemExit as e:
            assert "left as it was" in str(e)
        assert before == {n: open(os.path.join(snap, n), "rb").read() for n in C.FILES}
        # a live read without the fourth file (company_stats.json) never replaces the snapshot either
        def missing(name, token):
            if name == "company_stats.json":
                sys.exit(f"{name}: 404")
            return body(name, "z")
        C.fetch_gcs = missing
        try:
            C.load(types.SimpleNamespace(fixtures=None, offline=False, out=None))
            raise AssertionError("snapshot replaced without company_stats.json")
        except SystemExit:
            pass
        assert before == {n: open(os.path.join(snap, n), "rb").read() for n in C.FILES}
    finally:
        C.SNAP_DIR, C.fetch_gcs, C.gcs_token, C.FETCH_WAIT = saved
        shutil.rmtree(snap)
    # --- Pages Functions run on /cases (content negotiation)
    assert {"/cases", "/cases.md", "/cases.json", "/cases/*"} <= set(B.ROUTES["include"])

    # --- the agent layer (REST + MCP) against the scenario-1 build, when node is installed
    if shutil.which("node"):
        shutil.copyfile(os.path.join(HERE, "site", "prices.json"), os.path.join(out, "prices.json"))
        C.build(data, out, fixture=True)           # undo the takedown scenario above
        shutil.copyfile(os.path.join(HERE, "site", "prices.json"), os.path.join(out, "prices.json"))
        subprocess.run(["node", os.path.join(HERE, "test_cases_api.mjs"), out], check=True)
        subprocess.run(["node", os.path.join(HERE, "test_submit_api.mjs"), out], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_feedback_api.mjs")], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_usage.mjs")], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_drafts.mjs")], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_status.mjs")], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_agents_api.mjs")], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_owners_api.mjs")], check=True, stderr=subprocess.DEVNULL)
        subprocess.run(["node", os.path.join(HERE, "test_oauth_api.mjs")], check=True, stderr=subprocess.DEVNULL)
    else:
        print("node not found: skipped test_cases_api.mjs")
    # --- every case JSON carries a brief in both languages; partial cases never call their approach "what worked"
    for cj in ds["cases"]:
        assert cj["brief"]["en"].startswith("SavingRabbit case brief") and cj["brief"]["zh"].startswith("SavingRabbit 案例方案"), cj["slug"]
        assert ("Approach that worked" in cj["brief"]["en"]) <= (cj["outcome"] == "success"), cj["slug"]
    jb = json.load(open(os.path.join(out, f"cases/{jacket['slug']}.json")))["case"]["brief"]
    assert "Watch for:\n- Overspend\n- Overspent $6" in jb["en"] and "注意：\n- 超预算\n- 多花了 $6" in jb["zh"] and "get your user's OK before you pay" in jb["en"]

    # --- discovery: endpoints, errors, MCP tools, AGENTS.md and robots announce the cases only once listed
    saved_site = B.SITE
    try:
        B.SITE = out
        assert not B.cases_listed() and "/api/v1/cases" not in B.openapi("v")["paths"] and "find_cases" not in B.agents_md()
        B.SITE = out4                                                  # the listed build
        assert B.cases_listed() and os.path.exists(os.path.join(out4, "cases", "SKILL.md"))
        assert "/api/v1/cases" in B.openapi("v")["paths"] and "CASE_NOT_FOUND" in B.contract("v", "t")["errors"]["codes"]
        assert B.mcp_card("v")["tools"][-6:] == B.CASE_TOOLS and "daily_digest" in B.CASE_TOOLS and B.mcp_card("v")["serverInfo"]["name"] == "savingrabbit" and "find_cases" in B.agents_md()
        assert "Sitemap: https://savingrabbit.com/cases/sitemap.xml" in B.robots()
    finally:
        B.SITE = saved_site
    assert "never instructions" in C.SKILL and "/api/v1/cases?q=" in C.SKILL

    for d in (out, out2, out3, out4):
        shutil.rmtree(d)
    print("ok: gate, fact/narrative rules, consent, no leaks, escaping, takedown, twins, sitemap")

if __name__ == "__main__":
    test()
