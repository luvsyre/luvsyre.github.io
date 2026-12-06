# Moving from GitHub Pages to Cloudflare 🕸️

Your walkthrough for when the redesign is ready. Don't start this until
you've tested the redesign on your computer (`npm start`) and you're happy
with it. Nothing in here deletes your old site until the very end.

**Heads up:** Cloudflare changes its dashboard wording every so often. If a
button or menu doesn't match what I describe, don't panic. Send me a
screenshot of what you see and I'll tell you which one to click.

---

## The big idea (read this first, it makes everything less scary)

Right now your setup looks like this:

```
your computer  →  GitHub repo  →  (GitHub Action builds it)  →  GitHub Pages
```

After the move:

```
your computer  →  GitHub repo  →  Cloudflare builds it  →  Cloudflare hosts it
```

**GitHub stays.** Your repo is still where your files live, and GitHub
Desktop works exactly the same. The only thing that changes is *who builds
and shows the site*. Cloudflare just watches your repo, and every time you
push, it runs `npm run build` (the same command you run) and publishes the
`_site` folder.

So your repo plus the copy on your computer **is your backup**. Cloudflare
can't lose your site, because your site is just those files.

---

## Before you start (5 minutes)

- [ ] Your redesign is working on your computer with `npm start`
- [ ] Your repo is **public** for now. (GitHub Pages' free plan needs a
      public repo. Cloudflare doesn't care either way, so you can make it
      private at the very end if you want. More on that in step 9.)
- [ ] You know your GitHub login
- [ ] The `deploy.yml` file now says `node-version: 22` (the foundation
      update changed it for you)

---

## Step 1: Make a Cloudflare account

1. Go to **cloudflare.com** and click **Sign up**
2. Use your email, make a strong password, verify the email
3. The free plan is all you need

You do **not** need to add a domain or enter a card for this.

---

## Step 2: Connect your repo

1. In the Cloudflare dashboard, open **Workers & Pages**
2. Click **Create application**
3. Choose the **Pages** tab and then **Import an existing Git repository**
   (Cloudflare's own Eleventy guide uses this route.)
4. Click **Connect GitHub**. A GitHub window pops up asking permission
5. Pick **Only select repositories** and choose **luvsyre.github.io**. That
   gives Cloudflare access to just this one repo. Click **Install & Authorize**
6. Back in Cloudflare, select the repo and click **Begin setup**

> **If you only see "Workers" and no "Pages" tab:** Cloudflare is steering
> new projects toward Workers, which can host static sites too. Pick the
> option that connects a Git repo, use the same build settings below, and
> if it asks for a **deploy command** or a config file, stop and send me a
> screenshot. That path needs one small extra file and I'll write it for you.

---

## Step 3: The build settings

This is the important screen. Fill it in like this:

| Setting | What to put |
|---|---|
| Project name | `game-over-diaries` (this becomes `game-over-diaries.pages.dev`) |
| Production branch | `main` |
| Framework preset | **None** (or Eleventy; the settings below win either way) |
| Build command | `npm run build` |
| Build output directory | `_site` |

Why `npm run build`? Your `package.json` has a `build` script that runs
Eleventy. It's the same thing you type on your own computer, so it's the
most "yours" option.

**Set the Node version:** under **Environment variables**, add:

| Name | Value |
|---|---|
| `NODE_VERSION` | `22` |

That makes Cloudflare use the same Node you do. (If you skip this and the
build fails with a weird error about versions, this is the fix.)

Click **Save and Deploy**.

---

## Step 4: Watch the first build

You'll see a log scrolling by. It should end with something like
`Wrote 14 files` (from Eleventy) and then **Success**. That takes a minute or
two.

You'll get a link like `https://game-over-diaries.pages.dev`. **That's your
site, live on Cloudflare**, while your GitHub Pages site is *still up too*.
Nothing has been replaced yet.

**If the build fails:** scroll to the red part of the log and send me the
last 15 or so lines. 90% of the time it's the Node version or the output
folder name (it must be `_site` with the underscore).

---

## Step 5: Test it (use the list from the plan)

Open your `.pages.dev` link and go through:

- [ ] Homepage looks right, ticket shows your newest post
- [ ] Click every nav link. Blog, a post, a tag page, back
- [ ] Images and fonts load (open DevTools → Network and look for red)
- [ ] Phone: open it on your phone
- [ ] Last.fm widget: do the quick console test from section 7 of the plan
- [ ] Both Tumblr links open

---

## Step 6: Previews for the redesign (very handy)

Cloudflare doesn't only build `main`. It also builds **other branches**, and
gives each one its own link. So while you're still on the `redesign` branch,
you can push it and get a private-ish preview link you can open on your phone
without touching the live site.

To find it: Cloudflare → your project → **Deployments** → look for the
`redesign` branch row → **Visit**.

If there isn't one, go to your project's **Settings** → **Builds**
(sometimes called Branch control) and make sure preview builds are turned on.

---

## Step 7: Go live with the redesign

When the preview looks perfect:

1. In **GitHub Desktop**, switch to `main`
2. **Branch** menu → **Merge into current branch** → choose `redesign`
3. Click **Push origin**

Now both GitHub Pages and Cloudflare rebuild from the same push, so for a
bit, both sites show the redesign. 🎉

---

## Step 8: Turn off the old GitHub deploy

Once you're sure Cloudflare is the real home, stop GitHub from also building
(otherwise you're running two copies and may wonder why):

1. In your repo on github.com, click the **Actions** tab
2. Click **Deploy site to GitHub Pages** in the left list
3. Click the **⋯** menu → **Disable workflow**

(Disabling is reversible. Deleting the file is not as easy to undo, so
disable first.)

Your old `luvsyre.github.io` address will keep showing the **last version it
built**, frozen. That's fine as a backup. If you'd rather it disappear:
repo **Settings → Pages → Unpublish site**.

---

## Step 9: Optional extras, whenever you're ready

**Make the repo private.** Repo **Settings** → scroll to **Danger Zone** →
**Change visibility**. Cloudflare keeps working (it uses the permission you
gave it). Heads up: GitHub Pages will stop serving the old site, since free
Pages needs a public repo. Only do this once you're fully on Cloudflare.

**Get a domain.** Cloudflare sells domains at cost. Workers & Pages → your
project → **Custom domains** → **Set up a domain**. It walks you through it.
Afterwards, update every place that links to the old address: your Tumblrs,
your Discord/profile links, anything you've pinned somewhere.

**Rollback if you ever break something.** Project → **Deployments** → find
an older good one → **⋯** → **Rollback to this deployment** (the wording may
differ slightly). Your site is back in seconds, and then you can fix the
problem calmly.

---

## Quick troubleshooting

| What you see | Try this |
|---|---|
| Build fails, log mentions Node version | Add `NODE_VERSION = 22` under environment variables, then retry the deployment |
| Build succeeds but site is blank / 404 | Build output directory should be exactly `_site` |
| Site looks fine but old | Hard refresh (`Ctrl + Shift + R`). The new favicon can take longer, so try a private window |
| A link goes to 404 on one page only | Check upper/lower case in the file name. Cloudflare's servers are case-sensitive, even though your Windows computer isn't |
| Fonts look wrong | Check the Network tab for red on `.woff2` files. File names must match exactly |
| Push works but Cloudflare doesn't rebuild | Project → **Settings** → make sure the connected repo and the production branch (`main`) are right |

---

## What I'd do in order, start to finish

1. Cloudflare account → connect repo → get the `.pages.dev` link working **now**
   (even before the redesign is done). That tells us the setup works.
2. Push the `redesign` branch → test on the preview link
3. Merge into `main`
4. Disable the GitHub workflow
5. Later: domain, private repo

Step 1 is safe to do this week. It doesn't change your live site at all.
