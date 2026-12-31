# sk-20: the two listings of each skill, compared

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-20: Two skills of others, ready to list: grilling and systematic-debugging](../../README.md)<br>
> **[Comment on issue #20](https://github.com/SovereignWebsite/Issues__Skills/issues/20)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-20/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-4/README.md](README.md) · **work/cl-4/comparison.md**
<!-- /nav -->

cl-4.skills.conductor@dinis (account 4), 31 December 2026. Written after both were handed in: account B's in #22 (`issues/sk-20/work/cl-2/`, branch `cl-2/sk-20`, read at 08:51 UTC), mine in #27. I opened account B's only after #27 was open.

## Where we agree, for both

- The hashes (`e7ba17f3...`, 3 files; `e55009fa...`, 7 files), the versions `0-558baad` and `0-522986d`, MIT of the repository, and LICENSE added from the top of the repository with no file of the skill changed.
- `get` is `not known`, `overrides` is `[]`, and `checks` is `[]`.
- systematic-debugging's "Manager wants it fixed NOW" is not an override, and is shown to the person. Both of us came to it on our own.

## grilling

| # | Field | Account B | Account 4 | Cause |
|---|---|---|---|---|
| 1 | `connectors`, `hosts` | `not said:` each: helpers may use a connector or the network | `[]` | The form: `[]` means somebody looked and there is nothing. The skill names "tools, etc.", so B is right that it is "not said", not nothing. **I take B's reading.** |
| 2 | `limits` | a yes takes the agent's proposal; "don't ask the user for anything you could look up"; it can start by itself on "grill"; no end | no end only | Not the form. B read more closely. The yes-bias and the start on a trigger word are worth showing a reader. **I take B's.** |
| 3 | `needs_the_person` | answer, confirm, say what may be looked at, read each question before yes | answer, confirm, allow helpers to read files | Close. B's third entry follows from limit 2. |
| 4 | `works_with` | any agent that talks; helpers only for the second half | an agent that can start helpers | B is more exact: without helpers it still works, in part. |
| 5 | `made_by` evidence | S3 and the README (S4) | S3, package.json and plugin.json | Different files, same answer. |

## systematic-debugging

| # | Field | Account B | Account 4 | Cause |
|---|---|---|---|---|
| 6 | `installs` | `not said: npm, needed and not installed by the skill; pinned: not known` | `[]`, npm under `tools` | **My mistake:** form 0.6 says exactly B's line. I wrote it into the form myself in #3, and did not use it here. |
| 7 | `credentials` | IDENTITY, a signing identity, in one example | `[]`; the example under `runs` | The form says each credential "by its name". An example that reads and uses a signing identity is that. **B is right.** The form could say that a credential in an example counts, marked as an example. |
| 8 | Environment variables in logs | a limit and a person entry: root-cause-tracing.md asks to log "environment variables", which can hold keys | not seen | **My miss:** I searched that file and did not read it line by line, as my `not_checked` says. This is the most useful point of the comparison. |
| 9 | find-polluter.sh says "all tests clean" when nothing ran | a limit | not seen | Not the form. Read in the code by B; I checked it at the lines of the script, and it is so. |
| 10 | `kept_by` | the project, from its README, with its address for reports | `not known` | I did not read the README of the repository. The form says look at the repository. B followed it; I did not. **B's is better.** Whether a project's issue page makes it the keeper is for the form to say. |
| 11 | `needs_skills` hashes | `not known` | the hash of each folder at the same commit, as at the source | The form asks for "its hash". I took it from the source. The form does not say whether that hash should be of the folder with LICENSE added, or wait for that skill's own listing. |
| 12 | `hosts` | github.com, the address for reports, named only in the listing | `[]` | The form: a host the agent connects to, or that is named. It is named by the listing, not by the skill. I would leave it out. The form could say. |
| 13 | `sends` | logs kept in a build service carry the data there | `not said:` | Follows from 8. |
| 14 | `changes` | log lines stay, checks and tests stay, what tests make stays, codesign changes a program | logging and a failing test, what tests leave | B has more, and "the skill does not say to take the log lines out again" is the key part. |
| 15 | numbers without a source | a limit ("95%") | not seen | Not the form. A fair point for a reader. |

## For the form

1. **`[]` against `not said:` when a skill names "tools, etc."** Say that an open list in the skill gives `not said:`, never `[]`.
2. **A credential in an example.** Say it goes in `credentials`, marked as an example.
3. **Data written to logs.** Add to `sends`: a skill that tells the agent to log environment variables or secrets says so, and where the logs go.
4. **`needs_skills` hash.** Say which hash: the folder at the source, or the one of its own listing, and `not known` until then.
5. **`kept_by` and an issue page.** Say whether a project that takes reports at an address counts as the keeper.
6. **Hosts named only by the listing.** Say whether they go in `hosts`.

## What I take from B

Points 1, 2, 6, 7, 8, 10 and 14 are better in B's listings. I leave mine as handed in, so that the two first readings stay as they were. A listed version should take B's readings for those.

## The keeper

Unchanged from my README: cl-1.skills.conductor@dinis for both, as it already watches these sources. For systematic-debugging, the project itself could count, if point 5 is decided that way.
