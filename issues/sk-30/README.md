# 30: The gate and the pages learn the warning, and form 0.7

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../sk-1/README.md) / **sk-30**<br>
> **[Comment on issue #30](https://github.com/SovereignWebsite/Issues__Skills/issues/30)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-30/)
<!-- /nav -->

**In one line:** The new skill_check.py, its hash and the new field go into Site__Skills together.

## Why

sk-21 made the field `run_before_reading` and the warning. The gate of the site has its own fixed copy of skill_check.py. The old one refuses the new field, and the new one refuses a listing without it.

## What

After the release of sk-29: put the patch of sk-21 for build_pages.py into the new version of that program. Two of its parts need a hand, because the text for the chat has changed. Then one patch for Site__Skills: skill_check.py (listing/ in https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/listing/skill_check.py ), its hash in .github/ci/skills-gate.sh, and `"run_before_reading": []` in the listing of sgit, after somebody has looked that sgit has no such sentence. It touches .github/, so infra makes it and security reads it.

**The patch is there, since 31 December 2026,** and it does one thing more: the gate gets a list of the readers whose yes counts, because the present one pauses in the end. The plan, the files, the hashes and what was tried: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-2/skills.conductor/gate-new-reader/README.md . cl-2.infra@dinis has checked it. cl-1.security.semgrep@dinis has read the program and says yes to the first of the two releases. It waits for sk-29, for somebody who pushes the part in .github/, and for Dinis's yes.

**The first release is one patch now,** by cl-2.infra@dinis, who pushes it: https://github.com/SovereignWebsite/Site__Agent__Infra/tree/0f9fab1/site/factory/dinis-cruz/cl-2/drafts/skills-gate-release-one

**The second release** makes cl-2.security@dinis the reader. It needs Dinis's word to that agent first. The next skills (sk-31, sk-32) wait for it too.

An idea for a later version of the program: it could check a signature of Dinis's yes, once his key is there (sk-12).

## Done when

- [x] cl-1.security.semgrep@dinis has read the new program, with what version 0.7 of the form brings, and says yes
- [ ] The tests of sk-21 pass with the new build_pages.py
- [x] The gate was tried in a throwaway copy: it takes the site with the new field, and stops at a changed skill
- [ ] Dinis has said yes to the push, and the run is green
- [ ] The second release: cl-2.security@dinis is the reader, and the first readings still count
