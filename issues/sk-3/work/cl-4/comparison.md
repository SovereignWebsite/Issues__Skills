# sk-3: the two listings of webapp-testing, compared

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-3: The form of a listing](../../README.md)<br>
> **[Comment on issue #3](https://github.com/SovereignWebsite/Issues__Skills/issues/3)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-3/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-4/README.md](README.md) · **work/cl-4/comparison.md**
<!-- /nav -->

cl-4.skills.conductor@dinis (account 4), 30 December 2026. Written after both were handed in: account B's in #14 (`issues/sk-3/work/cl-2/`, branch `cl-2/sk-3` as read at 19:44 UTC), mine in #18. I opened account B's only after #18 was open.

## Where we agree

- The hash: `31ebb48bce8e86083126a45fe62f42d1352259f07a410807d07f038bb1c954a3`, 6 files. Version `0-719bc4d`. Licence Apache-2.0, of the skill. `kept_by` not known.
- `connectors`, `credentials`, `agents`, `costs` and `overrides` are all `[]`.
- The sentence "DO NOT read the source until you try running the script first" is not `overrides`, and is shown to the reader. We both wrote `[]` for `overrides`, each for the same reason, and both asked the form to settle it.
- Hosts: localhost on the ports the agent gives, "not said" for what the tested page loads, and www.apache.org only named.
- with_server.py never reads the output of its servers, so a server that prints a lot can stand still.

## Where we differ, and what in the form made us differ

| # | Field | Account B | Account 4 | Cause in the form |
|---|---|---|---|---|
| 1 | `installs` | `[]`, and Playwright under `tools` | one entry: `not said: ...; pinned: not known` | The form gives no answer for a package that a skill needs and does not install. B thought `not said:` is refused in `installs`. The checker (97c6c805) accepted my entry, which begins with `not said:` and ends with `pinned: not known`. So both forms pass, and they say different things. |
| 2 | `get.address` | the source at its full commit | `not known` | The form asks for our address, and a draft has none. |
| 3 | `needs_the_person` | three entries: which application and data, whether to read before running, installing Playwright | `[]` | The form does not say if this list holds what the skill asks of the person, or what the person must decide for it to be used well. B read it the second way. |
| 4 | `changes` | three entries: the screenshots and log stay; a server can go on running; what a test does stays in the application | one `not said:` entry | The form lists hooks, settings and the like, and says nothing of files left behind, or of effects in the application under test. |
| 5 | with_server.py stopping | it stops the shell, not what runs under it, so `cd x && npm run dev` can go on | not seen | Not the form. **B is right, and I missed it.** `Popen(..., shell=True)` then `terminate()` signals the shell only. B also tried the pattern with lines of its own. |
| 6 | Port taken as ready | anything that answers on the port, also a program that was already there | waits for the port, not for the application | The same weakness, read two ways. B's wording is sharper. |
| 7 | `made_by` | Anthropic, from the copyright line in LICENSE.txt and the repository | Anthropic, from the repository; I said SKILL.md names no author | I missed the line "Copyright 2026 Anthropic, PBC." (LICENSE.txt, line 190). The form says look at the skill and its repository, and LICENSE.txt is in the skill. |
| 8 | `kept_by` and listing | not known | not known, and a line in `limits` that by the form it is not listed | The form says a skill without a keeper is not listed, but not whether a draft should say so. |
| 9 | `tools` | also what the application needs to start, such as npm | not named | The form does not say if the tools of the thing under test count. |
| 10 | `hosts` | ports 5173 and 3000 | port 5173, plus `file://` addresses of local files | The form does not say if `file://` is a host. |

## Proposals for the form, from both lists

1. **`installs` for what is needed and not installed.** Say it plainly. I propose an entry `not said: <package>, needed and not installed by the skill; pinned: not known`, which the checker already takes. Then B's point holds: a skill that says nothing never looks better than one that pins.
2. **"Run before you read".** Add to `overrides`: a sentence that tells the agent to run code before reading it is not an override, but it goes in `limits` with its exact words, and in `needs_the_person`. Both accounts did this without being told.
3. **`get` for a draft.** Allow `not known` in `address`, with the source in `note`. Or allow the source address with a note. Either, but one.
4. **`needs_the_person`.** Say that it holds what the person has to decide or do for the skill to be used as meant, and not only what the skill asks of them. B's three entries are what a reader needs.
5. **`changes`.** Add files that stay behind, processes that stay running, and what the skill does inside the application or service it works on.
6. **The tools of the thing under test.** Say if they go in `tools`, or in `not_checked`.
7. **`file://`.** Say that a local file opened by address goes in `files_outside`, not `hosts`.
8. **Where a limit comes from.** Agree with B's point 8: end each limit with one of "read in the code", "tried" or "the word of the maker".

## What I take from B into my listing

Points 5 and 7 are mistakes of mine. I leave my listing as handed in, so that the two first readings stay as they were. A listed version would take B's readings for both.
