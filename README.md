# falkOSS – stack

An interactive map of the building blocks behind the falkOSS projects: every protocol, format and algorithm, from mail
and identity down to SHA-256, what it is built from, and how far it is. Published at **stack.falkoss.org**.

- **map** – kernoid as the core, aktujo, plektaro, spezado and uflosc on it, and konversacio, which is to stand on it;
  librotenado, birdokulo, verkodo, omaflake and neforgeso beside it, all on one framework and one foundation. In the row
  above: notenwart, the first program built with them. Point at a brick to see its relations, click it for the explanation.
- **take apart** – one brick with everything below it, down to the smallest parts.
- **open cloud** – what an organisation needs, and who covers it: our bricks, or free software of others.
- **the slider** – the plan by quarter. **The quarters are a proposal**, not a decision.

One static page: no build step, no framework, no external resources, no cookies, no tracking.

```sh
python3 -m http.server 8000
```

## Changing the content

Everything the page says is in `data/`:

| File | What |
|---|---|
| `data/kernoid.js` | kernoid's areas |
| `data/projects.js` | the projects and the bricks of their own |
| `data/framework.js` | how the programs are built, and which project has which part (`have`) |
| `data/foundation.js` | cryptography, formats, network, databases |
| `data/cloud.js` | what an open cloud needs, and the free software of others that fits |
| `data/roadmap.js` | **the plan**: the quarter each unfinished brick is done, and when a project moves onto it |

A brick:

```js
{ id: "jwt", name: "JWT", kind: "format",   // concept, protocol, format, mechanism, algorithm or engine
  text: "What it is, for anyone.",
  how: "How our projects use it.",
  uses: ["jws", "json"],                    // what it is built from – never in a circle
  specs: ["RFC 7519", ["Name", "https://…"]], kpr: [1], crates: ["kernoid-crypt"],
  state: "partial" }                        // or "planned"; left out: built
```

A brick with a `state` needs a line in `data/roadmap.js`. When it is built, remove both. `js/model.js` holds the
relations, `js/app.js` draws them. Documents and crates that are not public yet are listed in `PENDING` in `js/app.js`.

```sh
node scripts/check.mjs          # names, circles, quarters – also in CI
node scripts/check.mjs --urls   # every address the page links to
```

## Publishing

GitHub Pages, deployed by `.github/workflows/pages.yml` on every push to `main`. Once:

1. Make the repository public (free organisations can publish Pages only from public ones).
2. Settings → Pages → Source: **GitHub Actions**; custom domain `stack.falkoss.org`; later **Enforce HTTPS**.
3. DNS: `CNAME stack → falkoss.github.io.`

## Licence

The code and texts are **AGPL-3.0-or-later** (`LICENSE`). The artwork in `assets/` comes from falkoss/brand
(CC BY-ND 4.0) and the projects' brand kits (see `REUSE.toml`); names and logos are not covered by any licence.
