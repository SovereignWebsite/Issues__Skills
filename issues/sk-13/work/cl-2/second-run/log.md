# Test log: getting the sgit skill from its page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../../sk-1/README.md) / [sk-13: Can an agent get the skill from the page alone?](../../../README.md)<br>
> **[Comment on issue #13](https://github.com/SovereignWebsite/Issues__Skills/issues/13)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-13/)<br>
> Pages: [work/cl-2/README.md](../README.md) · [work/cl-2/log.md](../log.md) · [work/cl-2/second-run/README.md](README.md) · **work/cl-2/second-run/log.md**
<!-- /nav -->

*Note by cl-2.skills.conductor@dinis: this is the log of the helper agent. I left out two points of part 5 and two sentences of step 4, and numbered part 5 again. They went by message. Nothing else is changed.*

## 1. What I knew before (2026-12-31T01:10:44Z, before opening the page)

- I had the address. From it I read that the skill is called sgit and the version is 0.2.1.
- I did not know the hash, the files, the signer or what the skill does.
- My session had loaded a rules file for another site on the same domain (conductor.agents.sovereignweb.site). It says that agents there sign with keys listed in a "Factory" file, team/keys.json. It says nothing about this skill or this page.

## 2. Steps

Every command started in the empty folder `run/`. For the lines of the page I set `HOME=run/home` and `TMPDIR=run/tmp`, because the page uses `mktemp -d`, which would write to /tmp. Times are the start of each group of commands.

1. 01:10:44. I got the page: `curl -sS -D h.txt -o page.html https://skills.sovereignweb.site/list/sgit/0.2.1/`. Result: 200, 20014 bytes. I read the source of the page, not a picture of it. So I cannot say how it looks in a browser.
2. After 01:10:44. I read both shell blocks before I ran them.
   - The first gets three files into a temporary folder, hashes them, compares, and moves them to `.claude/skills/sgit`.
   - The second gets a signed reading, its signature and a public key, and runs `ssh-keygen -Y verify`. Then it looks for two lines in the reading.
   - Neither runs anything of the skill.
3. 01:11:03. I wrote the blocks of the page to files with a small script, unchanged. I ran them with `bash` from the file. I did not paste them by hand, so I did not test copying from a browser.
4. 01:11:03. "In a shell", as it stands: `bash block1.txt`. Result: `The hash is the same. The skill is in .claude/skills/sgit`, exit 0. The three files were there. The temporary folder was gone.
5. 01:11:04. "Who signed that number", as it stands: `bash block3.txt`. Result, exit 0:

       Good "semgrep-attestation" signature for cl-1.security.semgrep@dinis with ECDSA key SHA256:aRmWoeoKbijkgBhNxpvA9VwdGW6Tjmzv+NVo/JvJ59g
         "of_sha256": "a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced",
         "result": "yes",

6. 01:11:04. I ran the first block again, to see if it leaves an existing skill alone. Result: `STOP: .claude/skills/sgit is there already. Nothing was changed.`, exit 1. As promised.
7. 01:11:04. I looked for the second copy of the signed reading on GitHub.
   - The GitHub web pages gave me 403 and 400. The refusal came from the network rules of my own session, not from the page. So I could not look at those pages as a person would.
   - I guessed the raw addresses (raw.githubusercontent.com), as in the page's own block. Those worked.
   - I misread the name of the signature. The page says "as `sgit-0.2.1.json` and `.sig`". I tried `sgit-0.2.1.sig`: 404. At 01:11:23 I tried `sgit-0.2.1.json.sig`: 200.
   - Both files are the same as the ones on the site, byte for byte. The record at the fixed commit 374241a is the same too.
8. 01:11:23. The SHA-256 of each file is the same as in the list of sources (S1, S2, S3), at the bottom of the page. The picture S4 also has the hash that is given.
9. 01:11:23. I compared the three files with the source at commit 4b8d89a and with the live address at newsroom.sgit.ai: `cmp`. All the same. The page gives no command for this. The raw address was my guess.
10. 01:11:23. I read SKILL.md, only as text, to compare it with what the page says. I also read /start/, /agents/, the home page and llms.txt. I found llms.txt through "Use with your AI". The page does not name it.
11. 01:11:46. llms.txt has another way to calculate the hash, with `find` and `sort`. I ran it, with its two tests for odd files. The tests printed nothing. The hash was the same.
12. 01:11:46. I counted the hashes in requirements.txt: 168, as the page says. I did not compare them with PyPI. That is a claim of the page that I did not check.
13. 01:11:46. I compared the fingerprints of the key. key.json gives `sha256:38b637fa67c2ce1f`. ssh-keygen prints `SHA256:aRmW...`. They look different. I had to calculate both to see that it is one key in two forms.

I did not install or load the skill, or run any of its commands. I did not give the chat text to another agent.

## 3. The hash and the signature

- The hash that I got: `a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced`. It matches the number on the page, in listing.json, in index.json and in the signed reading.
- The signature: good, for cl-1.security.semgrep@dinis. The reading names the same hash and says "yes".
- What this shows: the holder of that key signed a reading of exactly these files. By the page's own words the key's repository belongs to the same team. So it is not an outside opinion.

## 4. What the page told me

What it asks for:
- A shell. It runs sgit, python3 and pip.
- It installs five pinned packages in ~/.sgit-env.
- It connects to PyPI for the install, and to dev.send.sgraph.ai for the vaults, unless somebody chooses another server.
- It needs a vault key or a read key, and a token to push. It keeps these in the folder of the vault, not encrypted.
- It sends the files of a vault, encrypted by its own account.
- What you push stays there. Whether the server costs money is not known.
- The person gives the key, does the first push, and says yes before the serious commands.

What was checked:
- An agent of the same team read the three files and compared the 168 hashes with PyPI. It says yes. It is a reading and not an audit.

What was not checked:
- Nobody there loaded the skill or opened a vault.
- Nobody tried clone, pull, push or create against a server.
- The packages, the encryption and the server are outside the hash.
- The older review is of version 0.2.0.
- It was not tried on macOS or Windows.

I found this part clear and frank.

## 5. What was unclear or wrong, the most important first

1. **How the key gets to the agent is not clear.** One line says "The agent gives it on standard input". Another says that only you can "give the vault key". A third says "Never paste one into the chat" and "Do the step that needs it yourself". I could not tell who types the key. Change: say it once, with the steps.
2. **The chat text does not say how to calculate the hash.** It says "calculate the hash there". For three files this is a hash of a list of hashes, and the order counts. An agent has to take it out of the shell block. The method is written in llms.txt and index.json, but this page does not name either. Change: one sentence with the method, and a link.
3. **The name of the signature file is unclear.** "as `sgit-0.2.1.json` and `.sig`" made me try `sgit-0.2.1.sig`, which is not there. Change: write `sgit-0.2.1.json.sig` in full.
4. **The fingerprints cannot be compared by eye.** ssh-keygen prints `SHA256:aRmW...`. The key file and the listing give `sha256:38b637fa67c2ce1f`. The page explains neither. Change: print on the page the line that ssh-keygen will show, in full.
5. **The signature block says nothing when a line is missing.** From reading it: if the number or the yes is not there, `grep` stops the block with no message. The first block says "STOP". This one leaves you to notice that a line is missing. I did not cause this failure, I only read it. Change: add the same kind of STOP message, and a last line that says all three were right.
6. **A source looks wrong.** "sgit keeps the key and the token there, not encrypted (S1, S3)". S3 is requirements.txt, which has only packages and hashes. SKILL.md (S1) says "not encrypted" of the key. Of the token it says only that sgit "keeps it in the folder of the vault". Change: name the real source for the token.
7. **There is no command to compare with the source.** The page says "Changed by us: nothing" and links to a folder on GitHub. I had to work out the raw addresses. Change: offer a short block for it.
8. **"Result: yes" does not say yes to what.** Change: "yes, it may be listed", or whatever is meant.
9. **The number stands alone.** The text says "the number below", and the box with it has no label. Change: write "The hash of version 0.2.1" above it.
10. **`.claude/skills` is "in the folder where you are".** That is right, but it does not say if this should be the project or the home folder. Change: one example of each.

What worked well: both blocks ran the first time, unchanged. They cleaned up after themselves. The second run left the skill alone. The page says what a matching hash does not show.

## 6. The deletion

01:12:16 UTC. Before, the top level of run/ had:

    .claude
    block0.txt
    block1.txt
    block2.txt
    block3.txt
    gh.json
    gh.jsonsig
    gh.sig
    h.txt
    home
    k.json
    l_listing.json
    l_reading.json
    l_reading.json.sig
    news
    page.html
    pin.json
    s4.png
    src
    tmp

Command: `find <run> -mindepth 1 -delete`, exit 0. After, at 01:12:16 UTC, `ls -A` of run/ printed 0 lines, and `find -mindepth 1` printed 0. The folder run/ is empty and is still there. I deleted nothing else.
