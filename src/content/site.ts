/**
 * SINGLE SOURCE OF TRUTH for all site content.
 *
 * Everything the visitor reads lives here. Edit this file, nothing else, to
 * change copy. Items marked `// TODO(felix)` are things I could not verify —
 * check them before the domain goes live.
 *
 * Content sourced from CV_FelixDu_microagi.pdf and the github.com/du-felix
 * profile README. Where the two disagreed, the README won (it's newer), except
 * where noted.
 */

export const site = {
  url: "https://felix-du.com",
  name: "Felix Du",
  /** Full legal name. Used once, in the JSON-LD, for entity disambiguation. */
  legalName: "Felix Ying Xin Du",
  role: "Computer Science @ ETH Zürich",

  /** The company. Referenced everywhere rather than hard-coded in components. */
  company: {
    name: "Grondia",
    url: "https://grondia.com",
    what: "the operating system for Swiss campsites",
  },

  // ---------------------------------------------------------------------------
  // SEO
  // ---------------------------------------------------------------------------
  seo: {
    title: "Felix Du — Computer Science @ ETH Zürich",
    /**
     * ~155 chars, leading with the exact name so Google bolds the query term in
     * the result snippet.
     */
    description:
      "Felix Du is a Computer Science student at ETH Zürich and co-founder of Grondia. Winner of SwissHacks 2026 and case winner at START Hack 2026.",
    keywords: [
      "Felix Du",
      "Felix Du ETH",
      "Felix Du ETH Zürich",
      "Felix Du Grondia",
      "Felix Du Computer Science",
      "Felix Du SwissHacks",
      "Felix Du START Hack",
      "Felix Du portfolio",
      "Felix Du software engineer",
    ],
  },

  // ---------------------------------------------------------------------------
  // Contact + profiles.
  // `socials` feeds JSON-LD `sameAs`, which is how Google links this domain to
  // the "Felix Du" entity it already knows from LinkedIn and GitHub. Both URLs
  // below are confirmed from the CV.
  //
  // Deliberately NOT published: the phone number from the CV. A phone number on
  // an indexed page gets scraped for spam within weeks and can't be un-published.
  // ---------------------------------------------------------------------------
  contact: {
    email: "dufelix007@gmail.com",
    location: "Zürich, Switzerland",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/felix-du" },
    { label: "GitHub", href: "https://github.com/du-felix" },
    { label: "Email", href: "mailto:dufelix007@gmail.com" },
  ],

  // ---------------------------------------------------------------------------
  // Hero
  // ---------------------------------------------------------------------------
  hero: {
    lines: ["FELIX", "DU"],
    meta: [
      ["ROLE", "CS @ ETH Zürich"],
      ["BUILDING", "Grondia"],
      ["BASED", "Zürich, CH"],
      ["STATUS", "Open to collaborate"],
    ] as [string, string][],
  },

  // ---------------------------------------------------------------------------
  // Scrolling credential ticker
  // ---------------------------------------------------------------------------
  ticker: [
    "WINNER — SWISSHACKS 2026",
    "CASE WINNER — START HACK 2026",
    "SCHOLAR — STUDIENSTIFTUNG DES DEUTSCHEN VOLKES",
    "HONORABLE MENTION — START HACK TOUR ZURICH",
    "FINALIST — BUNDESWETTBEWERB INFORMATIK",
    "CO-FOUNDER — GRONDIA",
    "COMPUTER SCIENCE — ETH ZÜRICH",
  ],

  // ---------------------------------------------------------------------------
  // About
  // ---------------------------------------------------------------------------
  about: {
    heading: "I build things that survive contact with real users.",
    body: [
      "I'm Felix Du, a Computer Science student at ETH Zürich and co-founder of Grondia — the operating system for Swiss campsites. My work sits where systems thinking meets shipping speed: I like problems that need a real architecture and a working demo in the same week.",
      // TODO(felix): rewrite this paragraph in your own voice if you want. It's
      // the most-read text on the site and the strongest SEO signal after the H1.
      "Before Grondia I came up through algorithms competitions — approximation methods for NP-hard problems, mixed-integer programming, the kind of thing that teaches you what's actually hard. That background shows up under pressure: first place at SwissHacks 2026, a case win at START Hack 2026, and an honorable mention at START Hack Tour Zurich. I'm supported by the Studienstiftung des deutschen Volkes, and I mostly write Python, Django, and TypeScript.",
    ],
    stats: [
      ["01", "Company co-founded"],
      ["05", "Competition distinctions"],
      ["03", "Languages spoken"],
    ] as [string, string][],
  },

  /**
   * Photography.
   *
   * `width`/`height` are the real pixel dimensions of the exported WebP and are
   * passed to every <img> so the browser reserves the box before the bytes
   * land — otherwise each photo shifts the layout as it loads.
   *
   * Deliberately none in the hero: it stays type-and-3D only, so the Largest
   * Contentful Paint element remains the H1 and no image is on the critical
   * path. Everything here is below the fold and lazy-loaded.
   */
  photos: {
    portrait: {
      src: "/photos/felix-portrait-stage.webp",
      width: 1120,
      height: 1400,
      alt: "Felix Du presenting Zetlar on stage at Swiss Fintech Week in Zürich",
      caption: "Pitching Zetlar — Swiss Fintech Week, Zürich",
    },
  },

  /**
   * The archive strip: a horizontal contact sheet of the last two years.
   * Captions state only what's visibly true in the frame.
   */
  archive: [
    {
      src: "/photos/swisshacks-win.webp",
      width: 1600,
      height: 1067,
      alt: "Felix Du and the Zetlar team on stage receiving the SwissHacks 2026 winners' certificate",
      caption: "Winners — SwissHacks 2026",
    },
    {
      src: "/photos/zetlar-pitch.webp",
      width: 1600,
      height: 1067,
      alt: "Zetlar being pitched on the SwissHacks main stage, screen reading 'From a Mexican invoice to institutional yield'",
      caption: "From a Mexican invoice to institutional yield",
    },
    {
      src: "/photos/point-zero-forum.webp",
      width: 1200,
      height: 1600,
      alt: "Felix Du presenting Zetlar at the Point Zero Forum showcase in Zürich",
      caption: "Zetlar showcase — Point Zero Forum 2026",
    },
    {
      src: "/photos/starthack-team.webp",
      width: 1600,
      height: 1200,
      alt: "Felix Du with his team at START Hack in St. Gallen",
      caption: "The team — START Hack, St. Gallen",
    },
    {
      src: "/photos/swisshacks-team.webp",
      width: 1600,
      height: 1067,
      alt: "Felix Du and teammates in SwissHacks shirts between builds",
      caption: "Between builds — SwissHacks",
    },
    {
      src: "/photos/hackathon-floor.webp",
      width: 1600,
      height: 1067,
      alt: "A hackathon teammate asleep on the floor of the venue mid-build",
      caption: "Hour thirty-something",
    },
    {
      src: "/photos/stage-panel.webp",
      width: 1600,
      height: 1200,
      alt: "Felix Du on stage with his team answering questions",
      caption: "Q&A with the team",
    },
    {
      src: "/photos/team-paris.webp",
      width: 1280,
      height: 960,
      alt: "Felix Du with his team in Paris",
      caption: "The team, Paris",
    },
  ],

  /**
   * Technical stack, grouped. Doubles as SEO surface: these are the terms people
   * actually search alongside a name when hiring.
   */
  stack: [
    ["Languages", ["Python", "TypeScript", "C++", "Java", "SQL", "Bash"]],
    ["Frameworks", ["Django", "React", "Next.js", "Astro", "REST / FastAPI"]],
    ["Data", ["PostgreSQL", "MySQL", "Redis", "Data transformation"]],
    ["Methods", ["Algorithm design", "MIP modelling", "NP-hard approximation"]],
  ] as [string, string[]][],

  // ---------------------------------------------------------------------------
  // Projects — the spine of the site.
  //
  // Most of the underlying repos are private, so only projects with a genuinely
  // public URL carry a link. A 404 on a portfolio is worse than no link.
  // ---------------------------------------------------------------------------
  projects: [
    {
      id: "grondia",
      title: "Grondia",
      blurb: "The operating system for Swiss campsites.",
      year: "2026 —",
      role: "Co-founder",
      detail:
        "Grondia is a full property management system for campgrounds — bookings, billing, and guest management — that I co-founded and run out of Zürich. I own the technical side: the architecture, the production Django and React stack, and the decisions that are expensive to reverse. In production today with paying Swiss campsites.",
      stack: ["Python", "Django", "PostgreSQL", "React", "TypeScript"],
      links: [{ label: "grondia.com", href: "https://grondia.com" }],
      photo: null,
      accent: true,
    },
    {
      id: "zetlar",
      title: "Zetlar",
      blurb: "Winner, SwissHacks 2026.",
      year: "2026",
      role: "Winner",
      // TODO(felix): your README says "invoice refactoring" — I've written
      // "financing" as the neutral reading. Correct this to whichever term you
      // actually used (factoring? refinancing?), since it's a term of art.
      detail:
        "A rail for financing invoices on the XRP Ledger, turning trade receivables into a new institutional asset class. We structured them into a bond-like risk profile, with the senior tranche returning 8% per annum. First place overall at SwissHacks 2026, and later shown at the Point Zero Forum showcase in Zürich.",
      stack: ["Python", "XRP Ledger"],
      links: [],
      photo: {
        src: "/photos/zetlar-pitch.webp",
        width: 1600,
        height: 1067,
        alt: "Felix Du pitching Zetlar on the SwissHacks main stage",
        caption: "SwissHacks main stage, Zürich",
      },
      accent: false,
    },
    {
      id: "epa-flow",
      title: "EPA FLOW",
      blurb: "Case winner, START Hack 2026 — top 7 of 176 teams.",
      year: "2026",
      role: "Case Winner",
      detail:
        "A medical data migration tool built directly into the value chain of our case partner, ePA-CC GmbH. It transforms messy clinical and patient records into their database format, collapsing a twelve-hour migration into ten minutes. Won our case at START Hack 2026, Switzerland's largest hackathon, and placed top 7 of 176 teams.",
      stack: ["Python", "PostgreSQL", "Data transformation"],
      links: [],
      photo: {
        src: "/photos/starthack-team.webp",
        width: 1600,
        height: 1200,
        alt: "Felix Du with his team at START Hack in St. Gallen",
        caption: "The team — START Hack, St. Gallen",
      },
      accent: false,
    },
    {
      id: "six-ground-truth",
      title: "SIX Ground Truth",
      blurb: "Honorable mention, START Hack Tour Zurich 2026.",
      year: "2026",
      role: "Honorable Mention",
      detail:
        "A company brain for SIX Financial Information: a structured data layer sitting beneath the NLP stack to eliminate hallucination and context-window dilution, and to make every answer traceable to the exact word in its source document. Earned an honorable mention and an invitation to pitch to SIX management and stakeholders.",
      stack: ["Python", "Retrieval", "NLP"],
      links: [],
      photo: null,
      accent: false,
    },
    {
      id: "parley",
      title: "Parley",
      blurb: "Voice agents that negotiate B2B purchases — and close them.",
      year: "2026",
      role: "Building",
      detail:
        "Voice agents for phone-priced commerce. A buyer states what they need, Parley calls suppliers in parallel, negotiates, and returns a binding structured quote that can take a deposit on the spot. Plenty of systems can hold the conversation; the interesting part is closing the loop through to money moving.",
      stack: ["Python", "TypeScript", "Next.js", "Voice"],
      links: [{ label: "Live demo", href: "https://hacknation-kappa.vercel.app" }],
      photo: null,
      accent: false,
    },
    {
      id: "np-hard",
      title: "NP-Hard Approximation",
      blurb: "Finalist, German National Computer Science Competition.",
      year: "2025",
      role: "Top 29 in Germany",
      detail:
        "Approximation algorithms for NP-hard packing problems, modelled as mixed-integer programs. Placed top 29 in Germany in the 42nd Bundeswettbewerb Informatik, and submitted the work as my Abitur research project (besondere Lernleistung).",
      stack: ["C++", "Python", "MIP modelling"],
      links: [
        { label: "Write-up", href: "https://github.com/du-felix/bell" },
        { label: "Round 2 code", href: "https://github.com/du-felix/runde2" },
      ],
      photo: null,
      accent: false,
    },
  ],

  // ---------------------------------------------------------------------------
  // Recognition ledger. Reverse chronological.
  // ---------------------------------------------------------------------------
  awards: [
    {
      year: "2026",
      title: "Winner",
      event: "SwissHacks 2026",
      note: "First place overall — Zetlar",
    },
    {
      year: "2026",
      title: "Case Winner",
      event: "START Hack 2026",
      note: "Top 7 of 176 teams — St. Gallen",
    },
    {
      year: "2026",
      title: "Honorable Mention",
      event: "START Hack Tour Zurich",
      note: "SIX Financial Information — Zürich",
    },
    {
      // TODO(felix): confirm your year of admission to the Studienstiftung.
      year: "2026",
      title: "Scholar",
      event: "Studienstiftung des deutschen Volkes",
      note: "German National Academic Foundation",
    },
    {
      year: "2025",
      title: "Finalist",
      event: "Bundeswettbewerb Informatik",
      note: "Top 29 in Germany — 42nd edition",
    },
    {
      year: "2025",
      title: "Winner",
      event: "German Team Algorithm Competition",
      // TODO(felix): add the official competition name and a one-line detail.
      note: "National team round",
    },
  ],

  education: [
    {
      degree: "BSc Computer Science",
      school: "ETH Zürich",
      period: "2025 — 2028",
      note: "Swiss Federal Institute of Technology",
    },
    {
      degree: "Abitur — grade 1.1",
      school: "Sankt Afra",
      period: "2021 — 2025",
      note: "Saxon state boarding school for highly gifted students",
    },
  ],

  /** Called out separately from `awards` because it's a standing fellowship. */
  fellowship: {
    name: "Studienstiftung des deutschen Volkes",
    // "German National Academic Foundation" is the English name Wikidata uses
    // for this body (Q283181), so it's the version most likely to be recognised.
    note: "German National Academic Foundation — admitted by nomination and multi-stage selection",
  },

  languages: [
    ["German", "Native — C2"],
    ["English", "Business fluent — C1"],
    ["Chinese", "Conversational — B1/B2"],
  ] as [string, string][],

  contactSection: {
    heading: "Let's build something.",
    body: "Open to internships, collaborations, and hackathon teams that intend to win.",
  },
} as const;

export type Project = (typeof site.projects)[number];
