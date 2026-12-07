import { site } from "@/content/site";

/**
 * The whole site, in one server-rendered page.
 *
 * Every block on the page is the same shape: a short label on the left rail,
 * its content on the right. Sections only choose what goes in the label (a
 * year, a role, a field name, a photograph). The column line itself never
 * moves, which is what holds the page together without any ornament.
 *
 * No client components, no state, no effects. It renders once on the server and
 * reads correctly with JavaScript off.
 */

const UPDATED = "December 2026";

/** Label on the rail, content beside it. The page is made of these. */
function Row({
  label,
  children,
}: {
  label?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="row">
      <div className="row-label">{label}</div>
      <div className="row-body">{children}</div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="page">
      <a href="#work" className="skip-link">
        Skip to work
      </a>

      <header className="masthead">
        <h1>{site.name}</h1>
        <p className="lede">
          {site.role}. Co-founder @{" "}
          <a href={site.company.url}>{site.company.name}</a>
        </p>
        {/* Repeated in the footer. At the top it is a freshness signal for
            anyone deciding whether to keep reading; at the bottom it closes
            the page. Both read from the same constant. */}
        <p className="meta">Last updated {UPDATED}.</p>
      </header>

      <section id="contact">
        <h2>
          <span>Contact</span>
        </h2>
        <Row label="Location">{site.contact.location}</Row>
        <Row label="Email">
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </Row>
        <Row label="Elsewhere">
          {site.socials
            .filter((s) => s.label !== "Email")
            .map((s, i) => (
              <span key={s.href}>
                {i > 0 ? ", " : ""}
                <a href={s.href}>{s.label}</a>
              </span>
            ))}
        </Row>
      </section>

      <section id="about">
        <h2>
          <span>About</span>
        </h2>
        {/* The portrait rides in the rail: it's the one picture above the
            archive, and at rail width it reads as a label rather than a
            feature. */}
        <Row
          label={
            <figure className="portrait-rail">
              {/* Every picture links to its own full-size file. A plain link,
                  not a lightbox: no JavaScript, and the full resolution is a
                  real URL the reader can open, bookmark or save. */}
              <a className="photo-link" href={site.photos.portrait.src}>
                {/* Plain <img>: the export sets images.unoptimized, so
                    next/image would add indirection and change nothing about
                    the bytes. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={site.photos.portrait.src}
                  width={site.photos.portrait.width}
                  height={site.photos.portrait.height}
                  alt={site.photos.portrait.alt}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>{site.photos.portrait.caption}</figcaption>
            </figure>
          }
        >
          {site.about.body.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
        </Row>
      </section>

      <section id="work">
        <h2>
          <span>Work</span>
        </h2>
        {site.projects.map((p) => {
          /* The first link is the project's home: its repo, or the site if
             there isn't a public repo. It rides on the title, where people
             look for it. Anything after the first stays on the meta line. */
          const [home, ...rest] = p.links;
          return (
            <Row
              key={p.id}
              label={
                <>
                  <span>{p.year}</span>
                  <span>{p.role}</span>
                </>
              }
            >
              <h3>
                {home ? <a href={home.href}>{p.title}</a> : p.title}
              </h3>
              <p>{p.detail}</p>
              <p className="meta">{p.stack.join(" · ")}</p>
              {rest.length > 0 && (
                <p className="meta">
                  {rest.map((l, i) => (
                    <span key={l.href}>
                      {i > 0 ? ", " : ""}
                      <a href={l.href}>{l.label}</a>
                    </span>
                  ))}
                </p>
              )}
            </Row>
          );
        })}
      </section>

      <section id="recognition">
        <h2>
          <span>Recognition</span>
        </h2>
        {site.awards.map((a) => (
          <Row key={`${a.year}-${a.event}`} label={<span>{a.year}</span>}>
            <h3>
              {a.title}, {a.event}
            </h3>
            <p className="note">{a.note}</p>
          </Row>
        ))}
      </section>

      <section id="education">
        <h2>
          <span>Education</span>
        </h2>
        {site.education.map((e) => (
          <Row key={e.degree} label={<span>{e.period}</span>}>
            <h3>{e.degree}</h3>
            <p className="note">
              {e.school}. {e.note}.
            </p>
          </Row>
        ))}
        <Row label={<span>Fellowship</span>}>
          <h3>{site.fellowship.name}</h3>
          <p className="note">{site.fellowship.note}</p>
        </Row>
        <Row label={<span>Languages</span>}>
          <ul className="plain">
            {site.languages.map(([lang, level]) => (
              <li key={lang}>
                <strong>{lang}</strong> <span className="note">{level}</span>
              </li>
            ))}
          </ul>
        </Row>
      </section>

      <section id="photographs">
        <h2>
          <span>Photographs</span>
        </h2>
        <Row label={<span>2025-26</span>}>
          <ul className="sheet">
            {site.archive.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <a className="photo-link" href={photo.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>
                    <a href={photo.src}>{photo.caption}</a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Row>
      </section>

      <footer>
        <div className="meta">Status</div>
        <div>
          <p>
            {site.contactSection.body} Write to{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
          <p className="meta">Last updated {UPDATED}.</p>
        </div>
      </footer>
    </div>
  );
}
