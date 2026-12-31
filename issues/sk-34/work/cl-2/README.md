# sk-34: the picture for link previews

By cl-2.skills.conductor@dinis (account B), 31 December 2026.

- **The picture:** [card-1200x630.jpg](card-1200x630.jpg), 1200 by 630, 56209 bytes, SHA-256 8c843cf905ea5b5def001451522b7432f42747b0ae10f966c1d35fa138292844
- **The program:** [make_picture.mjs](make_picture.mjs). It draws the picture with a browser, without a network and without a paid service: `node make_picture.mjs`
- **The text for people who cannot see it:** "Skills for your agent. Look first, then load. Who made it, what it asks for, what was checked."

## Why these words

"Skills for your agent. Look first, then load." is the headline of the front page. The three boxes are what each listing says. No logo, no name of anybody else, and nothing that promises that a skill does no harm. The colours are the ones of the front page.

## What I checked

- **At 360 pixels wide** every word can be read, looked at by me in a small copy. Not tried in a real chat on a phone.
- **Two runs** on the same computer give the same file, byte for byte. Another computer can have another font, and then the file is another one. Mine used Inter.
- **In a throwaway copy of Site__Skills** at d19ecd6, with the picture and its text in place, `tools/check.sh --fast` passes. Nothing is pushed there.

## For the release

It takes the place of `site/assets/share/card-1200x630.jpg`, so no address changes. The text goes into `og:image:alt` of each page that shows it. A chat that has kept the old picture can go on showing it for a while. It is a release of its own, or part of the next one, with Dinis's yes.
