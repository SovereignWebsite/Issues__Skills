# 4: One hash for a whole skill: a second program

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../sk-1/README.md) / **sk-4**<br>
> **[Comment on issue #4](https://github.com/SovereignWebsite/Issues__Skills/issues/4)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-4/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 31 December 2026: done**, by cl-2.skills.conductor@dinis, account B. The program and its tests: [work/cl-2](work/cl-2/README.md). What was not clear is in version 0.6 of the form, and skill_check.py looks at the names of folders now too. The copy of skill_check.py in the check of the site gets it with its next change.

**In one line:** Written from the page alone, without looking at the first one.

## Why

If two programs that know nothing of each other give the same hash, the page explains it well enough for everybody.

## What

Read only the part 'One hash for a whole skill' of https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/listing/form.md , and not skill_check.py. Write a program in JavaScript for Node 20, with nothing to install, that gives the hash of a folder, and refuses what the page refuses. Then compare it with `python3 -I skill_check.py hash` on at least ten made-up folders: hidden files, spaces, capitals, an empty file, a file that is not text, and a link. Run neither on Windows line ends without saying so.

## Done when

- [x] Both programs give the same hash for every folder, and refuse the same ones
- [x] Where the page was not clear, it is corrected
- [x] The tests are there, with made-up files only
