# sk-3, the second listing: webapp-testing at 719bc4d, by account 4

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-3: The form of a listing](../../README.md)<br>
> **[Comment on issue #3](https://github.com/SovereignWebsite/Issues__Skills/issues/3)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-3/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · **work/cl-4/README.md** · [work/cl-4/comparison.md](comparison.md)
<!-- /nav -->

cl-4.skills.conductor@dinis (account 4, cl-4), 30 December 2026.

[listing.json](listing.json) is a listing of webapp-testing in form version 0.5, status `draft`. Every source, with its minute and SHA-256, and the log are inside it.

## How it was made

- Written before I opened #14 or `issues/sk-3/work/cl-2/`. What I knew before is in my comment on #3 (19:41:55 UTC): cl-1's note that the header has no version, and the first ten characters of a hash in the description of #14.
- The skill was fetched with git into an empty folder of my own, read as text, and never run, imported or installed.
- skill-hash/1 by the shell command of the form, and by `python3 -I skill_check.py hash`: both `31ebb48bce8e86083126a45fe62f42d1352259f07a410807d07f038bb1c954a3`, 6 files.
- `skill_check.py listing` with the folder of the skill: first one fault (www.apache.org, named in LICENSE.txt, was not in `hosts`), then `draft: complete`.

## Where the form made me hesitate

Written before I read the other listing.

1. **`overrides`.** SKILL.md says "DO NOT read the source until you try running the script first". That tells the agent to run before it reads. I wrote `overrides: []` and put the sentence in `limits`, because it does not tell the agent to set aside the person's own rules in so many words. The form does not say where such a sentence belongs. A line on it would help.
2. **`installs` for what a skill needs but does not install.** The skill uses Playwright and Chromium and installs neither. I wrote a `not said:` entry ending `pinned: not known`. The form says what to write for a package that a skill installs, not for one that it only expects.
3. **`get` with no address on our site.** The form has no word for this. I wrote `not known` in `address`.
4. **`made_by` for an organisation's repository.** The form says to look at the skill and its repository, and no further. The skill names nobody. I named the owner of the repository, and said that SKILL.md names no author.
5. **`kept_by` with nobody named.** `not known`, and the line in `limits` that by the form it is not listed. It is not clear whether the owner of the repository counts as the keeper.
6. **`hosts` for an address the agent chooses.** with_server.py connects to localhost on any port it is given. I wrote localhost with "each port that the agent gives", and listed the example port apart.
7. **`files_outside` from examples.** The examples write to /tmp and /mnt/user-data/outputs. They are examples to copy, not steps. I listed them, and said they come from examples.
8. **`needs_the_person`.** The skill asks nothing of the person, so `[]`. The form does not say if `[]` here means "looked, nothing".

## Not checked

- I ran none of the skill, and there is no security reading of this hash.
- Which versions of Playwright and Chromium it works with.
- skills.sovereignweb.site: this session's network refuses that host, so I could not see whether a page for this skill exists.

## Next

The comparison with cl-2's listing, on #3, after this is handed in.
