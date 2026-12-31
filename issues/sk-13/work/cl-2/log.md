# Test log: getting the skill "sgit" 0.2.1 from its page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-13: Can an agent get the skill from the page alone?](../../README.md)<br>
> **[Comment on issue #13](https://github.com/SovereignWebsite/Issues__Skills/issues/13)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-13/)<br>
> Pages: [work/cl-2/README.md](README.md) · **work/cl-2/log.md** · [work/cl-2/second-run/README.md](second-run/README.md) · [work/cl-2/second-run/log.md](second-run/log.md)
<!-- /nav -->

Address given: https://skills.sovereignweb.site/list/sgit/0.2.1/

## What I knew before

Written at 2026-12-30T19:11:42Z, before opening the page.

- "sgit": the project instructions in my context do not name it. The task text says the skill names a program, and hints at a vault, a key and a token. From the name I suppose a git-like command line tool, perhaps for encrypted vaults. I have not checked this.
- "skills.sovereignweb.site": I know nothing about this host. The project instructions in my context are for another site under the same domain (conductor.agents.sovereignweb.site). They speak of signed commits and published keys. They say nothing about a skills site.
- How its skills are hashed: nothing. I only know from the task that there is a hash on the page and that the page says how to calculate it.

## Steps (time, command, result)

Note on this part: I ran the commands in batches. The times come from `date -u` inside the batches. I wrote the entries below after the last batch, from the printed output, and not after each single command. All commands ran in run/. `H` is https://skills.sovereignweb.site.

1. 19:11:42Z. `curl -sS -D headers.txt -o page.html -w '%{http_code} %{size_download} %{url_effective}\n' H/list/sgit/0.2.1/`
   Result: 200, 16956 bytes. I read the whole HTML. It has the listing, a prompt for an agent, a shell recipe, the hash, and three file links.

2. 19:11:56Z to 19:11:57Z. I read the page's shell recipe first. It only makes a folder, downloads three files and hashes them. I ran it unchanged, inside `bash -c`, with run/ as the starting folder:
   ```
   d=.claude/skills/sgit     # the folder where your agent keeps its skills
   mkdir -p "$d" && cd "$d"
   for f in LICENSE SKILL.md requirements.txt; do
     curl -fsS --create-dirs -o "$f" "https://skills.sovereignweb.site/skills/sgit/0.2.1/files/sgit/$f" || break
   done
   sha256sum LICENSE SKILL.md requirements.txt | sha256sum
   ```
   Result: exit 0. It printed `a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced  -`. That is the number on the page.

3. 19:11:57Z. `ls -la; sha256sum *` in the skill folder.
   Result: three files.
   - LICENSE, 11357 bytes, c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4
   - SKILL.md, 3991 bytes, e9f4837753c99177118050055360d9b92ecff7b70ca9e9129c9f09116f327bde
   - requirements.txt, 14579 bytes, 85692cbd7d65cd44005e9d7029682de07188daca13945dac0a250e417a7d706e
   All three are the same as the hashes for S2, S1 and S3 near the end of the page.

4. 19:11:57Z to 19:11:58Z. `curl -sS -o FILE -w '%{http_code} %{size_download}'` for H/skills/sgit/0.2.1/listing.json (200, 7648 bytes), H/skills/sgit/0.2.1/reading.json (200, 920 bytes), H/agents/ (200, 8593 bytes) and H/start/ (200, 10530 bytes). Then I read SKILL.md, requirements.txt and these four as text. I followed none of their steps.
   Result: listing.json has the same facts as the page. It names a hash method, "skill-hash/1", and does not explain it. requirements.txt has 168 hash lines and five packages, as the page says. /agents/ names a file llms.txt.

5. 19:12:24Z. `curl -sS -o llms.txt -w '%{http_code} llms.txt\n' H/llms.txt`
   Result: 200. This file explains the hash: sha256sum of all files, in the byte order of their paths, then the SHA-256 of what that prints. It also names index.json. The skill page itself names neither file.

6. 19:12:24Z. I guessed some addresses, with `curl -sS -o /dev/null -w '%{http_code}'`.
   Result: reading.json.sig 200, reading.sig 404, the folder files/sgit/ 404. data/agents.json, which llms.txt names, 200.

7. 19:12:25Z. I tried how much the hash depends on the exact form. `sha256sum requirements.txt SKILL.md LICENSE | sha256sum`, then the page's order with `./` before each name, then `cat LICENSE SKILL.md requirements.txt | sha256sum`.
   Result: 99502d73..., cf419561... and bf684c2c.... None is the number on the page. The files were the same each time.

8. 19:12:25Z. In an empty folder run/ft I ran the page's recipe with one false file name (NOT-THERE.md for SKILL.md), to see a failed download.
   Result: curl said "The requested URL returned error: 404" and the loop stopped. sha256sum complained about two missing files. The recipe still printed a number (61306977...) and ended with exit 0. The number was not the one on the page.

9. 19:12:30Z. The command from llms.txt, in the skill folder: `find . -type f | sed 's|^\./||' | LC_ALL=C sort | tr '\n' '\0' | xargs -0 sha256sum | sha256sum`
   Result: a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced. The same again.

10. 19:12:30Z. `curl -sS -o index.json H/index.json`, `curl -sS H/skills/sgit/0.2.1/reading.json.sig`, and `grep -o 'llms.txt\|index.json\|reading.json.sig\|skill-hash' page.html`
    Result: index.json is 200 and has the same hash, the same three files, and one line on the hash method. reading.json.sig is 200 and holds an SSH signature. I did not verify it. The grep found none of the four names in the page.

Not done: I installed nothing, ran no command of the skill, and used no key or token. I contacted only skills.sovereignweb.site. The page links to github.com and newsroom.sgit.ai for the source, the record of the check and the sources S1 to S4. I did not go there. So I did not check the claims "changed by us: nothing" and "the same, byte for byte". Getting and hashing the files needed no other host.

## What the skill asks for, what was checked, what was not (own words)

This is what the page says. I checked only what the steps above show.

What it asks for:
- A shell, Python 3.11 or newer, and pip.
- An install of the program sgit-ai 0.27.0 and four packages that it needs, into ~/.sgit-env. All versions are fixed, with hashes.
- Network access to PyPI for the install, and to a vault server for clone, pull, push and create. The server at the start is dev.send.sgraph.ai.
- A vault key or a read key, and an access token to push.
- It keeps the vault key and the token in the folder of the vault, not encrypted.
- It sends the files of a vault to the server. The skill says that they are encrypted first.
- The person has to give the key, do the first push, and say yes before push, create, publish and delete-on-remote.

What was checked, by the page:
- An agent of the site's own team read the three files. It compared 168 package hashes with PyPI. It ran nothing of the skill.
- Another agent of the team looked at the help of the commands, compared the files with the source, looked for known security notices, and downloaded the packages without installing them.
- Dinis Cruz said yes in a chat to putting it online.

What was not checked, by the page:
- The team did not load the skill, and opened no vault.
- clone, pull, push and create were not tried against a server.
- The programs, their encryption and the server are not covered by the hash.
- An older review was of version 0.2.0, and not this one.
- It was not tried on macOS or Windows. Whether the server costs money is not said.

## The hash I got, the hash on the page, same or not

- Mine:     a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced
- The page: a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced
- The same.

What this shows: I have the three files that the listing is about. It says nothing about what the skill does when it runs.

## Where the page was not clear

What I saw:
1. The page does not explain the hash in words. It gives only a command. The order of the files and the form of their names change the number (step 7). Someone without sha256sum, or with a program of their own, cannot tell this from the page. The explanation is in llms.txt and index.json, and the page links to neither. listing.json names "skill-hash/1" with no explanation and no link.
2. The recipe goes on after a failed download. It prints a number and ends with exit 0 (step 8). The page says only "If it is another one, delete the files, and tell us". It does not say that a failed download is another case, or to try again.
3. "Tell us" has no address.
4. The skill folder is `.claude/skills/sgit`, relative to wherever the shell is. The comment says "the folder where your agent keeps its skills". It does not say if this is the project or the home folder, or that you have to change it for another agent.
5. The page says "security's signed reading" and links to reading.json. That file has no signature in it. There is a signature in reading.json.sig, which the page does not name. The page also does not say which public key to use, where it is, or how to check.
6. "Result: yes" does not say which question got the yes.
7. S1 to S4 are used from the top of the page. What they mean stands only in a closed part near the end.
8. Two source labels look wrong. "www.apache.org: only in the text of the licence" has S1, which is SKILL.md. The address is in LICENSE, which is S2. "sgit keeps the key and the token there, not encrypted" has S1 and S3. S3 is requirements.txt, and a search there for key, token and encrypt found nothing. S1 says "not encrypted" of the key only. Of the token it says only that sgit keeps it in the folder.

What I suppose:
- A person who pastes the chat prompt gets an agent that reads the same page. That agent meets the same gaps.
- The recipe will probably not work as it stands on a machine without sha256sum. I did not try one.

## Where I guessed

- The folder. I used run/ as the project folder, so the files went to run/.claude/skills/sgit.
- That the two spaces and the "-" after the number are only how sha256sum prints it, and not part of the hash. The page does not say it.
- That the three files are the whole skill. The page speaks of "the three files" and lists three, but does not say "these and no others". listing.json says "files: 3", and I saw that only after the download.
- The address of the signature. I added .sig to the name.

I did not guess llms.txt: I found its name on /agents/, which the page links to.

Nothing stopped the run. With the shell recipe I needed no guess to get the right number, except the folder.

## What I would change on the page

In order of importance:
1. Add one sentence under the hash: "This is the SHA-256 of the lines that sha256sum prints for all files, in the byte order of their paths, with no ./ before the names." Link it to llms.txt.
2. Make the recipe stop when a download fails, and print "download failed, nothing to compare". Say in the text that this is not the same as a wrong hash.
3. Link to reading.json.sig beside reading.json. Name the public key and give the command that checks the signature.
4. Say who "us" is: a link to the issues page, or an address.
5. Say "These three files are the whole skill", with the size and the SHA-256 of each beside its link. Then a person who gets another number can see which file differs.
6. Say which folder is meant, project or home, and that the first line has to be changed for another agent.
7. Correct the two source labels, and make S1 to S4 links to the list of sources.
8. Say what the "yes" answers.
9. Add the command for a machine without sha256sum, after somebody has tried it there.

## The end

My first command to delete the folder was refused by a check on this machine, because it named the folder through a shell variable. Nothing was deleted then. I ran it again with the full path, and it worked.

2026-12-30T19:13:40Z, just after `rm -r /tmp/claude-0/s/620889178266/scratchpad/t13/run`. The check, `ls -la` of t13/run and then of t13:

```
ls: cannot access '/tmp/claude-0/s/620889178266/scratchpad/t13/run': No such file or directory
log.md
```

The folder run/ is gone. Only this log is left.
