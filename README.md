# Gabriel Dominic Amores · Portfolio

A static portfolio site with no framework. A small Node script generates the pages from one content file; the output is plain HTML and CSS that any static host can serve.

Live (GitHub Pages): https://fallengospel.github.io/GabD-PortfolioExperience/

## What's here

| Path | What it is |
|---|---|
| `content/portfolio.mjs` | **All content**: profile, proof numbers, skills, experience, case studies, playground |
| `scripts/build.mjs` | Generates `index.html`, every `work/*.html` page and `sitemap.xml` from the content |
| `index.html` | Home (generated): hero, proof strip, work with filters, experience, skills, playground, contact |
| `work/*.html` | One case study per project (generated, same template) |
| `resume.html` | Printable résumé (hand-written) |
| `assets/Gabriel-Dominic-Amores-Resume.pdf` | The résumé as a PDF |
| `assets/css/site.css` | All styles |
| `assets/js/site.js` | Work filters and section highlighting; pages work without it |
| `assets/img/work/` | Screenshots (WebP), client details masked |
| `docs/RESEARCH.md` | The portfolio research behind the v2 design |
| `PROJECT_NOTES.md` | Notes on every project, privacy rules and decisions |

## Update content

1. Edit `content/portfolio.mjs`.
2. Run `node scripts/build.mjs` (Node 18+). It rewrites `index.html`, `work/*.html` and `sitemap.xml`.
3. Commit and push. GitHub Pages redeploys automatically.

To add a case study, copy an entry in `cases`, give it a new `slug`, and fill in every field. The card on the home page and its page in `/work/` are both generated. The first case in the list gets the wide card.

**Privacy rule:** never put a client's name, logo, people, emails or IDs in text, file names, alt text or screenshots. Mask them before adding an image.

## Update the résumé

Edit `resume.html` (and `experience` in `content/portfolio.mjs`), then regenerate the PDF by opening `resume.html` in a browser and choosing **Print → Save as PDF** (A4). Save it over `assets/Gabriel-Dominic-Amores-Resume.pdf`.

## Publishing

GitHub Pages serves the `claude/bold-brown-cqsksp` branch from `/ (root)`. The `.nojekyll` file is in place.
