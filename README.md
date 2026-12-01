# PoM Design Tools

[Open the tool collection](https://leemjmorris.github.io/pom-design-tools/) · [See a quest fail validation in the real editor](https://leemjmorris.github.io/pom-design-tools/field-notes/quest-authoring/) · [Try the passive graph](https://leemjmorris.github.io/pom-design-tools/demos/passive.html)

The collection has two interactive public demos. The field note is different: it shows the actual offline quest editor, using a fictional character and quest.

## What this repository actually contains

This is a **small, independently written public-demo kit**, not an upload of every production tool. Its interactive code was written separately for this repository. No production source files, catalogues, assets, saved projects, runtime adapters or internal document archives were copied.

Start at `docs/index.html`:

- **Passive Graph Lab** — add, rename, position and drag nodes; create/delete connections; group nodes; rename and move a group; ungroup; delete nodes with dependent-connection cleanup; Undo/Redo; explicit demo JSON download.
- **NPC + Quest Lab** — NPC name, quest title, multiline dialogue and reward input; a deliberately missing reward; exact reference validation; explicit correction; export only after validation. Editing invalidates the prior validation result.
- **Tool directory** — separates included demos from observed local-only tools, excluded extraction/resource workflows and unresolved inventory.

The public examples use `public-demo/...` schemas and `sample-...` identifiers. These are fictional, deliberately separate from operational identifiers. Their JSON downloads are not production project files. There is no production-format importer or CSV exporter.

## Open locally

No installation, build step, package manager, remote font, CDN or account is required.

Open `docs/index.html` in a current desktop browser. If local-file restrictions require HTTP and Python is already installed, run this from the repository root:

```
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Then visit `http://127.0.0.1:8000/`. This is a static local preview only. Do not serve a private project directory or expose the preview to a network. This command is a usage example, not a report that a server has been run.

The demos keep state in tab memory. No localStorage, database, filesystem API, fetch, write-back bridge or background upload is used. Refresh loses unsaved edits. Only the explicit download buttons request browser downloads.

## Static hosting

`docs/` is the intended static site root. Relative links support repository-subpath hosting. `docs/.nojekyll` prevents Jekyll processing. No Actions workflow, remote configuration or deployment automation is included. Repository/Pages settings, Git inspection, staging, commits, publication and live-site acceptance remain maintainer-controlled; none is performed by these files.

## Observed source-tool inventory and disposition

These observations come from source documentation or entry-file review, not execution. Original code is **not included** unless explicitly stated below. Names identify tool families, not public-download promises.

| Tool | Read evidence / observed purpose | Status and requirements |
|---|---|---|
| PassiveTreeAuthoringTool | README describes browser node/connection/group authoring, guide transforms, richer geometry and project round-tripping. | Independent mini demo included. Original implementation, libraries, production effects, reference trees, saved projects and platform integration excluded. |
| NpcQuestAuthoringTool | README describes an offline HTML editor for NPC/dialogue/quest/objective/condition/reward/string relations and CSV workflows. | Independent input/validation mini demo included. The original editor, CSV schema, ID ledger, local recovery and catalogues are not bundled. |
| GemWorkbench | `desktop.py` is a native desktop entry with Qt/spreadsheet/platform preflight; `app.py` exposes a separate loopback authoring API. | Local only. Python, PySide6, openpyxl and platform-related dependencies are observed; no desktop package, loopback service or Gem demo is included. Do not infer that the server entry is required by the native entry. |
| PathOfMaple-MonsterEditor | Package metadata declares a private local monster/drop preview-and-apply editor, Node >=20 and a server entry. | Local only; project access/write-back and source/assets require separate review. No executable server is bundled. |
| PathOfMaple-NpcEditor | Package metadata declares a private NPC model editor with a Node server entry. | Local only; distinct from the offline quest editor. Exact supported Node version and package rights remain unverified. |
| MonsterSpawn | `verify-map-population.cjs` reads project spawn tables and maps using project/platform dependencies. | Local verifier, not a web editor. Excluded rather than repackaged with its dependencies. |
| Map1 | `generate-background-report.cjs` consumes extracted-background data and resource manifests; animation-preparation files are present. | Resource-dependent local workflow excluded. No manifests, generated reports, backgrounds or resource identifiers are published. |
| DocumentHubPublishing | README specifies a Python publication pipeline based on current CSVs and existing document templates. | Local publisher only; original sources, document hub, ZIPs and game data are excluded. It is not used to generate this public site. |
| GemEngravingUi | Entry source uses a platform UI builder and platform asset references. | Local UI generator/patch helper, not an authoring application. Excluded. |
| QuestDialogLayout | Entry source patches an existing platform dialog UI. | Local write-producing helper. Excluded. |
| QuestJournalUi | Entry source builds/patches a journal UI with platform dependencies. | Local write-producing helper. Excluded. |
| QuestRewardChoiceLayout | Entry source patches quest-choice layout and hit areas. | Local write-producing helper. Excluded. |
| QuestRewardVisuals | Entry source patches reward presentation and references platform art. | Local write-producing helper. Excluded. |
| QuestUxUi | Entry source rebuilds a quest-tracker UI using platform resources. | Local write-producing helper. Excluded. All six named UI helper files were found; do not collapse the name list into an assumed five-file inventory. |
| extract_excel.py | Entry source parses external asset containers and writes spreadsheets; requires parser/spreadsheet libraries and external data. | Excluded. Not a ready-to-redistribute generic Excel utility; environment-specific paths and extraction dependencies are not copied. |
| Separate toolkit | No exact package was established by the scoped filename/documentation lookup. | Review pending, not included. Maintainer must identify the exact root and ownership before any capability or dependency claims. |

This is a bounded inventory of the requested families, not proof that every utility anywhere in the private workspace has been discovered. Entry-file review is not a dependency audit, license clearance or execution verification.

## Publication and rights boundary

Only this newly authored static scaffold and its embedded fictional examples are candidates for publication. Original tool extraction is intentionally deferred because source and dependency redistribution rights have not been established. Permission to show a workflow is not permission to redistribute third-party material.

Excluded categories include production CSV/JSON, original catalogues and trees, commercial art/sprites, extracted resource data, platform identifiers, world/UI/model files, internal documents, local absolute paths, personal information, credentials, agent files, recovery copies, operating-system bridges and write-back servers. None is needed to use the included samples.

No `LICENSE` file is provided and no blanket rights over original or third-party materials are granted. Any later release license requires an explicit rights decision. No affiliation or asset license is implied by a tool-family name.

`.gitignore` is default-deny and lists the current public files explicitly. It is a staging convenience, **not a security mechanism**: force-adds, hosting configuration and manual uploads can bypass it. Maintainers must inspect the actual publication file set.

Current publication allowlist:

```
.gitignore
README.md
docs/.nojekyll
docs/index.html
docs/assets/site.css
docs/demos/passive.html
docs/demos/passive.js
docs/demos/npc-quest.html
docs/demos/npc-quest.js
```

No original local-tool code has passed a full redistribution/safety audit for inclusion. A future extraction should use a file-level allowlist, replace workspace access with synthetic inputs, remove resource/catalogue payloads and remote/OS bridges, document compatibility boundaries, then pass independent code, dependency, content and browser checks. Do not copy an entire source directory or its existing recovery/archive/download package.

## Maintainer acceptance checklist — not yet executed

Source-file writes and JavaScript lint responses do not establish working browser behavior. Browser, Pages, Git and content-boundary acceptance must be run separately before public release.

1. Open the landing page on a local static origin and on the intended repository subpath. Check both demo links and the return navigation. Check console and network: only this site's static files should load.
2. Passive: select/drag/rename a node; edit coordinates; add a node; multi-select two and connect; reject a duplicate connection; remove a connection. Use keyboard Tab/Enter/Space and touch multi-select.
3. Passive: group multiple ungrouped nodes; rename and move the group; reject an out-of-bounds move without partial mutation; ungroup without losing nodes/edges. Undo/Redo. Delete connected nodes and confirm no dangling edges. Export only when deliberately requested; inspect the fictional schema. Refresh and confirm the documented loss of unsaved state.
4. NPC: Validate the starter state and observe the missing-reference error and disabled export. Correct the reference, validate successfully, then edit dialogue and confirm export is disabled again. Reject zero, fractional and out-of-range quantities. Verify punctuation, Korean and multiline dialogue survive an explicit export.
5. Verify a narrow viewport, readable labels and visible focus. Check that primary controls remain usable without pointer-only selection.
6. Inspect exactly the allowlisted files for private data, external requests, copied catalogue/asset content and unapproved dependency/license material. Do not stage a generated demo download or a source-project folder.
7. Distinguish source authored, local browser accepted, static-host accepted and publicly published. No game runtime, Maker, reward delivery, production schema compatibility or play-validation claim follows from any of these.

## Current delivery state

The public release includes the two standalone demos, plus `docs/field-notes/quest-authoring/` (a walkthrough and three images of fictional data in the original editor). Browser checks exercised graph add/rename, undo/redo and group movement, and quest validation before and after correcting a missing reward. No game runtime, production files or customer systems are involved.
