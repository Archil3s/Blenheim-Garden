# Blenheim Garden — design overhaul, progress & feedback

**Started:** 1 November 2026  
**Source of truth:** [DESIGN.md](../DESIGN.md)  
**Branch:** `design/editorial-garden-overhaul-01`  
**Review:** [Pull Request #48](https://github.com/Archil3s/Blenheim-Garden/pull/48)  
**Production:** `main` is unchanged until a reviewable PR passes checks and is merged.

## Status board

| ID | Workstream | Status | Next verification |
| --- | --- | --- | --- |
| D-001 | Establish visual identity and design quality contract | Implemented · review pending | Review `DESIGN.md` |
| D-002 | Add agent skills: ui-design, art-direction, Taste redesign | Implemented · review pending | Licences and skill names inspected |
| D-003 | Editorial, task-led homepage | Implemented · visual QA pending | Render `/` at 4 viewport sizes |
| D-004 | Seedling Companion visual overhaul | Implemented · visual QA pending | Test add/edit/delete, local-only state, task visibility |
| D-005 | Planner chrome, toolbar and measured canvas polish | Queued | No changes to coordinates/persistence |
| D-006 | 3D plant geometry and material study | Queued | Capture before/after, inspect performance |
| D-007 | Three.js postprocessing pilot | Research only | Benchmark on iPhone-like/mobile and laptop before use |
| D-008 | Mobile QA, accessibility, motion | In progress | Playwright, responsive screenshots and keyboard verification |
| D-009 | Genuine user feedback rounds | Awaiting feedback | Log issue + expected change below |

### Delivery gates
- **Phase 1:** Design standards, homepage and Seedling Companion editorial foundation; visual + build evidence; PR.
- **Phase 2:** Planner visual polish without changing the measured layout, controls or Cloudflare state.
- **Phase 3:** Three.js crop silhouettes, vegetation materials and lighting; assess Procplants Lab as reference.
- **Phase 4:** Optional `postprocessing` pilot, performance comparison, and accept/reject decision.
- **Phase 5:** Live two-site weather, true image stage reference integration, Cloudflare D1 sync and iPhone PWA push — **feature work, not a completed part of this visual overhaul**.

## Change log

| Date | ID | Decision / change | Rationale | Verification |
| --- | --- | --- | --- | --- |
| 2026-11-01 | D-001 | Establish field-notebook art direction, not a generic dashboard | Ground visual identity in garden tasks and real growing seasons | Awaiting PR |
| 2026-11-01 | D-002 | Vendor scoped design agent skills with upstream licence and attribution | Give future Codex agents stable, inspectable design rules | Review GitHub diff |
| 2026-11-01 | D-006 | Use Procplants Lab for conceptual morphology research before copying any code | Preserve current Three.js integration and performance | Not integrated |
| 2026-11-01 | D-007 | Treat pmndrs/postprocessing as optional after geometry work | Extra GPU cost is not justified until measured | Not integrated |
| 2026-11-01 | D-003 | Replaced abstract hero and three feature cards with season note and editorial workspace rows | Prioritise real jobs, locality and hierarchy | In PR #48; browser review pending |
| 2026-11-01 | D-004 | Restructured seedling information styling and added generic seed-leaf/true-leaf stage sketches | More useful plant stages without pretending to have crop-specific photos | In PR #48; browser review pending |
| 2026-11-01 | D-008 | Added responsive homepage and seedling Playwright smoke tests and fixed legacy planner test routes | Make 390px through desktop changes measurable | [Design smoke run #41285059493](https://github.com/Archil3s/Blenheim-Garden/actions/runs/41285059493) passed across four viewports; full suite pending |
| 2026-11-01 | D-003 | After screenshot review, changed seasonal action label from "Now" to "Window" | Historical climate does not guarantee frost-free conditions at Waihopai | Latest commit to be retested |
| 2026-11-01 | D-004 | Clarified tomato/capsicum outdoor **transplant** windows vs direct sowing | Avoid incorrect planting instruction in November | Build passed on commit `b67b04d`; latest visual retest pending |

## Feedback register

Use one entry per round; never overwrite previous feedback.

### Feedback template
- **Date/time (NZ):**
- **Screen and device:** `/`, `/seedlings`, `/planner`, `/3d`; iPhone / desktop; viewport if known
- **Screenshot or description:**
- **What looks wrong:** concrete observation, not just "AI slop"
- **Expected outcome:** e.g. smaller toolbar, fewer pills, more realistic tomato leaf profile
- **Priority:** critical / high / normal / low
- **Status:** new / accepted / designing / implemented / validated / rejected
- **Commit or PR:**
- **Before/after evidence and follow-up:**

### Feedback entries
_None received yet. Add new entries here when the user reviews the browser or screenshots._

## Internal screenshot review, 1 November 2026

- Examined full desktop, laptop, tablet and 390px mobile screenshots from [GitHub design smoke evidence](https://github.com/Archil3s/Blenheim-Garden/actions/runs/41285059493).
- Reviewed the mobile homepage checklist and seedling stage illustrations, including lower-page content; no horizontal overflow detected by smoke tests.
- Identified misleading status presentation: generic November windows for tomatoes and capsicums were labelled direct sow, and "Now" could imply frost safety. Implemented explicit transplant labels and changed the homepage status to "Window". Latest CI checks pending.
- These are **internal QA observations**, not user feedback. Collect feedback once the draft is reviewed.

## QA evidence log

| Check | Outcome | Link / notes |
| --- | --- | --- |
| Bun lint | Passed on commit `3fa4cd9`; latest documentation/CI commit pending | [Build workflow](https://github.com/Archil3s/Blenheim-Garden/actions/runs/41284994702) |
| Bun production build | Passed on commit `3fa4cd9`; latest documentation/CI commit pending | [Build workflow](https://github.com/Archil3s/Blenheim-Garden/actions/runs/41284994702) |
| Desktop 1920×1080 | Passed on design smoke run #41285059493; latest label changes pending | Screenshot in workflow artifact |
| Laptop 1440×900 | Passed on design smoke run #41285059493; latest label changes pending | Screenshot in workflow artifact |
| Tablet 1024×768 | Passed on design smoke run #41285059493; latest label changes pending | Screenshot in workflow artifact |
| iPhone 390×844 | Passed on design smoke run #41285059493; latest label changes pending | Screenshot in workflow artifact |
| Add/edit/delete + refresh seedlings | Passed on design smoke run #41285059493 | Browser localStorage, not cloud; retest latest label changes |
| Original garden planner and /3d | Pending | No regression |
| Cloudflare deployment | Not started | Draft PR; do not deploy without review and QA |

## How to continue in a future chat
Read `AGENTS.md`, `PROJECT_CONTEXT.md`, `DESIGN.md`, this log, and the current UI source. Keep existing garden state safe. Complete the oldest unverified in-progress item, log screenshots/test results, then collect feedback before the next phase. Do not merge prematurely.

## Planner rebuild workstream P-001 — 2 November 2026

Branch: `feature/planner-rebuild`. Scope and remaining work:
[PLANNER_REBUILD.md](PLANNER_REBUILD.md).

Added the expanded 411-name catalogue alongside existing crops, original local
silhouettes, 71 structure presets, custom spacing/variety, plant/parts reports,
CSV/JSON/SVG/PNG exports and printable lists. Retained the existing shortlists,
protected storage, measured layout and procedural 3D behavior. Fixed companion
3D return links that still pointed to the homepage. The original 36-preset
`STRUCTURE_PRESETS` contract remains; the expanded list is a separate export.

After evidence: `expanded-catalogue.png` and `plant-list.png` from the new
`planner-catalogue-reports.spec.ts`, at desktop, laptop, tablet and phone sizes.
Inspected all four viewports and the exported PNG schematic.

Validation: `npm run lint` and `npm run build` pass. Full Chromium suite:
**99 passed, 1 failed**. The failure is the existing phone variant of
`plant-art-3d.spec.ts:41`, which expects individual PNG requests after entering
the procedural 3D view. It fails identically on unmodified commit `8bbc746`
in an isolated baseline checkout. The baseline used Webpack because Turbopack
rejects shared dependencies outside its checkout root. No existing tests were
changed, removed or weakened. The new catalogue/report tests pass at all four
sizes, including download contents/dimensions and print visibility.

Flutter checks do not apply: this Next.js repository has no `pubspec.yaml`.
The requested Flutter/Dart commands were attempted but produced no result
during SDK startup and were stopped; they are not reported as passing.

User feedback: requested a full copy. Exact parity is **not complete**. Missing
atlas/database, independently verified growing data, and remaining editing,
inventory and calendar workflows are tracked in PLANNER_REBUILD.md.
Production deployment has not been performed.

## Designer workstream P-002 — 2 November 2026

Implemented drawing geometry, colours, resizing, rotation, per-shape locks,
copy/paste, undo/redo, front/back placement and layer views. Shape objects render
in both existing 3D views and exports. Protected saves use an idempotent separate
shape table; named-garden layout IDs are namespaced to avoid cross-garden
collisions. Existing layout storage and measured beds remain supported.

Validation: lint and production build pass. The combined designer/planner,
report and persistence regression run passed 52 checks. Final designer run
passed all 12 checks across desktop, laptop, tablet and phone, including actual
resize-handle dragging, lock protection, ordering, save/reload and 3D rendering.
The phone inspector was reduced so it does not cover the resize handle.
Screenshots: outputs/designer-preview/{viewport}-shape-tools.png,
{viewport}-designer-shapes.png and {viewport}-designer-shapes-3d.png.
The previously documented baseline phone texture-request test remains separate.
No production deployment. Full third-party feature parity remains incomplete.

## Reference layout P-003 — 2 November 2026

User feedback: the feature expansion did not look like a 1:1 GrowVeg planner.
The reference screenshot is now the visual authority for planner chrome, ahead
of the earlier editorial planner styling. Home and seedlings retain their design.

Replaced the planner shell with a green application strip, compact document/edit
ribbon, direct report tabs, narrow SVG drawing rail, white catalogue rows and a
grey workspace around the white grid. Scoped the old forced soil/grid styling
away from this planner. Individual crop symbols render at readable zoom levels
with bounded sampling; saved counts, centimetre spacing and coordinates do not
change. The full library artwork, object variants and complete ribbon behavior
still differ from GrowVeg and this is not described as exact visual parity.

The first layout pass passed 52 interaction/regression checks at four sizes.
The final crop-rendering/ribbon pass passed all 28 relevant browser checks at four sizes. Lint and production build pass. All four screenshots were inspected. Screenshots
are retained in outputs/reference-layout/ and the Playwright artifacts.

## Original artwork P-004 — 2 November 2026

User explicitly requested exact images/style and then chose to keep the existing
bed positions. Replaced placeholder plant drawings with the original regional
catalogue sprite sheet and high-resolution atlas frames. Imported all 432 source
plant records (including repeated generic names), 203 garden-object variants,
1,086 original texture frames plus the Convolvulus alias, 33 standalone fill
textures and the reference Nunito Sans fonts. Source URLs/hashes are recorded
in REFERENCE_ASSETS.json. No credentials or private garden payloads are included.
New factual plant spacing comes from the reference; existing crop defaults remain.

Object variants are grouped rather than shown as duplicate top-level search
results. Original single-image, path-tile and nine-slice art renders in 2D; local
3D procedural models remain. Existing 36/71-preset exports remain compatible.
Reference kinds are validated separately and stored in the existing structure
path. All original non-null object sprite parts resolve to local atlas frames.

The canvas uses original symbols, flat paths, grey planting zones and canopy,
outlined beds, compact labels and the reference font. Existing bed coordinates
were explicitly checked unchanged by the browser interaction test. Full product
parity and original-art exports remain incomplete; see PLANNER_REBUILD.md.

Validation: the 64-check planner/designer/report/persistence/artwork suite passed across all four sizes. Lint and production build pass. Final canopy and low-zoom corrections passed 12 focused checks across all four sizes; final screenshots were inspected.
No production deployment or merge.

## Source symbol sizing P-005 — 2 November 2026

User feedback: original images still rendered at the wrong sizes. The renderer
was using legacy 14–18 px area sizes and fixed 22/24/36 px row/berry/tree symbols.
It now reads each plant's original sprite width/height as centimetre dimensions
in the measured canvas, then applies the existing garden zoom. Strawberry and
raspberry are 40 cm, blackberry 50 cm, climbing bean 30 cm and generic fruit tree
75 cm. Non-square aspect ratios retain their separate source width/height.
Catalogue symbols use the reference's fixed 36 px size. Row symbols are anchored
to positions without flex shrinking. Legacy custom area sizing remains available
by switching off Original symbol sizes in the planting inspector.

New browser checks measured all these dimensions at 1920/1440/1024/390 widths,
rechecked them after zoom in/out, checked catalogue dimensions and confirmed bed
geometry unchanged: 4/4 passed. Lint and production build pass. Existing planner/artwork regression checks: 32/32 passed. Screenshots: outputs/icon-size-fix/.
No production save, merge or deployment.

## Detailed parity audit P-006 — 2 November 2026

The live source audit covers 44 comparison areas, including settings, drawing,
layers, temporal controls, plant/parts reports, printing, notes and Seed Planner.
Read GROWVEG_PARITY_AUDIT.md for observations, code gaps and verification limits.
Exact whole-product parity fails. Main remains unchanged under the user's
instruction to push after completion; PR #52 remains draft.

The pre-correction full run reproduced CI: 124 passed, four detailed-art 3D
failures. Three are new regressions; the earlier phone-only baseline failure
does not excuse them. The shared plant factory now renders detailed species
artwork where no specific mesh model exists, using crossed mesh planes and a
top-view symbol. Texture arrival invalidates the renderer, and teardown removes
the listener and disposes mesh textures. Other crops retain procedural models.
Default outline and solid shape colours now match the observed #663300.

Final validation: npm run lint and npm run build pass. The complete unchanged
Playwright suite passes **128/128** across 1920×1080, 1440×900, 1024×768 and
390×844. Perspective/top/companion captures were reviewed. Detailed artwork is
visible on desktop/laptop/tablet; the phone perspective fixture is distant and
washed out by fog after camera fit, a remaining visual limitation despite its
functional pass. Do not treat the suite as proof of visual or product parity.
Original icon-dimension, unchanged-bed, persistence and named-garden checks also
pass in that full run. No dependencies, bindings or test assertions changed.
Browser viewport override restored. No production save, merge or deployment.

## Planner UX P-007 — 5 November 2026

Plant List and Parts List now occupy the workspace with working header tab
switching. Plan Notes provides a single textarea saved with the main Save
button; named-garden note records use an idempotent dedicated table, the existing
write-token protection, validation and recoverable browser drafts. Notes do not
replace existing per-bed records or harvests.

The header exposes Settings and plan year, with New/Open ribbon entry points.
Single-selection cut/copy/paste/delete now covers beds and their plantings,
planting areas, rows and objects; keyboard shortcuts preserve normal text editing.
Copied plants receive independent identities. Copied bed IDs avoid reusing
archived history identities.

The palette adds persistent browser favourites, perennial and companion filters,
source Easy/Frost/Shade/Autumn/Tropical/family filters and factual plant dialogs.
Name/Type precede companion/favourite controls; planting details appear after
choosing a plant. Original fontello glyphs replace toolbar/drawing approximations;
observed toolbar and Settings glyph sizes are 14 px and laptop header text 16 px.
Legacy CSS collisions in catalogue padding and hidden Type controls are corrected.
Final visual review also caught blank CSS-sheet catalogue symbols. Palette,
information and report symbols now show the original atlas frames directly,
matching the working canvas renderer while retaining the measured symbol sizes.
Reference ribbon glyphs remain visible at intermediate responsive widths.

Full-product parity remains incomplete; see GROWVEG_PARITY_AUDIT.md. No account
sync for favourites, complete temporal/inventory/PDF/settings/texture workflow,
or multiselection equivalence is claimed. No dependencies or bindings changed.
The user's instruction to leave Cloudflare build-token settings unchanged remains
in effect. The existing GitHub deployment workflow remains the release path.

Release validation: lint and production build pass. All 144 tests pass across
1920×1080, 1440×900, 1024×768 and 390×844, including real SQLite-backed note
protection/isolation, draft/save flow, tab switching, filters and unchanged garden
geometry. All 128 pre-existing tests remain intact. Final responsive glyph CSS
was followed by another successful production build and 4/4 interface checks.
An earlier preview process stopped and caused connection failures; the complete
rerun used a Playwright-managed npm server and passed. The CI configuration and
dependencies are unchanged. Screenshots were reviewed at all required sizes.

Phone release follow-up: a legacy device-mode rule forced the enlarged ribbon
back to 56 px and clipped its lower controls. The reference mobile ribbon now
uses two contained horizontal control rows at 110 px. A regression assertion
checks each control group's vertical bounds. Build/lint and all 10 focused phone
editing/save/report/3D/UX checks pass; the final phone screenshot was inspected.

## Selection and movement P-008 — 6 November 2026

User requested the next port toward exact GrowVeg functionality. Added dedicated
box selection and mixed-item group editing within the existing measured canvas.
Shift/Ctrl/Cmd toggles selection; Ctrl/Cmd+A selects the editable visible layer;
Escape and blank-canvas clicks clear selection. Group movement uses a common
snapped translation, preserves distances and line lengths at boundaries, carries
bed children without double transforms, and constrains standalone planted areas
to their bed. Group clipboard copies generate independent persistent identities.
Cut/delete/duplicate and undo/redo operate on the whole group. Pointer cancel
restores the group snapshot. Locked shapes stay out of box/Select All actions.

Observed source ribbon has distinct box-selection and edit glyphs. Reference
currently has no plan open; no private reference plan or notes were opened or
changed. Source group semantics therefore remain unverified. Do not claim exact
whole-product parity; see GROWVEG_PARITY_AUDIT.md. Existing bed positions, protected
storage, Cloudflare settings and dependencies remain untouched.

Validation: npm run lint and production build pass. All 156 browser checks pass
(7.5 minutes), including 12 new group-geometry and interaction checks at
1920x1080, 1440x900, 1024x768 and 390x844. All 144 existing checks remain intact.
Final screenshots at all four sizes were inspected; group controls have 44px
minimum touch height. Evidence: outputs/selection-port/. Tests use isolated
fixture routes and never save a production garden. Local Bun is unavailable;
the established npm runner config outside the repo starts the test server.
The first restricted build hit sandbox subprocess/network permissions; the
permitted rerun and final build passed. Cloudflare credentials/settings unchanged.

## Stable selection scale P-009 — 6 November 2026

User screenshot showed the garden collapsing to a narrow strip at 25% when
selecting pumpkins. Read-only production geometry confirmed a wide viewport in
explicit Mobile mode: the body had three columns (50px / 280px / remaining),
but the stage was forced into column two. Specific mobile reference rules now
use 50px / remaining regardless of desktop viewport width and align the overlay
inspector with the rail. Responsive height accounts for both ribbon layouts.

Automatic Fit previously observed the stage and depended on inspector state,
so opening/closing it changed zoom and could change coordinates during a drag.
Fit now runs at initial layout, explicit Fit and viewport/layout resize, preserving
manual zoom and selection scale through inspector/catalogue changes. Explicit
Fit always recalculates, including when already in automatic-fit mode.

The new pumpkin regression also exposed a zero-width hit target for single-plant
rows whose endpoints coincide. Their box now uses the original symbol width,
centred at the saved location. Explicit zero-length placements use centimetre
offsets, matching the existing storage/3D convention. No saved coordinates change.

Validation: lint and production build pass. Full suite: 164/164 (8 minutes).
After the final symbol hit-area/explicit-placement alignment correction, a fresh
build/lint and all 24 relevant scale/group-selection/symbol-dimension checks pass
across four sizes. Final screenshots for Desktop and Mobile modes were reviewed.
The new fixture exercises both implicit and explicit single-plant placements and
clicks a symbol corner. Its position oracle includes the canvas content border;
an initial assertion incorrectly measured from the outer border and was corrected.
The original 156 tests remain unchanged. Evidence: outputs/stable-scale/.
No production plan was saved or reloaded. Cloudflare settings remain unchanged.

Planting reference observations for the next port: the user had a reference plan
open this time. Click places one tomato; drag creates a row; dragging a corner
of the single plant expands it into a rectangular block. Tomato reference facts
show single spacing 50cm, in-row 45cm, row gap 60cm, SFG one per square. SFG help
states square cells are one foot and cannot be dragged into rows; Ctrl repeats.
The temporary row and single/block edits were fully undone; the saved-state
indicator returned, no source plan was saved, and no private payload or notes
were copied. These observations do not establish implemented gesture parity.

## Live planting rows and compact tools P-010 — 6 November 2026

User requested repeated plant icons/counts while dragging and a less invasive
Drawing Tools panel. The same row-symbol renderer now drives both a live draft
and saved rows; drawing shows each plant plus the current count and length.
Saved rows no longer stop at 24 rendered symbols. All supported explicit plant
positions are retained; implicit rows use their stored count. The shared geometry
also corrects the old 50cm offset for an implicit coincident-endpoint plant in 3D.

Plants and Rows both support click-to-place a single plant and drag-to-draw a row
directly on the canvas, including across beds/objects. New rows use reference
in-row spacing unless custom spacing was entered. Existing planted beds, catalogue
HTML drag/drop, saved geometry and counts remain compatible. Pointer cancel
removes the unsaved draft; drawing does not persist until Save. Block-corner
expansion, SFG, temporal/container semantics and complete source parity remain
incomplete and are not claimed by this milestone.

Desktop inspector width is reduced to 256px. Explicit touch layout on wide
screens uses a 280px floating side panel rather than a full-width bottom sheet.
Phone tools default to at most 34dvh/300px, with an explicit expand/compact control;
contents scroll so fields/catalogues stay reachable. Tools temporarily hide during
a drawing gesture, preserving the stage geometry/zoom, then return on release.
Desktop uses its existing close/reopen controls; expand applies to touch mode.

Validation: full 180/180 browser checks pass (7.1 minutes), including all 164
pre-existing checks unchanged. Final review removed an unnecessary shared-row
count cap so large legacy row counts also remain compatible with 3D; the new
pure check explicitly covers 10,001 plants. A fresh production build/lint and
24/24 final row-preview/stable-scale checks pass after that correction. Live
5-pumpkin row and compact-panel screenshots were reviewed at all four sizes.
Evidence: outputs/live-planting/.
Existing 164 tests are unchanged; no dependencies, schema, bindings or Cloudflare
credentials/settings changed. No live garden was saved or reloaded.

## Existing-row resizing and stable dragging P-011 — 6 November 2026

User reported that stretching a pre-existing pumpkin row left one symbol/count,
and that moving an item could shake. Explicit placements previously pinned row
counts during endpoint resize. Endpoint edits now reflow from the gesture-start
snapshot using actual spacing, retain existing point IDs where possible and cache
new IDs for stable symbols throughout the gesture. Resizing or changing spacing
repopulates; translating preserves exact count and individually edited offsets.
Undo restores the original explicit placement data. Save/reload retains the result.

Movement now uses a pointer-down coordinate frame (origin, scale and scroll),
canvas pointer capture, suppression of native dragging/text selection, a small
movement threshold and one snap conversion. Object inspectors open at release
instead of shifting layout at drag start. Smooth scrolling and scroll anchoring
are disabled for the planner scroll surface; the scrollbar gutter remains stable.
Pointer cancellation restores the full starting plan and history. Whole-row moves
use a common constrained translation so lengths and offsets do not distort.

Focused 12/12 checks pass across desktop/laptop/tablet/phone: old explicit single
row grows to 3 then 5 during drag; count/IDs survive undo/redo and protected Save
then a cloud-backed reload; translation preserves custom placements; fixed-pointer
moves remain stable under simulated origin shifts; cancellation restores data.
Full 192/192 regression checks passed, followed by 64/64 integration checks after
focus and trusted-pointer guards, and 36/36 final drag/preview/scale checks after
adding unfinished-draft cancellation. Final production build and lint pass.
Screenshots reviewed at all four sizes. Canvas focus supports keyboard Undo;
synthetic planting selections cannot start phantom drags. Window blur cancels
existing-item moves and unfinished new-row previews.
No existing tests changed; no dependencies, public plan schema, bindings, private
media or Cloudflare credential/settings changes. No live garden saved/reloaded.

## Planting blocks, square-foot cells and preview stability P-012 — 7 November 2026

User requested the next planting-block/SFG port and reported flashing plant counts
while dragging. New drafts now retain the pointer-down canvas origin, zoom and
scroll frame even when panels hide. Endpoint handles move by the grabbed delta;
count boundaries tolerate floating-point rounding. External mirror updates cannot
replace an active local gesture. Existing positions and original 12-bed layout
remain unchanged.

Single plants and rows have a square corner handle for width/depth expansion.
Plants/Rows offer single/row, block or square-foot drawing; reverse drags work.
Blocks use in-row and between-row crop spacing, live repeated symbols/counts,
compact dimensions/spacing controls, Undo/Redo, group bounds, duplication and
shared 3D positions. Square-foot cells use exact 30.48 cm dimensions and catalogued
1/2/4/8/9/16-plant densities. Cell symbols fit within their slots; ordinary plant
artwork dimensions are unchanged. The selected crop must have a supplied SFG
density to enable square-foot creation.

User explicitly approved optional compatible saved settings. PlannerRow.block
stores depth, row spacing, mode and optional cell density. A nullable block_json
column is bootstrapped idempotently alongside existing placement columns; legacy
rows remain readable. Protected D1 round trips verify metadata/counts, reject
out-of-canvas blocks and retain planting history. No credential/binding changes.

Validation: final lint and production build pass; full 216/216 regression checks
pass across 1920×1080, 1440×900, 1024×768 and 390×844. Final block/SFG screenshots
reviewed at all four sizes. Coverage includes real protected SQLite/D1 round trips,
legacy rows, exact cells, reverse drawing, stable previews under canvas shifts,
external mirror-event suppression during drag, row-gap edits, Undo/Redo, border
duplication and existing 3D workflows. An inspector duplicate now uses the same
whole-footprint boundary translation as clipboard duplication. Invalid fractional
or zero-sized square-foot cells return a validation error. Existing tests remain
unchanged; 24 new checks added.
No live garden has been saved or reloaded.

## Planting dates, succession and monthly visibility P-013 — 7 November 2026

User authorized building and pushing the next date/succession features. Rows,
blocks/SFG and bed areas now carry optional inclusive ISO from/until dates.
Undated legacy plantings remain visible every month. Month/year controls filter
the 2D canvas and rendered 3D content without removing hidden data from the
editable/live/saved plan. View period is stored separately and scoped by garden.

Compact date controls are directly accessible from planting inspectors. Succession
creates a separate next crop in the same geometry, starting the day after the
previous end date, recalculating spacing/counts and preserving the earlier crop.
Undo/Redo uses normal plan history. Bed inspectors retain access to all dated
plantings while their visible plant total reflects the selected month. Reports
show From/Until, keep separate date ranges distinct when grouping and can filter
to the selected month. CSV/JSON retain the dates.

Nullable schedule_json columns are bootstrapped idempotently for rows and areas.
Protected writes validate real calendar dates and order. These planning ranges
do not overwrite actual sowing/transplanting/occupancy history. Legacy rows and
private media, bed identities and DB/R2 bindings are preserved. No live plan has
been saved or reloaded.

Validation: final lint/build pass. All 216 existing checks passed unchanged in the
full 236-case run. Three new cross-year cases initially omitted the Enter/blur
commit for the year field; corrected the test interaction, verified all four
sizes, then ran the complete new schedule file: final 20/20 pass (27.5 seconds).
No app code changed between the full run and final targeted verification.
Screenshots reviewed at 1920×1080, 1440×900, 1024×768 and 390×844. Date fields
stack inside the existing compact inspector; report dates wrap on narrow screens.
3D month filtering is verified without changing its camera, lighting or models;
full source visual/calendar parity remains unclaimed. Evidence: outputs/planting-dates/.

## Linked planting calendar P-014 — 7 November 2026

User authorized the next planting-calendar port and main push. Calendar is a
report workspace with a horizontally scrollable year grid, mobile month agenda,
month/year navigation, crop/variety/location search and CSV export. Each planned
row/block/area appears, including crops without a verified regional profile.
Source-backed guide windows, occupancy, planned milestones and harvest estimates
are labelled separately, with a historical Blenheim frost summary and sources.

An explicit date dialog edits planned sowing/transplanting/harvest milestones.
Apply makes one undoable local plan change; normal protected Save persists it.
The existing schedule_json storage retains the optional fields, without another
migration or changes to recorded sowing/transplanting/history. Manual harvest
dates take precedence, and estimates require a verified cultivar/basis date.
Unsupported guidance is labelled; no maturity dates are invented from occupancy.
Sources and limits: docs/PLANTING_CALENDAR_SOURCES.md.

Validation: full 252/252 regression checks pass (9.5 minutes), including all 236
existing checks unchanged. Final wording distinguishes first maturity from the
full picking season; a fresh lint/production build and final 16/16 calendar checks
pass after that copy correction. Screenshots reviewed at 1920×1080, 1440×900,
1024×768 and 390×844; the mobile agenda/date dialog and scrollable grid remain
usable without document overflow. Coverage includes sources/basis rules, cross-year
harvests, manual overrides, validation, Undo/Redo, protected SQLite/D1 round trips,
Save/reload, CSV, guide/search/empty states, Escape and plan links.
Evidence: outputs/planting-calendar/. No live plan saved or reloaded. No assets,
dependencies, migrations, bindings or authentication settings changed.

## Canvas navigation and easier blank gardens P-015 — 7 November 2026

User requested wheel zoom and easier drawing controls alongside full catalogue
browsing and blank-garden creation. Wheel zoom is anchored to the pointer;
trackpad/two-finger pinch, Space-left-drag and middle-button pan, +/- zoom and
0/Fit recovery are available without changing centimetre-based plan geometry.
A Fit garden control remains beside the canvas on narrow screens. Navigation
ignores wheel zoom during an active drawing or object gesture; a second touch
cancels the initial drawing gesture before pinch navigation.

Plant search covers the full catalogue without an extra toggle; familiar crops
appear first. The complete reference object bank is available initially, with searchable
reference object categories. Blank named gardens no longer show the original
Blenheim berry/north decorations. A dismissible starter card offers an explicit
1.2 × 2.4 m starter bed or catalogue browsing. Select offers drawing actions instead of an empty inspector. Stale Hide layout controls
are removed when their planting mode toolbar is absent.

Garden creation accepts the existing protected edit key inline. Empty/stale
cloud garden lists no longer reset the active garden ID. Dirty notes prevent
switching away, and garden names are rendered as text rather than HTML.

Validation: lint and production build pass. Full 268-case regression run passed
264 checks and found four instances of the same Select-panel regression. After
restoring the actionable Select panel and rebuilding, all 48 affected navigation,
tool, persistence and scale checks pass unchanged at 1920×1080, 1440×900,
1024×768 and 390×844. Screenshots reviewed at all four sizes. Real CDP touch
input verifies pinch cancels a bed draft. Evidence: outputs/easier-garden/.
No production plan or authentication settings changed.

## PDF base template, garden dimensions and catalogue recovery P-016 — 7 November 2026

User requested a blank canvas, then supplied UPDATED LARGE PLOT berries - 2023.pdf
as the base template, alongside easier catalogue scrolling, map movement and
editable garden dimensions. Garden menu now offers the editable PDF layout,
Blank template, Garden size and Restore previous draft. Template changes are
undoable working-plan edits; normal protected Save publishes them. A garden-scoped
local backup remains available after refresh. Stored gardens are never reset
merely by deploying or opening the planner.

The one-page raster PDF was rendered and reviewed at full resolution. Its ruler
covers 35 × 35 m. Editable beds/partitions, 97 visible crop symbols, paths, fruit
tree, blueberry arch and curved west divider are reconstructed with the existing
artwork. Positions/dimensions are traced to roughly 10 cm from the printed grid,
not survey data. Crops inside beds are attached explicit placements, so moving
a bed carries its planting layout. Crop names/counts follow visible symbols, including 16 asparagus,
Boysenberry and Passionfruit; no historical planting dates or cultivars are invented.
No copy of the original PDF/artwork is served as a flattened canvas background.

Optional plan.canvas dimensions persist atomically in the existing gardens
canvas_width_cm/canvas_height_cm fields during protected Save; no new migration.
Older plans retain 900 × 1080 cm defaults. Legacy bed percentages retain their
original 9 × 10.8 m coordinate basis, while the visible boundary/rulers, editor
limits, clipboard/group movement, export and 3D fence/ground/camera use the new
boundary. A fixed 900 × 1080 coordinate layer retains legacy percentage-based
bed rendering and grouped-selection compatibility inside that boundary. Resizing
preserves physical geometry and rejects a boundary that clips
the current plan. Dimensions are 1–100 m, at centimetre precision.

An old flex-shrink:0 rule on context children caused the catalogue content to grow
to its full list height behind a clipped outer panel. Excluding the scroll surface
fixes the root cause. One scroll area now has pinned search/category tabs, compact
controls, collapsed extra type filters, full images in their rows and extra bottom
scroll clearance. Crop images no longer clip at planting-area/bed borders. Map
movement supports dragging empty ground, an explicit Move map mode, Space/middle
pan, Shift-wheel horizontal and Alt-wheel vertical movement; wheel/pinch zoom stays.
Modified background drags still permit box selection; clicks deselect normally.

Lint, production build and all 292 regression checks passed across desktop, laptop, tablet and phone.
No production plan saved or live user tab reloaded; no assets, packages, secrets,
Cloudflare authentication settings or DB/R2 bindings changed.

Legacy compatibility: the original reference berry/north overlay is retained only
for default-garden plans containing original numeric bed identities 1–12 and no
custom boundary. Empty, new and PDF template plans never gain this overlay; adding
a starter bed after clearing cannot resurrect it. This preserves the original
reference view without adding uneditable items to new templates.

## Botanical artwork batch 01

The isolated test garden reads generated artwork by supplier and catalogue ID.
The card uses the 128 px image and the inspector opens the 512 px master with
cultivar and style provenance. The existing two-column phone layout is used.
Production build and 28 focused Playwright checks passed on desktop, laptop, tablet and phone. Desktop and 390 px phone captures were inspected. User feedback is pending.

## One-handed planner and progress logging P-017 — 21 November 2026

The 360 px audit exposed a horizontally clipped toolbar and a 54 px tool rail
that reduced the drawing area. The phone layout gives the canvas the full
width and moves Beds, Find plants, Tools and Log progress into a bottom bar.
Tools restores the editing ribbon and rail, and Fit recalculates when the
available canvas changes. Beds lists varieties and counts for the selected
planning month and opens the existing bed inspector. The catalogue and inspector
use one scrolling surface, larger touch targets and 16 px form fields. The
progress link opens the photo form directly.

Chromium touch tests passed at 390 × 844 and 360 × 800, including a protected
save against a test API, reload with unchanged plantings, catalogue lookup,
layout switching and a test photo upload. Desktop, laptop and tablet passed
31 focused regression checks across 1920 × 1080, 1440 × 900 and 1024 × 768.
Five phone checks passed. The existing reports/export browser scenario still
uses the removed More summary selector and was excluded from the final run.
Production build passed. ESLint reported two existing icon-gallery warnings.
Before/after screenshots and the four-screen phone walkthrough are in the
task outputs. User feedback is pending.

## Mobile grid performance P-018 — 22 November 2026

The cold planner now starts the saved-plan request while its scripts load.
A return visit can use the named garden's local draft. The planner distinguishes
loading, an empty garden and a load failure. The default sample shown after a
failed uncached load is read-only and does not replace the saved draft.

Compact phone views keep measured beds and true crop counts while sampling
canvas marks and deferring detailed artwork. The dedicated artwork sample
still displays its full artwork. Phone browsing pans from beds or empty ground
and opens the inspector on a tap. Two-finger input cancels unfinished editing
gestures. Fit resets the view, and the bed inspector can center the camera
without changing the plan. Drawing controls wrap into a vertical overflow
area, keeping the bottom actions accessible.

Under 4× CPU throttling and a simulated slower connection, first-use times
improved from 4.03 to 3.14 seconds on a cold iPhone-sized visit and from
4.06 to 3.11 seconds on an Android-sized visit. Return visits improved from
3.47 seconds to 2.99 and 2.83 seconds. The 9,600-placement plan improved from
16.64 to 3.36 seconds and from 16.92 to 3.34 seconds. Dense gesture frame
intervals above 50 ms fell from 72 to 12 and from 68 to 13. Each
measurement is one Chromium emulation run on the same machine. The task
outputs retain the raw profiles and screenshots. User feedback is pending.

The production build passed. The eight phone checks passed twice, and the
wider-viewport and editor suites covered wheel/pinch navigation, Fit,
named gardens, exact archived plant counts, template restoration, and the
3D view. Protected D1 tests used isolated fixtures. The production garden
data was not changed. ESLint reported two existing icon-gallery warnings.

## Mobile planner interface P-019 — 22 November 2026

Phone users can see whether they are browsing, moving the map or using a
drawing tool. Closing Tools returns to browse mode and cancels transient
drawing state. The dock exposes the Beds dialog, catalogue state, editing
controls and progress link. Overview and Seedling journal are reachable in
More. Local-only and failed saves appear above the dock. The toolbar scrolls
vertically when its controls wrap, and the inspector close target is 44 px.

The production build passed. Ten phone checks and 24 desktop, laptop and
tablet checks passed in Chromium. Both phone viewport sizes had no horizontal
page overflow. Bed edits, plant counts and saved history were verified with
isolated test data. Screenshots were reviewed at all five viewport sizes.
ESLint reported two existing icon-gallery warnings. User feedback is pending.

## Visual sowing guide P-020 — 24 November 2026

- The Overview previously showed short seasonal tasks. The Seedling Journal showed the current month's windows. The Overview now has a Sowing guide link and catalogue artwork for direct sowing and covered starts, with expandable months for the next New Zealand season.
- The guide uses the Seedling Journal's starter crop windows and the Blenheim calendar date. Outdoor transplant windows are excluded from seed recommendations. Timing represents seasonal guidance.
- Browser evidence is captured as `seasonal-sowing-guide.png` by `tests/visual/home-seedlings-editorial.spec.ts` at 1920 × 1080, 1440 × 900, 1024 × 768 and 390 × 844. The November run covered the December-to-January rollover, keyboard expansion and horizontal overflow.
- User feedback pending.

## Saved-garden succession planting P-021 — 25 November 2026

- The Calendar previously showed crop windows and dated plantings. The planner now opens a succession timeline from Calendar or More, with the selected garden's crop history, bed occupancy and the next 120 days of illustrated sowing suggestions.
- The review uses the planner's whole-bed planting geometry and protected Save flow. It shows conflicting occupancy and flags incomplete dates before saving. Covered starts use a separately entered transplant date. Dated overlap checks conservatively include rows whose bounds intersect the bed.
- `tests/visual/succession-timeline.spec.ts` captures the timeline and conflict review and exercises the real plan and history handlers against isolated SQLite. The browser reload clears both plan caches before verifying persistence, then opens a second named garden.
- User feedback pending.

## Bed-specific replacement advice P-022 — 25 November 2026

- The succession view now starts with the crop currently in the selected bed, its scheduled clear date and the next booked crop. The bed inspector opens the same view directly.
- Replacement ranking uses recorded sun, heat and frost exposure, climbing support, soil moisture and bed width, alongside rotation and the gap before the next booking. Mapped shade cloth, heated cover and trellises inform defaults until observations are saved. Tree canopies flag possible shade. These map cues do not measure the microclimate.
- Bed observations persist through protected garden saves and reload with the associated bed. The succession browser test verifies named-garden isolation and captures the advice and review panels at all four standard viewports.
- User feedback pending.

## Garden-wide replacement overview P-023 — 25 November 2026

- Succession planting opens with every bed in the selected garden. Each bed shows its current crops, clearance date, next booking and highest-ranked compatible replacement when available. Each bed links to its detailed review and preserves the planning date.
- The selected bed's inspector opens bed review directly. The overview uses two columns at larger widths and one on phones.
- Browser screenshots are captured as `garden-replacement-overview.png` by the succession timeline test. That flow checks a second bed in the first garden and verifies that the bed is absent after switching gardens.
- User feedback pending.

## Measured succession and seasonal shade P-024–P-025 — 25 November 2026

- The planting inspector now provides start and clear dates for replacements in the selected row or planting area. It rejects positive-area intersections during overlapping inclusive date ranges, allows shared boundaries, and marks the overlapping booking on the measured map.
- The succession overview opens a measured seasonal shade map of the selected garden. Estimates use Blenheim solar positions at three sample times, compass rotation when one is mapped, and approximate tree height from canopy size. Saved observations stay visible beside geometric estimates and can be updated through bed review.
- Browser evidence is captured as `succession-measured-conflict.png` and `seasonal-shade-map.png`. Coverage includes existing neighbouring plantings, date-boundary collision, season changes, saved shade observations and named-garden isolation.
- User feedback pending.

## Dated trellis use P-026 — 25 November 2026

- Succession planting lists mapped climbing supports, nearby beds, availability on the selected date and release dates for linked or nearby climbing crops. Variety fit uses indicative support heights.
- A reviewed climbing succession can reserve a nearby support. The reservation persists in the existing planting schedule and the review checks for ongoing or overlapping use before saving.
- The succession browser scenario verifies dated availability, protected round trips and isolation across named gardens at the four standard sizes. User feedback pending.

## Planting weather and expanded crop guide P-027–P-028 — 25 November 2026

- Succession review combines the bed start or transplant date, saved exposure and historical Blenheim frost guidance. Users can request a regional seven-day air-temperature forecast and review a possible later date when the forecast flags heat or frost. The alternate date remains subject to the crop window and bed bookings.
- Beetroot, radish, spinach, kale and cucumber join the seasonal and succession guides. The review displays catalogue spacing, broad first-harvest estimates, a reference to the existing Tui NZ planting calendar and notes for selected catalogue varieties. Daikon uses packet-specific maturity guidance.
- The managed environment returned HTTP 403 for the live forecast provider. The browser scenario uses an isolated regional forecast fixture and exercises both its advice and the unavailable response. It also checks the selected beetroot variety's bed-depth advice.
- User feedback pending.

## Seed packets, tray links and harvest targets P-029–P-030 — 25 November 2026

- The Seedling Companion records packet counts per garden and links a single-crop tray batch to a scheduled planting area. Readiness warnings appear in the journal and succession review. Device-local links use garden and planting-area identifiers. Saving one garden preserves other gardens' batch records.
- Succession planting previews staggered sowings against a target harvest date, batch size, available whole beds, and covered tray capacity. Active local batches count towards tray occupancy. The preview leaves scheduling decisions to the gardener.
- Browser scenarios verify packet and readiness persistence, cross-garden isolation, feasible batches, and bed and tray capacity failures at the four standard sizes. User feedback pending.

## Schedule recovery and bed season results P-031–P-032 — 25 November 2026

- The succession overview previews delays and failed-crop clearance. Measured footprint and trellis bookings determine whether a delayed booking fits. A later clear slot can be previewed, and changes are applied only after confirmation. Failed plantings retain their records and open replacement review for the cleared bed.
- Bed season results compare current plan dates with recorded sowing, transplanting and first harvest. They include dated seasonal yields and photos from bed, crop and harvest attachments. Historical crops retain their actual records even if their planned dates are absent.
- Records and media use the selected garden for reads and protected writes. The end-to-end scenario tests two named gardens, denied cross-garden reads, a real isolated photo upload and preview, date recovery, seasonal filtering and a photo taken across the NZ season boundary. Screenshots are captured as `review-recovery.png` and `season-results.png`.
- User feedback pending.

## Production audit AD-01 — 9 December 2026
- Restored Today within the More menu on narrow screens, using the existing menu styling and calendar drawer. The desktop title-bar entry remains unchanged. Before: the phone records scenario could not locate Today. After: the Today drawer opened successfully in all four standard viewport projects and screenshots were reviewed. User feedback pending.

## Production audit AD-02 — 9 December 2026
- Expanded narrow-screen catalogue now pins its switcher and search while scrolling; compact browsing remains unchanged. Before screenshot showed only crop entries with no search; after screenshots show the search above the scrolling list. Catalogue browser test passed all four standard viewports. User feedback pending.

## Production audit AD-03 — 9 December 2026
- Restored compact mobile drawing catalogue height without changing expanded or normal browse mode. Before: compact and expanded panels occupied the same height. After: four viewport screenshots reviewed and compact/expanded plus pinned catalogue tests passed 8/8. User feedback pending.

## Production audit AD-04 — 9 December 2026
- Removed fixed-distance fog from the unified 3D garden to keep measured beds and structures visible when fitted to a narrow screen. Desktop rendering reviewed; final phone screenshot and CI verification pending.
