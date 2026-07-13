# Figma recreation and handoff guide

## Important status

**No Figma file is included with this repository.** The source product is the coded React interface. This document explains how a designer can recreate its tokens, components, layouts, and flows in Figma without implying that a Figma source file already exists.

The canonical references are:

1. `public/design-tokens.json` for tool-neutral values and naming.
2. `src/styles/tokens.css` for runtime theme mappings.
3. The interactive `#/design-system` route for rendered components and states.
4. The Screen Library and `docs/SCREEN_INVENTORY.md` for route/state coverage.

If a recreated Figma library differs from the running application, reconcile the difference and record which source changed. The coded output is the release reference.

## Suggested Figma file structure

Create a new Figma file with these pages:

1. `00 · Cover & release notes`
2. `01 · Foundations`
3. `02 · Components`
4. `03 · Patterns`
5. `04 · Desktop screens`
6. `05 · Responsive screens`
7. `06 · Flows & prototypes`
8. `07 · Archive`

Use a separate library file if multiple products will consume Cortex components. Keep explorations out of the published component page.

## Importing variables

`public/design-tokens.json` follows a tool-neutral Design Tokens Community Group-style structure. Figma does not guarantee direct import of every token type. Use an approved token-management plugin or recreate the variables manually; review any conversion before publishing.

### Collections

Create these variable collections:

| Collection                    | Modes                   | Contents                                                                          |
| ----------------------------- | ----------------------- | --------------------------------------------------------------------------------- |
| `Cortex · Primitives`         | Default                 | Palette values only; components should not bind directly to these                 |
| `Cortex · Semantic`           | Light, Dark             | Canvas, surfaces, text, borders, interaction, focus, and status roles             |
| `Cortex · Data visualization` | Light, Dark if required | Categorical series, positive/negative, thresholds, and gridlines                  |
| `Cortex · Foundations`        | Default                 | Spacing, radii, control sizes, breakpoints, icon sizes, and z-index documentation |
| `Cortex · Motion`             | Default                 | Duration and easing references for prototypes and developer handoff               |

Map semantic colour variables to primitive aliases when the tooling supports aliases. Components bind only to semantic variables. This makes theme switching a mode change instead of a per-layer override.

### Naming conversion

Use slash-separated Figma names while retaining the JSON hierarchy:

```text
color/primitive/navy/950
color/semantic/surface
color/semantic/text-muted
color/data/categorical/1
space/4
radius/lg
size/control/md
motion/duration/normal
```

For example, JSON `color.semantic.light.surface` and `color.semantic.dark.surface` become one `color/semantic/surface` variable with Light and Dark mode values.

Keep numeric spacing names intact. Do not rename `space/4` to `small`; relative adjectives become ambiguous when the scale grows.

## Text styles

Create text styles from the family, size, weight, line-height, and letter-spacing tokens:

| Style             | Suggested token recipe                      |
| ----------------- | ------------------------------------------- |
| `Display/Sm`      | 36px, bold, 1.2 line height, tight tracking |
| `Heading/Page`    | 30px, bold, 1.2 line height, tight tracking |
| `Heading/Section` | 24px, semibold, 1.3 line height             |
| `Heading/Card`    | 18px, semibold, 1.3 line height             |
| `Body/Md`         | 16px, regular, 1.5 line height              |
| `Body/Sm`         | 14px, regular, 1.5 line height              |
| `Label/Md`        | 14px, medium, 1.3 line height               |
| `Meta/Xs`         | 12px, medium, 1.5 line height               |
| `Code/Sm`         | 14px, regular monospace, 1.5 line height    |

Use Inter only if the design environment has it installed or available. The coded product intentionally retains a system-font fallback, so screenshots can vary slightly by platform.

## Effect and grid styles

Create elevation styles for `shadow/xs`, `shadow/sm`, `shadow/md`, and `shadow/lg`. Treat the focus ring as a component interaction treatment rather than a decorative shadow style.

Create a 12-column stretch grid for desktop frames. Recommended gutters are 16px on mobile, 20px on tablet, and 24px on laptop/desktop. The coded layout is fluid, so Figma frames at 390, 768, 1024, and 1440px are test anchors rather than fixed device templates.

## Recreating components

Build components with Auto Layout, content-driven sizing, min/max constraints, and variables instead of detached colour values. Preserve a minimum 44px target for primary touch interactions where the layout allows.

### Component properties

Use a consistent property model:

- `Variant`: primary, secondary, subtle, destructive
- `Size`: small, medium, large
- `State`: default, hover, focus, active, disabled, loading, error
- `Theme`: supplied by variable mode, not a component variant
- Boolean properties: leading icon, trailing icon, badge, description, selection
- Text properties: label, value, supporting text, error, shortcut
- Instance swaps: icon, avatar, status symbol

Do not create every theoretical combination. Publish combinations that exist in code and are valid for product use.

### Recommended build order

1. Icon container, focus ring, divider, badge, status dot, avatar
2. Button and icon button
3. Input, search, textarea, native-select representation, checkbox, radio, and switch
4. Tooltip, toast, dropdown item, tabs, breadcrumbs, and pagination
5. Card, KPI card, table primitives, chart legend, and state panels
6. Modal, confirmation dialog, drawer, and command palette
7. Sidebar, top bar, page header, filter bar, and responsive application shell

The interactive coded design-system page provides the visual state reference. Inspect browser-computed styles when a value is not represented in the JSON handoff.

## Pattern frames

Document reusable assemblies separately from atomic components:

- Application shell: expanded, collapsed, and mobile drawer states
- Page header: breadcrumb, title, description, Demo data label, actions
- KPI row: loading, populated, and unavailable-data states
- Filterable table: query, filter, sort, selection, pagination, export
- Chart card: title, range, legend, plot, summary, loading, empty, error
- Form: default, client validation, saving, success, and server-style demo error
- Incident detail: severity, ownership, timeline, remediation actions
- Onboarding step: progress, input, back/next, skip/disabled states

Use real product copy from the demo. Do not use lorem ipsum or real customer information.

## Responsive recreation

Start with the 1440px frame to understand the full information hierarchy, then verify the same task at 1024, 768, and 390px.

At narrow widths:

- Replace the persistent sidebar with a modal navigation drawer.
- Stack KPI and content cards in reading order.
- Allow toolbar controls to wrap without changing their accessible order.
- Place wide tables inside an explicit horizontal-scroll region rather than shrinking text below the scale.
- Keep dialogs inside the viewport and allow their content region to scroll.
- Preserve labels for icon actions unless the icon is universally understood and named through a tooltip/accessibility annotation.

Show responsive changes as constraints and component variants, not detached one-off frames.

## Prototyping

Prototype only meaningful transitions:

- Open and dismiss mobile navigation.
- Open command palette and choose a destination.
- Apply date and model filters to an analytics view.
- Sort/filter a table and open a detail route.
- Validate and complete a form.
- Trigger loading, empty, error, and success gallery states.
- Switch themes and workspaces.

Use Smart Animate sparingly at 140–300ms. Add reduced-motion annotations and a direct transition alternative. Prototype overlays should restore the conceptual focus target even though Figma does not model browser focus precisely.

## Accessibility annotations

For each interactive component and representative flow, annotate:

- Semantic role and accessible name
- Keyboard keys and focus order
- Initial focus and focus restoration for overlays
- Live-region priority for updates
- Error association and recovery behaviour
- Target size and text/non-text contrast expectation
- Alternative presentation for essential chart information
- Decorative icons or graphics that should be hidden from assistive technology

Contrast plugins can catch common issues, but their output is not a WCAG conformance statement. Validate exported values against the implemented foreground/background pairs.

## Asset export

The Cortex mark, favicon, and social cover are original SVG assets in `public/`. Keep them as SVG where supported. Do not flatten product UI into raster images for implementation.

Use these exports:

- `cortex-logo.svg`: wordmark for light surfaces
- `favicon.svg`: compact app/browser mark
- `og-cover.svg`: 1200 × 630 social preview and README cover

If a dark-surface wordmark is needed in Figma, create a theme-aware colour treatment while preserving the original mark geometry. Record the new export in both the coded asset folder and this guide.

## Handoff checklist

- [ ] Variables match `public/design-tokens.json` and runtime CSS.
- [ ] Light and Dark modes switch without detached colour overrides.
- [ ] Components use Auto Layout and published properties.
- [ ] Invalid variant combinations are not published.
- [ ] All interactive components include focus and disabled states.
- [ ] Loading, empty, error, and success patterns are represented.
- [ ] Desktop, laptop/tablet, tablet, and mobile anchor frames are included.
- [ ] Demo-data labels and synthetic copy remain visible.
- [ ] Charts include legend, units, range, and non-visual summary.
- [ ] Accessibility and keyboard behaviour are annotated.
- [ ] Component names map clearly to their coded counterparts.
- [ ] Prototype links cover key flows without implying live backend behaviour.
- [ ] Release notes identify any intentional code/design divergence.

## Change control

Use a short release note for each library change: summary, affected token/component, code issue or pull request, migration note, and screenshots in both themes. Token removals require a deprecation cycle when other files consume the library.

Again, this guide is a reconstruction specification. It is not evidence that a Figma file or published Figma library exists.
