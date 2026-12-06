# CODE-NOTES: the "why" behind the code

Hi Sarah! 👋 The comments inside your code files are short on purpose. When you want the longer explanation of how something works, look it up here. Each section matches a note in the code.

Claude Code adds a section here every time it builds or changes something.

---

## Color control panel
*File: `src/style.css`, the `:root { ... }` block at the very top.*
All your site's colors live in one spot, as named variables like `--accent`. Everywhere else in the CSS says `var(--accent)` instead of typing the color. Change the color once at the top and it changes everywhere. To try a new pink, edit `--accent` and refresh.

## Ticket (homepage)
*Files: `src/index.njk`, `src/style.css` (`.ticket`), `src/assets/ticket.png`.*
The ticket is a picture. The newest post's title is real text laid on top of the picture's blank area, so it updates itself whenever you publish. `collections.posts | last` means "the newest post". If you redraw the ticket and the title lands in the wrong place, only change the four `--tix-` numbers (they're the blank area's position as a percent of the picture). Long titles get cut off after 2 lines with "...".

## Favicon
*File: `src/_includes/layouts/base.njk`.*
The little tab icon. There are three files: `.ico` (older browsers), a 32px PNG, and an Apple icon for phone home screens. The `?v=2` on the end tells browsers "this is new, don't use your old saved copy." Bump the number if you change the icon again.

## Fonts and the no-white-flash setup
*Files: `src/style.css` (`@font-face`), `base.njk` (preloads, inline style).*
Fonts are hosted on your own site now, and `preload` tells the browser to grab them first, so text doesn't swap fonts as it loads. The tiny inline `html{background:#000}` makes the page dark instantly so there's no white blink.

## Hover borders on blog cards
*File: `src/style.css` (`.post-card`, `.post-full`).*
The border is always there but invisible (transparent), then fades to pink on hover. If it only appeared on hover, the card would jump by a pixel. `:has(:focus-visible)` does the same thing when someone tabs to the link with a keyboard.

## Reduce motion
*File: `src/style.css`, bottom.*
Some people get dizzy from animations and turn on "reduce motion" in their device. That rule makes animations basically instant for them. Always keep it when adding new animations.

## Image sizes (`width` and `height`)
*Files: `src/index.njk` and other pages.*
Putting the picture's real size on the `<img>` lets the browser save the right amount of space before it loads, so nothing jumps. `height: auto` in the CSS keeps the picture from stretching.

## Jamlog widget (Last Song)
*File: `src/index.njk` (the iframe).*
Everything about how the widget looks (spinning disc, glow, glitch, transparent background) is saved inside its long link. Change the design on the Jamlog site and you get a **new link**; paste it into the iframe's `src`. The disc may keep spinning for a bit after you pause because Last.fm is slow to say "stopped."
The iframe is `height="122"` (the widget's real height) and has a `title` so screen readers know what it is. The link is also saved in `docs/jamlog-url.txt`.

## Game rating graphic
*Files: `src/index.njk` (the `<img class="game-rating">`), `src/style.css` (`.sidebar-right`, `.game-rating`), `src/assets/game-rating.png`.*
The rating sticker sits at the bottom of the right column, just above the footer. The trick: the page is a grid, and grid columns are all as tall as the tallest one. Making `.sidebar-right` a flex column and giving the image `margin-top: auto` pushes it to the bottom, even if the column's text is short. `align-self: flex-end` right-aligns it. The picture file is 240x360 (twice as big, so it stays sharp on sharp screens) and shows at 120x180. On phones the columns stack, so it centers instead. Alt text: "Rated G by G.O.D.T.C". To change: edit the width in `.game-rating` and the `width`/`height` on the `<img>` (keep the 2:3 shape). It's 96x144 now (the text on it is still readable); 120x180 was the first size.

## Pixel icons
*Files: `src/assets/icons/*.svg`, `src/style.css` (`.icon`), used in `src/index.njk` (sidebar headings) and `base.njk` (footer).*
The little pink icons next to "Current Status", "Current Mood" and "Last Song" (and the one in the footer) are small SVG files. They're drawn as a *mask*: the icon's shape is cut out of a solid block of `var(--accent)`, so they're always your pink and follow the color panel. Change `--accent` and every icon changes with it. The `<span class="icon icon-cobweb">` is empty on purpose and has `aria-hidden="true"` so screen readers skip it (they're decoration). To add one: drop an SVG in `assets/icons/`, add a line like `.icon-ticket { --icon: url(assets/icons/ticket.svg); }`, then use `<span class="icon icon-ticket" aria-hidden="true"></span>`. `construction.svg` is saved there for the work-in-progress note later (not used yet). Note: masks don't work when you open a page straight from a file, but `npm start` is fine.

## Footer
*File: `src/_includes/layouts/base.njk`, `src/style.css` (`footer`).*
Reads `sonny (cobweb icon) 2024 - present // discord // email`. The cobweb icon replaces the Batak "ᯓ" letter because most fonts show it as an empty box.
