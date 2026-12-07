import { site } from "@/content/site";

/**
 * JSON-LD structured data.
 *
 * This is the part of the site that does the heavy lifting for the actual goal:
 * ranking felix-du.com above the LinkedIn profile for the query "Felix Du".
 *
 * Google resolves a name query to an *entity*, then picks which URLs represent
 * it. LinkedIn wins by default because it's a high-authority domain that Google
 * has already tied to the entity. To take the top slot we have to make this
 * domain the most explicit, machine-readable statement of who Felix Du is:
 *
 *   - `@id` gives the person a stable identifier anchored on this domain, so
 *     every other node can point at it instead of describing a fresh person.
 *   - `sameAs` claims the social profiles. This is the link that lets Google
 *     merge "the Felix Du on LinkedIn" with "the Felix Du on felix-du.com".
 *     without it the two stay separate entities and LinkedIn keeps the slot.
 *   - `alumniOf` / `worksFor` / `award` use real Wikidata-linked organisations
 *     where possible, which disambiguates this Felix Du from every other one.
 *   - `mainEntity` on the ProfilePage tells Google this whole page *is* the
 *     person, not merely a page that mentions them.
 */
export function personSchema() {
  return {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    // The full legal name helps separate this Felix Du from every other one.
    alternateName: site.legalName,
    givenName: "Felix",
    familyName: "Du",
    url: site.url,
    email: `mailto:${site.contact.email}`,
    jobTitle: ["Computer Science Student", "Co-founder"],
    description: site.seo.description,
    image: `${site.url}/og.png`,
    // Claims the off-domain profiles as the same entity. Highest-value field.
    sameAs: site.socials
      .filter((s) => !s.href.startsWith("mailto:"))
      .map((s) => s.href),
    // The page no longer prints a tools list: a framework inventory dates fast
    // and said little about Felix anyway. These terms stay here because
    // `knowsAbout` is read by crawlers, not visitors, so it costs the page
    // nothing. Weighted towards what he actually does now, with enough of the
    // technical vocabulary left to match a recruiter's search.
    knowsAbout: [
      "Entrepreneurship",
      "Startups",
      "Computer Science",
      "Software Engineering",
      "Financial Technology",
      "Decentralized Finance",
      "Python",
      "TypeScript",
      "Algorithm Design",
      "Competitive Programming",
    ],
    alumniOf: site.education.map((e) => ({
      "@type": "CollegeOrUniversity" as const,
      name: e.school,
      // Wikidata URI first, then Wikipedia. Both verified to resolve. A
      // `sameAs` pointing at a 404 is worse than omitting the field, because it
      // asserts an identity that can't be confirmed.
      ...(e.school === "ETH Zürich"
        ? {
            sameAs: [
              "https://www.wikidata.org/wiki/Q11942",
              "https://en.wikipedia.org/wiki/ETH_Zurich",
            ],
          }
        : {}),
    })),
    worksFor: {
      "@type": "Organization",
      name: site.company.name,
      url: site.company.url,
      description: `Grondia is ${site.company.what}.`,
    },
    // The Studienstiftung is a standing affiliation, not a one-off award, and
    // it's a well-known German entity, a useful disambiguating signal.
    affiliation: {
      "@type": "Organization",
      name: site.fellowship.name,
      sameAs: [
        "https://www.wikidata.org/wiki/Q283181",
        "https://en.wikipedia.org/wiki/Studienstiftung_des_deutschen_Volkes",
      ],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Zürich",
      addressCountry: "CH",
    },
    knowsLanguage: [
      { "@type": "Language", name: "German" },
      { "@type": "Language", name: "English" },
      { "@type": "Language", name: "Chinese" },
    ],
    award: site.awards.map((a) => `${a.title}, ${a.event}`),
  };
}

export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.name}, Portfolio`,
        description: site.seo.description,
        inLanguage: "en",
        // The site is *about* and *published by* the person. Both links matter.
        publisher: { "@id": `${site.url}/#person` },
        about: { "@id": `${site.url}/#person` },
      },
      {
        // ProfilePage (rather than plain WebPage) is the schema type Google
        // documents for "a page about one person".
        "@type": "ProfilePage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: site.seo.title,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#person` },
        mainEntity: { "@id": `${site.url}/#person` },
        inLanguage: "en",
      },
      // Each project as a CreativeWork attributed to the person. Adds concrete,
      // crawlable substance instead of a page of adjectives.
      ...site.projects.map((p) => ({
        "@type": "CreativeWork",
        "@id": `${site.url}/#project-${p.id}`,
        name: p.title,
        description: p.detail,
        creator: { "@id": `${site.url}/#person` },
        ...(p.links.length ? { url: p.links[0].href } : {}),
      })),
    ],
  };
}
