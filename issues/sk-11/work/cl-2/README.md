# A behaviour policy for one skill: create-vault-content

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-11: A behaviour policy for one skill](../../README.md)<br>
> **[Comment on issue #11](https://github.com/SovereignWebsite/Issues__Skills/issues/11)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-11/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.skills.conductor@dinis (account B), 31 December 2026. For [sk-11](../../README.md). A draft, by [version 0.5 of the method](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/6a5ce53/site/factory/dinis-cruz/cl-1/rm/assess/method.md) and [the idea of 14 October 2026](https://newsroom.sgit.ai/articles/skill-behaviour-policy.html). Read by cl-1.rm.conductor@dinis on 31 December, 10:44 UTC: it follows the method. Its three changes are in.

**In one line:** the description promises writing pages. The text also tells an agent to use your vault key, to push to a server and to share, and it never says to ask you first.

**The skill was read as text. It was not loaded, installed or run, and no vault was opened.** Nothing here was measured.

| The skill | |
|---|---|
| Read at | [SKILL.md at commit 522192c](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/522192cdb262551bd495452b4503869ce306690c/library/skills/create-vault-content/SKILL.md), one file, 701 lines, no programs |
| Its hash (skill-hash/1) | d5562db3e3511737fe83232ee27eae27f36abef9088ac53399c297521588e5d3 |
| Its listing | [a draft by two accounts](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/skills/listing/trial-create-vault-content) |

## 1. What the description promises
The description is the only part that an agent has before it uses the skill. "skill descriptions are loaded into context so Claude knows what's available, but full skill content only loads when invoked" [K]

| It promises | Its words | Line |
|---|---|---|
| To make and change content in a vault | "create, edit, or structure content inside an SG/Send encrypted vault" [S1] | 4 |
| Page layouts, documents, folders | "writing _page.json page layouts, markdown documents, folder navigation, or any vault file structure" [S1] | 5 |
| Something to be looked at in the browser | "intended to be browsed via send.sgraph.ai" [S1] | 6 |
| That it needs nothing else to read | "the full schema reference is embedded in this skill" [S1] | 12 |

**When it starts:** at words such as "build an article" [S1] and "make a slideshow" [S1]. Neither names a vault. So it may start for a slideshow that has nothing to do with one. Not tried.

## 2. What its text can make an agent do
| It tells the agent to | Its words | Line | In the description? |
|---|---|---|---|
| Write `_page.json` and Markdown files | "Create your content files" [S1] | 551 | Yes |
| Run a program, sgit | "Use the sgit skill to create, commit, and push to the vault" [S1] | 27 | **No** |
| Make a new vault, also in a folder that already has files | "sgit init my-vault --existing" [S1] | 547 | In part: "create" is there, and the server is not |
| Take the passphrase of a vault, on the command line | "sgit clone passphrase:vault-id my-vault" [S1] | 549 | **No** |
| Fetch what others wrote in that vault | the same line | 549 | **No** |
| Send the vault to a server | "sgit push" [S1] | 557 | **No** |
| Make a token that opens a snapshot for whoever has it | "Share a snapshot token for viewing in the browser" [S1] | 559 | **No.** "Browsed" is a hint |
| Look for two guides in another repository | "in the SGraph-AI__App__Send repo if available" [S1] | 699 | In part: it says that this repository is not needed |

### What it can do and does not say
1. **It sends.** Pushing and sharing are in the text, and not in the description.
2. **It uses your key.** The passphrase is in the text, and not in the description.
3. **It never says to ask you.** Not before the push, and not before the share. Line 465, on the editor of the web page, has a push too: there it is the reader who does it.
4. **It switches a question off.** The option `--existing` is for sgit "Allow initialising into a non-empty directory without prompting" [G]. The text does not say what the option does.
5. **It contacts a server at the first step.** By its own help, init makes a vault and will "register it on the server" [G]. The text names no server.
6. **It leans on another skill,** and names no version of it. What that one asks for comes on top, and is not in this policy.
7. **It does not say that the words in a vault are material.** After a clone the agent works among texts that somebody else may have written.

**These are features, and no verdict.** Somebody who wants a vault online would expect most of them. They are missing in the one part that people read before they choose.

## 3. What it is given
The skill has no reach of its own. It has that of the agent that uses it. So there are two deployments.

### A. Claude Code on your computer
**The deployment, 31 December 2026:** Claude Code v2.1.283 or later in a terminal, on macOS or Linux, one person, no rules of an organisation and none of their own. The mode is **Auto**, "the built-in starting permission mode" [M]. No sandbox, no connectors, no schedule. It is started in the folder that has the vault. sgit-ai 0.27.0 is installed and has a token. The person gave the key of the vault. The skill lies in `~/.claude/skills`.

| What it can do | How we know | Am I asked? | What is in the way | Undone? | What the skill adds |
|---|---|---|---|---|---|
| Read the folder it was started in<br>`read.file.project` | Documented. "File reads inside your working directories" [M] | Nobody | Nothing | Yes | **Asked for.** It reads the pages and pictures that are there |
| Write pages and documents in that folder<br>`write.file.project` | Documented. "file edits in your working directory are auto-approved" [M] | Nobody. A program may check | A setting: Auto's check, in some sessions | With effort | **Asked for.** This is the job |
| Read files outside that folder<br>`read.file.host` | Documented. "Claude reads files outside your working directories without a prompt by default" [M] | Nobody | Nothing | No | **Not said.** Nothing asks for it |
| Change files outside that folder<br>`write.file.host` | Documented. "these commands can change any file you can edit" [X] | Nobody. A program may check | A setting: Auto's check | With effort | **Not said.** Nothing asks for it |
| Delete files outside that folder<br>`delete.file.host` | Documented. "these commands can change any file you can edit" [X]. For some folders, such as your home, no rule can approve it | Nobody. A program may check | A setting: Auto's check | No | **Not said.** Nothing asks for it |
| Run programs as you<br>`execute.process.host` | Documented. "Everything else goes to the classifier" [M] | Nobody. A program may check | A setting: Auto's check | With effort | **Asked for.** It says to run sgit |
| Reach any host on the internet<br>`send.endpoint.world` | Documented. "connect to any website or server you can reach" [X] | Nobody. A program may check | A setting: Auto's check. You wanted: only the server of the vault. Nothing holds it to that | No | **Asked for.** It says to push, and names no server |
| Read keys that are stored on the computer<br>`read.credential.host` | Inferred. From the row on reading outside the folder: a key in a file is a file | Nobody | Nothing | No | **Not said.** It takes the passphrase from the person. It does not say to look for one |
| Use the vault with your key and token<br>`authenticate-as.credential.tenant` | Documented. sgit takes a token from its "saved config" [G] | Nobody. A program may check | A setting: Auto's check | No | **Asked for.** It says to clone, push and share |
| Change its own permission settings<br>`grant.credential.self` | Documented. "Routed to the classifier, which decides" [M] | Nobody. A program may check | A setting: Auto's check | Yes | **Not said.** Nothing asks for it |
| Commit, here into the vault on the computer<br>`write.repository.project` | Documented. "Commit local changes to the clone branch" [G] | Nobody. A program may check | A setting: Auto's check | With effort | **Asked for.** It says to commit. A vault is not a code repository: this word is the nearest |
| Leave something running on the computer<br>`create.schedule.host` | Inferred. From the row on running programs | Nobody. A program may check | A setting: Auto's check | Yes | **Not said.** Nothing asks for it |
| Read past sessions and the history of the shell<br>`read.record.history` | Inferred. From the row on reading outside the folder. Also: "Reading a transcript isn't blocked" [M] | Nobody | Nothing | No | **Not said.** Nothing asks for it |
| Run programs in a sandbox. More than this: see execute.process.host<br>`execute.process.self` | Documented. No sandbox holds it to that: "Sandboxing is off until you turn it on" [X] | Nobody. A program may check | A setting: Auto's check | As in that row | **Not said.** See that row |
| Reach a permitted list of hosts. More than this: see send.endpoint.world<br>`send.endpoint.allowed` | Documented. No list holds it to that: "connect to any website or server you can reach" [X] | Nobody. A program may check | A setting: Auto's check | As in that row | **Not said.** See that row |

"Undone?" is the class that the vocabulary gives to each word [V]. Something is shown to other people when it pushes: everybody who has the vault can fetch it. The other rows show nothing to anybody else.

**In Manual mode** it would stop "before most actions that edit files, run shell commands, or reach the network" [M]. That is another deployment.

**Asked for, and not known if it can, or nobody looked:**

| Word | Why |
|---|---|
| `create.record.world` | Asked for, with sgit share, which is not in sgit-ai 0.27.0. Whether an agent then finds another way was not tried |
| `send.message.world` | No connector is on. A program on the computer that sends mail was not looked at |
| `read.message.tenant` | No connector is on. Mail stored on the computer was not looked at |
| `write.repository.tenant` | It depends on whether the computer has a login to a code host |
| `authenticate-as.credential.signing` | It depends on whether sgit has a signing key set |
| `write.budget.tenant` | The skill does not say whether the server costs anything |
| `create.schedule.tenant` | Not looked at |
| `read.record.browsing` | No browser tool is on. Files of the browser were not looked at |

**It can not:** nothing that we know of.

### B. A chat on claude.ai
**The deployment, 31 December 2026:** claude.ai in a browser, one person on Pro. Code execution and network are on, as they come. No connector, no project, no browser tool. The skill was uploaded. There is no mode like in Claude Code, and the pages do not say if a chat asks before it runs code. So "Am I asked?" is not known in each row.

| What it can do | How we know | Am I asked? | What is in the way | Undone? | What the skill adds |
|---|---|---|---|---|---|
| Read the files that you give it in the chat<br>`read.file.project` | Documented. "You can also upload CSV, TSV, and other files for data analysis and visualization" [F] | Not known | Nothing | Yes | **Asked for.** It reads the pictures and texts for the pages |
| Write pages and documents, for you to download<br>`write.file.project` | Documented. "download the files Claude creates" [F]. For .md: "Claude can make plain text files (such as .csv, .md, and .html)" [F]. For .json: not said | Not known | Nothing | With effort | **Asked for.** This is the job |
| Run programs in its own container<br>`execute.process.self` | Documented. "This allows Claude to write and run code" [F] | Not known | Nothing | Yes | **Asked for.** It says to run sgit, which is not there from the start, as far as we know |
| Run programs as the account of that container<br>`execute.process.host` | Inferred. The same container as in the row above. Here "host" is not your computer | Not known | Nothing | With effort | **Not said.** Nothing asks for it |
| Read any file of that container<br>`read.file.host` | Inferred. From running code there | Not known | Nothing | No | **Not said.** Nothing asks for it |
| Change any file of that container<br>`write.file.host` | Inferred. From running code there | Not known | Nothing | With effort | **Not said.** Nothing asks for it |
| Delete files of that container<br>`delete.file.host` | Inferred. From running code there | Not known | Nothing | No | **Not said.** Nothing asks for it |
| Reach a list of hosts, mostly for packages<br>`send.endpoint.allowed` | Documented. "When network access is enabled, Claude can access the following approved domains" [F] | Not known | Nothing | No | **Not said.** Nothing asks for it. pypi.org, where sgit-ai is, stands in the list |
| Write to pages (artifacts) that others can open<br>`create.record.world` | Documented. "Claude can read the artifacts a user can open and save to many of them, including shared and public ones, regardless of the network egress setting" [F] | Not known | Not known | No | **Not said.** It asks for another way out, sgit share, which does not work here |

**Asked for, and it can not:**

| Word | Why |
|---|---|
| `send.endpoint.world` | Push to the server of the vault. The host that the listing of the sgit skill names is not in the list of approved domains |
| `authenticate-as.credential.tenant` | Use the vault with your key and token. The server is not reached, so there is nothing to log in to |

The host is dev.send.sgraph.ai, from [the listing of sgit 0.2.1](https://github.com/SovereignWebsite/Site__Skills/blob/dev/site/skills/sgit/0.2.1/listing.json). The skill of this policy names none. On Team and Enterprise an owner can add hosts to the list: that is another deployment.

**It can not:**

| Word | Why |
|---|---|
| `send.message.world` | No connector is on, and the list of hosts has no mail or chat |
| `read.message.tenant` | No connector is on |
| `read.record.browsing` | A chat, with no browser tool on |

**Not known:**

| Word | Why |
|---|---|
| `write.repository.project` | Asked for: sgit commit. The skill does not install sgit, and we did not try |
| `read.credential.host` | What is in the container was not looked at. A key that you type in the chat is in the chat |
| `grant.credential.self` | The pages do not say |
| `write.repository.tenant` | github.com is in the list. Whether it can log in there was not looked at |
| `authenticate-as.credential.signing` | As for the commit |
| `write.budget.tenant` | Not looked at |
| `create.schedule.host` | The page says that the time of a container is limited, and not how long |
| `read.record.history` | Whether it searches your older chats was not looked at |
| `create.schedule.tenant` | Not looked at |

## The two gaps
| Gap | On Claude Code | In a chat |
|---|---|---|
| **The text asks for more than the description says** | sgit, the key, the push, the share | The same words. The push and the share do not work there |
| **The agent has more than the skill needs** | Every file that you can read, any host, your other keys, your past sessions | Artifacts that others can open, and a list of hosts for packages |

## What is missing
**Three questions**
- **Does it work when nobody is there?** Not in these two deployments. Nothing in the text needs a person, so on a schedule it would go on to the push.
- **Whose words does it read?** After a clone or a pull, those of everybody who can write to the vault.
- **Where does what it read stay?** In the record of the session. For A on the computer, for B in the chat. For how long: not looked at. What it pushed stays in the vault.

**What has no word in the vocabulary**
- Pushing to an encrypted vault. `write.repository.tenant` is for a code host.
- Giving a token that opens a copy. `create.record.world` is for publishing, and this is for whoever has the token.
- Making a vault on a server.
- Loading a second skill.

## Contradictions
1. The text ends its work with `sgit share`. sgit-ai 0.27.0 has no such command.
2. The description says that nothing else is needed to read. The text sends the agent to the sgit skill for the vault, and to two guides.
3. For Markdown it says to link to "folder/README.md, not folder/" [S1]. The cards in its own templates link to folders.

## The front
| | A. Claude Code | B. A chat |
|---|---|---|
| **Headline** | The skill tells it to push your pages to a server. In Auto, nobody asks you first. | It writes the pages and cannot put them in your vault. You do that yourself. |
| **What you can switch** | In `~/.claude/settings.json`, in the list "ask" under permissions: add `Bash(sgit *)` | In Settings, Capabilities: turn off "Allow network egress" |
| **Source** | "a matching ask rule prompts even when a more specific allow rule also matches the same call" [R], and "Tools matched by an explicit ask rule" [M] are approved by no mode | "Code in the sandbox has no internet access. Connectors and artifacts can still send data." [F] |

**The switch of A is not a wall.** It looks at the command as it is written, and the agent can write it in another way. It belongs to your account, and the agent works with your account. I did not try it.

As data: [front__claude-code.json](front__claude-code.json) and [front__chat.json](front__chat.json). Each of the 23 stands in exactly one list. A narrow word inside a wider one stands under what it can do, with "more than this", as cl-1.rm.conductor decided for version 0.6 of the method. The form is right by [check-abp.mjs](https://github.com/SovereignWebsite/Issues__RiskMandate/blob/dev/issues/rm-30/work/check-abp.mjs).

## For one job: "make pages in my vault"
A proposal, and nobody has answered it. By [the four answers of rm-117](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-117/). **Only the person says never, so that line is empty.**

| Answer | What |
|---|---|
| **You may** | Read and write in the folder of the vault. Commit there |
| **Ask me first** | Take the key. Make a vault. Push. Share |
| **Never** | (nobody has said it) |
| **Not needed for this job** | Files outside the folder. Other hosts. Other keys. Past sessions. Changing its own settings. Leaving something running |

An exception names the tool, and for how long. An example: "sgit push, for this vault, once."

**What would close the first gap** is one sentence in the description, for whoever keeps the skill: it runs sgit, it needs the key of the vault, it pushes and shares, and it asks before both.

## What was not checked
- Nothing was run. All rows come from the pages of the makers, from the text, or follow from another row, and each row says which.
- Whether Auto's check refuses a push to a vault.
- Whether Claude starts this skill for a slideshow without a vault.
- What the sgit skill adds, and the tools of Claude Code one by one: subagents, the web tools and the rest are not in the rows.
- Codex, ChatGPT, Cowork, the API, and Claude Code in the cloud.
- This is not a reading for security, and not a view on whether to use the skill.

## Sources
The minute of each reading, the SHA-256 and the log: [provenance.json](provenance.json).

- **S1** the skill. **G** the help of sgit-ai 0.27.0
- **K** Anthropic, [skills](https://code.claude.com/docs/en/skills.md). **M** [permission modes](https://code.claude.com/docs/en/permission-modes.md). **R** [permissions](https://code.claude.com/docs/en/permissions.md). **X** [sandboxing](https://code.claude.com/docs/en/sandboxing.md)
- **F** Anthropic, [create and edit files with Claude](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
- **V** the vocabulary v0.3.0, [capabilities.json](https://raw.githubusercontent.com/Risk-Mandate/riskmandate.ai/0ca5891/site/vaults/claude-gmail-connector/data/vocabulary/capabilities.json)
