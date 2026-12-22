# Design sources and owner choice

Version: 1.5.0

Use this catalog during exploration in [Design Atlas](../SKILL.md). The order
is a browsing guide. Search only the sources relevant to the brief and current
stack. Read it together with the selection depth in
[Design Atlas](../SKILL.md): these eleven sources are ways to find candidates,
not eleven inspected references. A catalog heading, search result or article
listing is not evidence. Open specific examples before citing them and record
what you actually inspected in the selection log. The owner should be able to
follow both the specific example and the catalog to explore independently.

These sources are different classes, not interchangeable links: whole pages
(Lapa Ninja and actual public sites), style cards (Refero Styles), app screens
and flows (Mobbin), sections and components (21st, shadcn/ui, tweakcn), type
(Google Fonts, Fontshare), icons (Icônes, Solar Icons, 3dicons) and the
project's own components (Storybook). For an open direction, cover at least
three relevant classes and record the source-coverage table. A catalog home
or an aggregate count is not an inspected reference.

Browse beyond the product's own vertical: use category filters for adjacent
fields (productivity, finance, hospitality, culture, education, apps), not
only "wedding" or the direct competitors. Refero Styles, Mobbin and 21st are
especially useful for borrowing a mechanism from another category. Direct
competitors belong in a separate functional benchmark: offer, price, task
flow, what works and what we will do differently — not the art direction.

## Eleven sources

| # | Source | Use for a design decision |
|---|---|---|
| 1 | [Refero Styles](https://styles.refero.design/) | Find visual languages and inspect their DESIGN.md, typography, spacing and color roles. Adapt the ideas to our brand. |
| 2 | [shadcn/ui](https://ui.shadcn.com/) | Inspect actual components and accessible patterns. Reuse an existing compatible system. |
| 3 | [tweakcn](https://tweakcn.com/) | Compare editable palettes and shadcn themes, using CSS color tokens appropriate to the project. |
| 4 | [Mobbin](https://mobbin.com/) | Find real app/web screens and multi-step flows. Link the screen/flow when available; access may require an account. |
| 5 | [Google Fonts](https://fonts.google.com/) | Compare named font families on the actual heading/body copy. |
| 6 | [Fontshare](https://www.fontshare.com/) | Explore additional type families. Check individual font license and actual language coverage. |
| 7 | [Icônes](https://icones.js.org/) | Compare icon collections, find named icons and review collection licenses. |
| 8 | [Solar Icons](https://solar-icons.dev/) | Preview a consistent family of icon styles. Select a weight/style and concrete icons for the flow. |
| 9 | [3dicons](https://3dicons.co/) | Explore individual dimensional illustrations if they fit the product concept. Check the chosen file's free/premium terms. |
| 10 | [21st.dev](https://21st.dev/) | Find specific sections and component patterns. Adapt only relevant examples in the current stack. Follow the skill's search/auth rules. |
| 11 | [Storybook](https://storybook.js.org/docs) | Render a project's own components and screens with approved themes, states and variants in a development-only workshop. |

For full marketing pages, [Lapa Ninja](https://www.lapa.ninja/post/) and actual
public sites complement Refero and Mobbin. A catalog homepage is a browsing
link. A selected reference must link to the particular style, page, screen,
font family, icon collection or component when such a URL exists. If it does
not, give the exact item name, catalog link and access limitation. Do not invent
item URLs, screenshots or claims of viewing paywalled material.

## What the owner sees in chat

For websites, first send the [MotionSites examples](motionsites.md) in chat before mockups and code, including delegated work. Then present one concise decision pack with actual previews and links. Adapt the
rows to the product. Give alternatives for each material open choice, pair
choices that work together, and offer a recommended combination. If a category
is already approved or irrelevant, indicate that when presenting the options.

| Decision | Direction A | Direction B |
|---|---|---|
| Overall look | Specific inspected style/reference links and what to borrow | Different inspected style/reference links and what to borrow |
| Composition and screens | Desktop/mobile rendered preview + direct screen reference | Desktop/mobile rendered preview + direct screen reference |
| Typography | Heading/body font names, links and actual text sample | Different suitable pairing with links and sample |
| Palette | Visible swatches and background/text/action roles, theme link if used | Alternate swatches and roles, theme link if used |
| Icons and imagery | Named icon collection/sample and source links; photo or illustration treatment | Coherent alternate treatment and source links |
| UI blocks | Direct links to selected patterns, e.g. navigation, hero, form or card | Alternate approach to the same user task, with links |

Render the first screen, transition to the next section and a small sample
of the components that drive the primary flow using the same real content.
Attach the previews in chat or provide an immediately openable local preview;
include actual images when feasible. Mention a render or coverage limitation
when applicable. Always attach the clickable source URLs and the relevant
browsing-catalog links so the owner can inspect or bring another example.

State the recommendation and what makes it suitable for the user and task.
Ask the owner to choose from the full set, combine specific choices, supply another
reference or explicitly delegate the decision. A general request to build a
website is not explicit delegation of the visual choice. Keep the decision
pending until the owner responds, then record the choice and build.

## Additional sources for expressive sites

For a distinctive composition, inspect whole sites via [Godly](https://godly.design/) and [Awwwards](https://www.awwwards.com/). Use [Dribbble](https://dribbble.com/) and [Pinterest](https://www.pinterest.com/) for details and [MotionSites](https://motionsites.ai/) for motion. Record the direct example, observed behaviour and limitations. Do not count galleries as sites or infer interaction from a still. [Taste Skill](https://www.tasteskill.dev/) is an optional comparison on the same brief. Keep [Impeccable](https://impeccable.style/docs/detector/) after manual review.

## From approved direction to living design

Record the approved screen hierarchy, source links, font families/weights,
color roles, spacing, icon family, imagery and component states in the existing
UX/design document and implement the project's tokens and reusable elements.
Preview how they work together (type scale, swatches, buttons, form controls,
cards, mobile/desktop screen and relevant empty/loading/error states). Use
Storybook stories if the project already uses Storybook or a larger reusable
component library justifies adoption on its current stack. Otherwise use the
existing component/demo page or a bounded local HTML preview. Do not migrate
frameworks or add Storybook solely for a simple landing page. Share the actual
preview link or file with the owner. Use the same approved tokens in the
production components and compare the rendered result against the approval.
