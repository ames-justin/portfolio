# Portfolio update and publishing instructions

These instructions apply to the entire repository. This is a public portfolio: factual accuracy, privacy, attribution, and verified publication are required. Use the smallest workflow that safely covers the requested change.

## Repository facts

- Vite + React + TypeScript; use `pnpm` and the pinned version in `package.json`. Do not replace `pnpm-lock.yaml` or use npm/Yarn.
- Target Node.js 22. Do not download, install, switch, or re-sign runtimes during an ordinary website update. If Node 22 is unavailable locally, use an existing compatible Node >=22 for local checks and treat the GitHub Actions Node 22 build as authoritative; report the local-version limitation.
- Project content belongs in `src/data/projects.ts`. Public images belong in `public/assets/`; provenance belongs in `public/assets/sources.json`. The résumé is `public/Justin-Ames-Resume.pdf`.
- Pushes to `main` deploy through `.github/workflows/deploy-pages.yml` to `https://ames-justin.github.io/portfolio/`.
- Runtime URLs must work below `/portfolio/`. Use the existing `publicPath`, `imagePath`, or `import.meta.env.BASE_URL` logic; do not add root-relative runtime URLs that bypass it.

## Scope and usage discipline

- Respect the narrowest reasonable interpretation of the request. An example explains a pattern; it does not authorize changing every similar element.
- Read only the relevant project entry, direct call sites, and named source files. Use targeted `rg` searches rather than repeated repository scans.
- When a source document is large, inspect only the named pages/slides or locate the relevant section first. Never dump or extract an entire report or presentation when a bounded section answers the task.
- When the user names images, inspect only those images and their sanitized outputs. If selection is required, make one contact sheet or one batched inspection and publish the minimum useful set; do not open every source image repeatedly.
- Do not use subagents, broad web research, unrelated skills, or full browser audits for routine portfolio updates unless the task specifically requires them.
- Finish the copy, attribution, assets, and code before validation. Run each required command once at the end. Repeat a check only when a later change can affect that result or the check failed.
- Prefer scripts and deterministic checks for metadata, dimensions, paths, and broken assets. Keep tool output focused; do not print whole documents, generated bundles, or large accessibility trees when a targeted result is enough.
- Ask a question only when an answer would materially alter the result, a claim or attribution cannot be verified, sensitive material may be exposed, or the action is destructive/outside this repository.

## Privacy, accuracy, and attribution

- The ignored `content/` directory, raw CAD, native design files, reports, presentations, archives, source documents, and working notes are private inputs. Never add, force-add, copy, or publish them.
- Publish only the minimum derived copy and optimized assets needed for the requested update. Never expose local paths, credentials, private notes, confidential dimensions, third-party personal information, or unverified contact details.
- Do not overstate Justin's contribution, ownership, leadership, fabrication, testing, or results. Describe team work as team work and distinguish Justin's work from another member's work and the team's outcome.
- Label plans, calculations, simulations, prototypes, and physical test results accurately. Preserve uncertainty; do not convert predicted or planned work into completed/validated work.
- Write portfolio copy in plain, direct language. Describe what the image shows or what the team did. When “planned” or “simulated” already makes the status clear, skip extra disclaimers about what the evidence does or does not establish.
- Verify dates, quantities, awards, outcomes, status, captions, alt text, image ownership, and attribution against supplied evidence. Do not replace `[ADD VERIFIED DETAIL]` without verified evidence.
- If evidence is missing or contradictory, use conservative wording and ask only if publication would otherwise be materially misleading.

## Images and public files

- Do not publish raw/source-resolution photos. Resize appropriately and prefer WebP for photos and CAD renders; use PNG only for transparency, line-art fidelity, or a deliberate existing exception.
- Strip EXIF, GPS, camera serial, thumbnails, comments, author fields, XMP, and other unwanted metadata before an image enters `public/assets/`.
- Visually inspect each selected sanitized output for private text, faces/names, badges, addresses, reflections, screens, paperwork, plates, and location details. Crop/redact only when engineering meaning is preserved.
- Use descriptive lowercase filenames and meaningful captions/alt text. Update `public/assets/sources.json` whenever an asset is added, replaced, or removed.
- Confirm changed assets load from `/portfolio/assets/` with correct case and no 404s. Raw private inputs must remain ignored and untracked.

## Default update workflow

A request to update/add/change the portfolio or website includes permission to edit, validate, commit, push to `origin/main`, wait for deployment, and verify the live result. Do not ask separately about committing, pushing, deploying, or verifying. An explicit draft, review, preview, local-only, or no-publish request overrides this default.

1. Run `git status --short --branch`; preserve unrelated user changes.
2. Read only the relevant files and source sections.
3. Make the smallest coherent update. Keep project facts and gallery data in `src/data/projects.ts`.
4. If assets change, sanitize/optimize only selected outputs, update the manifest, and confirm private sources remain ignored.
5. Review the complete diff for scope, privacy, attribution, accuracy, accessibility, and `/portfolio/` path safety.
6. Apply the smallest release tier below.

## Release tiers

### Fast path: copy, links, captions, and isolated project data

Use when no asset, layout, routing, dependency, build-config, résumé, or 3D-hero behavior changes.

```sh
pnpm typecheck
VITE_BASE_PATH=/portfolio/ VITE_SITE_URL=https://ames-justin.github.io/portfolio/ pnpm build
```

- Do not also run a default-path build.
- Do not run a local browser preview unless the change cannot be verified from the diff/build output.
- After deployment, make one cache-busted live check of the exact changed copy or link. For `mailto:` changes, verify the rendered `href`.
- Do not test unrelated rover, résumé, navigation, mobile, or 3D-hero behavior.

### Asset path: images, CAD renders, and downloadable files

- Run the same two commands once.
- Verify metadata removal, optimization, attribution, manifest entries, dimensions, alt text/captions, and `/portfolio/assets/` paths with focused checks.
- A local browser preview is optional unless CSS/layout changed. After deployment, verify the card/detail surface and that each distinct changed asset URL loads. One representative desktop viewport is enough when layout code is unchanged; add mobile only when responsive layout changed or a rendering problem appears.
- Do not regression-test unrelated navigation, résumé, rover interactions, or the 3D hero.

### Full regression: structural or behavioral changes

Use only for component structure, shared layout/responsive CSS, routing, filters, dialogs, keyboard/history behavior, résumé flow, dependencies, build/deployment config, shared path logic, or the 3D hero.

- Run the same two commands once, then preview the production build at the affected desktop/mobile viewports.
- Test the changed behavior and systems it can reasonably affect. Include navigation, deep links, dialog behavior, résumé, rover gallery, 3D hero, console, or network checks only when the changed code can affect them.
- A targeted failure may justify broader regression; do not broaden preemptively.

### Instruction/documentation-only changes

For `AGENTS.md` or non-runtime documentation only, run `git diff --check`, review the diff, commit, push, and confirm `origin/main`. Do not build, run UI tests, wait for Pages, or verify live content because the application is unchanged.

Never claim a check passed unless it was performed. State meaningful limitations plainly.

## Commit, push, and publication

- Before committing, run `git diff --check`, inspect `git status --short`, `git diff`, and `git diff --cached`, and ensure only intended public files are staged. Never use `git add -f` to bypass privacy ignores.
- Commit with a focused message and `git push origin main`. Never force-push, rewrite history, bypass protection, or disable checks.
- If remote `main` changed, reconcile without discarding either side and rerun only checks affected by the integration.
- For runtime changes, identify the GitHub Actions run for the exact commit and wait for `Deploy portfolio to GitHub Pages` to complete. If it fails, inspect, fix, rerun relevant checks, push, and watch the replacement run.
- After success, perform the single targeted cache-busted live verification required by the chosen tier. Do not repeat local checks on the live site or collect redundant screenshots/DOM dumps.
- Report the commit SHA, Actions result/link, deployed URL, exact live evidence, and any limitation. For instruction-only changes, report the SHA and confirmation it matches `origin/main`.

## Completion

A runtime update is complete when the scoped content is accurate and privacy-safe, selected assets are sanitized, applicable checks pass, the commit is on `origin/main`, Actions succeeds, and the live page shows the change. An instruction-only update is complete when its focused diff is clean and the commit is on `origin/main`.
