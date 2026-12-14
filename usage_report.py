#!/usr/bin/env python3
"""Who uses savingrabbit.com: people and agents, from the Analytics Engine dataset lib/usage.mjs writes.

    CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... python3 usage_report.py [--days 7]

The token needs Account > Account Analytics > Read. Prints Markdown: requests by kind and client, MCP tools, the agent
files agents read, and the most requested case pages. Counts only; the dataset holds no IP and no query strings.
"""
import argparse, json, os, sys, urllib.request

DATASET = "savingrabbit_usage"


def sql(account, token, q):
    req = urllib.request.Request(f"https://api.cloudflare.com/client/v4/accounts/{account}/analytics_engine/sql",
                                 data=q.encode(), headers={"Authorization": f"Bearer {token}"}, method="POST")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r).get("data", [])


def table(rows, cols):
    if not rows:
        return "_none_\n"
    out = ["| " + " | ".join(cols) + " |", "|" + "---|" * len(cols)]
    out += ["| " + " | ".join(str(r.get(c, "")) for c in cols) + " |" for r in rows]
    return "\n".join(out) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--days", type=int, default=7)
    args = ap.parse_args()
    account, token = os.environ.get("CLOUDFLARE_ACCOUNT_ID"), os.environ.get("CLOUDFLARE_API_TOKEN")
    if not (account and token):
        sys.exit("set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (Account Analytics: Read)")
    since = f"timestamp > NOW() - INTERVAL '{int(args.days)}' DAY"
    q = lambda select, group, order="n DESC", limit=30: sql(account, token,
        f"SELECT {select}, SUM(_sample_interval * double1) AS n FROM {DATASET} WHERE {since} GROUP BY {group} ORDER BY {order} LIMIT {limit}")
    print(f"# savingrabbit.com usage, last {args.days} days\n")
    print("## By kind\n"); print(table(q("blob1 AS kind", "kind"), ["kind", "n"]))
    print("## Agents and clients (everything except plain browsers)\n")
    print(table(sql(account, token, f"SELECT blob2 AS client, blob1 AS kind, SUM(_sample_interval * double1) AS n FROM {DATASET} "
                                    f"WHERE {since} AND blob2 != 'browser' GROUP BY client, kind ORDER BY n DESC LIMIT 40"), ["client", "kind", "n"]))
    print("## MCP calls\n")
    print(table(sql(account, token, f"SELECT blob4 AS tool, blob2 AS client, SUM(_sample_interval * double1) AS n FROM {DATASET} "
                                    f"WHERE {since} AND blob1 = 'mcp' GROUP BY tool, client ORDER BY n DESC LIMIT 40"), ["tool", "client", "n"]))
    print("## Agent files read\n")
    print(table(sql(account, token, f"SELECT blob3 AS path, SUM(_sample_interval * double1) AS n FROM {DATASET} "
                                    f"WHERE {since} AND blob1 = 'agent-file' GROUP BY path ORDER BY n DESC LIMIT 20"), ["path", "n"]))
    print("## Most requested case pages (all clients)\n")
    print(table(sql(account, token, f"SELECT blob3 AS path, SUM(_sample_interval * double1) AS n FROM {DATASET} "
                                    f"WHERE {since} AND blob3 LIKE '%/cases/%' GROUP BY path ORDER BY n DESC LIMIT 20"), ["path", "n"]))


if __name__ == "__main__":
    main()
