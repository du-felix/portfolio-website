# felix-du.com

Personal site for Felix Du — Computer Science @ ETH Zürich, co-founder of CampOne GmbH.

Static Next.js site. Near-black Swiss-brutalist layout, a WebGL point-cloud
terrain with a radar sweep, and an SEO setup aimed at ranking this domain above
LinkedIn for the query **"Felix Du"**.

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

Search that file for `TODO(felix)` — those are the things I couldn't know and
that are currently placeholder prose. In rough priority order:

| Priority | What | Why it matters |
| --- | --- | --- |
| 1 | `socials` — confirm the LinkedIn URL | Feeds JSON-LD `sameAs`. This is the single highest-leverage SEO field on the site (see below). A wrong URL is worse than none — delete rather than guess. |
| 2 | `projects[].detail` for the three hackathons | Right now they only restate the award. What you actually built is the most interesting text on the page and the main thing that makes it rank for anything beyond your name. |
| 3 | `projects[0]` (CampOne) — confirm blurb, detail, stack, URL | The lead project. `links[0].href` currently guesses `campone.ch`. |
| 4 | `about.body[1]` | Rewrite in your own voice. |
| 5 | `education.period`, `awards[].year` | I guessed the years. |
| 6 | Add your own side projects to `projects` | More real technical work = more to rank for. |

Adding a project is just another object in the `projects` array — the row, the
expand panel, the generated glyph, and the JSON-LD entry all follow
automatically.

---

## Deploying

The build is a plain static export (`output: "export"`), so anything that serves
files works. Vercel is the least friction:

```bash
npx vercel --prod
```

Then in the Vercel project: add `felix-du.com` as a domain, set the apex as
primary, and let `www` 301-redirect to it (not the reverse — pick one and stick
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
  Zürich linked to Wikipedia, `worksFor` CampOne, and every award. Inlined into
  the server HTML, so crawlers get it without running JavaScript.
- **`mainEntity`** on the page node — states that this page *is* the person,
  rather than merely mentioning them.
- **`<h1>` containing exactly "Felix Du"** and nothing else. The uppercase
  display treatment is CSS, so the crawled string is the query string.
- **Static prerendering.** ~3.3kB of real text in the HTML with zero JS
  required. Three.js is lazy-loaded at browser idle and excluded from first
  load, so the 3D never delays paint.
- **CSS-driven hero animation.** The `<h1>` is the LCP element, so its reveal
  runs off the stylesheet rather than waiting for hydration — LCP is a ranking
  factor. (See the note above `.rise` in `globals.css`; this is why the hero
  doesn't use the same reveal components as the rest of the page.)
- Canonical URL, `sitemap.xml`, `robots.txt` (AI crawlers allowed — being cited
  when someone asks an assistant "who is Felix Du" is the same win as ranking),
  and a real `og.png` / `icon.png`.

**These four steps are yours, and the site can't rank without them:**

1. **Point the domain at the deployment** and make sure exactly one hostname
   serves it.
2. **Google Search Console** — add `felix-du.com`, verify (DNS TXT is easiest),
   submit `https://felix-du.com/sitemap.xml`, then use *URL Inspection →
   Request Indexing* on the homepage. This is what gets you crawled in days
   instead of weeks. Optionally paste the verification token into the
   `verification` block in [`src/app/layout.tsx`](src/app/layout.tsx).
3. **Link to felix-du.com from your LinkedIn profile** (Website field), GitHub
   profile, and any hackathon/Devpost/team pages. `sameAs` claims the
   relationship from this side; these links confirm it from the other. Google
   merges the two into one entity far faster when the link is reciprocal — this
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
| Styling | Tailwind v4 (tokens in `globals.css` `@theme`) |
| Animation | CSS keyframes above the fold, Motion (framer-motion) below it |
| 3D | react-three-fiber + custom GLSL |
| Type | Archivo (display), JetBrains Mono (data labels), Instrument Serif (italic accents) — all self-hosted at build time |

### Structure

```
src/
├─ content/site.ts        ← all copy lives here
├─ lib/
│  ├─ schema.ts           ← JSON-LD
│  ├─ motion-store.ts     ← imperative scroll/pointer store (no re-renders)
│  └─ hooks.ts
├─ components/
│  ├─ three/              ← PointField (GLSL), Armillary, Scene
│  ├─ Hero, Ticker, Projects, About, Awards, Contact, Nav
│  ├─ Reveal.tsx          ← scroll-reveal primitives
│  ├─ Sigil.tsx           ← procedural per-project glyph
│  └─ Cursor, Chrome
└─ app/                   ← layout, page, og.png, icon.png, sitemap, robots
```

### Notes for future-you

- **The point field is a polar grid, not a square one**, with each ring offset
  by the golden angle. That's what gives it the radar identity and stops it
  moiréing.
- **`prefers-reduced-motion` is honoured throughout** — the 3D renders a single
  static frame, the ticker stops, the custom cursor doesn't mount at all.
- **The custom cursor never mounts on touch devices** or before the pointer has
  moved, so the native cursor is never hidden without a replacement on screen.
- **Scroll-reveal components observe their wrapper, not the element they
  animate.** `IntersectionObserver` clips by *ancestor* overflow, so observing an
  element that starts translated outside its own `overflow: hidden` parent
  deadlocks permanently. There's a longer comment in `Reveal.tsx`.
