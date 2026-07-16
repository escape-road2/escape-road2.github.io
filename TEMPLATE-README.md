# Game portal template

Cloned from the Tiny Fishing site structure. To launch a new game site from
this template, work through the checklist below in order.

## 1. Drop in the game

- Delete `html5game/PUT_YOUR_GAME_FILES_HERE.txt` and put your game engine's
  exported files in `html5game/`.
- Add a `game.html` next to `index.html` that loads those files (copy an
  existing wrapper from a previous project and update the script paths, or
  write a minimal one — it just needs a `<canvas>` and a script tag pointing
  at your export's entry file).
- `index.html` loads the game via `<iframe src="game.html">`. If your export
  uses a different entry filename, change that `src` rather than renaming
  your export.

**Before you ship: check whether the game build is actually yours to
redistribute.** Some HTML5 game exports (Poki, CoolMathGames, and similar
portals) embed a hard-coded domain allowlist ("site-lock") in one of the
extension scripts — search the exported `.js` files for `sitelock`,
`atob(`, or a portal's domain name. If your domain isn't on that list, the
game may silently misbehave once deployed, even though it looks fine on
`localhost`. If you don't have clear rights to redistribute the build,
don't use it.

## 2. Replace the logo

- Swap `game-logo.png` for your game's icon/character art (used as the
  favicon and the small toolbar icon).

## 3. Find and replace placeholders

Every text placeholder in this template uses one of two markers:

- `{{TOKEN}}` — a literal value to substitute everywhere (find-and-replace
  across every file).
- `[[bracketed note]]` — a spot that needs real, hand-written content; not
  a simple substitution.

| Token | Replace with |
|---|---|
| `{{GAME_NAME}}` | The game's display name, e.g. `Racing Rush` |
| `{{YEAR}}` | Current year for the footer copyright |
| `{{CONTACT_EMAIL}}` | A real email you monitor (`contact.html`) |

Do a project-wide find-and-replace for `{{GAME_NAME}}` and `{{YEAR}}` first
— that alone gets most of the site into a working state. Then go file by
file and fill in every `[[bracketed note]]` by hand; these are the game-
specific prose (About copy, How to Play, FAQ answers, blog content) that
genuinely differs per game and shouldn't be auto-generated from a template.

## 4. Theme colors

Open `assets/css/style.css` — the `:root` block at the top (marked
`THEME COLORS`) holds every color used site-wide. Change the hex values to
match your game's palette; the rest of the CSS references these variables,
so you don't need to hunt for colors anywhere else.

## 5. Write the blog

The blog is the main thing that makes this site look like more than a
single embed page, and it matters for SEO/AdSense review — thin content
reads poorly to reviewers and to search engines.

- `blog/example-post.html` shows the structural pattern: `h2` title,
  `post-meta` date, optional `post-image` + caption, `h3.post-heading`
  sections, and a `ul.post-list` wrap-up. Duplicate it per post.
- Add a matching `<div class="post-preview">` entry to `blog.html` for each
  post you add.
- **Aim for around 10 posts before launch.** That's not an arbitrary
  number — it's a rough content-depth bar that AdSense reviewers and
  similar ad networks look for before approving a new site.
- Write posts yourself, from real knowledge of the game. Don't scrape or
  copy text/images from other sites covering the same game — duplicate or
  scraped content is a real reason for AdSense rejection, on top of being
  a straightforward copyright problem.
- If you want real screenshots, capture them from the actual embedded
  game rather than using art from another site. Drive the game with a
  headless browser (Playwright/`chromium-cli`) and screenshot the canvas
  directly — see this project's conversation history for a working
  approach if you're doing this again.

## 6. SEO basics

- Every page's `<title>` and `<meta description>` already have
  `{{GAME_NAME}}` placeholders — fill them in, and think about whether
  "Unblocked" belongs in yours. For games that get played at school or
  work, it's often the single highest-value keyword and is easy to miss.
- Keep blog post `<h2>`/`<title>` tags containing `{{GAME_NAME}}` where it
  reads naturally — branded long-tail search (e.g. "[game name] tips") is
  usually more winnable than competing on generic genre terms.

## 7. Sanity check before publishing

- [ ] No `{{TOKEN}}` or `[[bracketed note]]` text remains anywhere (grep
      for `{{` and `[[` across the project)
- [ ] `game.html` loads without console errors and is actually playable
- [ ] Every internal link (`about.html`, `blog.html`, footer links, blog
      post `href`s) resolves to a real file
- [ ] `privacy-policy.html`'s Third-Party Analytics section reflects what
      the game build actually loads, not a copy-pasted guess
- [ ] You have rights to redistribute the embedded game (see step 1)
