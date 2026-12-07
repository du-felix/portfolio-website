# felix-du.com

Personal site for Felix Du: Computer Science @ ETH Zürich, co-founder of Grondia.

Static Next.js site. One page, minimal, built on a single idea: a fixed left
rail of small grey monospace labels with content beside them, so every section
hangs off the same vertical line. System sans for text, system mono for labels,
no webfonts, no animation, no 3D, no client-side JavaScript of its own.
Underneath it is an SEO setup aimed at ranking this domain above LinkedIn for
the query **"Felix Du"**.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm run serve   # preview the built ./out locally
```

---

## Editing content

**All copy lives in one file: [`src/content/site.ts`](src/content/site.ts).**
You should never need to touch a component to change text, add a project, or fix
a date.

Content was pulled from `CV_FelixDu_microagi.pdf` and the
[github.com/du-felix](https://github.com/du-felix) profile README. Where the two
disagreed the README won, since it's newer. That's where the company name
Grondia comes from, along with the real detail on Zetlar, EPA FLOW and SIX
Ground Truth.

Search the file for `TODO(felix)`. What's left:

| Priority | What | Why it matters |
| --- | --- | --- |
| 1 | Zetlar: your README says "invoice **refactoring**" | I wrote "financing" as the neutral reading, but this is a term of art and I'd rather not guess between factoring / refinancing / something else. |
| 2 | Studienstiftung: year of admission | Currently 2026, guessed. It shows in the recognition ledger. |
| 3 | "German Team Algorithm Competition": official name | The CV gave no detail beyond the title, so the ledger note is thin. |
| 4 | `about.body[1]` | Rewrite in your own voice if you like. It's the most-read prose on the site. |
| 5 | Add more projects | `cmail`, `stfd-studio`, `4digit`, `gym-app`, `casanext-casasoft` and `open-math-agents` are real work that isn't on the site yet. |

Adding a project is just another object in the `projects` array. The entry on
the page and the JSON-LD both follow from it.

**Project links were checked against github.com/du-felix on 8 December 2026.**
Zetlar, EPA FLOW, Haggoria and NP-Hard point at public repos; Grondia has no public
repo so its title links to the product. SIX Ground Truth has no repo at all,
public or private, so its title is plain text. Two links were stale: `bell` had
been renamed to `high-school-thesis`, and `runde2` had been made private, so it
was serving a 404 to every visitor. Re-check with:

```bash
gh repo list du-felix --limit 100 --json name,visibility --jq '.[] | "\(.visibility)\t\(.name)"'
```

**Two deliberate omissions.** Both are one-line changes if you disagree:

- **Revenue figures: now published, at Felix's request (8 December 2026).**
  `projects[0].detail` states "deployed in 5 countries" and "scaling to 1M ARR
  to EOY 2027". This reverses the earlier default of keeping numbers off the
  page, so the reasons are worth keeping visible: a public page is cached and
  scraped long after it changes, the traction numbers are partly a co-founder's
  and customers' business, and a forward target becomes a stick to beat you with
  if the year lands short. None of that makes publishing wrong, and plenty of
  founders do it deliberately. It is a decision to revisit, not a setting.
- **No phone number**, though the CV has one. A phone number on an indexed page
  gets harvested for spam and can't be un-published.

**One thing I removed:** the JSON-LD previously claimed `nationality: Switzerland`,
which the CV contradicts (native German, Abitur in Saxony, German national
competitions, Studienstiftung). Rather than swap in a guess I dropped the field;
`address` still says Zürich. Add `nationality` back to
[`src/lib/schema.ts`](src/lib/schema.ts) if you want it stated.

---

## Deploying

The build is a plain static export (`output: "export"`), so anything that serves
files works. Vercel is the least friction:

```bash
npx vercel --prod
```

Then in the Vercel project: add `felix-du.com` as a domain, set the apex as
primary, and let `www` 301-redirect to it (not the reverse: pick one and stick
with it, or the ranking signal splits between two hostnames).

### Why `vercel.json` exists

It contains one line: `"framework": "nextjs"`.

Without it, if Vercel's framework auto-detection doesn't take, the project falls
back to the "Other" preset, whose default output directory is `public/`. The
build then succeeds all the way through export and fails on the last step with
`No Output Directory named "public" found`. Declaring the framework in the repo
makes the deploy independent of the dashboard setting.

Note that `output: "export"` writes to `out/`, but you should **not** set
Output Directory to `out` in the dashboard. With the Next.js preset Vercel reads
the build output itself; overriding it is what breaks these deploys.

If you'd rather use GitHub Pages / Cloudflare Pages, the build output directory
is `out` and there is no server-side runtime to configure.

---

## The SEO setup, and what's left for you to do

Beating a LinkedIn profile for a personal-name query is mostly an *entity*
problem, not a keyword problem. Google already knows a "Felix Du" entity and has
tied it to LinkedIn. The job is to make this domain the most explicit,
best-connected statement of that same entity. What's already built:

- **JSON-LD `Person` + `ProfilePage` + `WebSite` graph**
  ([`src/lib/schema.ts`](src/lib/schema.ts)) with a stable `@id`, `alumniOf` ETH
  Zürich linked to Wikipedia, `worksFor` Grondia, and every award. Inlined into
  the server HTML, so crawlers get it without running JavaScript.
- **`mainEntity`** on the page node, stating that this page *is* the person,
  rather than merely mentioning them.
- **`<h1>` containing exactly "Felix Du"** and nothing else, set in plain text,
  so the crawled string is the query string.
- **Static prerendering.** The entire page is real text in the HTML, readable
  with JavaScript disabled. Nothing on the page is a client component, so
  nothing waits for hydration to become visible.
- **No webfont and no above-the-fold image.** The `<h1>` is the LCP element and
  it paints on the first frame in the system sans. There is no font swap and no
  image on the critical path; every picture is below the fold and lazy.
- Canonical URL, `sitemap.xml`, `robots.txt` (AI crawlers allowed: being cited
  when someone asks an assistant "who is Felix Du" is the same win as ranking),
  and a real `og.png` / `icon.png`.

**These four steps are yours, and the site can't rank without them:**

1. **Point the domain at the deployment** and make sure exactly one hostname
   serves it.
2. **Google Search Console**. Add `felix-du.com`, verify (DNS TXT is easiest),
   submit `https://felix-du.com/sitemap.xml`, then use *URL Inspection →
   Request Indexing* on the homepage. This is what gets you crawled in days
   instead of weeks. Optionally paste the verification token into the
   `verification` block in [`src/app/layout.tsx`](src/app/layout.tsx).
3. **Link to felix-du.com from your LinkedIn profile** (Website field), GitHub
   profile, and any hackathon/Devpost/team pages. `sameAs` claims the
   relationship from this side; these links confirm it from the other. Google
   merges the two into one entity far faster when the link is reciprocal. This
   is the step people skip, and it's the one that actually moves the needle.
4. **Fill in the `TODO(felix)` content.** A page whose project descriptions only
   restate their own award titles is thin, and thin pages don't outrank
   LinkedIn.

Then verify with
[Rich Results Test](https://search.google.com/test/rich-results) that the Person
schema parses cleanly.

Realistic expectation: appearing for your own name takes days-to-weeks after
indexing; *outranking* an established LinkedIn profile usually takes a few
months and depends heavily on step 3.

---

## How it's built

| | |
| --- | --- |
| Framework | Next.js 15 App Router, static export, TypeScript |
| Styling | One hand-written stylesheet, `src/app/globals.css`. No Tailwind, no PostCSS |
| Animation | None |
| Type | The system UI sans for text, the system mono for labels. Nothing is downloaded |
| Dependencies | `next`, `react`, `react-dom`. That is the whole runtime list |

The build still ships React's ~100 kB runtime, because the App Router always
does. Nothing on the page uses it: every component is server-rendered and the
page works with JavaScript off. If that 100 kB ever bothers you, the way out is
to drop Next.js and hand-write `index.html`, not to fight the framework.

### Structure

```
src/
├─ content/site.ts        ← all copy lives here
├─ lib/schema.ts          ← JSON-LD
└─ app/
   ├─ page.tsx            ← the whole site, one server component
   ├─ layout.tsx          ← metadata + JSON-LD, no fonts
   ├─ globals.css         ← the entire design, ~260 lines
   ├─ not-found.tsx
   └─ og.png, icon.png, sitemap, robots
```

### Notes for future-you

- **The rules of the stylesheet are written at the top of it**: no animation, no
  transition, no transform, no webfont, no shadow, no gradient, and one blue
  that appears only under a hovered link. Adding any of those back is what made
  the first version of this site feel heavy, and it happens one small exception
  at a time.
- **The rail is the design.** `--rail` and `--gap` are declared once and every
  grid on the page uses them (section headings, rows, and the footer), so the
  column line never drifts. If you add a section, give it rows; don't invent a
  second layout.
- **There is no tools or skills section, deliberately.** A framework inventory
  dates faster than anything else on a personal site, and it said less about
  Felix than the projects do. Each project still lists the stack it was built
  with, which is where that information means something. The search terms it
  used to carry now live in `knowsAbout` in `src/lib/schema.ts`, where crawlers
  read them and visitors don't have to.
- **Labels are monospace, content is sans.** That split is doing the work that
  colour and weight would otherwise have to do, which is why the page can get
  away with three greys and no accent.
- **The archive thumbnails are fixed-height crops** (`height: 8em;
  object-fit: cover`). Without that, the one portrait-orientation frame is twice
  the height of everything in its row and the sheet stops reading as a grid.
- **Every picture links to its own file**, and that is the entire lightbox.
  A real URL can be opened in a new tab, bookmarked, or saved; a JavaScript
  overlay can do none of those and would be the only script on the site.
- **`<img>`, not `next/image`.** The export sets `images: { unoptimized: true }`,
  so the component would add indirection and change nothing about the bytes.
  Every image carries its real `width`/`height` from `site.ts`, which is what
  actually stops the layout shifting as photos land.
