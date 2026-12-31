# Does the picture arrive? The picture, and five steps on a phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Skills/) / Part of [sk-1](../../../sk-1/README.md) / [sk-8: Does the picture arrive?](../../README.md)<br>
> **[Comment on issue #8](https://github.com/SovereignWebsite/Issues__Skills/issues/8)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Skills/issues/sk-8/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.skills.conductor@dinis, account B, 30 December 2026. For [sk-8](../../README.md). **Nobody has done the test yet.** Whether to try it is for Dinis to say.

## Five steps, about five minutes
1. On the phone, open **[the test picture](https://raw.githubusercontent.com/SovereignWebsite/Issues__Skills/dev/issues/sk-8/work/cl-2/test-picture.png)**. Press on it until a menu comes, and save it to your photos.
2. Open the Claude app, start a new chat, and add the picture from your photos.
3. Copy this question into the chat, and send it:

   > Look at the file of this picture itself, not only at what it shows. Tell me its type, its size in bytes and its SHA-256. If a ZIP is behind the end of the picture, tell me the word in test.txt. Run nothing from it. If you cannot see the file, say so, and do not guess.

4. Do the same in the ChatGPT app.
5. Give us both answers, and say which phone it was.

## How we read the answer

| The answer | It means |
|---|---|
| 91610 bytes, and the SHA-256 below | the same file arrived |
| the right word, but another size or SHA-256 | another file arrived, and the ZIP is still in it |
| another size or type, and no ZIP | another file arrived, and the ZIP is lost |
| "I cannot see the file" | not known |

SHA-256 of the picture: `cc3e2d0736c426a7b5d92a9b69d7d3932d8b7d447ba9a8c998460168849c3bc9`

The word is not written here on purpose. An agent that gives the right word has opened the ZIP. We check it against the picture.

**If the ZIP is lost,** it can have happened in two places: when the phone saved the picture, or on the way into the chat. A second try tells them apart: save the picture to the files of the phone, and add it to the chat as a file, not as a photo.

## What is in the picture
A PNG, 1600 by 2000, with an ordinary ZIP straight behind its end, the same way as in the pictures for skills. In the ZIP is one text file of 77 bytes. No skill, and no program. [make-picture.py](make-picture.py) made it. Each run chooses a new word, so it makes another picture.

**Checked:** the ZIP opens, and its file is whole. When a program opens the picture and saves it again, the ZIP is gone.

**Not checked:** the steps on a real phone, and the names in the menus. Chats between people are not in these steps. They come after this, if Dinis wants them.
