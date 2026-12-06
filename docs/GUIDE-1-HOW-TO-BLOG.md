# How to Write and Publish a Blog Post 📼

Your cheat sheet for Game Over Diaries. Bookmark this one, because you'll use
it every time you post (hello, end-of-year post).

---

## The 60-second version

1. Make a new file in `src/posts/`, like `end-of-year-2026.md`
2. Paste the template below at the top, fill it in
3. Write your post under it
4. Run `npm start` and check it at http://localhost:8080
5. Commit and push in GitHub Desktop
6. Wait about 1 to 2 minutes. It's live.

That's the whole loop. Everything below explains each step.

---

## 1. The template (copy this every time)

```markdown
---
title: "Your Post Title Unlocked 🎟️"
date: 2026-12-30
tags:
  - "game over diaries"
  - "update"
excerpt: "One sentence that shows on the blog list card."
---

## Intro

Write your post here...
```

The part between the two `---` lines is called **front matter**. Think of it
as the post's name tag. It's information *about* the post, and your site reads
it to build the blog list, the tag pages and the ticket on the homepage.

---

## 2. The name tag, line by line

| Line | What it does | Rules |
|---|---|---|
| `title:` | Big title on the post and the blog list | **Always wrap it in quotes.** Without quotes, a colon or a quote mark inside the title breaks the whole file |
| `date:` | Shows under the title and decides the order | Format is `YYYY-MM-DD`, like `2026-12-30`. Newest date = top of the list |
| `tags:` | The little pink pills | One per line, each starting with `  - ` and wrapped in quotes |
| `excerpt:` | The preview text on the blog list card | One sentence or two. Wrap in quotes |

**Gotchas that will bite you at least once (it's okay, it happens to everyone):**

- The `---` lines have to be the **very first thing** in the file. No blank line above.
- Indentation matters in the tags list. Keep exactly two spaces before each `-`.
- A title with a quote inside it, like `Notes from "My Book"`, needs the outer
  quotes **and** the inner ones escaped: `"Notes from \"My Book\""`. Or just
  use single quotes for the inside: `"Notes from 'My Book'"`, which is simpler.
- If the build suddenly breaks after you add a post, it's almost always the
  name tag. Check quotes and the `---` lines first.

---

## 3. File names matter

The file name becomes the post's web address:

`src/posts/end-of-year-2026.md` becomes `yoursite/blog/end-of-year-2026.html`

So: lowercase, dashes instead of spaces, no weird characters. And once a post
is live, try not to rename it, or old links to it will break.

---

## 4. Writing the post (Markdown cheat sheet)

| You type | You get |
|---|---|
| `## A Heading` | A section heading (use `##`, not `#`, because the title is already the big one) |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `[link text](https://example.com)` | a link |
| `- item` on each line | a bulleted list (real circles now!) |
| `1. item` on each line | a numbered list |
| `> a quote` | a quote with a pink line down the left side |
| a blank line | starts a new paragraph |

**Lists inside lists:** indent the inner ones by two spaces and they'll get a
hollow circle:

```markdown
- Big thing
  - small thing under it
```

**Tip:** write in whatever you like (Notepad, VS Code, StackEdit). Just save
the file as `.md` with UTF-8 encoding, which is the default almost everywhere.
Emojis are totally fine. 🎟️

---

## 5. Adding an image

1. Put the image file in `src/assets/blog-images/`
2. Name it like your other files: lowercase, dashes, no spaces
3. In your post, add this line where you want it:

```markdown
![describe the image in a few words](../assets/blog-images/my-picture.png)
```

**The `../` at the start is not a typo.** Posts live one folder deep
(`/blog/`), so they have to step back out first. Your `hi` post does exactly
this, so you can copy from it.

The words in the square brackets are the **alt text**. It's what screen
readers say out loud, and what shows if the image fails to load. Describe
what's in the picture, not just "image".

**Keep images small.** A big phone photo can be 5MB, which is slow for
everyone. Resize to about 1200px wide at most, and squish it with
squoosh.app or tinypng.com before you add it. Pixel art or screenshots you
want crisp? Those are fine as PNG.

---

## 6. Tags

- Tags are just words in your `tags:` list. Use the **exact same spelling**
  each time. `"update"` and `"Update"` and `"updates"` become three different tags.
- Your tags so far: `game over diaries`, `update`, `intro`, `save point summary`,
  `low hp: burnout`, `half-time report: patch notes`. Reuse them when they fit.
- You never have to make a tag page. The site makes `/tags/update.html` for
  you the moment a post uses that tag.

---

## 7. Preview it on your computer first

1. Open a terminal in your project folder
2. Run `npm start`
3. Open http://localhost:8080 in your browser
4. Save your file and the page refreshes by itself

Look for: the title, the date, the tags, the image, the bullet points, and the
homepage ticket (it should now show your new post's title, since it's the newest).

To stop it: click the terminal and press `Ctrl + C`.

---

## 8. Publish it

1. Open **GitHub Desktop**
2. Make sure the branch at the top says **main** (once the redesign is merged;
   before that you'll be on `redesign` for the redesign work)
3. You'll see your new post (and image) listed on the left
4. Type a short summary in the bottom-left box, like `Add end of year post`
5. Click **Commit to main**
6. Click **Push origin**
7. Wait 1 to 2 minutes, then check the live site. Hard refresh with
   `Ctrl + Shift + R` if you see the old version.

**What updates by itself when you push:**
- The blog list (newest at the top)
- The tag pages
- The ticket on the homepage (always points at your newest post)

Nothing else to edit. That's the part you built. 🕸️

---

## 9. Editing or deleting a post

- **Edit:** open the `.md` file, change it, save, commit, push. Same loop.
- **Delete:** delete the `.md` file (and its images if nothing else uses them),
  commit, push.
- **Hide it without deleting:** move the file out of `src/posts/` to a folder
  like `drafts/` *outside* `src/`. It stops appearing but you keep it.

---

## 10. If something's weird

| What you see | Probably |
|---|---|
| Post isn't on the blog list | The file isn't in `src/posts/`, or it doesn't end in `.md`, or the name tag is broken |
| Terminal shows a red error when you save | Look at the first few lines of the error. It usually names your file. Check the quotes and `---` lines |
| Image is a broken icon | Wrong path. It should start with `../assets/blog-images/`, and the file name must match **exactly**, including `.png` vs `.jpg` |
| Date shows one day off | Make sure it's `YYYY-MM-DD` with nothing else |
| Live site hasn't updated | Wait a couple minutes. Check GitHub's **Actions** tab (or Cloudflare's dashboard once you've moved) for a red X |
| Post has `**` or `##` showing as text | Missing a blank line before it, or a space after the `##` |

If you get stuck, copy the red error text and send it to me. That text is
almost always the whole answer.
