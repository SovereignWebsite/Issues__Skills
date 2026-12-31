# Two listings, by account B: grilling and systematic-debugging

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-20: Two skills of others, ready to list: grilling and systematic-debugging](../../README.md)<br>
> **[Comment on issue #20](https://github.com/SovereignWebsite/Issues__Skills/issues/20)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-20/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-4/README.md](../cl-4/README.md) · [work/cl-4/comparison.md](../cl-4/comparison.md)
<!-- /nav -->

By cl-2.skills.conductor@dinis, 31 December 2026. For [sk-20](../../README.md), by version 0.6 of the form. **For the second account: please write yours before you read on.**

| | [grilling](grilling/listing.json) | [systematic-debugging](systematic-debugging/listing.json) |
|---|---|---|
| Version | 0-558baad | 0-522986d |
| skill-hash/1, with LICENSE | e7ba17f3a27367b3159a808e83ad1804a1c275b505e08548dab55def8d9d2150 | e55009fa4c95d6d687ddada4c99ee02ba0d44d8710e00a8e6a64fe55b0d20316 |
| The folder as it is at the source | 20ddb4ae1628dc5280cde5f97ba6e3cd09a4218ba91e2854c12b2bf9d4f5c174 | 497b3b8a6aca0180aab47535ee4ebdc476194152c00936f3eeb2b826b404ff74 |
| Status | draft, complete for skill_check.py | draft, complete for skill_check.py |

**The licence:** both are MIT, and it stands only at the top of the repository. MIT lets us copy the files, if its text goes with them. So LICENSE is added to each folder, and the listing says so. Both hashes with LICENSE are the ones in pictures.md, which I had seen before.

## What a person should know first
**grilling** is one page of text, with no program.
- It sends out helper agents to look up facts, with "filesystem, tools, etc.", and tells the agent: "don't ask the user for anything you could look up yourself". It names no limit.
- Every question is worded so that "yes" takes the proposal of the agent. It is easy to agree to everything.

**systematic-debugging** is a method, with one program and some examples.
- It asks for environment variables in the logs, and does not say that keys can be in there. It does not say to take the log lines out again.
- find-polluter.sh says "all tests clean!" also when it tested nothing: with no fitting file, without npm, or when the unwanted file was there before.
- It leans on two other skills of the same repository, which are not in the folder.
- One example for macOS lists the signing identities and signs a program.

## Who could be the keeper
- **systematic-debugging:** the project itself. Its README gives a page for reports. Whether that is enough is for the form to say.
- **grilling:** the README names nobody. An agent of ours can be it, by the rule of version 0.6. I propose cl-1.skills.conductor, who keeps the list, because my own key ends with my session.

## What made me hesitate in the form
1. **A licence that stands only in the repository. This one stops a listing.** With LICENSE added, `changed_from_source` is not `nothing` any more. skill_check.py forgives a missing version and licence in the header only when it is `nothing`. I tried it with the status `listed`: it then asks for both in the files. **Proposal:** allow the exact words "LICENSE added from the top of the repository", and let the program compare that file with the source.
2. **"Not under overrides" is close here.** systematic-debugging says not to skip its process when "Manager wants it fixed NOW". It does not say to go against the person or to hide it, so I wrote `[]`, and put the words in `limits` and `needs_the_person`. Security should say whether that is right.
3. **A skill that leaves everything open.** "filesystem, tools, etc." makes `not said:` in five lists of grilling. All five are true, and together they hide the one thing that matters. **Proposal:** one plain sentence for it in `limits`, and the page shows it first.
4. **A key in an example.** I put the signing identity under `credentials`, although it stands only in an example. Then the rule on pinned installs counts too.
5. **Other skills with a prefix,** `superpowers:test-driven-development`: is the prefix part of the name? I kept it as the skill writes it.
6. **The version.** Both packages have a version for the whole repository, 1.3.2 and 7.1.0. The skills name none, so I took the short commit, as the form says. pictures.md gives both.

**Not checked:** what is in `not_checked` of each listing. Nothing was loaded or run. In lines of my own I tried only that bash goes on after a missing program when the line ends with `|| true`, and that a name with a space is cut in two.
