---
name: design-atlas
description: Explore two rendered visual directions for a new website, landing page or substantial redesign using relevant references and catalogs. Use before implementation when direction is open, including with ui-ux-pro-max.
---

# Design Atlas

Version: 0.4.0

Turn reference material into a small, explicit design decision — not a collage
of fashionable components. Use after `product-design-ux` and before
`ui-ux-pro-max`/`frontend-design` when a new visual direction is open.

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
private design material to an external catalog. Never copy a branded interface
wholesale.

## Choose the look before building the page

For a public site with an open direction, start with two or three real page
references. Use one from the same business category and one with a useful
approach to composition or photography. [Lapa Ninja](https://www.lapa.ninja/post/)
is a starting point for whole pages. Use 21st when looking for a specific
component. Stop exploring once you can name what each reference contributes.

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

Before showing the previews, compare both at mobile and desktop widths. Keep
the variation that makes the offer and action clearest while giving the brand a
recognizable visual idea. If the differences amount to a color swap, revise the
weaker preview once. Save the selected fonts, color roles and photo treatment
with the direction so later pages can reuse them.

## Direction record

Record the chosen direction in the project's UX/design document in at most one
compact section:

- screen job, user and primary action;
- selected references/components and the reason for each;
- 3–5 reusable rules plus explicit anti-patterns;
- existing tokens/components that remain authoritative;
- responsive, accessibility and motion constraints.

## Show two previews before implementation

For a new website, landing page or substantial redesign with an open visual
direction, show two rendered previews with the same content and primary action.
Vary the hierarchy, composition, navigation or media treatment. Include a
mobile view when the page targets mobile users. Use a local HTML/CSS prototype
or the project's preview tools when hosted generation is unavailable. Briefly
explain the trade-off and recommend one direction.

When the owner chooses a direction, implement it with the existing components
and stack. When the owner delegates the choice or asks for end-to-end execution,
show the previews and proceed with the recommendation. A specified direction,
an approved design system that already determines the layout, or a narrow fix
can go straight through the existing design. Keep exploratory previews outside
production paths.

## Handoff

`ui-ux-pro-max` turns the selected evidence into a coherent direction;
`frontend-design` implements it; `web-interface-guidelines`, responsive QA and
`web-ui-verify` prove the rendered result. For important screens, follow the existing Impeccable detector pass after
manual review. Verify its findings in the rendered page.
