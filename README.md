# hianthonyjames website

This is the code for the hianthonyjames website. GitHub builds it automatically with Jekyll every time something changes on the `main` branch. You don't need to install anything on your computer. Everything below can be done on github.com in your browser.

**Heads up:** this repository is public. Anything you put here, including drafts, can be seen by anyone.

---

## Publish a new essay

1. Go to the `_posts` folder in this repository on github.com.
2. Click **Add file**, then **Create new file**.
3. Name the file with the date and a short title, all lowercase, words joined with dashes, ending in `.md`. For example:
   `2027-01-15-waiting-for-permission.md`
   The date sets the essay's date. The rest becomes the web address (`/ideas/waiting-for-permission/`).
4. Paste this block at the very top of the file, then fill it in:

   ```
   ---
   title: "Your title"
   subtitle: "Your one-line subtitle"
   date: 2027-01-15
   pillar: Personal Development
   image: /assets/essays/your-photo.jpg
   image_alt: "A short description of the photo"
   pull_quote: "The line you want pulled out in italics."
   reader_question: "The one question you're asking readers."
   ---
   ```

   - `pillar` must be exactly one of: `Personal Development`, `Business`, `Identity`, `Philosophy`.
   - `image`, `image_alt`, `pull_quote` and `reader_question` are optional. Delete any line you don't need.
   - No `image` line means no photo on the essay. When someone shares the link, the preview uses the default hianthonyjames card (`assets/share-default.png`) instead.
   - Keep the quotation marks around text.
5. Under the second `---`, paste your essay. Formatting:
   - A blank line between paragraphs.
   - `## Section heading` for a section heading.
   - `*italics*` and `**bold**`.
   - `[link text](https://example.com)` for a link.
6. To place the pull quote, put this on its own line where you want it:
   `<!-- pull-quote -->`
   If you leave it out, the pull quote shows after the last paragraph.
7. Scroll down, click **Commit changes**, then **Commit changes** again.
8. Wait about a minute, then refresh the site. The new essay shows on Home and Ideas.

**To fix a typo later:** open the file, click the pencil icon, edit, and commit.
**To take an essay down:** open the file, click the **…** menu, choose **Delete file**, and commit.

---

## Add a photo to an essay

1. Go to the `assets/essays` folder.
2. Click **Add file**, then **Upload files**, and drag your photo in. Use a simple file name with no spaces, like `coffee-shop.jpg`.
3. Click **Commit changes**.
4. In the essay, set `image: /assets/essays/coffee-shop.jpg`.

Tip: photos under about 500 KB load fastest. Most phone photos are bigger, so export at around 2000 pixels wide.

---

## Add photos to the Images page

1. Go to the `assets/images` folder.
2. Click **Add file**, then **Upload files**, and drag your photos in.
3. Click **Commit changes**. They appear on the Images page automatically, in file-name order. To control the order, start the names with numbers: `01-pier.jpg`, `02-street.jpg`.
4. Optional: to add a caption or a description for screen readers, open `_data/photos.yml` and add an entry like the example in that file.

To remove a photo, delete its file from `assets/images`.

---

## Things still to fill in

| What | Where | Status |
|---|---|---|
| Tagline and positioning line on Home | `tagline:` and `positioning:` in `_config.yml` | Done |
| Site description for search results | `description:` in `_config.yml` | Empty |
| Kit signup form | `_includes/kit-form.html`, shown on the Subscribe page (`subscribe.html`) | Done |
| About page | `about.md` | Placeholder |
| Your domain | Set up together, step by step | Not started |

---

## Where things live (for reference)

- `_posts/` your essays
- `assets/essays/` photos used in essays
- `assets/images/` Images page photos
- `_config.yml` site name, positioning line, handle
- `_includes/kit-form.html` the Kit signup form (shown on the Subscribe page)
- `subscribe.html` the Subscribe page, reached from the Subscribe buttons, not the menu
- `about.md` the About page
- `assets/css/site.css` colors, fonts and layout
- `_layouts/post.html` the essay template
