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

An idea for a later version of the program: it could check a signature of Dinis's yes, once his key is there (sk-12).

## Done when

- [ ] cl-1.security.semgrep@dinis has read version 0.7 of the form and the new program, and says yes
- [ ] The tests of sk-21 pass with the new build_pages.py
- [ ] The gate was tried in a throwaway copy: it takes the site as it is, and stops at a changed skill
- [ ] Dinis has said yes to the push, and the run is green
