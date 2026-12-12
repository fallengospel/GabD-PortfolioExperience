// Builds index.html and work/<slug>.html from content/portfolio.mjs.
// Usage: node scripts/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../content/portfolio.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const P = C.person;
const year = new Date().getFullYear();

const esc = (s = "") => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const kindLabel = { pm: "Product & delivery", ux: "UX/UI", fe: "Front-end", ai: "Tools", other: "Other", client: "Client lead", system: "Design systems" };

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap" rel="stylesheet">`;

function head({ title, description, path, base, image }) {
  const url = P.site + path;
  const og = P.site + (image || C.cases[0].hero.src);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow">
  <meta name="author" content="${esc(P.name)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${og}">
  <meta name="theme-color" content="#E8EBEF">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  ${FONTS}
  <link rel="stylesheet" href="${base}assets/css/site.css">
</head>`;
}

function header(base, current) {
  const home = base ? `${base}index.html` : "";
  const nav = [["work", "Work"], ["experience", "Experience"], ["skills", "Skills"], ["playground", "Playground"], ["contact", "Contact"]];
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="bar">
    <div class="wrap bar__in">
      <a class="bar__name" href="${home || "#top"}"><span class="bar__mark" aria-hidden="true"></span>${esc(P.short)}</a>
      <nav aria-label="Sections">
        <ul class="bar__nav">
          ${nav.map(([id, label]) => `<li><a href="${home}#${id}"${current === id ? ' aria-current="page"' : ""}>${label}</a></li>`).join("\n          ")}
        </ul>
      </nav>
      <div class="bar__cta">
        <a class="btn btn--ghost btn--sm" href="${base}${P.resumePdf}" download>Résumé</a>
        <a class="btn btn--primary btn--sm" href="mailto:${P.email}">Email me</a>
      </div>
    </div>
  </header>`;
}

function footer(base) {
  return `<footer class="foot">
    <div class="wrap foot__in">
      <p>© ${year} ${esc(P.name)} · ${esc(P.location)} · ${esc(P.timezone)}</p>
      <p>Client names and data are hidden on purpose. Built by me, with AI as a partner.</p>
    </div>
  </footer>
  <script src="${base}assets/js/site.js" defer></script>
</body>
</html>
`;
}

const img = (i, base, extra = "") => i ? `<img src="${base}${i.src}" alt="${esc(i.alt)}" loading="lazy" decoding="async"${extra}>` : "";

/* ---------------------------------------------------------------- Home */
function tee() {
  const s = C.shape;
  return `<figure class="tee" aria-labelledby="tee-cap">
          <figcaption id="tee-cap" class="tee__cap">T-shaped: deep in one thing, fluent in the rest</figcaption>
          <ul class="tee__bar">
            ${s.broad.map(b => `<li class="tee__cell k-${b.key}"><b>${esc(b.label)}</b><span>${esc(b.note)}</span></li>`).join("\n            ")}
          </ul>
          <div class="tee__stem">
            <b>${esc(s.deep.label)}</b>
            <span>${esc(s.deep.note)}</span>
          </div>
        </figure>`;
}

function caseCard(c, i) {
  const big = i === 0;
  return `<li class="card${big ? " card--wide" : ""}" data-roles="${c.roles.join(" ")}">
            <a class="card__link" href="work/${c.slug}.html">
              <span class="card__media">${img(c.hero, "")}</span>
              <span class="card__body">
                <span class="label"><code>${esc(c.code)}</code>${esc(c.type)} · ${esc(c.year)}</span>
                <span class="card__title">${esc(c.outcome)}</span>
                <span class="card__meta"><b>${esc(c.name)}</b><span>${esc(c.client)}</span></span>
                <span class="card__metrics">
                  ${c.metrics.slice(0, big ? 3 : 2).map(m => `<span class="metric"><b>${esc(m.value)}</b><small>${esc(m.label)}</small></span>`).join("\n                  ")}
                </span>
                <span class="card__foot"><span class="card__role">${esc(c.role)}</span><span class="card__go">Read the case study</span></span>
              </span>
            </a>
          </li>`;
}

function home() {
  const proof = C.proof.map(p => `<li><b>${esc(p.value)}</b><span>${esc(p.label)}</span></li>`).join("\n        ");
  const steps = C.path.map((s, i) => `<li class="step k-${s.kind}${i === C.path.length - 1 ? " step--now" : ""}">
            <span class="step__year">${esc(s.year)}</span>
            <span class="step__dot" aria-hidden="true"></span>
            <b class="step__role">${esc(s.role)}</b>
            <span class="step__org">${esc(s.org)}</span>
            <span class="step__line">${esc(s.line)}</span>
          </li>`).join("\n          ");
  const rows = C.experience.map(e => `<li class="row k-${e.kind}">
            <span class="row__when">${esc(e.when)}</span>
            <span class="row__main"><b>${esc(e.role)}</b> <span class="row__org">${esc(e.org)}</span><span class="row__line">${esc(e.line)}</span></span>
            <span class="row__type">${esc(e.type)}</span>
          </li>`).join("\n          ");
  const skills = C.skills.map(s => `<div class="skill k-${s.key}">
            <h3>${esc(s.title)}</h3>
            <ul>${s.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>`).join("\n          ");
  const play = C.playground.map(p => `<li class="toy">
            ${p.image ? `<span class="toy__media">${img(p.image, "")}</span>` : `<span class="toy__media toy__media--empty" aria-hidden="true">Preview soon</span>`}
            <span class="toy__body">
              <span class="toy__top"><b>${esc(p.name)}</b><span class="status status--${p.status}">${esc(p.note || (p.status === "live" ? "Live" : ""))}</span></span>
              <span class="toy__what">${esc(p.what)}</span>
              ${p.url ? `<a class="toy__link" href="${p.url}" target="_blank" rel="noopener">Open ${esc(p.name)}<span class="visually-hidden"> (opens in a new tab)</span></a>` : ""}
            </span>
          </li>`).join("\n          ");

  return `${head({ title: `${P.name} · Product manager who designs`, description: `${P.name}: ${P.line} ${P.location}, ${P.timezone}. ${P.availability}.`, path: "", base: "" })}
<body>
  ${header("", null)}
  <main id="main">
    <section class="hero" id="top">
      <div class="wrap hero__in">
        <div class="hero__text">
          <p class="hero__name">${esc(P.name)}</p>
          <h1>${esc(P.identity)}</h1>
          <p class="hero__line">${esc(P.line)}</p>
          <ul class="chips" aria-label="Location and availability">
            <li>${esc(P.location)}</li>
            <li>${esc(P.timezone)}</li>
            <li class="chips__open">${esc(P.availability)}</li>
          </ul>
          <div class="actions">
            <a class="btn btn--primary" href="#work">See the work</a>
            <a class="btn btn--ghost" href="${P.resumePdf}" download>Download résumé</a>
            <a class="btn btn--ghost" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </div>
        ${tee()}
      </div>
      <div class="wrap">
        <ul class="proof" aria-label="At a glance">
        ${proof}
        </ul>
      </div>
    </section>

    <section class="section" id="work" aria-labelledby="work-h">
      <div class="wrap">
        <div class="head">
          <h2 id="work-h">Selected work</h2>
          <p>Seven projects from DX Form PH. Client names and data are hidden; my role and decisions are not.</p>
        </div>
        <div class="filters" role="group" aria-label="Filter work">
          ${C.filters.map((f, i) => `<button type="button" class="filter" data-filter="${f.key}" aria-pressed="${i === 0}">${esc(f.label)}</button>`).join("\n          ")}
        </div>
        <ul class="cards" id="cards">
          ${C.cases.map(caseCard).join("\n          ")}
        </ul>
      </div>
    </section>

    <section class="section section--paper" id="experience" aria-labelledby="exp-h">
      <div class="wrap">
        <div class="head">
          <h2 id="exp-h">Experience</h2>
          <p>Code, then delivery, then design. Now all three in one role.</p>
        </div>
        <ol class="path" aria-label="Career path">
          ${steps}
        </ol>
        <ul class="legend" aria-label="Colour key">
          <li class="k-fe">Front-end</li><li class="k-pm">Product &amp; delivery</li><li class="k-ux">UX/UI design</li><li class="k-other">Other</li>
        </ul>
        <ol class="rows">
          ${rows}
        </ol>
        <p class="edu"><b>${esc(C.education.degree)}</b>, ${esc(C.education.school)} · ${esc(C.education.when)}. ${esc(C.education.line)}</p>
        <div class="actions">
          <a class="btn btn--primary" href="resume.html">Full résumé</a>
          <a class="btn btn--ghost" href="${P.resumePdf}" download>Download PDF</a>
        </div>
      </div>
    </section>

    <section class="section" id="skills" aria-labelledby="skills-h">
      <div class="wrap">
        <div class="head">
          <h2 id="skills-h">What I bring</h2>
          <p>I can plan it, design it and talk to the people building it.</p>
        </div>
        <div class="skills">
          ${skills}
        </div>
      </div>
    </section>

    <section class="section section--paper" id="playground" aria-labelledby="play-h">
      <div class="wrap">
        <div class="head">
          <h2 id="play-h">Playground</h2>
          <p>Small apps I build after hours from my own ideas, to learn how far AI can take an idea and where it still needs me.</p>
        </div>
        <ul class="toys">
          ${play}
        </ul>
      </div>
    </section>

    <section class="section" id="contact" aria-labelledby="contact-h">
      <div class="wrap">
        <div class="contact">
          <div>
            <h2 id="contact-h">Let's work together</h2>
            <p>${esc(P.availability)}, ${esc(P.timezone)}. I read every message.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="mailto:${P.email}">${esc(P.email)}</a>
            <a class="btn btn--outline-light" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
            <a class="btn btn--outline-light" href="${P.resumePdf}" download>Résumé (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  </main>
  ${footer("")}`;
}

/* ---------------------------------------------------------- Case pages */
function casePage(c, i) {
  const base = "../";
  const next = C.cases[(i + 1) % C.cases.length];
  const glance = [["Role", c.role], ["Type", c.type], ["Platform", c.platform], ["Year", c.year], ["Client", c.client]];
  const ba = c.beforeAfter ? `<section class="block" aria-labelledby="ba-h">
          <h2 id="ba-h">Before and after</h2>
          <div class="ba">
            <figure><span class="tag tag--before">Before</span><a href="${base}${c.beforeAfter.before.src}" target="_blank" rel="noopener">${img(c.beforeAfter.before, base)}</a></figure>
            <figure><span class="tag tag--after">After</span><a href="${base}${c.beforeAfter.after.src}" target="_blank" rel="noopener">${img(c.beforeAfter.after, base)}</a></figure>
          </div>
        </section>` : "";
  const decisions = c.decisions.map((d, n) => `<article class="decision">
            <div class="decision__text">
              <span class="decision__n">${n + 1}</span>
              <h3>${esc(d.t)}</h3>
              <p>${esc(d.d)}</p>
              ${d.before ? `<div class="mini-ba"><p><span class="tag tag--before">Before</span>${esc(d.before)}</p><p><span class="tag tag--after">After</span>${esc(d.after)}</p></div>` : ""}
            </div>
            ${d.image ? `<figure class="decision__img"><a href="${base}${d.image.src}" target="_blank" rel="noopener">${img(d.image, base)}</a><figcaption>${esc(d.image.caption)}</figcaption></figure>` : ""}
          </article>`).join("\n          ");
  const gallery = c.gallery ? `<div class="gallery">${c.gallery.map(g => `<figure><a href="${base}${g.src}" target="_blank" rel="noopener">${img(g, base)}</a><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>` : "";

  return `${head({ title: `${c.outcome} · ${P.name}`, description: c.summary, path: `work/${c.slug}.html`, base, image: c.hero.src })}
<body>
  ${header(base, "work")}
  <main id="main">
    <div class="wrap case">
      <p class="crumbs"><a href="${base}index.html#work">Work</a> / ${esc(c.name)}</p>
      <p class="label"><code>${esc(c.code)}</code>${esc(c.type)} · ${esc(c.year)}</p>
      <h1 class="case__title">${esc(c.outcome)}</h1>
      <p class="case__summary">${esc(c.summary)}</p>
      <dl class="glance">
        ${glance.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("\n        ")}
      </dl>
      <ul class="results" aria-label="Key numbers">
        ${c.metrics.map(m => `<li><b>${esc(m.value)}</b><span>${esc(m.label)}</span></li>`).join("\n        ")}
      </ul>
      <figure class="case__hero"><a href="${base}${c.hero.src}" target="_blank" rel="noopener">${img(c.hero, base, ' fetchpriority="high"').replace(' loading="lazy"', "")}</a></figure>
      <nav class="toc" aria-label="On this page"><a href="#problem-h">Problem</a>${c.beforeAfter ? `<a href="#ba-h">Before and after</a>` : ""}<a href="#dec-h">Decisions</a><a href="#res-h">Results</a></nav>

      <section class="block" aria-labelledby="problem-h">
        <h2 id="problem-h">The problem</h2>
        <p class="lead">${esc(c.problem)}</p>
      </section>
      ${ba}
      <section class="block" aria-labelledby="dec-h">
        <h2 id="dec-h">What I decided</h2>
        <div class="decisions">
          ${decisions}
        </div>
      </section>
      <section class="block" aria-labelledby="res-h">
        <h2 id="res-h">Where it landed</h2>
        <p class="lead">${esc(c.results)}</p>
        <aside class="ai-note"><b>How I used AI</b><p>${esc(c.ai)}</p></aside>
        ${gallery}
        <p class="fine">Numbers describe the design work (counts from the files and audits), not business results, unless stated.</p>
      </section>
      <div class="actions case__end">
        ${c.live ? `<a class="btn btn--primary" href="${c.live}" target="_blank" rel="noopener">Open the live site</a>` : ""}
        <a class="btn btn--ghost" href="${next.slug}.html">Next: ${esc(next.name)}</a>
        <a class="btn btn--ghost" href="${base}index.html#work">All work</a>
      </div>
    </div>
  </main>
  ${footer(base)}`;
}

/* ---------------------------------------------------------------- Write */
function write(rel, html) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("wrote", rel);
}

write("index.html", home());
C.cases.forEach((c, i) => write(`work/${c.slug}.html`, casePage(c, i)));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${P.site}</loc></url>
  <url><loc>${P.site}resume.html</loc></url>
${C.cases.map(c => `  <url><loc>${P.site}work/${c.slug}.html</loc></url>`).join("\n")}
</urlset>
`);
