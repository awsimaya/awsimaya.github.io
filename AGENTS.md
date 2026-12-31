# AGENTS.md

Context for AI agents working on this repo. This is the personal site for
Imaya Kumar Jagannathan, hosted at **imayakumar.com** (custom domain via
`CNAME`), served from GitHub Pages.

## What this site is

A professional site that presents the owner as a **solutions architecture
leader for cloud and AI observability**.

- `/` — Hero (with an at-a-glance row) → Leadership → Work (case studies) →
  Experience (career drawn as a trace timeline, then top awards) → Speaking
  (selected talks, show) → Writing (selected AWS blog posts, book) → contact
  footer. Nav anchors:
  `#leadership`, `#work`, `#experience`, `#speaking`, `#writing`, `#contact`. The
  ids `about`, `recognition` and `book` keep old links working.
- `/speaking` — every talk, webinar, AWS blog post, article and video.
- `/resume` — printable resume. **Must print to two US Letter pages**; check
  after any content change. The phone number appears only when
  printing or saving as PDF; don't add it to any page.

Content rules:
1. The home page shows a selection. The full lists live on `/speaking`; don't
   cut entries there. If a page is gone, drop the `href` and keep the entry.
2. Keep claims consistent between the home page and resume, and state scope
   exactly. AWS roles: Senior SA (2018–2021), Principal Specialist SA
   (2021–2023), Senior Manager with a team of 8 (2023–April 2026, past
   tense), Principal Observability Customer Success Specialist (April
   2026–present). They were a founding member of the 1,500+ person technical
   community and did not lead it. At Bisk, 26 reports (5 architects, 1
   manager, 20 developers) plus 33 dotted-line; "core team member" on launches, not
   "led".
3. AI claims rest on the current AWS role (agentic observability projects, an
   agentic delivery assistant). Don't go beyond that, name the customers, or
   add results the owner hasn't given.

## Stack

- Create React App (`react-scripts@3.0.1` — old; see Node version note
  below), `react-router-dom` v6, `styled-components` v6, `react-ga4` for
  pageview tracking, FontAwesome for icons.
- No test suite beyond the CRA default (`src/App.test.js` just checks the
  nav's Home link renders).

## Structure

- `src/pages/` — `Home` (section order), `AllTalks` (`/speaking`), `Resume`
  (self-contained, with its own print styles).
- `src/sections/*.js` — one file per home-page section, with its content
  inline.
- `src/data/talks.js` — all talks, webinars, articles and videos, newest
  first. Home page picks are at the top of `src/sections/Speaking.js`;
  featured talks need a thumbnail at `public/images/talks/<YouTube id>.jpg`.
- `src/data/blogs.js` — AWS blog posts, newest first. Home page picks are at the
  top of `src/sections/Writing.js`.
- `src/data/profile.js` — email, LinkedIn and book links.
- `src/components/` — `Navbar`, `Footer` (contact), `CompactList` (links
  grouped by year), `ui.js` (shared section, heading, text, link, button).
- `src/theme.js` — colors. `public/images/share.png` is the link preview.
- A new route also needs a `cp` line in `.github/workflows/deploy.yml`, so
  GitHub Pages serves it directly.

## Visual style

White and pale steel bands, navy text, cobalt for links and buttons, and
IBM Plex Sans throughout. Amber marks the current job in the timeline and
keyboard focus only. Keep it flat: no gradients, glass blur, floating
animations or small uppercase labels above headings.

## Running it locally

```
npm install
npm start        # dev server
npm run build    # production build to build/
```

Both `start` and `build` set `NODE_OPTIONS=--openssl-legacy-provider` in
`package.json`'s scripts — required because this react-scripts/webpack
version predates modern Node's default OpenSSL provider. Don't remove that
flag without testing a build. Node 16 rejects that flag, so with Node 16 run
`node_modules/.bin/react-scripts build` directly, as CI does.

**Node/npm may not be preinstalled** on a fresh machine. The owner
uses a Mac and a Zorin OS machine. The Zorin one is Ubuntu-based, so the install there is
`sudo apt install nodejs npm` — not `pacman`. That needs a real
interactive terminal for the sudo password — it cannot be done from a
sandboxed/non-interactive agent shell. Ask the human to run it if `node`/
`npm` aren't found. Without sudo, a portable Node 16 (matching CI) also
works: download `node-v16.20.2-linux-x64.tar.xz` (or `-darwin-arm64.tar.gz` on the Mac) from nodejs.org into a
temp dir and put its `bin/` on `PATH`. If `npm install` rewrites
`package-lock.json` as a side effect, revert it rather than committing it
(`npm ci --legacy-peer-deps` leaves it alone).

**`npm start`'s dev server can be unreliable when launched from an
automated/sandboxed shell** — in that environment, backgrounding it (`&`,
`disown`, or a tool's own background-job runner) sometimes let the
webpack-dev-server process exit shortly after "Starting the development
server..." with no error, even though `npm run build` compiled the exact
same code cleanly. If that happens, prefer verifying against the static
production build instead, which is simpler and doesn't depend on
long-running file-watcher/dev-server behavior:

```
npm run build
npx serve -s build -l 4173
```

Then drive `http://localhost:4173/` with a headless browser (Playwright
worked fine here: `npm install playwright` + `npx playwright install
chromium`, no `--with-deps` since that needs sudo) to screenshot and check
for console errors, rather than assuming a background dev server is
actually still alive.

## Branches, CI, deploy

- `main` — production; a push to `main` triggers
  `.github/workflows/deploy.yml`, which builds with **Node 16** and
  `npm install --legacy-peer-deps`, then publishes `build/` to the
  `gh-pages` branch (CNAME `imayakumar.com`) via `peaceiris/actions-gh-pages`.
- `dev` — active work branch.
- `revise2` — older branch, predates the single-page remodel.
- The repo's remote is `https://github.com/awsimaya/awsimaya.github.io.git`.
  A fresh clone/checkout has no git identity configured — set it with
  `git config --local user.name`/`user.email` (local, not `--global`)
  before committing. Push credentials come from the GitHub CLI: the human
  runs `gh auth login` + `gh auth setup-git` once in their own terminal
  (it's interactive, so an agent can't do it), after which `git push` and
  `gh run watch` work from the agent shell. If `gh auth status` shows no
  login, ask the human to set it up — never ask for a token in chat, and
  never put one in `git remote set-url` or any committed file.

## Content ownership

The site's copy (bio, stats, speaking history, awards, book details, resume)
reflects the real career history of the site's owner. When adding new
entries (a new talk, a new article), match the existing tone and the data
shape already used in that section's array — don't invent achievements or
numbers.
