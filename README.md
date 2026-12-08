# Masjid Community Ideas

A small static website where mosques and Islamic centers can browse low-cost, volunteer-run program ideas that save their community money and strengthen the jama'ah: a halal grocery co-op, a local zakat and qard hasan fund, a benefits help desk, community iftars, tutoring, and more.

Each idea has:

- a short summary and why it matters
- real organizations (many of them mosques or Muslim-led charities) already doing it, with links
- what you need, step-by-step actions (with "start when / done when" criteria for the bigger steps), and things to watch out for

Ideas are scored 1-5 on **savings**, **ease** and **reach**, and the site ranks them by total.

The site has a home page, a filterable list of ideas, a page per idea (with an "at a glance" box and a printable plan), a "How to start" guide with an Islamic-calendar planner, an About page, and a **My programs** dashboard. On any idea page a team can press "Start this program" to turn its steps into a checklist with notes and a program lead, and the dashboard shows progress and the next step for every program they're running. Each tracked program also has its own dashboard (`#/my/<id>`) with an impact log (families served, volunteer hours, money saved), a chart of families served per session, and a ready-to-read results summary for Jumu'ah or the board. Progress is saved in the browser, with a download/load backup to move it between devices (see [`TOOLS-NEEDED.md`](TOOLS-NEEDED.md) for the shared-team version). A **Laws** page (`#/laws`) takes a ZIP code (or a state) and lists, in plain language, the federal, state and local laws that protect a masjid's programs, fund them, or set rules for them, each with what it means, what to do and a link to the source. It can be filtered by program and type, remembers the last ZIP, and prints as a checklist. The same page searches every section of the U.S. Code and California's codes (a static [Pagefind](https://pagefind.app/) index in `law-index/`, built by a GitHub Action from the official downloads; see [`tools/law-index`](tools/law-index/README.md)). Each idea page also shows the laws that help that program. Its voice and look are modeled on charities known for clear, trusted communication. See [`docs/style-guide.md`](docs/style-guide.md) for what we learned and the rules to follow when adding content.

## Run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish on GitHub Pages

In the repository's **Settings → Pages**, set the source to "Deploy from a branch", pick the default branch and the `/ (root)` folder. The site will appear at `https://<user>.github.io/<repo>/`.

## Edit or add ideas

All content lives in [`assets/ideas.js`](assets/ideas.js). Add an object to `window.IDEAS` with the same fields as the others. Rank is computed from the scores automatically, so you only need to set `scores`. Categories are defined in `window.CATEGORIES` at the top of the same file.

## Edit the laws

Federal laws and state facts live in [`assets/laws.js`](assets/laws.js), each dated and linked to its source. State cards (state RFRA, state EITC, fundraising registration, cottage food) are built in `app.js` from that file. Review it once a year; tax figures and grant amounts change.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page shell |
| `assets/ideas.js` | All idea content and scores |
| `assets/laws.js` | Laws content, state data and the ZIP-to-state table |
| `assets/app.js` | List, search, filter, sort and detail views (hash routes like `#/idea/<id>`) |
| `assets/styles.css` | Styles, with light and dark themes |
| `assets/favicon.svg` | Eight-pointed star icon |
| `docs/style-guide.md` | Voice, writing and visual rules, with the charities they're drawn from |

The real-world examples were checked to exist in October 2026. Programs change, so confirm current details with each organization before relying on them.
