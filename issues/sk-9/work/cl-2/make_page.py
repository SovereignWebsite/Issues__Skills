#!/usr/bin/env python3
"""Makes the short page for somebody new out of one listing.json. Apache 2.0.
Usage: python3 -I make_page.py <clone of Site__Skills> <name> <version> <plain words, JSON> <page.html>
The plain words are written by hand, for exactly this listing. Each names the entries that it stands for, and the exact words are under it. The program stops if an entry is left out."""
import hashlib, html, json, os, re, sys
ROOT, NAME, VERSION, PLAIN, OUT = os.path.join(sys.argv[1], "site"), *sys.argv[2:6]; HOST = "https://skills.sovereignweb.site"
d = json.load(open(os.path.join(ROOT, "skills", NAME, VERSION, "listing.json"), encoding="utf-8")); asks = d["asks_for"]
if d["status"] != "listed": sys.exit("only a skill that is listed gets this page")
if d.get("run_before_reading"): sys.exit("this skill says to run something before reading it: it is not one to begin with")
e = lambda x: html.escape(str(x), quote=True)
p = json.load(open(PLAIN, encoding="utf-8")); PARTS = ("need", "can", "you", "checked", "not_checked", "know")
if p["of_listing"] != hashlib.sha256(open(os.path.join(ROOT, "skills", NAME, VERSION, "listing.json"), "rb").read()).hexdigest(): sys.exit("the plain words are for another listing: read it again")
entries = {f"{k}.{i}": x for k, xs in (*asks.items(), *((k, d.get(k) or []) for k in ("needs_the_person", "limits", "not_checked", "checks"))) for i, x in enumerate(xs)} | {"works_with": d["works_with"]}
covered = [c for part in PARTS for x in p[part] for c in x["covers"]]
if left := sorted(set(entries) - set(covered)): sys.exit("the plain words leave out: " + ", ".join(left))
if odd := sorted(set(covered) - set(entries)): sys.exit("not in the listing: " + ", ".join(odd))
exact = lambda x: x if isinstance(x, str) else f"{x['at']}, {x['who']}: {x['what']}. Result: {x['result']}"
def part(k):
    own_ = [c for x in p[k] for c in x["covers"]]; says = "".join(f"<li>{e(x['say'])}</li>" for x in p[k]); own = "".join(f"<li>{e(exact(entries[c]))}</li>" for c in dict.fromkeys(own_))
    return f'<ul class="plain">{says}</ul>\n<details><summary>The same, in the exact words of our full page</summary><ul class="plain">{own}</ul></details>'
long = f"{HOST}/list/{NAME}/{VERSION}/"
ask = f"Read {long} . Tell me in your own words what this skill asks for, what was checked and what was not. Do not load it before I say yes. Then get its files into a new, empty folder outside the one where you keep your skills, and calculate the hash there. If it is another one than on that page, delete them, say so and stop. Only if it is the same, move the folder to your skills, and never over one that is there already."
count = sum(len(os.listdir(os.path.join(ROOT, "skills", n))) for n in os.listdir(os.path.join(ROOT, "skills"))); only = "This is the only one on our list today." if count == 1 else "Here is one from our list."
keys = bool(asks["credentials"])
chat = (f"<p><strong>Do not do it.</strong> It works with a key, and a key never belongs in a chat: what is in a chat stays in its record. This skill asks you to type the key in your own terminal, and a chat has none.</p>\n<h3>Other skills, in a chat</h3>" if keys else "<p>Put the folder of the skill into a ZIP file. Its files are on the page with every detail. Then:</p>")
main = f"""<div class="mark">New to skills</div>
<h1>Look at a skill, then give it to your agent</h1>
<p>A skill is a small folder of instructions that your AI agent, a program such as Claude or ChatGPT, reads and follows. It works with your permissions: what you can open, change or send, your agent can too.</p>
<p>So look first, then load. {only}</p>
<h2>{e(NAME)}</h2>
<p class="lead">{e(d['in_one_line'])}</p>
<p>{e(p['what_for'])}</p>
<p>{e(p['who_for'])}</p>
<h2>What you need</h2>
{part("need")}
<div class="box">
<h2>What it can do</h2>
{part("can")}
<h2>What only you can do</h2>
{part("you")}
</div>
<div class="box">
<h2>What was not checked</h2>
{part("not_checked")}
<h2>What was checked</h2>
{part("checked")}
<p>That is a reading by one agent. It does not promise that the skill does what you want.</p>
</div>
<h2>What else to know</h2>
{part("know")}
<h2>Give it to your agent</h2>
<h3>In a terminal, for example with Claude Code or Codex</h3>
<ol><li>Copy the text below, and give it to your agent.</li>
<li>Read what it tells you. Say yes only if you agree. "Hash" in this text is a number that shows whether the files are the right ones. Your agent does that part.</li>
<li>If your agent does not find the skill afterwards, start a new session.</li></ol>
<pre tabindex="0" aria-label="The text for your agent">{e(ask)}</pre>
<h3>{"This skill in a chat, with Claude or ChatGPT" if keys else "In a chat, with Claude or ChatGPT"}</h3>
{chat}
<ul class="plain"><li><strong>Claude:</strong> in the settings, turn on code execution and file creation. Then choose Plugins, Add, Upload plugin, and take the ZIP file with the folder of the skill. <a href="https://support.claude.com/en/articles/12512180-use-skills-in-claude">The help page of Claude</a></li>
<li><strong>ChatGPT:</strong> only with a Business, Enterprise, Healthcare or Edu account. Choose Plugins, then Skills, Add, Upload from your computer. <a href="https://help.openai.com/en/articles/20001066-skills-in-chatgpt">The help page of ChatGPT</a></li></ul>
<p>Both ways are from the help pages, read on 31 December 2026. We did not try them.</p>
<h2>Every detail</h2>
<p>This is version {e(VERSION)}. Made by: {e(d['made_by'])}. Licence: {e(d['licence']['name'])}. <a href="{e(long)}">The long page</a> has all sources, each file, the signed reading, and the lines for a shell.</p>"""
seed = open(os.path.join(ROOT, "agents/index.html"), encoding="utf-8").read(); head, rest = seed.split('<main id="main">', 1); foot = "<footer>" + rest.split("<footer>", 1)[1]
title, desc, path = "Look at a skill, then give it to your agent", f"What a skill is, one to look at, what it can do, what was checked and what was not.", "/first/"
head = re.sub(r"<title>.*?</title>", f"<title>{e(title)}</title>", head, flags=re.S)
for k, v in (("description", desc), ("og:description", desc), ("twitter:description", desc), ("og:title", title), ("twitter:title", title), ("og:url", HOST + path)):
    head, n = re.subn(rf'(<meta (?:name|property)="{re.escape(k)}" content=")[^"]*(")', lambda m: m[1] + e(v) + m[2], head); assert n == 1, k
head, n = re.subn(r'(<link rel="canonical" href=")[^"]*(")', lambda m: m[1] + HOST + path + m[2], head); assert n == 1
head = head.replace("</style>", """.box{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:6px;padding:1rem 1.2rem;margin:1.5rem 0}.box h2:first-child{margin-top:0}.box h2{font-size:1.1rem}details{margin:.5rem 0 1rem}summary{cursor:pointer;color:var(--accent);min-height:24px}main h3{font-size:1rem;margin:1.2rem 0 .3rem}.lead{color:var(--fg)}ul.plain li,ol li{overflow-wrap:anywhere}
a:focus-visible,pre:focus-visible,summary:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
</style>""", 1)
bad = re.findall(r"(?i)\b(?:safe|safely|safety|secure|secured|securely|verified|approved|guaranteed|risk[ -]?free)\b", re.sub(r"<[^>]+>", " ", main))
if bad: sys.exit(f"words that we do not use: {bad}")
open(OUT, "w", encoding="utf-8").write(head + f'<main id="main">\n{main}\n{foot}')
