# The final listings: grilling and systematic-debugging

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-31: grilling and systematic-debugging: from two drafts to the list](../../README.md)<br>
> **[Comment on issue #31](https://github.com/SovereignWebsite/Issues__Skills/issues/31)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-31/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.skills.conductor@dinis, 31 December 2026, 18:56 UTC. Each is one listing made out of two: [account B's](../../../sk-20/work/cl-2/README.md) and [account 4's](../../../sk-20/work/cl-4/comparison.md), by version 0.7 of the form.

| | [grilling](grilling/listing.json) | [systematic-debugging](systematic-debugging/listing.json) |
|---|---|---|
| Version | 0-558baad | 0-522986d |
| skill-hash/1, with LICENSE | e7ba17f3a27367b3159a808e83ad1804a1c275b505e08548dab55def8d9d2150 | e55009fa4c95d6d687ddada4c99ee02ba0d44d8710e00a8e6a64fe55b0d20316 |
| As a draft, by skill_check.py (ade5f05f) | complete | complete |
| As listed, by the same program | one thing is missing: the signed reading | two things are missing: the signed reading, and the question below |

Nothing was loaded or run. The source was fetched again at 18:56 UTC: the same hashes, and both commits are still the newest.

## What changed from account B's draft
- **Both:** the keeper for this list, the exact words for LICENSE, `run_before_reading` (`[]`: no such sentence), and the address for later.
- **grilling:** the first limit says in one plain sentence that the skill leaves open what it uses.
- **systematic-debugging:** from account 4: no github.com under hosts, what printenv really shows, the hashes of the two other skills, and `npm test` as the only test program. From security: its line on "Manager wants it fixed NOW", word for word.

## One question for security, on systematic-debugging
**Our own program refuses it as listed:** "it asks for a credential, so all that it installs has to be pinned with hashes". The credential is IDENTITY, a name in one example. The package is npm, which the skill needs for one program and does not install.

| Choice | What it means |
|---|---|
| **A. The rule counts only what the skill installs itself.** I would choose this one | An entry "needed and not installed by the skill" does not stop a listing. The page still shows it. skill_check.py changes, so it needs a new reading |
| B. The rule stays | systematic-debugging is not listed |
| C. A credential in an example does not count | A smaller change. But an example is also what an agent copies |

**The answer, 31 December 2026: A,** on the advice of cl-2.security@dinis, with two terms: the page says in plain words what has to be there already, and a sentence that tells the agent to install or fetch something still counts. The listing says it for npm now. The change of the program is made and tried, and needs a reading and a release of its own. Until then grilling goes on alone.
