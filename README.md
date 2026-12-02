# Personal-Portfolio

Emma Telford's portfolio site. One file (`index.html`) plus images, published by Vercel whenever `main` changes.

## Editing guide

Search `index.html` for these section markers to find each part:

| Marker | What's there |
|---|---|
| `HERO` | "Hi, I'm Emma", the tagline and the background image (`images/hero.jpg`) |
| `ABOUT` | Short intro and the facts row |
| `WHAT I DO` | The three steps on the scrolling progress rail |
| `THE SPECIFICS` | One tab per step (Understand, Connect, Deliver). Each tab has its description, a halftone visual (`images/texture-1.jpg` to `-3.jpg`), a collapsed "What this could look like for you" list and the case slider |
| `SELECTED WORK` | The three full case study cards. They link to `work-in-progress.html` until each write-up is ready |
| `PEOPLE` | Volunteering and colleague quotes |
| `CONTACT` | Email, phone, LinkedIn, CV link |

**Step one-liners** appear twice: in the rail in `WHAT I DO`, and at the top of each tab panel in `THE SPECIFICS`. Change both.

**Publishing a full case study:** make a new page (for example `credit-union.html`), then change that card's `href` in `SELECTED WORK` from `work-in-progress.html` to the new page.

**Confidentiality:** client names are anonymized across the site. Describe your process and role, not clients' data, findings or budgets.

**Add a case study:** copy a whole `<li class="case"> ... </li>` block inside a slider and edit the text. The counter and arrows update themselves. The `case-stat` line (the large number) is optional, so delete it for cases without a number.

**Colours and fonts** are at the top of `index.html` under `COLOURS AND TYPE` (including `--blush-bg` and `--wine` for Selected work), and at the top of `css/case-study.css` for the case study pages. Change both. The berry accent is `--berry` (light backgrounds) and `--berry-bright` (dark backgrounds).

**Hero image:** replace `images/hero.jpg` with a new file of the same name, ideally 2560px wide.

## Case study pages

- `case-studies/credit-union.html` is the first full case study. Its styles live in `css/case-study.css` and the scrolling progress rail in `js/case-study.js`, shared by every case study page.
- **Add a phase:** copy a whole `<article class="phase">` block. The rail adds a dot for it automatically.
- **Use your own visual:** replace everything inside `<div class="visual-frame">` with `<img src="../images/credit-union/phase-1.jpg" alt="...">` and delete the "Placeholder" tag in the caption.
- **New case study:** copy `credit-union.html`, rename it, edit the text, then point its card in `SELECTED WORK` at the new file.

## Unlisted pages

`techbbq.html` is built like a case study but isn't linked from the site, and it asks search engines not to list it. Share the direct link: https://emmaetelford.github.io/Personal-Portfolio/techbbq.html. Anyone with the link can open it, and because the repository is public, the file is visible on GitHub.
