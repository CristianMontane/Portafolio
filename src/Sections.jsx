/* About + Timeline + Projects + Footer */
import React from 'react';
import { Glyph } from './Hero.jsx';

export function Ornament() {
  return (
    <div className="rule-ornament" aria-hidden="true">
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path d="M1 7 C 6 1, 18 13, 23 7" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="12" cy="7" r="1.6" fill="currentColor" />
      </svg>
    </div>
  );
}

export function SectionHead({ num, eyebrow, title, titleEm, sub }) {
  return (
    <div className="section-head reveal">
      <div className="eyebrow">{eyebrow}</div>
      <h2>
        <span style={{ color: "var(--gold-deep)", fontFamily: "var(--serif-display)", fontStyle: "italic", marginRight: 14, fontSize: "0.7em" }}>{num}</span>
        {title} <em>{titleEm}</em>
      </h2>
      <Ornament />
      <p className="sub">{sub}</p>
    </div>
  );
}

export function About({ t }) {
  return (
    <section className="shell" id="about">
      <SectionHead num={t.num} eyebrow={t.eyebrow} title={t.title} titleEm={t.title_em} sub={t.sub} />
      <div className="about">
        <div className="portrait reveal">
          {t.portrait_image
            ? <img className="portrait-photo breath" src={t.portrait_image} alt={t.portrait_caption} />
            : (
              <div className="placeholder breath">
                <div className="ring">{t.portrait_caption}</div>
              </div>
            )}
          {!t.portrait_image && (
            <div style={{
              position: "absolute", left: 0, right: 0, bottom: 18,
              textAlign: "center",
              fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.3em",
              color: "var(--ink-faint)", textTransform: "uppercase", zIndex: 3
            }}>
              {t.portrait_sub}
            </div>
          )}
        </div>
        <div className="about-prose reveal delay-1">
          <p className="lede">
            {t.lede.split(/(\bfresquista\b|\bfresco painter\b)/i).map((part, i) =>
              /fresquista|fresco painter/i.test(part)
                ? <em key={i}>{part}</em>
                : part
            )}
          </p>
          <p className="drop">{t.p1}</p>
          <p>{t.p2}</p>
          <p>{t.p3}</p>
          <div className="facts">
            {t.facts.map((f, i) => (
              <div className="f" key={i}>
                <span className="k">{f.k}</span>
                <span className="v">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ item, idx }) {
  return (
    <div className="tl-card reveal open">
      <div className="head">
        <div>
          <h3>{item.role} <em>·</em> <span style={{ fontStyle: "italic", color: "var(--gold-deep)" }}>{item.company}</span></h3>
          <div className="where">{item.where}</div>
        </div>
        <div className="when">{item.when}</div>
      </div>
      <div className="meta-row">
        <span>{item.duration}</span>
        <span>{item.mode}</span>
      </div>
      <div style={{ marginTop: 10, color: "var(--ink-soft)", fontSize: 17, fontStyle: "italic" }}>
        {item.summary}
      </div>
      <div className="body">
        <ul>
          {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        <div className="tags">
          {item.tags.map((tag, i) => <span className="tag" key={i}>{tag}</span>)}
        </div>
      </div>
      <div className="toggle" aria-hidden="true">+</div>
    </div>
  );
}

export function Timeline({ t }) {
  return (
    <section className="shell timeline" id="experience">
      <SectionHead num={t.num} eyebrow={t.eyebrow} title={t.title} titleEm={t.title_em} sub={t.sub} />
      <div className="timeline-track">
        {t.items.map((item, idx) => (
          <React.Fragment key={idx}>
            <div className="engraving reveal" style={{ animationDelay: `${idx * 80}ms` }}>
              <div className="glyph">
                <Glyph name={item.glyph} size={120} />
              </div>
              <div className="cap">{item.caption}</div>
            </div>
            <div className="spine" aria-hidden="true" />
            <TimelineCard item={item} idx={idx} />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p, idx }) {
  return (
    <article className="proj reveal" style={{ transitionDelay: `${idx * 60}ms` }}>
      <div className="num">{romanize(idx + 1)}</div>
      <div className="frame">
        {p.image
          ? <img className="proj-photo" src={p.image} alt={p.name} loading="lazy" />
          : (
            <div className="ph">
              <span className="label">{p.ph}</span>
              [ IMAGEN / IMAGE — REEMPLAZAR ]
            </div>
          )}
      </div>
      <div className="body">
        <div className="when">{p.when}</div>
        <h3>{p.name}</h3>
        <p className="desc">{p.desc}</p>
        <div className="tags">
          {p.tags.map((tag, i) => <span className="tag" key={i}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}

function romanize(n) {
  const map = [["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1]];
  let r = "";
  for (const [s, v] of map) {
    while (n >= v) { r += s; n -= v; }
  }
  return r;
}

export function Projects({ t }) {
  return (
    <section className="shell projects" id="projects">
      <SectionHead num={t.num} eyebrow={t.eyebrow} title={t.title} titleEm={t.title_em} sub={t.sub} />
      <div className="proj-grid">
        {t.items.map((p, i) => <ProjectCard key={i} p={p} idx={i} />)}
      </div>
    </section>
  );
}

export function Footer({ t, links }) {
  return (
    <footer className="footer" id="contact">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <p className="quote">{t.quote}</p>
            <div className="attribution">{t.attribution}</div>
          </div>
          <div>
            <h4>{t.h_contact}</h4>
            <ul>
              {links.contact.map((l, i) => (
                <li key={i}>
                  {l.href
                    ? <a href={l.href}>{l.label}{l.placeholder && <span className="mono" style={{ color: "var(--ink-faint)", marginLeft: 6 }}>(borrador)</span>}</a>
                    : <span style={{ fontFamily: "var(--serif-display)", fontSize: 22 }}>{l.label}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t.h_elsewhere}</h4>
            <ul>
              {links.elsewhere.map((l, i) => (
                <li key={i}>
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener">
                    {l.label}{l.placeholder && <span className="mono" style={{ color: "var(--ink-faint)", marginLeft: 6 }}>(borrador)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="colophon">
          <span>{t.colophon}</span>
          <span>© MMXXVI · {t.compose}</span>
        </div>
      </div>
    </footer>
  );
}

