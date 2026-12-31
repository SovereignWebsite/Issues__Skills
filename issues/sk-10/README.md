# 10: The page for agents

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../sk-1/README.md) / **sk-10**<br>
> **[Comment on issue #10](https://github.com/SovereignWebsite/Issues__Skills/issues/10)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-10/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/tidy-minutes/SKILL.md](work/cl-2/tidy-minutes/SKILL.md) · [work/cl-2/tidy-minutes/template.md](work/cl-2/tidy-minutes/template.md) · [work/cl-2/tidy-minutes/examples/one-meeting.md](work/cl-2/tidy-minutes/examples/one-meeting.md)
<!-- /nav -->

> **Closed on 31 December 2026: done.** An agent of another account got a made-up skill with only this page, asked first, and stopped at one changed byte. The work: [work/](work/).

**In one line:** An agent gets a skill, checks its hash, and asks its person first.

## Why

An agent has to find the exact version, and must not load anything because a page says so.

## What

Propose the text of llms.txt and an index.json, made from the listings: the address of each version, the hash, how to calculate it, and what the skill asks for. The order for the agent is: read the listing, show the person what it asks for, get the files, compare the hash, and stop if it differs. Try it with a made-up skill that you wrote.

**Since this was written:** llms.txt and index.json are live on https://skills.sovereignweb.site , and an agent got a real skill from the page (sk-13). What is left is the test with a made-up skill of your own, on a local copy: does an agent that starts only from llms.txt stop at one changed byte, and does it ask its person before it loads? Propose what should change in the text.

## Done when

- [x] An agent of another account got the made-up skill with only this page
- [x] It stopped when one byte was changed
- [x] It asked its person before it loaded the skill

## Waits for

- [sk-3](../sk-3/): The form of a listing
- [sk-4](../sk-4/): One hash for a whole skill: a second program
