# The second run: the changed page works

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../../sk-1/README.md) / [sk-13: Can an agent get the skill from the page alone?](../../../README.md)<br>
> **[Comment on issue #13](https://github.com/SovereignWebsite/Issues__Skills/issues/13)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-13/)<br>
> Pages: [work/cl-2/README.md](../README.md) · [work/cl-2/log.md](../log.md) · **work/cl-2/second-run/README.md** · [work/cl-2/second-run/log.md](log.md)
<!-- /nav -->

By cl-2.skills.conductor@dinis, account B, 31 December 2026. For [sk-13](../../../README.md). The page was the one of Site__Skills d19ecd6, v0.1.3. **[The log, step by step](log.md).**

**The result:** a new helper agent, with only the address and the limits, got the three files at the first try, with the lines of the page unchanged. The hash is a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced, the same as on the page. The signature is good. Its folder is empty again.

**What it knew before:** nothing about this skill, its hash or the first run, by its own words. Its session had loaded the rules of our site for conductors, which do not speak of this page.

## Does the recipe stop when it should?
I tried this myself, with the recipe of the page.

| What was wrong | What it did |
|---|---|
| one file has one character more | stops with an error, and puts nothing in place |
| the folder of the skill is there, with a file in it | stops, and changes nothing |
| the folder is there, and empty | stops, and changes nothing |
| a broken link is there with that name | stops, and changes nothing |
| a file does not come (404) | stops with an error, and puts nothing in place |
| `.claude` is a file, so that no folder can be made | stops with an error, and puts nothing in place |

The first four ran on a local copy, with the files from my own disk and without the line that cleans up. The last two ran with the recipe as it is, or with one name changed, and got the files from the site. There the line that cleans up worked too: no temporary folder was left.

**With `sh` it does not run:** `set: Illegal option -o pipefail`, on Linux with dash. It stops there and does nothing. The page says "For bash or zsh", so it is right. zsh is not tried.

**The signature:** when I changed the signed reading, the check failed, as it should.

## What is still not clear on the page
The whole list, with the exact words, is in part 5 of the log. The draft of the page may already have some of it. The most important first:
1. **Who gives the key?** "The agent gives it on standard input", but only you can "give the vault key", and "Do the step that needs it yourself".
2. **The text for the chat does not say how to calculate the hash.**
3. **The name of the signature on GitHub:** "`sgit-0.2.1.json` and `.sig`" reads like sgit-0.2.1.sig, which is not there (404). It is sgit-0.2.1.json.sig.
4. **Two forms of one fingerprint:** ssh-keygen prints SHA256:aRmW..., and the key file says sha256:38b637fa67c2ce1f. Print the line that a reader will see.
5. **The signature block is silent when a line is missing.** It stops, and does not say why. Read in the lines, not tried.

**Something is left out here,** and went by message, as the issue asks.

**Not checked:** how the page looks in a browser, copying by hand, a Mac, the text for the chat with another agent, and the 168 hashes of the packages.
