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
*(Claude Code fills this in when it adds it.)*
