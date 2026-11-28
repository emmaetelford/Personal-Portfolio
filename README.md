# Personal-Portfolio

Emma Telford's portfolio site. One file (`index.html`) plus images, published by Vercel whenever `main` changes.

## Editing guide

Search `index.html` for these section markers to find each part:

| Marker | What's there |
|---|---|
| `HERO` | "Hi, I'm Emma", the tagline and the background image (`images/hero.jpg`) |
| `ABOUT` | Short intro and the facts row |
| `HOW I WORK` | The three stages, then the case studies for each |
| `STAGE 1: UNDERSTAND` / `STAGE 2: CONNECT` / `STAGE 3: DELIVER` | The description, case cards and "What this could look like for you" for each stage |
| `PEOPLE` | Volunteering and colleague quotes |
| `CONTACT` | Email, phone, LinkedIn, CV link |

**Stage names and one-liners** appear twice: in the stage list near the top of `HOW I WORK`, and at the top of each `STAGE` block. Change both.

**Add a case study:** copy a whole `<li class="case"> ... </li>` block inside a slider and edit the text. The counter and arrows update themselves. The `case-stat` line (the large number) is optional, so delete it for cases without a number.

**Colours and fonts** are at the top of the file under `COLOURS AND TYPE`. The berry accent is `--berry` (light backgrounds) and `--berry-bright` (dark backgrounds).

**Hero image:** replace `images/hero.jpg` with a new file of the same name, ideally 2560px wide.
