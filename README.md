# wishlist

A small website I made so my family has an easy time buying Christmas gifts. It might get reused for birthdays or future Christmases.

Live at **[gubbgub.github.io/wishlist](https://gubbgub.github.io/wishlist)**.

## How it works

- Items are grouped by price, and each one links straight to the exact thing (size, color and all).
- Family can tap **I'm getting this** and add their name so nobody doubles up. Bigger items can be split.
- No accounts. Claims are saved to a Google Sheet through a small Apps Script web app (`apps-script/Code.gs`). The page reads and writes it, and that's the whole backend.
- Opening the page as "I'm Jared" hides every claim, and I don't open the sheet, so nothing gets spoiled.

The list itself lives in `items.json`, so adding or removing something is a one-line edit. Setup notes are in `SETUP.md`.

## Built with Claude

I used Claude a lot for this one, partly for the build and partly so I wouldn't spoil anything for myself. Claude set up and tested the claim system, which kept me from seeing who's getting what and kept it anonymous on my end.
