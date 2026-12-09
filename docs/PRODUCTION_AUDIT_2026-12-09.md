# Step 01 — Production audit (9 December 2026 NZ)

Status: **partially complete; release gate remains red**. Baseline main: `141727fdca3b3bc44d71165db1f7e4714985e762`.

## Evidence
- GitHub Build #547, Cloudflare deploy #273, design smoke #282 passed on baseline. Visual #401 failed: 390 passed, 47 failed (437 total). [Visual run](https://github.com/Archil3s/Blenheim-Garden/actions/runs/45526884652).
- Read-only live HTTP checks returned 200 for homepage, planner, 3D, seedlings, progress and database status. Database status reported `ok: true`, `schemaReady: true`. Default garden GET returned 12 beds, 11 planting areas, 0 rows. No production writes performed.
- Live browser initial screenshots at the four standard viewport sizes showed the loading state, not a verified loaded plan; do not infer missing beds from this. Browser screenshot check is incomplete for live data.
- Local locked Bun 1.2.15 install, lint (0 errors, 2 existing image warnings), production build and type check passed. Standard browser download was blocked (403); alternative Chromium binary used only locally, no dependency added. Targeted seasonal generator test: 8/8 across 1920x1080, 1440x900, 1024x768 and 390x844. Screenshots inspected: desktop/laptop/tablet render the generated garden; phone perspective remains distant/foggy (pre-existing); toolbar scroll/clipping deserves review. No new baseline accepted.

## Fix
Seasonal generation was enabled when cloud loading failed and a read-only sample layout was shown; 2D could change while 3D remained empty because unavailable data is not published. Gate both the control and handler on a loaded plan. The existing 12-bed generator/3D assertion now uses a successful fixture, opens the actual mobile Tools interface, and a new regression asserts generation/save are disabled and no live plan is published on load failure. No production persistence or schema changed.

## Outstanding PR triage
| PR | Recommendation |
|---|---|
| #8 | Old planner UX draft; compare against current planner, do not merge wholesale. |
| #13 | Old crop-picker polish; compare against current artwork/picker before deciding. |
| #36, #42 | Older icon work; check assets/manifests against merged #55–58 and later artwork batches. |
| #46 | Crop models/editor/tomato rows; inspect against current 3D editor, rebase and test if gaps remain. |
| #49–51 | Stacked isolated 3D prototypes, retain for later visual review; do not merge out of order. |
| #53 | Fertiliser/spray draft; retain for garden-care milestone, verify D1 and current selected-garden data model. |
| #54 | Overlaps merged #55; compare remaining diff before closing or merging. |
| Issue #44 | Open umbrella 3D upgrade; retain until acceptance criteria met. |

## Remaining gates
- Reconcile legacy test selectors and workflows with current More button, mobile Tools mode, rotation field commit-on-blur, and compact rendering; keep behavioural assertions and verify actual user workflows.
- Run full suite again; investigate every remaining failure, distinguish real regressions from changed interactions. Do not declare success from targeted tests alone.
- Resolve/review phone 3D framing/fog and clipped controls; inspect screenshots and test actual live loaded garden across viewports. Merge only after required checks pass and verify deployment afterward.

## Continuation checkpoint
- Restored the Today entry in More at widths ≤760px (the title-bar entry was hidden by the responsive design). No duplicate visible entries on wide screens. The records/drawing-tools scenario now uses More on phones and the visible Today tab elsewhere; all four viewport projects passed, with screenshots of the Today drawer inspected and no horizontal overflow or captured browser errors.
- Structure rotation test now commits the actual degrees field using Enter. Mobile structure placement closes the catalogue to expose the map, then reopens the inspector to edit; the phone rerun passed, and desktop/laptop/tablet passed before this narrow-only adjustment.
- Generated icon test checks two compact marks on phones, switches through More to the full desktop layout and checks both approved PNGs and containment. 12/12 tests passed. Existing detailed icon assertions retained.
- Local lint and production build passed (two pre-existing image warnings plus a temporary local Playwright-config warning; no temporary config shipped). Full CI still required before merging. The remaining legacy phone scenarios need individual verification; do not mark step 01 finished or deploy the draft prematurely.
- Five inline 3D phone scenarios now pass (keyboard history/save, saved structure inspection, detailed plant artwork, large PDF template camera fit, realistic demo bed). Their test setup waits for the device-layout bridge and opens Tools through the visible phone control. The first attempt without waiting for the bridge reproduced the timeout; the corrected rerun passed 5/5. 3D framing/fog remains a separate visual review, not resolved here.

## Next checkpoint
- Fifteen distinct previously failing mobile scenarios passed targeted local reruns: nine initial mobile editing workflows, four detailed artwork/zoom workflows, plus pinch zoom and stable-scale. Full suite still required. Detailed rendering tests select the real full-layout option when needed, while mobile-specific tests retain compact layout.
- Expanded phone catalogue search was lost when scrolling because mobile CSS made the switcher and filters static. Restored sticky controls only when expanded. Catalogue scrolling, searching, object switching and map drag passed 4/4 viewport projects; reviewed screenshots show search remains available.
- Remaining: shape resize, row endpoint and block drag, nested beds, workspace toolbar reachability, and other legacy row preview cases need investigation. Do not merge until full CI passes. Phone toolbar intentionally scrolls, so test reachability without discarding meaningful checks. Full 3D fog/framing review outstanding.

## Compact drawing checkpoint
- Fixed the mobile drawing catalogue's compact height; expanded and compact states had the same height. The scoped rule limits only compact drawing tools, not the normal Find plants catalogue. Compact/expanded and pinned catalogue tests passed across all four standard viewport projects (8/8); reviewed the four drawing-tool screenshots.
- Updated shape, row, planting-block, nested-bed and workspace tests to enter the real phone Tools mode and expose the map before pointer interactions. Four final phone retries passed, including stable drag/cancel, shape editing and save, reverse blocks, and workspace notes. Exact geometry, history and save assertions remain.
- Full GitHub CI and live deployment remain release gates; phone 3D framing/fog review is outstanding.

## 3D contrast checkpoint
- Full GitHub CI for d0c0c8b passed (Build #552, Design smoke #287, Visual browser #406); the preceding local targeted suite passed 48/48 across all four viewports.
- Phone shape screenshot showed the fitted garden almost disappearing into fixed-distance fog. Removed decorative scene fog from the unified measured garden renderer; no geometry or camera interactions changed. Local production build and lint passed (two existing image warnings); desktop/laptop plant-art, shape and demo scenarios passed, as did tablet shape and demo scenarios. Remaining viewport evidence was lost on environment restart and the replacement local Chromium executable is missing. Full CI on the new commit and visual review of its phone screenshots remain required before merging.
