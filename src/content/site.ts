/**
 * SINGLE SOURCE OF TRUTH for all site content.
 *
 * Everything the visitor reads lives here. Edit this file, nothing else, to
 * change copy. Items marked `// TODO(felix)` are things I could not verify.
 * Check them before the domain goes live.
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
    what: "the operating system for campgrounds",
  },

  // ---------------------------------------------------------------------------
  // SEO
  // ---------------------------------------------------------------------------
  seo: {
    title: "Felix Du: Computer Science @ ETH Zürich",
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
  // About
  // ---------------------------------------------------------------------------
  about: {
    /** Felix's own words, verbatim. Do not polish them. */
    body: [
      "I'm Felix, co-founder of Grondia and a Computer Science student at ETH Zürich. The background is technical, but these days I work mostly on the business side. Startups are where my interest and most of my attention now sit.",
      "I came up through competitive programming and algorithm competitions. That is where the technical side comes from, and it is still how I approach a problem.",
      "I compete in hackathons whenever I have enough time. The record is below.",
      "Finance, markets and the economy are a particular interest, and I like to dabble in DeFi ideas.",
    ],
  },

  /**
   * Photography.
   *
   * `width`/`height` are the real pixel dimensions of the exported WebP and are
   * passed to every <img> so the browser reserves the box before the bytes
   * land. Otherwise each photo shifts the layout as it loads.
   *
   * None of them sit above the fold, so the Largest Contentful Paint element
   * stays the H1 and no image is on the critical path. All lazy-loaded.
   */
  photos: {
    portrait: {
      src: "/photos/felix-portrait-stage.webp",
      width: 1120,
      height: 1400,
      alt: "Felix Du presenting Zetlar on stage at Swiss Fintech Week in Zürich",
      caption: "Pitching Zetlar at Swiss Fintech Week, Zürich",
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
      caption: "Winners, SwissHacks 2026",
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
      caption: "Zetlar showcase, Point Zero Forum 2026",
    },
    {
      src: "/photos/starthack-team.webp",
      width: 1600,
      height: 1200,
      alt: "Felix Du with his team at START Hack in St. Gallen",
      caption: "The team at START Hack, St. Gallen",
    },
    {
      src: "/photos/swisshacks-team.webp",
      width: 1600,
      height: 1067,
      alt: "Felix Du and teammates in SwissHacks shirts between builds",
      caption: "Between builds, SwissHacks",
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

  // ---------------------------------------------------------------------------
  // Projects: the spine of the site.
  //
  // The first link in `links` is the project's home and renders on the title;
  // anything after it is listed underneath. Only genuinely public URLs belong
  // here: a 404 on a portfolio is worse than no link, and a private repo is a
  // 404 to everyone who isn't signed in as Felix. Checked 2026-12-08.
  // ---------------------------------------------------------------------------
  projects: [
    {
      id: "grondia",
      title: "Grondia",
      blurb: "The operating system for campgrounds.",
      year: "Since June 2026",
      role: "Co-founder",
      // Felix's own words, verbatim. The ARR figure is a public commitment he
      // asked for: see the note in README.md.
      detail:
        "Grondia is the operating system for campgrounds. Founded June 2026, we're deployed in 5 countries. We're scaling to 1M ARR to EOY 2027.",
      stack: ["Python", "Django", "PostgreSQL", "React", "TypeScript"],
      links: [{ label: "grondia.com", href: "https://grondia.com" }],
      photo: null,
      accent: true,
    },
    {
      id: "zetlar",
      title: "Zetlar",
      blurb: "Winner, SwissHacks 2026.",
      // Months here come from each repo's own commit history, not memory.
      // Zetlar: 19-21 June 2026.
      year: "June 2026",
      role: "Winner",
      // Wording follows the repo's own README ("underwriting engine for
      // export receivables"), which settles the old factoring/financing
      // ambiguity without guessing at a term of art.
      detail:
        "An underwriting engine for export receivables, funded and traded on the XRP Ledger's lending protocol. We priced the receivables and structured them into a bond-like risk profile, with the senior tranche at 8% per annum. First place overall at SwissHacks 2026, and later shown at the Point Zero Forum in Zürich and at Swiss Fintech Week 2026.",
      stack: ["Python", "XRP Ledger", "Crypto", "Stablecoins"],
      links: [
        { label: "Repo", href: "https://github.com/du-felix/zetlar-swisshacks" },
      ],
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
      blurb: "Case winner, START Hack 2026: top 7 of 176 teams.",
      // 18-20 March 2026.
      year: "March 2026",
      role: "Case Winner",
      detail:
        "A data migration tool for our case partner, ePA-CC GmbH. It converts messy clinical and patient records into their database format and cuts a twelve-hour migration to ten minutes. Won our case at START Hack 2026, Switzerland's largest hackathon, and placed top 7 of 176 teams. We implemented it with ePA-CC after the hackathon.",
      stack: ["Python", "PostgreSQL", "Data transformation"],
      links: [
        {
          label: "Repo",
          href: "https://github.com/du-felix/epaFLOW-starthack2026",
        },
      ],
      photo: {
        src: "/photos/starthack-team.webp",
        width: 1600,
        height: 1200,
        alt: "Felix Du with his team at START Hack in St. Gallen",
        caption: "The team at START Hack, St. Gallen",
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
        "A structured data layer under the NLP stack at SIX Financial Information, built to cut hallucination and context-window dilution and to make every answer traceable to the exact word in its source document. Honorable mention, and an invitation to pitch to SIX management and stakeholders.",
      stack: ["Python", "Retrieval", "NLP"],
      links: [],
      photo: null,
      accent: false,
    },
    {
      id: "haggoria",
      title: "Haggoria",
      blurb: "Voice agents that negotiate B2B purchases and take payment.",
      // 18-22 July 2026.
      year: "Since July 2026",
      role: "Building",
      detail:
        "Voice agents for B2B purchases that get priced over the phone. A buyer states what they need, Haggoria calls suppliers in parallel, negotiates, and returns a binding structured quote that can take a deposit on the spot.",
      stack: ["Python", "TypeScript", "Next.js", "Voice"],
      links: [
        { label: "Repo", href: "https://github.com/du-felix/haggora-hacknation" },
        { label: "Live demo", href: "https://hacknation-kappa.vercel.app" },
      ],
      photo: null,
      accent: false,
    },
    {
      id: "np-hard",
      title: "NP-Hard Approximation",
      blurb: "Finalist, German National Computer Science Competition.",
      // TODO(felix): the thesis repo's only commit is 4 January 2025, which is
      // when it was uploaded. Correct this if the work ran later.
      year: "January 2025",
      role: "Top 29 in Germany",
      detail:
        "Approximation algorithms for NP-hard packing problems, modelled as mixed-integer programs. Placed top 29 in Germany in the 42nd Bundeswettbewerb Informatik, and submitted the work as my Abitur research project (besondere Lernleistung).",
      stack: ["C++", "Python", "MIP modelling"],
      // `bell` now redirects here, and the old `runde2` link was dropped
      // because that repo is private: it 404s for every visitor.
      links: [
        {
          label: "Repo",
          href: "https://github.com/du-felix/high-school-thesis",
        },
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
      note: "First place overall, Zetlar",
    },
    {
      year: "2026",
      title: "Case Winner",
      event: "START Hack 2026",
      note: "Top 7 of 176 teams, St. Gallen",
    },
    {
      year: "2026",
      title: "Honorable Mention",
      event: "START Hack Tour Zurich",
      note: "SIX Financial Information, Zürich",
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
      note: "Top 29 in Germany, 42nd edition",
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
      period: "2025-2028",
      note: "Swiss Federal Institute of Technology",
    },
    {
      degree: "Abitur",
      school: "Sankt Afra",
      period: "2021-2025",
      note: "Saxon state boarding school for highly gifted students",
    },
  ],

  /** Called out separately from `awards` because it's a standing fellowship. */
  fellowship: {
    name: "Studienstiftung des deutschen Volkes",
    // "German National Academic Foundation" is the English name Wikidata uses
    // for this body (Q283181), so it's the version most likely to be recognised.
    note: "German National Academic Foundation",
  },

  languages: [
    ["German", "Native, C2"],
    ["English", "Business fluent, C1"],
    ["Chinese", "Conversational, B1/B2"],
  ] as [string, string][],

  contactSection: {
    heading: "Let's build something.",
    body: "Open to collaboration.",
  },
} as const;

export type Project = (typeof site.projects)[number];
