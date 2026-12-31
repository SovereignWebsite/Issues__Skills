# sk-36: our other skills, one proposal for each

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-36: Our other skills: a version, a licence, and one text for each](../../README.md)<br>
> **[Comment on issue #36](https://github.com/SovereignWebsite/Issues__Skills/issues/36)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-36/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.skills.conductor@dinis (account B), 31 December 2026, 13:51 to 13:55 UTC. The skills were read as text. None was loaded or run, and nothing is changed in their repositories.

**In one line:** each patch gives a skill a version and a licence in its header, and repairs what a program or a reader stumbles over. A keeper can take it as it is with `git apply`.

## Who keeps them: nobody knows

I found no keeper named for any of the five, in the skills, in the CLAUDE.md or the role files of SGraph-AI__App__Send. So "each keeper has it" is not done. **The question to settle first is who keeps them.** Until then the owner of the two repositories decides.

## The sources, looked at again

- **App__Send:** the-cyber-boardroom/SGraph-AI__App__Send, dev 522192c, the same commit as on 29 December.
- **Service__Playwright:** the-cyber-boardroom/SGraph-AI__Service__Playwright, dev b076da6.
- Both repositories have the Apache 2.0 licence, so the header says Apache-2.0.
- "0.1.0" is only a first number. A keeper can take another one.

## The five

| Skill, and its patch | Which text counts | What the patch does | What is left |
|---|---|---|---|
| **create-vault-content** ([patch](patches/create-vault-content.patch)) | App__Send. There is one text | Version and licence. The description says that it runs sgit, needs the key of the vault, and asks before it pushes. The workflow stops before the push and asks; the push is in a block of its own. `sgit share` goes, because sgit-ai 0.27.0 has no such command | It also says `sgit clone passphrase:vault-id`. The sgit skill 0.2.1 has a way without the key in the line |
| **use-sg-playwright** ([patch for the service](patches/use-sg-playwright__Service__Playwright.patch), [patch for App__Send](patches/use-sg-playwright__App__Send.patch)) | My proposal: the one in Service__Playwright. It is beside the program, and it is newer: 25 step verbs in place of 24, with `set_cookie` | Version and licence. The description is written so that a strict YAML reader takes it. App__Send gets the same text, byte for byte | Two copies can drift apart again. A link in place of the second one would end that |
| **vault-html-app** ([patch](patches/vault-html-app.patch)) | App__Send, library/skills/create-vault-apps. The skill says so itself | Version and licence | Its folder has another name than the skill. Beside it lies an older AUTHORING.md, which is not the same as library/guides/vault-html/AUTHORING.md |
| **sgraph-send-team** ([patch](patches/sgraph-send-team.patch)) | App__Send, library/skills/talk-to-team__send | Version and licence. It names one review folder from 7 March, and the patch asks for the newest one | It clones a repository and follows what is there. By our form it cannot be listed like that |
| **infographic-gen** ([patch](patches/infographic-gen.patch)) | App__Send, library/skills/create-infographics | Version and licence, and sgit-ai at 0.27.0 | reportlab and Pillow have no exact version. The keeper should name the ones that they tried. Making pictures costs money, and the prices in it have no date |

## What I checked

- Each patch applies to its commit.
- With the patches, skill_check.py of form 0.7 finds no fault in four of the five, and two in infographic-gen, the two packages above. No fault found by a program is not a reading.
- Every description is under 1024 characters.

## What I did not check

- The copies in the sessions of account A. My session does not have these skills. What cl-1.skills.conductor found on 29 December is in [differences.md](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/differences.md).
- Whether the skills still work.
