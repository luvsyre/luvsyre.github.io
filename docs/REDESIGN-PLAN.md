# Game Over Diaries — Redesign Plan & Checklist

Everything we've talked through for the big update, in one place: what's
decided, what I'll build, what you need to prepare, and the order we'll do it
in. Nothing here is built yet.

---

## 1. Decisions so far

| Topic | Decision |
|---|---|
| Nav order | Home // About // Blog // Microblog // Journal |
| Polaroid | Build it in CSS (your snippet, cleaned up) instead of a PNG, see 4.19 |
| Sticky notes | Blank PNG backgrounds, text written as real HTML on top |
| VHS cards | Built in CSS (text stays editable), tape strips + logo as PNGs |
| Postcard | Click/tap opens a big pop-up viewer with a Flip button (front and back). Stamp GIF layered separately. Replaces the hover crossfade. See 4.20 |
| Stamps and Buttons | Build the empty grid now, add buttons over time |
| Discord/email inside "about me" card | Mistake, removed (they stay in the footer only) |
| Bullets | Both sidebar lists and blog post lists get a filled disc |
| Flicker | Happens on first load AND when moving between pages |
| Noise texture | Try it, last in the build order, drop it if it hurts |
| Blog font | Post bodies only, picked from a side-by-side test |
| Hosting | Plan around Cloudflare as primary (see section 2) |
| Favicon | New one: you supply it, or I draw pixel-art options (section 4.12) |
| Homepage ticket | CSS ticket removed, replaced by your Canva ticket image; the latest post title is still real text on top (section 4.13) |
| Post borders | No border normally; border fades in on hover. Brighter on the blog list, more muted on an opened post (section 4.14) |
| Music widgets | Staying on **Jamlog** (custom CSS spin + glow). Building our own Last.fm widget is cancelled because Last.fm now charges for API keys (section 4.10) |
| Online Status widget | WidgetStar "Online Status", pulling from Discord, placement still to decide (section 4.10) |
| Theme switching | Planned, see 4.15. Probably after launch unless your mockups are done by about Dec 10 |
| Blog tags | Outlined style like your picture, shown inside posts (not in the previews), plus a tags page (section 4.18) |
| Blog bottom | Previous post / all posts / next post, plus a back-to-top button (section 4.18) |
| Homepage hero (replaces the emoji) | Pixel tape-on-web icon, plus an optional blinking "press play" line (section 4.16) |
| Work-in-progress note | Real text + two small icon images instead of one baked image (section 4.17) |

---

## Status and timeline (goal: live before the new-year post)

Updated Dec 6. The goal is still to go live by about **Dec 23**, which leaves
a week of buffer for your end-of-year post.

**Done so far:** foundation update (built), three favicon options, guides,
Jamlog spin + glow CSS, Cloudflare research.

| When | What | Who |
|---|---|---|
| Dec 6 to 8 | Apply the foundation update on the `redesign` branch (`APPLY-FOUNDATION-UPDATE.md`) and tell me what you see. Send: lighter-theme mockups, final Jamlog URL, favicon choice, WIP note choice, hero choice | You |
| Dec 6 to 12 | **Blog upgrades** (outlined tags, prev/next/all posts, back-to-top), hero, WIP note, favicon wired in, footer, pixel icons, rating graphic | Me, as your files arrive |
| Dec 8 to 15 | **About page** (CSS polaroid, VHS cards, sticky notes, postcard viewer, stamps grid) and the widgets (Jamlog swap-in, Online Status) | Me + you |
| Dec 10 to 16 | **Theme switching** (stretch goal, only if the mockups are in by about Dec 10). Plus RSS feed if time | Me |
| Dec 15 to 20 | Connect Cloudflare, full test checklist (section 6) on the preview link | You, with me |
| Dec 21 to 23 | Merge `redesign` into `main`, go live, disable the old GitHub deploy | You, with me |
| Dec 24 to 31 | Buffer, then your end-of-year post using `GUIDE-1-HOW-TO-BLOG.md` | You |

**What can slip without hurting:** noise texture, blog font test, theme
switching, RSS. **What can't:** the About page, favicon, Cloudflare and the
blog upgrades. If we run short, we cut from the first list.

**One recommendation:** ship the launch with one theme and add theme
switching in January. The foundation already keeps every color in variables,
so the groundwork is done. Switching themes means testing every page twice
and checking every image with a dark background baked in, and that's the
kind of thing that eats the buffer week.

**Guides you have now:**
- `APPLY-FOUNDATION-UPDATE.md`: how to put this update into your project
- `GUIDE-1-HOW-TO-BLOG.md`: writing and publishing posts
- `GUIDE-2-GITHUB-PAGES-TO-CLOUDFLARE.md`: the move, step by step

---

## 2. Hosting plan

**The repo stays no matter what.** Cloudflare deploys *from* your GitHub repo,
so there's nothing to "move" except where the site is served from. The repo
(plus a local clone) is your real backup.

**One conflict to know about:** GitHub Pages on a free account only works
with a **public** repo. If you make the repo private, GitHub Pages stops
publishing. So "keep GitHub Pages as a live backup" and "keep my code private"
can't both be true at once. Pick one:

- **Public repo:** GitHub Pages can keep running as a true fallback host.
- **Private repo:** Cloudflare is the only host; your fallback is redeploying
  an older commit (Cloudflare keeps a deployment history you can roll back
  to — confirm in the dashboard).

A private repo hides your source code, not your Last.fm API key (it still
ships to the browser inside the JS file). That's fine, it's a read-only key.

**Cloudflare Pages or Workers?** Cloudflare now recommends Workers with static
assets for *new* projects and treats Pages as supported but in maintenance
mode. Both can host your 11ty site. Pages is simpler and you've used it
before; Workers is where new features go. Low stakes either way (there's a
documented Pages-to-Workers migration). Follow whatever the dashboard steers
you to at setup time.

**Settings you'll need either way:**
- Build command: `npm run build` (check `package.json` for the exact script
  name that runs Eleventy once)
- Output directory: `_site`
- Set the Node version to match your local one (a `.node-version` file or a
  `NODE_VERSION` variable; check Cloudflare's build docs at setup)
- If you choose Workers: a small `wrangler.jsonc` pointing at `_site` (I'll
  write it with you)
- Delete or disable `.github/workflows/deploy.yml` once Cloudflare is
  primary, otherwise two systems build every push

**Safe order (nothing breaks along the way):**
1. Keep the repo public and GitHub Pages live
2. Connect the repo to Cloudflare; confirm the site looks identical on the
   free `*.pages.dev` / `*.workers.dev` address
3. Build the redesign on a branch and review it on the branch preview URL
4. Merge the branch (site goes live on both hosts)
5. Buy the domain, point it at Cloudflare
6. Update every place that links to `luvsyre.github.io` (Tumblr descriptions,
   Discord bio, etc.)
7. *Only then*, if you still want private code, flip the repo to private and
   let GitHub Pages shut off

---

## 3. Build order

Everything happens on one branch called `redesign` and gets merged once.

1. **Foundation:** color variables, muted glow, flicker fixes, bullets,
   post-border hover, blog font test, new favicon, ticket image
2. **Icons + small pieces:** pixel icons, footer, game rating graphic
3. **Blog upgrades:** outlined tags, tags page, prev/next/all posts, back to top
4. **Widgets:** Jamlog swapped in with its new URL, Online Status
5. **About page:** all sections, new nav link
6. **Theme switching** (stretch) and **RSS** (small)
7. **Noise texture** (optional, last)
8. **Test checklist (section 6), then merge**

---

## 4. What I'll build, and how

### 4.1 Muted colors (CSS variables)
Defined once at the top of `style.css` so testing a new shade later is a
one-line edit.

| Use | Color | Contrast on black | On #0a0a1a card |
|---|---|---|---|
| Inactive nav, secondary links | `#c9a8d6` | ~10:1 | ~9.4:1 |
| Body text | `#e8e2ec` (or `#d9d2dd`) | ~16.5:1 / ~14:1 | ~15:1 / ~13:1 |
| Timestamps, work-in-progress note | `#8e7d97` | ~5.5:1 | ~5.2:1 |
| Names in the About cards | `#d6b4d2` | ~11:1 | ~10.6:1 |
| Accent (unchanged) | `#ea59d7` | ~6.9:1 | ~6.4:1 |

All pass the 4.5:1 readability minimum. `#8e7d97` is the lowest, so keep it for
small secondary text, not anything long.

### 4.2 Softer glow
Roughly halve the text-shadow strength (about 0.6 to 0.3 opacity, slightly
smaller blur) on the title, link hovers, and the status.cafe name. Controlled
from one variable.

### 4.3 Flicker fix (first load and page-to-page)
Both symptoms point at the same thing: the browser showing a white default
background for a split second before your CSS and fonts arrive. Fixes:
1. `<meta name="color-scheme" content="dark">` plus `color-scheme: dark` in CSS
2. A tiny inline `<style>` in `<head>` setting the background to black, so the
   very first paint is already dark
3. Self-host JetBrains Mono and VT323, preload them, `font-display: swap`
4. Reserve space for late widgets (status.cafe, mood image) with `min-height`
   so the layout doesn't jump
5. Only animate `transform` and `opacity`
6. Optional: cross-document view transitions for smoother page changes in
   browsers that support them

The old jamlog iframe also loads on a gray background, so replacing it may
fix some of this by itself.

**How to reproduce it for testing:** DevTools, Network tab, tick "Disable
cache", set throttling to "Fast 3G", then reload. Test in Firefox and Chrome.

### 4.4 Bullets
Your global reset (`* { padding: 0 }`) pulled the list indents out, and the
sidebar lists use a text "•" character, which looks like a small circle in a
monospace font. Fix: real `list-style: disc` with a pink `::marker`, left
padding restored, and nested lists forced to disc too. Applies to sidebar
lists and blog posts.

### 4.5 Pixel icons
Replace the emojis with PNGs in `assets/icons/`, displayed at 2x with
`image-rendering: pixelated` (that's the right use for it). Emojis inside
post titles are content, so they stay.

### 4.6 Noise texture
Tiny tiled PNG (a few KB) at roughly 3 to 5 percent opacity, plain blending.
Blend modes like overlay do nothing on pure `#000`. A fixed full-screen
overlay can cause scroll jank on weaker devices, so I'll test with it on and
off, and it comes out with one line if it hurts.

### 4.7 Blog post font
Scoped to `.post-body` only. Headings stay VT323, the rest of the site stays
JetBrains Mono. I'll render one real post side by side in:
- **Literata** (book serif, diary feel)
- **IBM Plex Sans** (clean, pairs with a mono)
- one wildcard of your choice, or **Newsreader**

Also tuning line length (~65 characters) and size (16px+) while I'm there.

### 4.8 Footer
Something like: `sonny ᯓ 2024 - present // discord // email`
- **Confirm "sonny"** is what you want credited (everywhere else you're
  luvsyre / Say)
- The "ᯓ" is a Batak letter that most fonts, including JetBrains Mono,
  don't have. Many devices will show a blank box. Use a pixel icon or a
  common symbol like ✦ instead, and test on your phone.

### 4.9 Game rating graphic
Right-aligned, just above the footer, about 100 to 120px wide. Alt text will
include the rating wording since the text is inside the image.

### 4.10 Music and status widgets

**What changed.** From December 1, Last.fm requires the owner of an API key
to have a Pro subscription (about 5 euros a month), and new keys need Pro too.
That's why your own key gave "Pro Required." So the custom Last.fm widget
(`lastfm-widget/` folder, the spinning-CD-by-hand plan, the console test in
section 7) is **retired**.

**Decision: stay on Jamlog** (fast.jamlog.lol). Its page says the owner pays
Last.fm to keep it running. The risk is that if they ever stop, it breaks for
everyone. Backups if that happens: WidgetStar "Now Playing" or Snoozeds
`lastfm-embed`. Swapping is a one-line change, so we're not locked in.

**Where the widget runs.** In each visitor's own browser, inside the iframe on
your homepage. You never need a tab open for other people to see it.

**What's set up (record of what works):**
- Turn on the **Custom CSS** panel (it's off by default). It holds 4,000
  characters.
- Click **Load current styles** once to get your widget's own CSS, then add
  the animation lines.
- The **spin must go on the picture** (`[data-el="art"] > img`), not the
  wrapper around it. That's the version that loops. A 6-to-10 second turn
  with `infinite`.
- The **glow** is a soft `drop-shadow` on the same picture (3px at 15%
  strength breathing to 8px at 40%), so it hugs the cover.
- A `prefers-reduced-motion` block turns both off for people who ask.
- Each element's four editor triggers (Widget load, Song change, Playing,
  Paused/stopped) must say **None** on the art, or an old animation will
  override the CSS.
- **Song change:** the `tape-glitch` animation on the title, artist and album
  pieces, about 400 ms.
- **Every edit makes a new URL** (the design lives in the link). After the
  last edit, copy the new URL and send it to me, or replace the iframe's
  `src` in `src/index.njk` yourself.
- Widget size from your CSS is **210 x 122 px**. I'll set the iframe to that
  so nothing jumps while it loads.

**Open: stopping the spin when music pauses.** The CSS can't tell if music is
playing, and the widget only learns about pausing when Last.fm clears its
"now playing" flag, which depends on your music app. Options, best first:
1. Look for the widget's paused-display setting (hide when paused).
2. Dim the cover on the **Paused/stopped** trigger with a tiny animation:
   `return [{ opacity: 1 }, { opacity: 0.35 }];`
3. Experiment: the lime-box test on the pause element, then
   `:has([data-el="pause"]) [data-el="art"] > img { animation-play-state: paused; }`
   Note your pause symbol sits under the art (z-index 1 vs 2), so you can't
   see it. The test shows whether it's only present while paused.
4. Accept it as a decorative spin, or drop the spin and keep only the glow.

**Online Status widget (WidgetStar).** Shows whether you're online. It can
pull from Steam, Discord, Last.fm, Roblox or Osu!. It's an embed script,
created Aug 2026 and still marked "in development." Use **Discord** as the
source (not Last.fm, which may have the same Pro problem). Things to check
in your dashboard: custom CSS or color options, whether a "powered by" label
shows, and what permission Discord asks for (read that screen before you
approve). Placement ideas:
- **A.** A small line in the right sidebar under your status.cafe box
- **B.** In the footer next to "discord", like `sonny // online`
- **C.** Top-right of the nav bar
I'd go with A or B. I'll reserve its space so the page doesn't jump, and it
sits inside a box that collapses quietly if the script ever fails to load.

Links: https://fast.jamlog.lol/wiki/custom-css , https://github.com/oyuh/music-widget ,
https://widget.st/widget/online

### 4.11 About page
New `src/about.njk` using the shared layout, plus an About link in
`base.njk` (second in the nav).

| Section | Build notes |
|---|---|
| Polaroid + "best viewed with an open mind" | Built in CSS (section 4.19), slight tilt, straightens on hover |
| About me (VHS card) | CSS card, pink offset shadow, tape strip, VHS icon; your draft text, names in `#d6b4d2` |
| Three sticky notes | Blank PNGs + HTML text in a handwriting font |
| About the site (VHS card) | Same card style, spiderweb icon, logo PNG overlapping the left corner |
| Postcard | Front thumbnail on the page; click/tap opens a big viewer with a Flip button for the back (section 4.20); stamp GIF as its own layer; keyboard accessible |
| Stamps and Buttons | Empty grid driven by one data file (add a button = one line) |

Accessibility notes: real text stays real text (not baked into images),
decorative images get empty alt text, meaningful ones get descriptive alt
text.

### 4.12 New favicon

Right now `src/assets/favicon.ico` holds 16, 32 and 48px sizes, and
`base.njk` has one `<link rel="icon">` line. I'll replace the file and add the
phone and tablet versions.

**What to give me (pick one):**
- **You draw it:** a square image, transparent background.
  - Pixel art: draw at **32x32 or 64x64** with hard edges (no smoothing,
    no anti-aliasing). I scale it up cleanly so it stays crisp.
  - Smooth/illustrated: any square size **256x256 or bigger** (512x512 is ideal).
- **I draw it:** tell me the idea (cassette, ticket, spiderweb, a tiny
  console...) and I'll make 3 pixel-art options for you to choose from.

**Design tips, because it displays at 16x16 in a browser tab:**
- One bold shape, 2 or 3 colors. Thin lines and small details disappear.
- No text, except maybe a single letter.
- Keep the art inside the middle 80% of the square. Phone home screens
  round and crop the corners.
- It will sit on a dark tab in some browsers and a light tab in others, so
  check it on both. Magenta #ea59d7 works on both.

**What I'll produce and wire up:**
- `favicon.ico` (16, 32, 48px)
- `favicon.svg` (if it's pixel art, so it's perfectly sharp at any size)
- `apple-touch-icon.png` at 180x180 (iPhone home screen; it gets a solid
  black background because iOS doesn't allow transparency)
- `icon-192.png` and `icon-512.png` (Android and "add to home screen")
- The matching `<link>` lines in `base.njk`

**Know this:** browsers cache favicons very hard. After it's live, you may
keep seeing the old one. Hard refresh (Ctrl+Shift+R), or open the site in a
private window. I'll add a `?v=2` to the link so it updates for visitors.

### 4.13 Homepage ticket image

**What changes:** the CSS ticket (`.ticket-link` in `src/style.css`, lines
107 to 185, and its markup in `src/index.njk`) gets removed. Your Canva image
takes its place.

**Good news:** the link already updates itself. `index.njk` finds your newest
post (`collections.posts | last`), so the ticket always points at it. I keep
that part. Only the look changes.

**How it works:** the image is the ticket, with a blank area for the title.
The newest post's title is real text placed on top of that blank area, so you
never have to redo the image when you post. The whole ticket is one link.

**Export from Canva:**

| Setting | Value |
|---|---|
| Format | PNG, **transparent background** (Canva needs Pro for this; if you don't have it, see the tip below) |
| Size | **720px wide**, about **720x260 to 720x290** (a ratio of roughly 2.5:1 to 3:1). It shows at about 360px, so this stays sharp on retina screens |
| File size | **Under 100KB.** Run it through squoosh.app or tinypng.com |
| Orientation | **Flat, not tilted.** I tilt it slightly in CSS and add a small wiggle on hover. A tilted PNG would look jagged |
| Edges | Notches, torn edges and rounded corners must be transparent, not black or white |
| File name | `ticket.png` (lowercase, no spaces) |

**What to bake into the image:** static words only, like "ADMIT ONE",
"TAKE A TICKET", barcode, stars, a number. Nothing that changes.

**What to leave blank:** a clear rectangle for the post title.
- Make it about **60% of the ticket's width and tall enough for 2 lines**.
  Long titles happen, like the 68-character *Notes from "My Morning Routine"
  by Benjamin Spall & Michael Xander*. I'll shrink and cut off anything that
  doesn't fit with "...".
- Tell me where it is. In Canva, put a plain rectangle there, click it,
  open **Position**, and send me X, Y, width and height (at your 720px size).
  Then delete the rectangle.
- Tell me the ticket's paper color there (dark or light), so I can pick text
  that's readable: magenta VT323 on dark, near-black on light.

**What I'll build:**
- A fixed-ratio box, so the page doesn't jump while the image loads
- Title text over the blank area, with an accessible label such as
  "Take a ticket: read *[post title]*"
- Hover/focus: a small wiggle and a softened glow. It stops completely when
  "reduce motion" is on
- A visible focus outline, so keyboard users can find it
- Image uses `loading="eager"` and a set width/height, since it sits at the top

**Tip if you don't have Canva Pro (no transparent export):** put the ticket on
a solid #000000 background. The site's background is pure black, so it'll blend
in. The notch cutouts will look right. Only the tilt and glow will look a bit
different, and I can adjust.

### 4.14 Post borders (hover only)

Right now the always-on pink border comes from two rules in `src/style.css`:
`.post-card` (blog list, line 381) and `.post-full` (opened post, line 435).

**New behavior:**

| Where | Normally | On hover | Keyboard focus |
|---|---|---|---|
| Blog list cards (`.post-card`) | No visible border | Full #ea59d7 pink, fades in | Same as hover |
| Opened post (`.post-full`) | No visible border | Muted pink, about 35% strength | Same, softer |
| Touch screens (phones, tablets) | No border | No border (hover doesn't exist there) | Same as above |

- I use a **transparent** 1px border normally, not "no border". Then nothing
  shifts by a pixel when it appears.
- The fade takes about 0.2 seconds, and it's instant for "reduce motion".
- Keyboard users get the same border through `:focus-within`, so tabbing to a
  card's link shows it too.
- Applies to the tag pages too, since they reuse `post-card.njk`.

### 4.15 Theme switching

**How the tutorial you linked works.** It says a theme switcher needs two
things: saving the visitor's choice in their browser with JavaScript, and
separate CSS styles for each theme. It keeps a list of themes and a function
that removes the old theme class and adds the new one.

**How we'll do it.** The foundation update already moved every color into
variables (`:root { --accent: ... }`). So a theme is just a second set of
values:

```css
:root                    { --bg: #000000; ... }   /* classic (what you have now) */
:root[data-theme="soft"] { --bg: #0a0a1a; ... }   /* the new palette */
```

- The choice is saved with `localStorage` (inside try/catch, since some
  browsers block it).
- A **tiny script goes in the `<head>`, before the CSS**, and sets the theme
  before the page paints. If it ran later, you'd get a flash of the wrong
  theme, which is exactly the flicker we just fixed.
- The toggle is a real `<button>` with a text label (`theme: classic / soft`)
  and `aria-pressed`, so keyboard and screen reader users can use it.
  Without JavaScript the site just stays on the default theme.
- Where: footer on every page, and near the top of blog posts.

**Is your palette a "lighter mode" or a softer dark?** Your page background
is `#0a0a1a`, which is a near-black indigo, so I'm reading it as a **softer
dark theme**, not a white-background light mode. If you meant a true light
theme (pale background), tell me. That needs different pinks: your `#ea59d7`
on white is only about 3:1, which fails for body text (it needs 4.5:1), so
we'd darken it to around `#b0299d` for text on light backgrounds. Send me the
mockups either way.

**Your palette, as variables, with real contrast numbers** (checked against
`#0a0a1a`; 4.5:1 is the minimum for normal text):

| Variable | Color | Used for | Contrast | OK for text? |
|---|---|---|---|---|
| `--bg` | `#0a0a1a` | page background | | |
| `--widget-bg` | `#0f0b1c` | widget boxes | | |
| `--ticket-bg` | `#120c22` | ticket | | |
| `--accent` | `#ea59d7` | headings, borders, links, glow | 6.4 | yes |
| `--accent-bright` | `#ff7ae6` | active nav, ticket numbers, pull quote | 8.6 | yes |
| `--link-hover` | `#ffb3f0` | link hover | 12.1 | yes |
| `--pink-muted` | `#c9a8d6` | other nav items, secondary links | 9.4 | yes |
| `--text` | `#e8e2ec` | main text | 15.4 | yes |
| `--text-soft` | `#d9d2dd` | body paragraphs | 13.3 | yes |
| `--text-faint` | `#8e7d97` | dates, labels, small notes | 5.2 | yes, but close to the line, so keep it 12px or bigger |
| `--line-faint` | `#5a4a63` | `//` separators, tag borders, the `>` | 2.4 | **decoration only** |
| `--divider` | `#2c2140` | divider lines | 1.3 | **decoration only** |

The two low ones are fine as decoration because the words next to them carry
the meaning. Just never use them for text, and don't rely on a `#5a4a63`
border to show where a button is (use `--text-faint` or brighter for buttons
and form fields).

**Accessibility idea: a "reading mode" for the blog.** You said you'd like
to fix accessibility without losing the aesthetic. A good fit is leaving the
site as it is and adding an optional **reading mode** toggle on blog posts
only: slightly bigger text, more line spacing, higher-contrast text color, no
glow, and a plainer font. Visitors who find the look hard to read can flip it,
and everyone else never sees it. It's the same switching mechanism, so it
costs very little once themes exist.

**The catch with images.** Anything with a dark background baked in will look
wrong in a different theme. Your work-in-progress note is a good example
(it's an opaque image on black, 394 x 45). That's one more reason to make
assets transparent.

**Timing:** see the recommendation in the timeline. The mockups you offered
are what I need first.

Link: https://alphacentauri.neocities.org/tutorials/javascript-tidbits

### 4.16 Homepage hero (replacing the 📼🕸️ emoji)

The emojis look different on every device, and they're the only emoji left in
that spot. Options for filling the space:

| Option | What it is | Notes |
|---|---|---|
| **A. Pixel tape-on-web** | Your favicon option C scaled up (64px, crisp pixels, soft glow) | Matches the favicon, theme-proof, I can make it now |
| **B. Logo image** | `game-over-diaries-logo.png` (tapes on web) at about 160px | Strongest branding, but it's the same picture as the About card |
| **C. Blinking prompt** | Real text like `> press play_` with a blinking cursor | Pure CSS, accessible, no image. Stops blinking for "reduce motion" |
| **D. Pixel icon row** | Three small pixel icons (tape, web, ticket) in a row | Fits with the pixel icon plan |

**My pick: A plus C**, a small pixel tape-on-web with `press play` under it.
It fills the gap, fits the VHS/arcade look, and costs no extra image weight.
If you choose the pixel tape, I'll export it from the favicon you pick, so
the two match.

### 4.17 Work-in-progress note

Your image is 394 x 45 and about 5KB, opaque with a black background.
Problems with using it as is: the text is baked into a very small image (so
it's blurry on retina screens and can't resize), a screen reader needs alt
text that repeats the sentence, and the black background won't match if you
add theme switching.

**Better:** keep the sentence as **real text**, and use the two hazard signs
as small images on each side. Export just the sign once, as a transparent PNG
at 64 x 64 (shown at 32 x 32); I'll mirror or reuse it for the other side. The
text then follows the theme colors, and you can reword it without redrawing.

**If you keep the image anyway:** export it at 2x (about 790 x 90, shown at
395 x 45), transparent, and I'll add alt text with the full sentence.

### 4.18 Blog: tags, bottom navigation, back to top

**Tags.** Restyled like your picture: transparent background, 1px pink
border, small pink text, a bit of padding, and a brighter border on hover
(the filled `#f2ccee` pill goes away).
- **My recommendation: show tags inside opened posts only**, not in the
  previews. Cards are cleaner, and tags (which are links) aren't nested
  inside a clickable card.
- To keep tags findable, I'll add a **tags page** (`/tags/`) listing every
  tag with a post count, linked from the blog page. The tag pages already
  exist, so this is a small job.
- If you'd rather keep them in previews, I can show them there as small plain
  text. Your call.

**Bottom of each post.** A small navigation row: `previous post`, `all
posts`, `next post`. Eleventy has built-in helpers for finding the previous
and next item in a collection, so these stay correct automatically as you
add posts. It's wrapped in a labeled navigation region for screen readers.

**Back-to-top button.** Your posts are long, so a small fixed `↑ top` button
in the bottom-right corner that appears after you've scrolled a bit.
- It's a real link to the top of the page, so it works even if JavaScript
  fails; a tiny script only decides when to show it.
- Smooth scrolling is turned off for "reduce motion".
- At least 44 x 44px so it's easy to tap, and it won't cover text on phones.
- On blog posts only (plus the tags pages if you want).

### 4.19 Polaroid: CSS or picture?

**My opinion: use CSS** (your snippet, cleaned up).
- **Pros:** the photo can be swapped without going back to Canva; a caption
  stays real text (editable, readable by screen readers); it's crisper and
  usually lighter than a PNG; it adapts to theme and screen size; easy hover
  effect (straighten on hover).
- **Cons:** less handmade texture (no fold, tape or grain unless we add it),
  and the photo needs to be cropped to a square-ish shape first.

**Fixes to your snippet:**
- The `!important` lines are protection against someone else's stylesheet
  (it's a snippet from a generic site). Your site doesn't need them.
- **The shadow won't show on your site.** `rgba(0,0,0,0.12)` on a black page
  is invisible. Use a pink one instead, like `rgba(234, 89, 215, 0.35)`.
- Put the photo and caption in a `<figure>` with a `<figcaption>`, and give the
  image real `width` / `height` and alt text.
- Slightly warm white (`#f6f1f4`) is easier on the eyes than pure `#fff` on a
  dark page.

```html
<figure class="polaroid">
  <img src="assets/polaroid.jpg" width="150" height="150" alt="Describe the photo here">
  <figcaption>caption in a handwriting font</figcaption>
</figure>
```

```css
.polaroid {
  position: relative;
  width: 170px;
  margin: 10px auto;
  padding: 10px 10px 34px;
  background: #f6f1f4;
  border: 1px solid #cfcfcf;
  box-shadow: 5px 5px 0 rgba(234, 89, 215, 0.35);
  transform: rotate(-3deg);
  transition: transform 0.25s ease;
}
.polaroid:hover { transform: rotate(0deg); }
.polaroid img { display: block; width: 100%; height: auto; }
.polaroid figcaption {
  position: absolute; left: 0; right: 0; bottom: 8px;
  text-align: center; font-size: 14px; color: #2a2230;
}
```

**Photo spec:** a square crop, 300 x 300 px (it displays at about 150), JPG,
under 60KB.

### 4.20 Postcard (updated)

**New plan:** the page shows the **front** as a small thumbnail. Click or tap
and a big viewer opens (the browser's built-in `<dialog>`), with a **Flip**
button to see the back. Esc, a close button, or clicking outside it closes
the viewer. That's the "opens like another page" effect from the site you
liked, with a flip added since you have both sides, and it works on phones
(no hover needed). If you'd rather have the simplest version, a plain link
that opens the picture is easier, but the viewer is nicer and only needs
about 15 lines of script.

**What I saw in your two images:**
- Both are **1650 x 1275** (ratio about 1.29:1). The back is 179KB, but the
  **front is 1.29MB, too heavy**. Compress it (JPG or WebP, about 300KB at
  1400px wide).
- **Make a small thumbnail** of the front for the page: about **840px wide**
  (it shows at about 420px), under 100KB. The big one only loads when someone
  opens the viewer.
- **Back:** a divider line, four address lines on the right, a postmark
  (waves) at the top right, and a spiderweb at the bottom left. The left half
  is empty, which is where the message goes.
- **The stamp:** the top-right corner past the waves (right of about
  x = 1470) is empty. That's the spot for the stamp GIF as its own layer.
  Tell me the stamp's size and I'll place it, as a percentage so it stays put
  at every size.
- **The message** will be real text laid over the left half in a handwriting
  font, so you can edit it and screen readers can read it. Alt text will
  describe both sides.
- If the figure on the front is someone else's artwork, a small credit line
  is good manners.

### 4.21 Site improvements suggested to you

| # | Suggestion | Verdict |
|---|---|---|
| 1 | Compress heavy images by hand (Squoosh) | **Yes.** The postcard front is the next one to fix |
| 2 | Set `width` / `height` on every image | **Yes**, already doing it |
| 3 | RSS feed | **Yes, small job.** Your `eleventy.config.js` uses the older `module.exports` style, which some plugins don't like. So instead of a plugin, I'd write the feed as a normal template (`src/feed.njk`) that lists your latest posts. No config conversion. It needs your site address, so I'll keep it in one setting (use the `.pages.dev` link for now, switch when you get a domain). Plus a feed link in the footer and `<head>` |
| 4 | Automatic image resizing plugin | **Skip for now.** Manual compression is enough for the number of images you have |
| 5 | Footer `ᯓ` symbol may show as a blank box | **Yes, test on your phone.** Fallback is `✦` or a pixel icon |
| 6 | Hover-only effects must also work by touch and keyboard | **Yes.** Applies to the post borders, ticket, postcard viewer, tags and the theme button. It's in the test list |
| 7 | Page transitions are optional | Already in the foundation as a progressive extra. Browsers that don't support them just skip it |
| 8 | Email in the footer can be scraped by spam bots | **Your call.** It's already public from the old site. If spam shows up, we hide it with a tiny script that assembles the address |

---

## 5. Your checklist

### Files and branch setup

- [x] **Project zip received.** I opened it and read your real files (see
      "Things I found in your project" below). I don't need anything more
      from the project right now.
- [ ] **Create the `redesign` branch** in GitHub Desktop: top bar, **Current
      Branch**, **New Branch**, name it `redesign`, based on `main`, click
      **Create Branch**. Do all redesign work on it. Your live site only
      changes when `main` changes, so nothing breaks while we work.
- [ ] **How we'll trade files:** I'll send you changed files (or a zip of
      `src/`). You copy them into your project folder on the `redesign`
      branch, run `npm start`, look at it, and tell me what to change. You
      commit when you like it. I can't touch your repo directly.
- [ ] Keep sending **new** zips only if you change files yourself in
      between. Same method as before: copy the folder, delete `node_modules/`,
      `_site/` and `.git/`, zip it.

### Assets to export
- [ ] **Favicon:** your drawing (pixel art 32x32 or 64x64 with hard edges, or
      any square image 256px+, transparent background), or tell me the idea
      and I'll draw 3 options (section 4.12)
- [ ] **Ticket image:** `ticket.png`, 720px wide (about 720x260 to 720x290),
      transparent, flat/untilted, under 100KB, with a blank title area.
      Also send the title area's X, Y, width, height and the paper color
      (section 4.13)
- [ ] **Pixel icons** (about 7): spiderweb, paperclip, headphones, ticket,
      VHS tape, construction sign, plus whatever else you want. 16x16 or
      24x24 PNG, transparent background.
- [ ] **Game rating graphic:** transparent PNG at 2x display size (about
      200 to 240px wide)
- [ ] **Postcard front** and **back**: same dimensions, transparent corners,
      **stamp NOT baked in**, about 2x display size
- [ ] **Stamp GIF:** separate file, kept small; tell me its size and where it
      sits on the card
- [ ] **Sticky notes:** 3 blank PNGs (pink, blue, pink), transparent
      background, compressed
- [ ] **Polaroid photo:** square crop, 300 x 300 px JPG, under 60KB (the frame is built in CSS, section 4.19)
- [ ] **Tape strip(s):** transparent PNG
- [ ] **Logo PNG** for the "about the site" card corner
- [ ] **Hero:** tell me A, B, C or D (section 4.16)
- [ ] **Work-in-progress icon:** the hazard sign alone, transparent PNG at 64 x 64 (section 4.17)
- [ ] **Postcard files, compressed:** front about 300KB at 1400px wide, plus an 840px-wide thumbnail of the front under 100KB (section 4.20)
- [ ] **Lighter-theme mockups** (section 4.15)
- [ ] **Final Jamlog widget URL** (after your last edit)
- [ ] **Online Status:** the embed code, a screenshot of its settings, and where you want it (4.10)

### Things I found in your project

Read these. A few save you trouble.

1. **Two copies of your style and homepage.** There's a `style.css` (189
   lines) and an `index.html` at the very top of the project, and also
   `src/style.css` (745 lines) and `src/index.njk`. Eleventy only builds
   from `src/`, so the top-level ones are **leftovers from the old site and
   do nothing**. If you edit them, nothing changes. Always edit the ones in
   `src/`. I'd like to delete the leftovers on the `redesign` branch so they
   can't trip you up. Tell me if that's OK.
2. **Your files have spaces in their names:** `Guideau muted.png`,
   `cooltext luvsyre logo.png`, `Game Over Diaries new logo.png`. They work,
   but spaces turn into `%20` in links and cause rare bugs. I'll rename them
   (`guideau-muted.png` and so on) and update every reference. Name your new
   files that way too: lowercase, dashes, no spaces.
3. **Some images are heavy.** `Guideau muted.png` is 525x600 and **799KB**,
   and `site-button-88x31.gif` is 88x31 but **130KB**. The big one is part
   of the flicker problem, since the page jumps when it pops in. I'll resize
   and compress them (same look, much smaller) and set width and height so
   the layout stays still while loading. `Game Over Diaries new logo.png`
   (500x500, 255KB) isn't used on any page yet. Is that the logo for the
   About card?
4. **Your Last.fm username is `luvsyre`.** I decoded it from your jamlog
   embed, so v2 can use it without guessing. Your Last.fm API key is not in
   the project, which is correct. It goes in only when I wire up v2.
5. **Widgets that load late cause layout jumps.** The status.cafe script
   and the imood image arrive after the page paints. I'll reserve space for
   both (part of the flicker fix, section 4.3).
6. **Small inline styles on the homepage.** The big 📼🕸️ line and the "work
   in progress" note have styles written directly in `index.njk`. I'll move
   them into the CSS so the new muted colors apply to them.
7. **Your deploy workflow uses Node 20.** That version has reached end of
   life, so I'll bump it to 22 in `deploy.yml` (and you'll set the same
   Node version if you use Cloudflare). Nothing else about it changes.
8. **Pages need a link in two places.** The nav lives in
   `src/_includes/layouts/base.njk`. About goes there, with a matching
   `about.njk` page at `src/about.njk` that outputs `about.html`. Your
   existing links like `blog.html` are written relative to the page, and
   I'll keep that so everything still works.
9. **Preview:** until Cloudflare is connected, your preview of the
   `redesign` branch is `npm start` on your own computer
   (http://localhost:8080). That's enough for building. A shareable preview
   link comes with Cloudflare.

### Text to write
- [ ] About me: your draft is good as is (optional: one line about what
      visitors can find here)
- [ ] About the site: send 3 or 4 facts (why it exists, what it's built with,
      the Stereo/Nonspace inspiration, where things live: Blog here,
      Microblog and Journal on Tumblr) and I'll draft it. Your start,
      "**Game Over Diaries** is my home base on the interweb...", is a good
      opening.
- [ ] Three sticky note facts or sayings
- [ ] Postcard message
- [ ] Footer wording (and confirm "sonny")

### Decisions
- [ ] Hosting: Pages or Workers (check the dashboard), and public vs private repo
- [ ] Blog font winner (after the side-by-side test)
- [ ] Noise: keep or drop (after testing)
- [x] Delete the leftover top-level `style.css` and `index.html`: **yes** (done in the foundation update)
- [x] Rename files with spaces: **yes** (done: `guideau-muted.jpg`, `luvsyre-logo.png`, `game-over-diaries-logo.png`)
- [x] `game-over-diaries-logo.png` is the About card logo: **yes**
- [ ] Favicon: you're making yours in Canva (like the logo, but different). I drew 3 pixel options (`favicon-options/`) if you want one of those instead
- [ ] Is the new palette a **softer dark** theme or a true **light** theme? (4.15)
- [ ] Theme switching: at launch (needs mockups by about Dec 10) or in January?
- [ ] Reading mode for blog posts: yes or no?
- [ ] Tags: inside posts only (my pick), or also in previews? (4.18)
- [ ] Hero: A + C, or something else? (4.16)
- [ ] Pause behavior for the Jamlog CD: which option from 4.10?
- [ ] Postcard: pop-up viewer with Flip (my pick), or a plain link to the image?

---

## 6. Test checklist before merging

- [ ] First load with cache disabled and throttled network: no white flash
      (Firefox and Chrome)
- [ ] Clicking through every nav link: no flash between pages
- [ ] Phone: footer symbol renders, postcard flips on tap, layout holds
- [ ] Bullets look right in sidebars and in a blog post (including a nested list)
- [ ] Jamlog widget: loads in the iframe on your site, spins and glows, glitches on song change, nothing jumps while loading, and it looks right on your phone
- [ ] Online Status widget loads, and the page still looks fine if it's blocked
- [ ] Blog post: outlined tags, previous / all posts / next work, back-to-top appears after scrolling and works with the keyboard
- [ ] Polaroid: shadow visible, straightens on hover, caption readable
- [ ] Postcard viewer: opens by click, tap and keyboard (Enter); Flip works; Esc closes; focus returns to the thumbnail
- [ ] If themes are in: toggle works with the keyboard, the choice sticks across pages and reloads, no flash of the wrong theme, and every page and image looks right in both
- [ ] "Reduce motion" setting stops the spinning and pulsing
- [ ] Keyboard only: can you reach and flip the postcard?
- [ ] Blog list: no border normally, pink fades in on hover, same when you
      tab to a card; opened post shows the softer muted border on hover
- [ ] Phone: no border appears or sticks after tapping a card
- [ ] Ticket: points at your newest post, shows its title (try a very long
      title), wiggles on hover, still readable on a phone
- [ ] Ticket and favicon look right on a light and a dark browser theme
- [ ] Favicon: shows in the tab, bookmarks, and the iPhone "Add to Home
      Screen" icon (private window to dodge the cache)
- [ ] All images load, nothing is huge (check the Network tab sizes)
- [ ] Every link works (nav, footer, Tumblrs)
- [ ] Branch preview looks right, then merge

---

## 7. Retired: the Last.fm browser test

**No longer needed.** We aren't calling Last.fm's API ourselves anymore,
because API keys now require a Pro account. Jamlog does that part for us (see
4.10). The old `lastfm-widget/` folder and this console test can be ignored.
