# CODE-NOTES: the "why" behind the code

Hi Sarah! 👋 The comments inside your code files are short on purpose. When you want the longer explanation of how something works, look it up here. Each section matches a note in the code.

Claude Code adds a section here every time it builds or changes something.

---

## Color control panel
*File: `src/style.css`, the two blocks at the very top (`:root` and `:root[data-theme="marceline"]`).*
Every color on the site is a named variable like `--accent`, and the rest of the CSS says `var(--accent)` instead of typing the color. The first block is Kaz Kaan (the default). The second block is Marceline and only lists the colors that are *different*; anything it doesn't mention falls back to Kaz Kaan. To try a new pink, change `--accent` (borders, bullets, icons) and/or `--heading` (headings) and refresh. The glow's color is stored as plain numbers in `--glow-rgb` (red, green, blue), because glows need a see-through color and that's the easiest way to theme one.
If you ever add a new color, put it in the panel with a name, never type a `#hex` straight into a rule. Quick check: search `style.css` for `#`; it should only show up inside those two blocks.

## Theme switching (Kaz Kaan + Marceline)
*Files: `src/style.css` (control panel, `.theme-toggle`), `src/_includes/layouts/base.njk` (two small scripts + the button).*
How it works, in order:
1. A tiny script in `<head>`, **before** the stylesheet, checks the browser's saved choice (`localStorage`, wrapped in `try/catch` in case a browser blocks it). If it says "marceline" it puts `data-theme="marceline"` on the `<html>` tag. Because this happens before anything is painted, you never see a flash of the wrong theme. No saved choice means Kaz Kaan.
2. The CSS block `:root[data-theme="marceline"]` swaps the variables, so the whole site changes color at once.
3. The button under the nav is a real `<button>`. Its label always says what it will do ("Switch to Marceline" / "Switch to Kaz Kaan"). It starts `hidden` and the script reveals it, so someone with JavaScript off doesn't see a button that does nothing. Clicking saves the choice and also updates `<meta name="theme-color">` (the phone browser bar color).
4. The page-to-page fade (view transitions) is untouched, and each new page sets its theme in `<head>` before it shows, so the fade lands on the right colors. Both themes are dark, so `color-scheme: dark` stays.
To change a Marceline color, edit the second block. To add a third theme, copy that block, rename it (`data-theme="newname"`), and add it to the button script.
**Links:** in Kaz Kaan, links in paragraphs and posts are underlined and the rest are plain pink. In Marceline *every* link is underlined except the nav, the ticket and the tag pills. That's `--link-underline`.
**Images with a black background** (the profile photo and the rating sticker) have `class="blend-black"`. `mix-blend-mode: lighten` means "show whichever is lighter, the picture or the page", so their black turns into the page color on Marceline instead of a black box. On Kaz Kaan it changes nothing.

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
The rating sticker sits at the bottom of the right column, just above the footer. The trick: the page is a grid, and grid columns are all as tall as the tallest one. Making `.sidebar-right` a flex column and giving the image `margin-top: auto` pushes it to the bottom, even if the column's text is short. `align-self: flex-end` right-aligns it. The picture file is 240x360 (twice as big, so it stays sharp on sharp screens) and shows at 120x180. On phones the columns stack, so it centers instead. Alt text: "Rated G by G.O.D.T.C". To change: edit the width in `.game-rating` and the `width`/`height` on the `<img>` (keep the 2:3 shape). It's 120x180. `margin-right: -20px` cancels the sidebar's padding so it hugs the right edge, and `margin-bottom: -10px` nudges it down toward the footer.

## Pixel icons
*Files: `src/assets/icons/*.svg`, `src/style.css` (`.icon`), used in `src/index.njk` (sidebar headings) and `base.njk` (footer).*
The little pink icons next to "Current Status", "Current Mood" and "Last Song" (and the one in the footer) are small SVG files. They're drawn as a *mask*: the icon's shape is cut out of a solid block of `var(--accent)`, so they're always your pink and follow the color panel. Change `--accent` and every icon changes with it. The `<span class="icon icon-cobweb">` is empty on purpose and has `aria-hidden="true"` so screen readers skip it (they're decoration). To add one: drop an SVG in `assets/icons/`, add a line like `.icon-ticket { --icon: url(assets/icons/ticket.svg); }`, then use `<span class="icon icon-ticket" aria-hidden="true"></span>`. `construction.svg` is saved there for the work-in-progress note later (not used yet). Note: masks don't work when you open a page straight from a file, but `npm start` is fine.

## Footer
*Files: `src/_includes/layouts/base.njk`, `src/style.css` (`footer`, `.footer-credit`).*
Two lines under the little button: `discord | email`, then a dim `sonny (cobweb) 2024 - present` in `--text-faint`. The pink line above the footer is gone, so the space comes from `margin-top` on `footer` (raise it for more room). The cobweb is an icon instead of the Batak "ᯓ" letter, which many fonts show as an empty box.

## Icon colors
*File: `src/style.css`, the `:root` panel (`--icon-silver`) and the `.icon-...` lines.*
Cobweb icons are pink (`--accent`). The paperclip and headphones use `--icon-silver` (a dim off-white) so they don't compete with the pink headings. Each icon can set its own `--icon-color`; if it doesn't, it uses pink.

## Ticket glow
*File: `src/style.css`, `.ticket-link:hover`.*
The pink glow on hover is the `drop-shadow(...)` line. Its last number (0.2) is how strong the glow is; the first (6px) is how far it spreads. Raise them for more glow. The tilt and wiggle are unchanged, and the wiggle is skipped for people with "reduce motion" on.

## Post font
*Files: `src/assets/fonts/atkinson-hyperlegible-*.woff2`, `src/style.css` (`@font-face`, `.post-body`, `.post-excerpt`), `base.njk` (preload).*
Blog writing uses Atkinson Hyperlegible, a font made to be easy to read (letters like I, l and 1 look different). It's only used on post text and the little excerpts; everything else keeps JetBrains Mono and VT323. The font files come from the `@fontsource/atkinson-hyperlegible` npm package; I copied the four "latin" files (regular, italic, bold, bold italic) into `assets/fonts/`. Only the regular one is preloaded, and only on pages that show posts (`postFont: true` in the page's front matter turns that on). Post text is 17px with 1.75 line spacing and about 65 characters per line. Links inside writing are underlined so color isn't the only clue.

## Tags (outlined pills + the tags pages)
*Files: `src/_includes/layouts/post.njk` (pills), `src/_includes/post-card.njk` (no tags on previews), `src/tags.njk` (one page per tag), `src/tags-index.njk` (all tags), `eleventy.config.js` (`tagList`), `src/style.css` (`.post-tags a`, `.tag-pill`).*
Tags only show **inside an opened post** now, not on the blog list previews. They're outlined pills: see-through with a thin border in `--tag-color`, and they fill in on hover or when you Tab to them (the focus ring is for keyboard users). Every tag links to its own page, `tags/<tag>.html`, which lists that tag's posts (Eleventy makes one for each tag it finds, so a new tag in a post's front matter just works). `tags/index.html` lists every tag with a count; the `tagList` collection in `eleventy.config.js` is what counts them. The blog page has a "browse by tag" link to it. `tags.njk` has `filter: [... "tagList"]` so Eleventy doesn't mistake that helper list for a tag; if you add another custom collection, add its name there too.

## Previous / All posts / Next
*Files: `src/_includes/layouts/post.njk`, `src/style.css` (`.post-pager`).*
Under each post: "Previous" (the older post), "All posts" (the blog page) and "Next" (the newer one). Eleventy's built-in `getPreviousCollectionItem` and `getNextCollectionItem` find the neighbors using the posts' dates. On the oldest post there's no Previous, and on the newest no Next; an empty `<span>` holds the spot so "All posts" stays centered. On phones "All posts" drops to its own row.

## Back to top
*Files: `src/_includes/layouts/base.njk` (button + script), `src/style.css` (`.back-to-top`).*
A small round button at the bottom-right that appears after you scroll down 400px. It's a real `<button>` with `aria-label="Back to top"`, so keyboard and screen reader users can use it. It scrolls smoothly, except when "reduce motion" is on, then it just jumps. After it scrolls, it moves keyboard focus to the page header (`id="top"`) so you don't lose your place when the button hides itself. Change the 400 in the script to make it appear sooner or later; its colors come from `--accent` and `--card-bg`.
