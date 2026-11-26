# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/aldi235/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/aldi235/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

DataNusa — a national statistics site for Indonesia: 10 sections (overview, population, economy, employment, trade, prices, health, education, regions, sources) with real figures (each with source + year), hand-drawn SVG charts, and working controls (year selectors, region filters, tabs, chart toggles). Static files under app/, no network requests, works on desktop and phone.

## Run it

```sh
node serve.ts
```

Then open the printed localhost URL. `main.ts` (Node 22, standard library only) copies app/ and screenshots/ to the output directory and writes dossier.json via vendor/makefun-frontend.ts; run it with MAKEFUN_OUTPUT_DIR=out node main.ts to verify the entrypoint.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zeec&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
