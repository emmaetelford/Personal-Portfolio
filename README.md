# Personal-Portfolio

Emma Telford's portfolio site. One file (`index.html`) plus images, published by Vercel whenever `main` changes.

## Editing guide

Search `index.html` for these section markers to find each part:

| Marker | What's there |
|---|---|
| `HERO` | "Hi, I'm Emma", the tagline and the background image (`images/hero.jpg`) |
| `ABOUT` | Short intro and the facts row |
| `WHAT I DO` | The three areas (Understand, Connect, Deliver), then short case cards for each |
| `AREA 1: UNDERSTAND` / `AREA 2: CONNECT` / `AREA 3: DELIVER` | The description, case cards and "What this could look like for you" for each area |
| `SELECTED WORK` | The three full case study cards. They link to `work-in-progress.html` until each write-up is ready |
| `PEOPLE` | Volunteering and colleague quotes |
| `CONTACT` | Email, phone, LinkedIn, CV link |

**Area names and one-liners** appear twice: in the list near the top of `WHAT I DO`, and at the top of each `AREA` block. Change both.

**Publishing a full case study:** make a new page (for example `credit-union.html`), then change that card's `href` in `SELECTED WORK` from `work-in-progress.html` to the new page.

**Confidentiality:** client names are anonymized across the site. Describe your process and role, not clients' data, findings or budgets.

**Add a case study:** copy a whole `<li class="case"> ... </li>` block inside a slider and edit the text. The counter and arrows update themselves. The `case-stat` line (the large number) is optional, so delete it for cases without a number.

**Colours and fonts** are at the top of `index.html` under `COLOURS AND TYPE`, and at the top of `css/case-study.css` for the case study pages. Change both. The berry accent is `--berry` (light backgrounds) and `--berry-bright` (dark backgrounds).

**Hero image:** replace `images/hero.jpg` with a new file of the same name, ideally 2560px wide.

## Case study pages

- `case-studies/credit-union.html` is the first full case study. Its styles live in `css/case-study.css` and the scrolling progress rail in `js/case-study.js`, shared by every case study page.
- **Add a phase:** copy a whole `<article class="phase">` block. The rail adds a dot for it automatically.
- **Use your own visual:** replace everything inside `<div class="visual-frame">` with `<img src="../images/credit-union/phase-1.jpg" alt="...">` and delete the "Placeholder" tag in the caption.
- **New case study:** copy `credit-union.html`, rename it, edit the text, then point its card in `SELECTED WORK` at the new file.
