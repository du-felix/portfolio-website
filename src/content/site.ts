/**
 * SINGLE SOURCE OF TRUTH for all site content.
 *
 * Everything the visitor reads lives here. Edit this file, nothing else,
 * to change copy. Items marked `// TODO(felix)` are placeholders that I
 * could not know — replace them before going live.
 */

export const site = {
  url: "https://felix-du.com",
  name: "Felix Du",
  // Used in <title>, the H1 sub-line, and JSON-LD `jobTitle`.
  role: "Computer Science @ ETH Zürich",
  tagline: "Co-founder, hackathon winner, and builder of software that ships.",

  // ---------------------------------------------------------------------------
  // SEO
  // ---------------------------------------------------------------------------
  seo: {
    title: "Felix Du — Computer Science @ ETH Zürich",
    /**
     * ~155 chars. Leads with the exact name so Google renders the query term
     * in bold in the SERP snippet, which measurably lifts click-through.
     */
    description:
      "Felix Du is a Computer Science student at ETH Zürich and co-founder of CampOne GmbH. Winner of SwissHacks 2026, case winner at START Hack 2026.",
    keywords: [
      "Felix Du",
      "Felix Du ETH",
      "Felix Du ETH Zürich",
      "Felix Du CampOne",
      "Felix Du Computer Science",
      "Felix Du SwissHacks",
      "Felix Du portfolio",
      "Felix Du software engineer",
    ],
  },

  // ---------------------------------------------------------------------------
  // Contact + profiles.
  // These feed JSON-LD `sameAs`, which is how Google links this domain to the
  // "Felix Du" entity it already knows from LinkedIn/GitHub. Getting these
  // right is the single highest-leverage SEO step. Delete any you don't have —
  // do not leave a wrong URL in.
  // ---------------------------------------------------------------------------
  contact: {
    email: "dufelix007@gmail.com",
    location: "Zürich, Switzerland",
  },
  socials: [
    // TODO(felix): confirm the LinkedIn slug — it must be your exact profile
    // URL for the entity link to work.
    { label: "LinkedIn", href: "https://www.linkedin.com/in/felix-du/" },
    { label: "GitHub", href: "https://github.com/du-felix" },
    { label: "Email", href: "mailto:dufelix007@gmail.com" },
  ],

  // ---------------------------------------------------------------------------
  // Hero
  // ---------------------------------------------------------------------------
  hero: {
    // Rendered as one huge line each.
    lines: ["FELIX", "DU"],
    // Small monospace data readout next to the name.
    meta: [
      ["ROLE", "CS @ ETH Zürich"],
      ["BUILDING", "CampOne GmbH"],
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
    "HONORABLE MENTION — START HACK ZURICH",
    "CO-FOUNDER — CAMPONE GMBH",
    "COMPUTER SCIENCE — ETH ZÜRICH",
  ],

  // ---------------------------------------------------------------------------
  // About
  // ---------------------------------------------------------------------------
  about: {
    heading: "I build things that survive contact with real users.",
    // Substantive prose matters for ranking — search engines need text to
    // understand who this page is about. Keep it human, keep the name in it.
    body: [
      "I'm Felix Du, a Computer Science student at ETH Zürich and co-founder of CampOne GmbH. My work sits where systems thinking meets shipping speed: I like problems that need a real architecture and a working demo in the same week.",
      // TODO(felix): rewrite this second paragraph in your own voice. It's the
      // most-read text on the site and the strongest SEO signal after the H1.
      "That instinct has done well under pressure — first place at SwissHacks 2026, a case win at START Hack 2026, and an honorable mention at START Hack Zurich. Between competitions I'm building CampOne, writing a lot of TypeScript and Python, and reading more distributed-systems papers than is strictly good for me.",
    ],
    stats: [
      ["01", "Company co-founded"],
      ["03", "Hackathon distinctions"],
      ["∞", "Side projects in progress"],
    ] as [string, string][],
  },

  // ---------------------------------------------------------------------------
  // Projects — the spine of the site.
  // `blurb` shows collapsed; `detail` + `stack` + `links` expand on click.
  // ---------------------------------------------------------------------------
  projects: [
    {
      id: "campone",
      title: "CampOne",
      // TODO(felix): confirm this one-liner describes CampOne accurately.
      blurb: "Software company I co-founded, built and run out of Zürich.",
      year: "2025 —",
      role: "Co-founder",
      // TODO(felix): 2–4 sentences. What does CampOne do, for whom, and what
      // did *you* personally own? Specifics beat adjectives.
      detail:
        "CampOne GmbH is the company I co-founded and where most of my engineering time goes. I own the technical side: architecture, the production stack, and the decisions that are expensive to reverse.",
      stack: ["TypeScript", "React", "Python", "PostgreSQL"], // TODO(felix): real stack
      links: [{ label: "campone.ch", href: "https://campone.ch" }], // TODO(felix): real URL
      accent: true,
    },
    {
      id: "swisshacks-2026",
      title: "SwissHacks 2026",
      blurb: "First place, overall winner.",
      year: "2026",
      role: "Winner",
      // TODO(felix): what did you build, what was the challenge, what made it win?
      detail:
        "Our team took first place at SwissHacks 2026. Built end-to-end over the hackathon weekend and judged against the full field.",
      stack: [], // TODO(felix)
      links: [],
      accent: false,
    },
    {
      id: "start-hack-2026",
      title: "START Hack 2026",
      blurb: "Case winner.",
      year: "2026",
      role: "Case winner",
      // TODO(felix): which company's case? What was the brief and your solution?
      detail:
        "Won our case track at START Hack 2026 in St. Gallen, one of Europe's largest student hackathons.",
      stack: [], // TODO(felix)
      links: [],
      accent: false,
    },
    {
      id: "start-hack-zurich",
      title: "START Hack Zurich",
      blurb: "Honorable mention.",
      year: "2025",
      role: "Honorable mention",
      // TODO(felix): confirm the year, then describe the build.
      detail:
        "Recognised with an honorable mention for our submission at START Hack Zurich.",
      stack: [], // TODO(felix)
      links: [],
      accent: false,
    },
    // TODO(felix): add your own side projects here — the more real technical
    // work on this page, the better it ranks and the better it reads.
  ],

  // ---------------------------------------------------------------------------
  // Awards / timeline. Mirrors the projects but reads as a CV.
  // ---------------------------------------------------------------------------
  awards: [
    {
      year: "2026",
      title: "Winner",
      event: "SwissHacks 2026",
      note: "First place overall",
    },
    {
      year: "2026",
      title: "Case Winner",
      event: "START Hack 2026",
      note: "St. Gallen, Switzerland",
    },
    {
      year: "2025",
      title: "Honorable Mention",
      event: "START Hack Zurich",
      note: "Zürich, Switzerland",
    },
    {
      year: "2025",
      title: "Co-founder",
      event: "CampOne GmbH",
      note: "Zürich, Switzerland",
    },
  ],

  education: {
    school: "ETH Zürich",
    degree: "BSc Computer Science",
    // TODO(felix): correct these dates.
    period: "2024 — 2027",
    note: "Swiss Federal Institute of Technology, Zürich",
  },

  contactSection: {
    heading: "Let's build something.",
    body: "Open to internships, collaborations, and hackathon teams that intend to win.",
  },
} as const;

export type Project = (typeof site.projects)[number];
