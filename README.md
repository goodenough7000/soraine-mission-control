# Soraine Mission Control

[**Open the live demo · bundled NASA data**](https://goodenough7000.github.io/soraine-mission-control/)

![Soraine comparing Ultem 1000 oxygen limits under different gravity conditions](docs/dashboard.png)

## Impact

How much oxygen kept an Ultem 1000 flame burning during a lunar-gravity test? NASA’s low-gravity flammability data is spread across technical reports and raw files. Even that one question can mean digging through PDFs. Search **Ultem Moon MOC** to find the reported limit of **19.9 molar % oxygen**. Compare it with the Earth and Mars results, then follow the NASA source link. The record gives the exact location: Table I, PDF page 6. These values describe specific test conditions. They do not certify a material for use in a habitat.

I’m Hogan Yu. I designed and built Soraine's research dashboard: the data, search and evidence side of the project, plus its BigQuery backend. It brings together **381 records from 6 NASA files** and **59 reported results from 4 technical reports**. The team dashboard used BigQuery through a backend on Cloud Run. This demo runs on bundled data, and the repository includes **42 automated tests**.

My teammates Tony, Ethan and Johnson built the 3D Flame Lab. Tony maintained the team repository. Our team won **Most Technical** at NASA Space Apps Mississauga. [Team repository](https://github.com/TonySama-BoiledCabbage/Soraine_Nasa-Space-App) · [Official submission](https://www.spaceappschallenge.org/2026/find-a-team/soraine/?tab=project) · [Play the team's Flame Lab](https://soraine-flame-lab.vercel.app/)

## Run the dashboard

Use Node.js 24 or later. From the repository root, run:

```sh
cd dashboard
node server/index.mjs
```

Open <http://localhost:4335>. Select **Search materials**, enter **Ultem Moon MOC**, and open the MOC* result. The record shows 19.9 molar % oxygen and identifies page 6 and links to the NASA report. Choose **Moon vs Mars** to compare environments. The starred reduced-gravity limits describe short-duration flame survival or extinction. Earth tests use different burn criteria. Neither result certifies a material for a habitat.

Run the automated checks from the same directory:

```sh
node --test "test/*.test.mjs"
```

## Data and code

- The dashboard runs locally from a public-data snapshot, without a Google login. It includes 59 reported results with 45 experimental or model contexts from four linked NASA technical reports. The Original Data view contains 381 records from six NASA PSI files, with source URLs and file hashes. These include run logs and summaries. A row count is not a count of independent trials.
- The Node server in [dashboard/server](dashboard/server) includes a BigQuery reader for a compatible dataset. On Cloud Run it can use the runtime service account and the BQ_PROJECT and BQ_DATASET environment variables. This repository grants no access to the team's infrastructure.
- The [research handoff](contributions/hogan/research/INTEGRATION.md), [lookup adapter](contributions/hogan/research/info-adapter.mjs) and [selection types](contributions/hogan/research/information-types.d.ts) describe the contract I supplied to the scene builders. The [team information pack](https://github.com/goodenough7000/Soraine_Nasa-Space-App/tree/3b42d74176632f30ec76b35b9fcb5127d76c2952/contributions/hogan/research) supplies the shared content.
- The [MIT license](LICENSE) covers only original code by Hogan Yu. NASA data, planet imagery, Three.js, and other credited assets retain their own terms. See [ASSET-CREDITS.md](dashboard/ASSET-CREDITS.md).
- The planet imagery and software have [individual credits](dashboard/ASSET-CREDITS.md). Three.js retains its [MIT notice](dashboard/dist/vendor/LICENSE-three). The procedural specimens and optional original soundtrack were made with Codex assistance. NASA PSI and NTRS are the sources of the experimental records. Hogan, Ethan and Tony contributed to the original team's research collection.

## My work in the team application

- **Research navigator.** I built the orb interface and the lookup that takes a scene selection to a research record. [Navigator source and tests](https://github.com/goodenough7000/Soraine_Nasa-Space-App/tree/3b42d74176632f30ec76b35b9fcb5127d76c2952/contributions/hogan/navigator)
- **Shelf integration.** I connected the dashboard basket to the team’s material shelf so selections carried across views. [Integration commit](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/7a329ae)
- **Sample inspection.** I added evidence labels so visitors could tell which reactions had experimental support. [Inspection changes](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/ca0271b)
- **Deployment.** I routed the Vercel dashboard’s data requests to its Cloud Run backend. [Routing](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/28b1c15) · [Validation](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/219a776)
- **Planet renderer.** I kept the renderer alive across planet switches and cached prepared environments in the later team build. [Implementation](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/683bedb) · [Renderer checks](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/91d5588)

## History

This is the standalone JavaScript dashboard from [3b42d74 on the mission-control-cloud lineage](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/3b42d74176632f30ec76b35b9fcb5127d76c2952), before the shared Rust port and scene integration. The retained commits keep their original authors and dates. Filtering the file history changed their Git IDs. [Original dashboard and BigQuery PR](https://github.com/TonySama-BoiledCabbage/Soraine_Nasa-Space-App/pull/3) · [Original research handoff PR](https://github.com/TonySama-BoiledCabbage/Soraine_Nasa-Space-App/pull/1)

The standalone version also includes my later material-search frontend and its client tests. [Original search implementation](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/f475197) · [Fallback and tests](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/3c8549f)
