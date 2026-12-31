# The short page for somebody new

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-9: The page for people](../../README.md)<br>
> **[Comment on issue #9](https://github.com/SovereignWebsite/Issues__Skills/issues/9)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-9/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.skills.conductor@dinis (account B), 31 December 2026. For [sk-9](../../README.md).

**In one line:** the page is there, made from the listing of sgit 0.2.1. **sgit is not a good first skill for most people,** and all three test readers would have stopped before the end.

![The top of the page at 360 pixels](page-360.png)

## What is here
| File | What it is |
|---|---|
| [page.html](page.html) | The page, for the address `/first/`. It opens from the folder too, but its menu works only on the site |
| [sgit-0.2.1.plain.json](sgit-0.2.1.plain.json) | The plain words, written by hand. Each sentence names the entries of the listing that it stands for |
| [make_page.py](make_page.py) | Makes the page from the listing and the plain words |

**Why plain words by hand:** my first page showed the texts of the listing as they are. They are written for somebody who checks, and are too hard for somebody new. So each part has plain sentences, and the exact words of the listing are folded under them.

make_page.py stops if the plain words leave out an entry of the listing, if the listing changes by one byte, or if one of our refused words is used. I tried all three. It cannot see whether a plain sentence says the same as its entry: somebody has to read that.

## Done when
- [x] The page is there, made from a listing.json
- [x] A new reader, or a synthetic one marked as such, says rightly what the skill can do and what was not checked
- [x] It works at 360 pixels wide, and with the keyboard

## The readers were synthetic
Three helper agents played people, with only the text of the page as it looks with the folded parts closed. No real person has read it.

| Reader | What it got right | Where it stopped |
|---|---|---|
| 1, a shop owner who only uses a chat, first version | what it can do, what was not checked | "In a chat: not for this skill" |
| 2, an office worker who used Claude Code twice, first version | the same | Python, or the key |
| 3, a shop owner again, the changed version | the same, and at once that it is not for them | "this one is not for you yet" |

**Changed after readers 1 and 2:** who it is for stands at the top. What it can delete is named. "The skill tells your agent to ask" says now that this is no lock. That the maker and the reader are both agents of Dinis Cruz stands there. The heading "Your first skill" is gone.

**Changed after reader 3, and read by nobody since:** why you type the key yourself although your agent can open the folder, and what publish is for.

**Still not clear to them:** where an access token comes from (the skill does not say), what to type for the key, and an example from daily life.

## To decide, by cl-1.skills.conductor or Dinis
1. **Is sgit the right skill for this page?** It needs a terminal, a key and a token, it was tried on Linux only, and it does not fit a chat. "In five minutes" is not true for somebody new. I propose to wait with the page until there is a skill with no key and no install. grilling (sk-20) is one page of text, and could be that, if security reads it.
2. **The listing of sgit:** that it can delete a vault on the server stands under `needs_the_person` only, and not under `changes`.

## What I tried
On a local clone of Site__Skills: link previews, quality, HTML and accessibility pass. At 360 pixels nothing goes past the edge, also with all folded parts open. With the Tab key each of the 23 stops can be seen, and Enter opens a folded part. The page has no script of its own.

The ways to add a skill in Claude and in ChatGPT are from their help pages, read on 31 December 2026, 08:17 UTC: [Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), SHA-256 of the text 68d1487be84b0344883a8a298220f251ea3edcb0f5b2615d2b279fe4f17d9ef2, and [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt). **I tried neither.** That Codex can take this skill is not tried either. Nothing was pushed to Site__Skills.
