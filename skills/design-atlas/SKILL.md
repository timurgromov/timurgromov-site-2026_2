---
name: design-atlas
description: Interview the owner before a new site or redesign and resume an existing brief. Show MotionSites examples before mockups and code, including new hero scenes and delegated design. Explore at least six rendered visual directions for a new website, landing page, interface or substantial redesign using relevant references and catalogs. Use before implementation when direction is open, including with ui-ux-pro-max.
---

# Design Atlas

Version: 0.14.0

Turn reference material into a small, explicit design decision — not a collage
of fashionable components. Use after `product-design-ux` and before
`ui-ux-pro-max`/`frontend-design` when a new visual direction is open.


## This skill in the website design contour

Read [Website design contour](references/website-design-contour.md) first: it
gives one owner per stage. In short, `product-design-ux` owns the brief and the
success event; `ui-ux-pro-max` is a candidate library for palettes, type pairs,
component patterns and anti-patterns (not an art director); `design-atlas` owns
the evidence scan, scorecard, six-direction set and the motion pass; start from the approved page/content brief and any search intent from the upstream stages;
`frontend-design` implements the chosen direction; `web-interface-guidelines`,
`web-ui-verify`, `responsive-qa-gate` and `ui-change-proof` validate; and
`marketing-launch` supplies the offer/funnel frame and later the measurement.
Do not make the owner curate the research or approve a shortlist.

## Interview before visual work

For website requests including continuations, first follow [Site interview](references/site-interview.md) with product-design-ux.
Recover the brief, resolve unknowns with the owner, confirm or record delegation and recommend a model per stage. Do not start design on an unanswered brief.
For a precise fix keep the approved direction. For a new website, landing page, substantial redesign or new hero/scene in an existing site, follow [MotionSites](references/motionsites.md) after the brief in every mode. Independently search, inspect and **send 3–5 direct examples in chat before mockups or code**, even when delegated. Explain each technique and its use, recommend one and record the message in the selection log. A private list does not count.

## Start with the choice the owner will see

For an open visual direction, read [Design sources and owner choice](references/design-sources.md)
with the eleven ordered resources and the chat decision format. After sharing the references, render a **set of at least six rendered directions**
with one recommendation, concrete inspected direct reference links and relevant
catalog links. Use the actual product content. Give meaningful alternatives for
composition, typography, palette, icons, imagery and UI blocks. Do the source
scan, shortlist and scoring yourself before this set; do not ask the owner to
curate references. Then let the owner choose a direction, mix choices, bring
another reference or explicitly delegate the choice.

## Choose the evidence source

1. An approved project design system or Figma file is authoritative. Reuse it;
   do not search for a substitute style.
2. If the owner names public references, inspect only the relevant visible
   surfaces and extract 3–5 decisions that fit the product: hierarchy,
   density, navigation, type, contrast, component rhythm or motion restraint.
3. For React + Tailwind/shadcn, search the 21st MCP catalog or use
   `21st search "<component or layout brief>" --limit 3 --json` when authenticated.
   Search works independently of the hosted generation entitlement.
   Use `21st-ai` only if `get_usage.aiGenerationEnabled` or the equivalent
   field from `21st usage --json` is explicitly true.
4. If 21st is absent, returns an auth error, or has no relevant result, continue
   with public references and locally rendered previews in the current stack.
   Use the same path for static HTML/CSS/JS unless the project's stack already
   supports the catalog. Keep approved design systems and existing dependencies.
5. Where a catalog take is selected, adapt its copy-prompt to existing
   components and tokens. Generated HTML is a draft, not production code.

If installed, use the local corpus via `ux recommend` with an explicit project
type, industry, audience, tone and primary action. Check the recommendation's
use cases and exemplars against the brief. If it points to an unrelated industry
or a conflicting interface, refine the brief or select a suitable public
reference. Do not run `ux init`, `ux install`, `ux generate` or `ux lint --fix`
during exploration because they write project files. Use `ux stats` to verify
the installed corpus.

Never pass private screens, customer data, secrets or an existing product's
private design material to an external catalog. Never copy a branded interface wholesale. Create an original design using
relevant design principles.

## Set the depth of the search before choosing the look

Match the search to the cost of a wrong direction. These are defaults, not a
reason to browse indefinitely:

- a narrow fix or a project with an approved design system: 2–3 inspected
  references, as before;
- a new site, landing page or other open visual direction: **15–25** actually
  opened reference pages or style cards;
- a major rebrand or a high-risk public surface: 25–40 when time allows.

Only pages or style cards you actually opened and looked at count. A search
result, a catalog counter or an article listing sites is a lead, not inspected
evidence. Within the 15–25 selection cover three buckets: 3–5 products that solve
a similar job (different categories count; direct competitors at most 3), 3–5
references for composition, photography or typography, and 3–5 product-led or
interaction examples. Name any bucket you could not cover.
Stop when the next two or three sources add no new principle.

Before rendering, write a shortlist of six to eight candidates with one line
on what each contributes and might lend. Render at least six that answer the
first screen differently — for example a photo-led, product-led, calendar-led
and typographic direction. A palette swap is not a direction. Record the scan in the project's
existing UX/evidence document, using [the selection log](references/selection-log.md):
date, inspected links, what you looked at, what you borrowed, why alternatives
were rejected and what was not covered. Say "N inspected references"; never
present a catalog count, an article or the sample as "all", "exhaustive" or
"the best".

## Use the source classes, not one feed

The catalogs in [Design sources and owner choice](references/design-sources.md)
do different jobs. For an open direction use at least three relevant classes:
whole pages (Lapa Ninja and actual public sites) for structure and mood;
style cards (Refero Styles) for tokens and type; app screens and flows
(Mobbin) for multi-step states; sections and components (21st, shadcn/ui,
tweakcn) for a concrete block; type and icons (Google Fonts, Fontshare,
Icônes, Solar Icons, 3dicons) for assets. Fill the source-coverage table in
[the selection log](references/selection-log.md): where you searched, what you
actually opened, what it yielded and what was blocked. A catalog home, a
search result, an aggregate count in `ux stats` or an article listing sites
does not count. Record login or 401/403 status; do not silently replace a
missing class.

The local `ux` corpus is supplementary: its 84 styles are metadata, not 84
viewed pages. Quote such a number only with that label.

## Reference board: relevant to the job, not a field quota

Do not fill a diversity checklist with unrelated industries. A wedding planner
is a working/admin tool: its useful references are calendars, task managers,
notes and documents, tables, pricing pages, onboarding, dense admin panels and
Apple-like system design. A random luxury-travel, fashion or magazine site is
not a reference unless it teaches a concrete principle that transfers to this
job.

For an open public site show a **relevant** reference board: no fixed quota of
fields or industries, no forced six fields. Include at least one same-category
non-competitor visual reference. At least half of visual references must come
from outside the product's category (at least three of those must be whole pages
or app screens), and include at least three same-category references that are not direct competitors. This is "not only wedding", not "no wedding". Direct
competitors remain functional benchmarks only, max 3. Quality is a separate filter: keep a site only if it teaches a transferable principle or has a
deliberate visual decision you can name. Drop generic filler and random pages.

## Choose the look before building the page

After that scan, read the selected references closely. Use at least one
outside-category reference with a useful approach to composition, photography
or typography; direct competitors stay functional benchmarks only.
[Lapa Ninja](https://www.lapa.ninja/post/) is a starting point for whole pages.
Use 21st when looking for a specific component. Stop exploring once you can
name what each reference contributes.

Build only the first screen and the transition into the next section for each
exploratory preview. Use the same real headline, CTA and representative assets.
For each direction decide:

- **Composition.** Set one focal point and establish the order of the offer,
  evidence and primary action. Give mobile its own arrangement.
- **Type.** Pick the heading and body roles on the actual copy. Check
  Cyrillic glyphs, numerals and mobile line breaks for Russian sites.
- **Color.** Assign background, text, muted text, action and action text.
  Check the used foreground/background pairs, including text on images,
  against WCAG AA. Compare the palette with the actual photography.
- **Imagery.** Decide whether the visual lead is a portrait, a product view,
  a scene or typography. Prefer existing brand assets or original imagery with
  a specified subject and crop. Keep loading and hover effects out of the
  preview unless they matter to the idea.

Before showing the previews, compare all six at mobile and desktop widths.
Keep the variation that makes the offer and action clearest while giving the
brand a recognizable visual idea. Each direction must differ in at least two of
composition, typography, palette, imagery and density — not only in color.
Save the selected fonts, color roles and photo treatment with the direction so
later pages can reuse them.

## Compare by the job, not by taste

Before comparing, write the decision frame: audience, traffic temperature
(cold or warm), goal, success event and constraints. When available, use
`marketing-launch` to check the offer, CTA and funnel fit. Score the six to eight
candidates 1–5 on: clarity of the offer in five seconds; proof
(real example and numbers); price and primary action; trust and emotional
fit; distinction from the current page and competitors; and delivery
feasibility (content, accessibility, performance). Use
[the selection log](references/selection-log.md) and back every material
claim with a link or screenshot. The score supports the argument, not
replaces it. State which alternative would win if the goal changed.
"Мне нравится" is not a reason; name the task and the evidence.

## Do not make the owner curate the research

For an open direction, the agent owns the source scan, shortlist, scorecard and
rendering. Do not ask the owner to approve sources, choose candidates before
rendering, choose a palette or approve a type pair. Do not turn internal
checkpoints into homework.

Within this visual selection stage stop for the owner once: after a complete set of **at least six rendered
directions** is ready. Show the set with the recommendation, trade-offs and
sources. If the owner asks for more, add new directions and keep the previous
favourite available. If the owner delegates the visual choice, proceed with the
recommendation. An explicit request for a smaller set wins. For a narrow fix or
an approved design system, use the existing lightweight path.

After the chosen direction, offer the motion options separately before
implementation; that is the next owner choice, not part of the static set.

## Direction record

Record the chosen direction in the project's UX/design document in at most one
compact section:

- screen job, user and primary action;
- selected references/components and the reason for each;
- 3–5 reusable rules plus explicit anti-patterns;
- existing tokens/components that remain authoritative;
- responsive, accessibility and motion constraints.

Link the selection log from the record; do not paste the whole scan into
`UX.md` or turn it into a task list.

## Show at least six previews and request a decision before implementation

For a new website, landing page, interface or substantial redesign with an
open visual direction, show **at least six rendered previews** with the same
content and primary action. Vary hierarchy, composition, typography, palette,
navigation and media treatment; a color swap is not a direction. Include a
mobile view when the page targets mobile users. Use a local HTML/CSS prototype
or the project's preview tools when hosted generation is unavailable. Show all
six in one place with clickable previews, direct links to inspected reference
items and browsing catalogs. For each direction give: name, one-line concept,
HEX palette, type pair, imagery/illustration treatment, central UI block,
biggest risk and its evidence. If the scope includes a cabinet, include its
overview in the same language for each direction. Briefly explain the
trade-offs, scores and **recommend one direction**. Present linked font samples,
palette swatches, icon family and UI block choices as described in the source
catalog.

When the owner chooses a direction, implement it with the existing components
and stack. When the owner explicitly delegates the visual choice,
show the previews and proceed with the recommendation. Otherwise wait for the
owner to choose or combine directions before production implementation. A
general request to build or finish a site does not constitute explicit
delegation. A specified direction, an approved design system that already determines the layout, or a narrow fix
can go straight through the existing design. Keep exploratory previews outside
production paths. Save the recorded selection and source URLs in the existing
UX/design document. Assemble an integrated style and component preview in
Storybook when appropriate, or the current stack's lightweight equivalent.
Share a working preview link or file.

## Check the chosen direction before scaling it

After the owner chooses, run a small comprehension check when the target
audience is reachable: 3–5 people look at each final preview for a few seconds
and say what the product is, what it costs and what they would click. Fix
unanimous misses; taste votes do not replace the owner's decision. Real
behaviour from the project's existing analytics (for example demo-open or buy
events) is stronger evidence than another round of visual browsing; do not
invent a new dashboard for it.

## Choose motion after the direction

Keep motion out of the static direction choice. Record "no motion" if no meaningful motion is needed; do not start a second research pass for routine transitions. For an open meaningful motion decision, after the owner chooses and
before implementation, run a short motion pass: open 3–5 references for
behaviour, choose three to five motions (or "no motion"), and show the owner
two options or none. For Cinematic use [scene direction](references/cinematic.md) instead of the usual pair. Record purpose, trigger, duration, easing, interruption,
`prefers-reduced-motion` and the performance budget in the selection log.
Prefer CSS or IntersectionObserver; add a library only for a concrete need.
Verify on mobile and with reduced motion.

## Handoff

`ui-ux-pro-max` turns the selected evidence into a coherent direction;
`frontend-design` implements it; `web-interface-guidelines`, responsive QA and
`web-ui-verify` prove the rendered result. For important screens, follow the
existing Impeccable detector pass after manual review. Verify its findings in the rendered page.
