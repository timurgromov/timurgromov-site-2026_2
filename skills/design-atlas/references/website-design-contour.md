# Website design contour

Version: 1.3.0 (2026-12-22)

One pipeline, distinct skills. No skill is the whole process. Each owns one
decision, hands over a concrete artifact and does not redo upstream work.

## Route

Start at the [owner interview](site-interview.md) for a new site, landing, redesign or continuation. Read known facts, recommend the selector for this stage, ask targeted questions, collect or offer references, record confirmation or delegated decisions and hand off a concrete prompt. No visual production before that decision. Preserve approved choices when resuming.

`project-bootstrap` + `product-design-ux` + `marketing-launch` (when commercial) →
content/page structure and conditional SEO → `design-atlas` → [MotionSites](motionsites.md) in chat (3–5 direct examples before mockups and code, even when delegated) → rendered directions → [owner chooses] →
motion contract when needed → `frontend-design` → shared QA evidence →
commercial release acceptance when applicable → GitHub/deploy/live verification →
`marketing-launch` / `seo-growth-operator` learning loop.

This is the creation route for a new website or major redesign. An approved
system or targeted fix uses the relevant stages only. For a permanent project,
use the existing bootstrap, GitHub, CI, security, and deployment workflows;
pick hosting and runtime constraints before implementation. Apply
`templates/performance-review.md` before building the primary flow.

## Roles

| Stage | Lead | Inputs | What it owns | Output / gate |
|---|---|---|---|---|
| 0. Interview, brief and offer | `product-design-ux` + `marketing-launch` for offer/funnel | business goal, audience, traffic temperature, current page, constraints | one job, primary action, success event, one primary CTA, funnel fit, states | `UX.md` decision frame + brief. No visual style chosen yet. |
| 1. Structure, content and discovery | `product-design-ux`, `marketing-launch` for commercial copy, `seo-growth-operator` when search acquisition matters | offer, verified facts/assets, customer objections, search intent when applicable | page/section map, real headline/CTA/trust proof, content gaps, internal navigation, target URLs and indexability for search pages, first-screen resource budget | `UX.md` + `MARKETING.md` / SEO decisions as applicable; one common content brief for all visual directions. |
| 1a. MotionSites | `design-atlas` | brief or delegation | 3–5 direct links in chat with applications and one recommendation before any mockups or code | [Record delivery](motionsites.md). No source approval round. |
| 2. Evidence | `design-atlas` | brief; Lapa Ninja, Refero Styles, Mobbin, 21st, Google Fonts/Fontshare, icons; competitors as functional benchmark | 15–25 actually opened references, ≥3 source classes, ≥half visual references outside the product category, ≥3 outside-category whole pages/app screens; plus ≥3 same-category non-competitor visual refs; max 3 direct competitors and ≤1/3; source coverage with role/category; what to take/reject | `selection-log.md` + links. |
| 3. Candidate fuel | `ui-ux-pro-max` (library); `21st` only for React+Tailwind/shadcn search; `ux recommend` optional local corpus | the brief and the evidence | palette, type pair, UI pattern and anti-pattern candidates; names the trade-offs; does not force one style or a smaller set | candidate tokens, patterns and anti-patterns recorded in the log. |
| 4. Art direction & six-way set | `design-atlas` (with `frontend-design` craft rules) | evidence, candidates, actual copy | **at least six rendered directions**, genuinely different in ≥2 axes: composition, typography, palette, imagery, density; each: name, concept, HEX palette, type pair, image treatment, key UI block, biggest risk, evidence; plus score and one recommendation | a single set shown to the owner. No source/shortlist/palette approval questions before this set. |
| 5. Owner choice | owner | the complete six-direction set | chooses, mixes or delegates | one selected direction recorded with its sources and tokens; then plan meaningful motion and build. |
| 6. Motion and interaction | `design-atlas` motion pass, then `frontend-design` | selected direction | decide motion before production implementation when it affects layout, navigation or loading; 3–5 opened behaviour references, 3–5 motions or "no motion", 2 options for a meaningful open motion decision or 3 stories for [Cinematic](cinematic.md), purpose/trigger/duration/easing/interruption, `prefers-reduced-motion`, performance budget; validate an interactive prototype for a materially uncertain primary flow | owner choice or delegated contract; record "no motion" for sites that need none. |
| 7. Build | `frontend-design` | selected direction, content brief, motion contract, existing design system, `ui-ux-pro-max` patterns | component hierarchy, spacing, type scale, tokens, states, responsive composition, real copy, delivery constraints | implementation consistent with the chosen direction; implement analytics events and technical SEO specified in the brief. |
| 8. Quality gates | `web-interface-guidelines`; `Impeccable` detector for important screens; `web-ui-verify`; `responsive-qa-gate`; `ui-change-proof` where a visible delta is requested; `frontend-responsive-layout-audit` | built screen + contract | one shared target/viewport/action record, semantic/state/accessibility review, mechanical viewport sweep, real browser acceptance, before/after signatures when required | reuse valid evidence from the same candidate; run distinct checks once; `Visual verification` after live observation. |
| 9. Release acceptance | `marketing-launch` for commercial sites + project release workflow | checked candidate, offer, event map, expected recipient | verify CTA/contact/form through its actual destination, confirmation/error and received test lead or equivalent authorized evidence, event/attribution, public SEO readiness and performance as applicable; GitHub/deploy/live checks | record each result and any blocker; no claim that an unverified submission or conversion works. |
| 10. Learn | `marketing-launch`, analytics | active surface + success event | CTA/funnel measurement, indexing/organic growth when in scope, comprehension check (3–5 target people), follow-up | what to change next, based on behaviour rather than taste. |
| Assets | `media-asset-optimization` | final media | delivery formats, dimensions, compression budgets | web-ready assets with audit. |
| Optional external skills | e.g. Anthropic `frontend-design`, `taste-skill`, Sauce | a separate test brief | no automatic adoption. Compare on the same brief against this contour before installing. | A test result, not a new dependency by default. |

## Shared acceptance evidence

- Plan the URL, candidate version, state, viewports, primary action and expected
  result once. Use `frontend-responsive-layout-audit` for the layout contract,
  `responsive-qa-gate` for the mechanical sweep, `web-interface-guidelines`
  for usability/accessibility, and `web-ui-verify` to observe the live outcome.
  Reuse one browser session and its evidence for overlapping checks. Preserve
  each distinct acceptance criterion, including the cold mobile performance
  check and the concrete before/after proof for an existing visible change.
- After the last affected edit, repeat only the affected checks on fresh code.
  Production verification is a separate observation of the delivered version.
- For public indexable commercial websites, plan search intent and page mapping
  upfront when organic acquisition matters; before launch check HTTP status,
  canonical/indexability, titles and descriptions, sitemap/robots where
  applicable, and internal links. Verify indexing separately after launch.
- For commercial sites, define the final conversion and its destination before
  build. At release, trace a controlled test through the CTA to the actual recipient and verify measurement separately. Follow the project’s authorized
  test environment and use explicit pending status where receipt or attribution
  cannot be observed. Do not equate clicking with a received lead.

## Decision ownership rules

- `product-design-ux` defines the job; it does not pick the final look.
- `design-atlas` owns the source scan, scorecard, six-direction set and motion
  choice; it does not implement production code.
- `frontend-design` owns craft and implementation after the owner's choice; it
  does not restart the source search or substitute an unapproved direction.
- `ui-ux-pro-max` is a candidate library and UX rulebook, not an art director or
  an owner gate. When it conflicts with the chosen direction, the chosen
  direction wins after a usability check is recorded.
- `21st` and `ux` are optional evidence sources. Public pages are the fallback.
- Quality gates have a veto only for a concrete failure of the brief,
  accessibility, usability or approved design; taste votes do not replace the
  owner's choice.
- One source of truth per rule: if another skill restates and contradicts this
  file, fix the owning skill, not the downstream copy.

## Handoff packet

Keep interview status, model recommendation, Classic / Premium / Cinematic, scope of delegation, missing inputs and next owner decision with the brief. Keep one compact record: linked brief/decision frame, page/content and SEO decisions when applicable, selection log, six
rendered previews, chosen direction, HEX palette, font families, icon/imagery
treatment, motion decision (or "no motion"), shared acceptance and commercial release results, verified deployment and the next
unresolved question. Link it; do not paste the whole research into `AGENTS.md`.

## Antipatterns

- asking the owner to curate references, approve a shortlist or pick a palette
  before the complete set exists;
- 2 options called a strategy — the open-direction floor is **six**;
- six recolors, not six directions;
- sourcing the look only from wedding competitors or copying a competitor hero;
- using `ui-ux-pro-max`/`ux` as a decision instead of a candidate source;
- motion chosen before the static direction;
- claiming "done" from source code without `web-ui-verify` in a real browser.
