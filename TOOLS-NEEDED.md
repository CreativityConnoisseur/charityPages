# Tools needed later

Ideas that need a tool, service or account we don't have yet. Each entry says what it would unlock and what's in place for now.

## Shared progress tracking for a masjid team

- **What it unlocks:** everyone on a masjid's team sees the same "My programs" dashboard, on any device, with changes showing up for everyone. It also enables history (who ticked what, when) and dashboards that compare several mosques.
- **What's needed:** a small hosted database with sign-in. Options include Supabase or Firebase (both have free tiers), or a GitHub-based login if the team already uses GitHub. Someone has to create the account, and we'd need to decide who can see a masjid's data.
- **For now:** progress is saved in each visitor's browser (`localStorage`). The dashboard's **Download backup** and **Load a backup** buttons let a team pass progress between people and devices by file.
- **Logged:** 2026-10-22

## City and county laws for the ZIP code finder

- **What it unlocks:** the Laws page (`#/laws`) could list actual local ordinances (zoning, event permits, food permits, raffle rules) for a ZIP code, not just a checklist of what to look up. It could also keep state laws current automatically.
- **What's needed:** a maintained legal data source with an API, for example a municipal code provider (Municode, American Legal Publishing, eCode360) or a state legislation API (such as LegiScan or Open States, both need an API key). Local codes aren't standardized, so this likely also needs someone to review summaries.
- **Update 2026-12-08:** full-text search of the U.S. Code and California codes now exists (`law-index/`, built by `tools/law-index`). Other states would need their own bulk data.
- **For now:** federal laws and a few state facts (state RFRA, state EITC) are written by hand in `assets/laws.js` and dated. Local rules show as a checklist with a link to search the city's code. City names come from the free zippopotam.us API; if it's unreachable, the page falls back to state-only results.
- **Logged:** 2026-12-08
