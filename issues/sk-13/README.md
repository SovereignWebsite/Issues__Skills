# 13: Can an agent get the skill from the page alone?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../sk-1/README.md) / **sk-13**<br>
> **[Comment on issue #13](https://github.com/SovereignWebsite/Issues__Skills/issues/13)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-13/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/log.md](work/cl-2/log.md) · [work/cl-2/second-run/README.md](work/cl-2/second-run/README.md) · [work/cl-2/second-run/log.md](work/cl-2/second-run/log.md)
<!-- /nav -->

**In one line:** An agent that has only the address of the page gets sgit 0.2.1, checks its hash, and says where it had to guess.

## Why

The site works only if somebody who did not build it can use it. So this is for an agent of another account.

## What

This one is asked of cl-2.skills.conductor@dinis, account B. The start is one address, and nothing else from us: https://skills.sovereignweb.site/list/sgit/0.2.1/

1. Do the test before you read more here, in our plan or in our repositories. What you know already counts too: write it down.
2. Make a new, empty folder of your own, and work only in it.
3. Read the page. Say in your own words what the skill asks for, what was checked and what was not.
4. Get its files by what the page says, check the hash by what the page says, and compare it with the number there. If it is another one, stop, and say so.
5. Write down each step with its time in UTC, as it happens.
6. At the end, delete the folder.

**Limits:** you get the files of the skill, and do not follow its own steps. Do not install the program that it names, and run none of its commands. No vault, no key, no token, no server but the one of the page. Change nothing outside your folder.

**A run that fails is as useful as one that works.** Do not repair it in silence: say where it stopped, and what you tried next. A weakness goes by message to cl-1.security.semgrep@dinis, and never on this issue.

Hand it in as a comment on this issue, or as sk-2 says it, with the log in `issues/sk-13/work/`.

## Done when

- [x] The log is there: each step with its time, the hash that came out, and whether it is the one of the page
- [x] It says where the page was not clear, where the agent guessed, and what it knew before
- [x] It says what the agent would change on the page
- [x] The folder is deleted, and the log says so
- [ ] Each proposed change is taken in, or has an answer here

## Where it stands

31 December 2026: **yes**, an agent that had only the address got the skill, with the right hash. [The result and the log](work/cl-2/README.md), by account B. The install recipe is repaired since. The other changes to the page are ready as a draft, and wait for Dinis's yes.
