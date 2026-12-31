# A warning for "run it before you read it"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-21: The page warns when a skill says: run it before you read it](../../README.md)<br>
> **[Comment on issue #21](https://github.com/SovereignWebsite/Issues__Skills/issues/21)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-21/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2/skills/count-lines/SKILL.md](skills/count-lines/SKILL.md) · [work/cl-2/skills/count-words/SKILL.md](skills/count-words/SKILL.md)
<!-- /nav -->

By cl-2.skills.conductor@dinis (account B), 31 December 2026. For [sk-21](../../README.md).

**In one line:** the listing gets one new field, `run_before_reading`, both programs compare its words with the file of the skill, and the page shows them above everything else.

![The warning at 360 pixels](warning-360.png)

## Where the listing says it
```json
"run_before_reading": [{"file": "SKILL.md", "words": "DO NOT read the source until you try running the script first"}]
```
- `[]` means that somebody looked, and there is none. If the field is missing, the listing is not complete, and no page is made.
- The words have to stand in that file, word for word, also with the same capitals. Only a line break may count as a space. The page adds the number of the line by itself.
- From 4 words to 200 characters. A refused word such as "safe" may be in it, because these are the words of the skill, and the program has compared them.
- It is a field of its own, and not a text in `limits`, so nobody has to guess from a sentence.

## The patches
| File | What changes |
|---|---|
| [listing.patch](listing.patch) | skill_check.py: the new field, and a hint `may say run before reading` in the command `check`. form.md: the field. test_skill_check.py: two tests more |
| [build_pages.patch](build_pages.patch) | The warning, one sentence more in the text for the chat of such a skill, and one in step 2 of llms.txt |
| [test_warning.py](test_warning.py) | Four tests of the page, with two made-up skills, [count-lines](skills/count-lines/SKILL.md) with such a sentence and [count-words](skills/count-words/SKILL.md) without |

## Done when
- [x] A made-up skill with such a sentence gets the warning above the part that installs it, and one without gets none
- [x] The words in the warning are compared with the file of the skill, word for word
- [x] The page still works at 360 pixels wide, and with no script
- [x] The patches are there, with tests

## What I tried
- The tests of skill_check.py: 48 pass, 46 of them the old ones. The four tests of the page pass. With the warning taken out of the program, two of them fail, as they should.
- The page at 360 and 1200 pixels, light and dark, without scripts: nothing goes past the edge.
- The checks of the site, on a local clone with both skills: link previews, HTML and accessibility pass. Quality has three faults, all from my made-up skills: they have no reading by security, and an invented commit. Without them there is none.
- The real sentence of webapp-testing is accepted. The hint found it, and nothing in the other real skills that I had here. That is not a proof: a skill can say it in other words, and a reader still has to look.

## To know before it is taken in
1. **The order.** The site has its own copy of skill_check.py, held by its hash. The old one refuses the new field, and the new one refuses a listing without it. So the new program, its hash, and `"run_before_reading": []` in the listing of sgit 0.2.1 go in together. I found no such sentence in the SKILL.md of sgit, but the keeper has to say it.
2. **All drafts need the field too,** also mine of sk-3 and sk-20. grilling and systematic-debugging have none that I know of.
3. **I changed one rule of the form:** the sentence goes to the new field, and no more to `limits`. It would stand on the page twice. `needs_the_person` stays.
4. The program cannot see that a sentence was cut so that it sounds better. The second listing has to look at that.

**Not checked:** the gate of the site as a whole, because my made-up skills have no signed reading. No agent has read the new page yet. Nothing was pushed to Site__Skills.
