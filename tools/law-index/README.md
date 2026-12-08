# Law search index

Builds `law-index/`, the search bundle behind "Search all federal and California law" on the Laws page.

- `build.py` downloads the official U.S. Code (Office of the Law Revision Counsel) and California codes (Legislative Counsel bulk data) and writes one record per section. Section text is cut to `MAX_CHARS` (3,000) to keep the index small; results link to the full official text.
- `index.mjs` turns those records into a [Pagefind](https://pagefind.app/) bundle, which the browser loads a few small files at a time.
- `.github/workflows/law-index.yml` runs both on GitHub's servers and commits `law-index/`. Re-run it from the Actions tab to refresh the laws (a few times a year is plenty). It refuses to commit an index over 400 MB.

Each rebuild adds the new index to git history, so refresh only when needed and watch the repo size (limit: 1 GB).
