# Soraine Mission Control

I’m Hogan Yu. I built the research dashboard and BigQuery integration for Soraine, our NASA Space Apps project on fire safety in reduced gravity. This repository collects my dashboard work and research handoff so you can explore how gravity, oxygen and pressure affect the interpretation of material tests.

I worked on Soraine with Tony, Ethan and Johnson. Tony maintained the team repository. The full Flame Lab submission combines work from all of us. Our team won **Most Technical** at NASA Space Apps Mississauga. [Team repository](https://github.com/TonySama-BoiledCabbage/Soraine_Nasa-Space-App) · [Official submission](https://www.spaceappschallenge.org/2026/find-a-team/soraine/?tab=project) · [Play the team's Flame Lab](https://soraine-flame-lab.vercel.app/)

## Run the dashboard

Use Node.js 24 or later. From the repository root, run:

```sh
cd dashboard
node server/index.mjs
```

Open <http://localhost:4335>. Choose Ultem 1000, open Compare, then select the lunar oxygen limit to see the source and test conditions. The starred reduced-gravity limits describe short-duration flame survival or extinction. Earth tests use different burn criteria. Neither result certifies a material for a habitat.

Run the automated checks from the same directory:

```sh
node --test "test/*.test.mjs"
```

## Data and code

- The dashboard runs locally from a public-data snapshot, without a Google login. It includes 59 reported results with 45 experimental or model contexts from four linked NASA technical reports. The Original Data view contains 381 records from six NASA PSI files, with source URLs and file hashes. These include run logs and summaries. A row count is not a count of independent trials.
- The Node server in [dashboard/server](dashboard/server) includes a BigQuery reader for a compatible dataset. On Cloud Run it can use the runtime service account and the BQ_PROJECT and BQ_DATASET environment variables. This repository grants no access to the team's infrastructure.
- The [research handoff](contributions/hogan/research/INTEGRATION.md), [lookup adapter](contributions/hogan/research/info-adapter.mjs) and [selection types](contributions/hogan/research/information-types.d.ts) describe the contract I supplied to the scene builders. The [team information pack](https://github.com/goodenough7000/Soraine_Nasa-Space-App/tree/3b42d74176632f30ec76b35b9fcb5127d76c2952/contributions/hogan/research) supplies the shared content.
- The planet imagery and software have [individual credits](dashboard/ASSET-CREDITS.md). Three.js retains its [MIT notice](dashboard/dist/vendor/LICENSE-three). The procedural specimens and optional original soundtrack were made with Codex assistance. NASA PSI and NTRS are the sources of the experimental records. Hogan, Ethan and Tony contributed to the original team's research collection.

## History

This is the standalone JavaScript dashboard from [3b42d74 on the mission-control-cloud lineage](https://github.com/goodenough7000/Soraine_Nasa-Space-App/commit/3b42d74176632f30ec76b35b9fcb5127d76c2952), before the shared Rust port and scene integration. The retained commits keep their original authors and dates. Filtering the file history changed their Git IDs. [Original dashboard and BigQuery PR](https://github.com/TonySama-BoiledCabbage/Soraine_Nasa-Space-App/pull/3) · [Original research handoff PR](https://github.com/TonySama-BoiledCabbage/Soraine_Nasa-Space-App/pull/1)
