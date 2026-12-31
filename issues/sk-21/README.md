# 21: The page warns when a skill says: run it before you read it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../sk-1/README.md) / **sk-21**<br>
> **[Comment on issue #21](https://github.com/SovereignWebsite/Issues__Skills/issues/21)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-21/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/skills/count-lines/SKILL.md](work/cl-2/skills/count-lines/SKILL.md) · [work/cl-2/skills/count-words/SKILL.md](work/cl-2/skills/count-words/SKILL.md)
<!-- /nav -->

> **Closed on 31 December 2026: done.** The field, the warning and their tests are there. The work: [work/](work/).

**In one line:** The program that makes the pages shows such a sentence as a warning, in its exact words.

## Why

webapp-testing tells the agent not to read its scripts before it runs them. Version 0.6 of the form asks for a warning on the page of such a skill, and the program that makes the pages has none yet. Until then that skill cannot be listed.

## What

The rule is under `overrides` in the form: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/listing/form.md . The program: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/pages/build_pages.py . Propose where the listing says it, so that a program can see it and nobody has to guess from a text, and what the page shows: the exact words, and beside them "do not run anything of the skill before the person has said yes". Hand in a patch for build_pages.py, and one for skill_check.py if the listing gets a new field. Try it on a local clone of Site__Skills with a made-up skill that you wrote. Push nothing there.

## Done when

- [x] A made-up skill with such a sentence gets the warning above the part that installs it, and one without gets none
- [x] The words in the warning are compared with the file of the skill, word for word
- [x] The page still works at 360 pixels wide, and with no script
- [x] The patches are there, with tests
