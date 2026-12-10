# ACRO Lab research website

Independent public site. The original Google Sites and private research repositories remain separate.

## Structure
- `index.html`: home
- `research.html`, `projects/`: research program pages
- `progress.html`, `reports.html`, `experiments.html`, `publications.html`, `cv.html`, `portfolio.html`, `updates.html`, `archive.html`: research resources
- `assets/site.css`: shared style

## Publishing rules
Only publicly approved research content. Never publish private logs, credentials, personal information or unpublished inventions without approval. Research goals must not be represented as results. Verify claims against original evidence and include dates, provenance and limitations. Retain change history in Git. Automated research-data ingestion is not configured yet.

GitHub Pages: Settings → Pages → Source → GitHub Actions. Pushes to main trigger deployment.

## Research integration
Public-safe availability flags are stored in data/research.json. Never publish private PDF bytes, private links, IDs, raw logs, unpublished algorithms or personal information, including in Git history. Only individually approved public material may be linked. Original Google Sites and private research storage remain separate. A successful source read does not mean an experiment succeeded or is running. AI updates this projection with connected tools; GitHub Pages deploys main changes.

## Original site archive
`legacy/` preserves the user-supplied public extraction (2026-11-30): 10 page texts, 15 image assets, 3 MP4 videos and two embedded content sources. Do not delete or replace it in routine updates. Raw browser HTML with runtime metadata was intentionally excluded. Study code is downloadable text, not executable on this origin. Missing header image remains unverified. Original Google Sites is unchanged.

## Undergraduate academic portfolio
ACRO Lab is a personal undergraduate research and learning site, not an official university laboratory. Preserve the integrated learning pages, public CV and portfolio PDFs in documents/, and historical legacy/ archives. Keep full private originals, private contacts, student IDs, unpublished detailed designs and raw logs off this public repo. Distinguish dated experiments, failures, proposals and current status. Do not replace the integrated pages with placeholders.

## Web-first publication
Publish substantive text, accessible tables, data-derived charts and approved images/videos directly in the relevant HTML pages. PDFs are optional archival or print copies, not the primary way to read research or CV content. Label diagrams and reference images separately from actual experimental evidence. Preserve original private records and avoid publishing unapproved metrics or designs.

## Minimal-link navigation
Main navigation: Home (brand), About, Research, Learning, Progress, Portfolio, CV. Reports, Experiments, Publications, Updates and Archive are reached through Research records. Avoid repeated footer, download and cross-navigation link clusters. Place full content and media inline, keep only necessary navigation, attribution, GitHub profile in CV, and optional PDF copies in Reports. Preserve legacy originals.

## Visual web portfolio
Use the shared responsive visual design and inline concept illustrations, evidence charts, videos and learning roadmap. All original figures remain distinguishable from concept diagrams. No external CDN or animation dependencies. Keep dated results and preserve source data. Do not replace actual evidence with generated photos.

## Editorial design standard
Use a white background, dark navy hero and restrained teal accent, consistent typography and whitespace. Prefer open reading sections over nested cards, subtle borders over shadows, clear figure captions, and avoid repeating introductions, status labels, or placeholder cards. Preserve actual research content, evidence and navigation.

## Integrated research archive export
Merged supplied ACRO_Lab_Site_Export.zip (23 pages, version 2, source commit f5311c56941f849d65a2e72b3cb7a291a341dce5). Preserve dated evidence, distinguish Go2 11-rollout audit from 11-26 evaluation, ATAP synthetic tests from field validation. Six linked PDF originals are owner-access documents; no private Library URLs or original PDFs published. No duplicate site tree.

## Automated public-safe sync (2026-12-10)
`data/automation.json` is a separate public-safe feed; `assets/research.js` renders its checked date, availability flags, and exactly approved text updates on research, progress, reports, updates and individual project pages. Historical `data/research.json`, public PDFs, prior content and publication dates remain unchanged. The sync must read only the approved private publication queue and availability flags; never expose private data, raw evidence, paths or unpublished results. This feed is not live robot activity. The existing Pages workflow deploys on main pushes. Full local research report PDF/media generation and approved binary release are separate; no automatic binary release is implied.
