# Cortex Design System

Cortex uses a compact, token-led design system for dense enterprise analytics without sacrificing clarity. It supports light and dark themes, responsive layouts, keyboard interaction, and consistent data-visualisation semantics.

The system belongs to a **frontend demonstration that uses synthetic mock data**. Component states and operational flows are representative; they are not connected to production models, customer data, or an AI backend.

## Sources of truth

- `src/styles/tokens.css` contains the runtime CSS custom properties used by the application.
- `public/design-tokens.json` is the tool-neutral handoff reference for colour, typography, spacing, sizing, elevation, motion, icons, grids, and breakpoints.
- `src/styles/global.css` provides the reset, document defaults, theme behaviour, focus treatment, and responsive foundations.
- `src/styles/components.css` contains shared component and application-shell patterns.
- `src/pages/DesignSystemPage.tsx` composes the interactive design-system catalogue and coded examples.

When values diverge, update the CSS and JSON sources together in the same change. The coded interface remains the final reference for rendered behaviour.

## Principles

1. **Signal before decoration.** Every surface, colour, and icon should improve comprehension or interaction.
2. **Dense, not cramped.** Information-rich layouts preserve grouping, readable line lengths, and comfortable controls.
3. **Meaning is redundant.** Status never depends on colour alone; pair it with text, icons, shape, or patterns.
4. **Accessible by default.** Semantic structure, keyboard support, visible focus, and motion preferences are part of each component contract.
5. **Progressive disclosure.** Show the decision-level summary first, then reveal diagnostics and configuration.
6. **Calm motion.** Short transitions establish continuity; they never block input or decorate continuously.
7. **Honest data.** Demo values are labelled and never represented as live enterprise telemetry.

## Foundations

### Colour

The palette uses deep navy and slate foundations, indigo for primary actions, cyan for analytical emphasis, emerald for positive states, amber for warnings, and red for critical states.

Use semantic roles rather than raw palette values in product UI:

| Role                           | Use                                | Avoid                                |
| ------------------------------ | ---------------------------------- | ------------------------------------ |
| Canvas                         | Page background                    | Nested cards                         |
| Surface                        | Cards, menus, dialogs              | Page-wide decorative blocks          |
| Surface subtle                 | Secondary regions and hover states | Primary calls to action              |
| Text                           | Headings and body copy             | Disabled content                     |
| Text muted                     | Metadata and supporting copy       | Essential instructions at tiny sizes |
| Border                         | Component boundaries               | Conveying state on its own           |
| Primary                        | Selected state and primary action  | Large decorative fills               |
| Focus                          | Keyboard focus ring                | Brand decoration                     |
| Success, warning, danger, info | Explicit status communication      | Categorical chart series             |

Light and dark themes map the same semantic roles to different values. Do not invert a primitive colour ad hoc. Status foregrounds are intentionally stronger in the light theme and lighter in the dark theme to maintain legibility on their respective surfaces.

The categorical data palette contains eight hues. Keep series order stable across views, provide a legend, and add a text or table summary when a chart carries essential information.

### Typography

The primary stack is `Inter` when available, followed by native system sans-serif fonts. The interface does not require a remote font request. Monospaced values use native system monospace fallbacks.

| Token | Size | Typical use                                           |
| ----- | ---: | ----------------------------------------------------- |
| `xs`  | 12px | Dense metadata, never the sole critical instruction   |
| `sm`  | 14px | Application body, labels, table cells, secondary text |
| `md`  | 16px | Long-form body copy and prominent form controls       |
| `lg`  | 18px | Card headings                                         |
| `xl`  | 20px | Section headings                                      |
| `2xl` | 24px | Page headings on compact viewports                    |
| `3xl` | 30px | Desktop page headings                                 |
| `4xl` | 36px | Marketing or showcase headings only                   |

Body copy uses a 1.5 line height. Headings use 1.2–1.3 and tighter letter spacing. Avoid all-caps except for brief metadata labels with increased tracking.

### Spacing

The spacing scale is based on 4px and advances through `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`. Prefer token values to one-off spacing.

- 4–8px: icon and inline-label relationships
- 12–16px: control internals and compact groups
- 20–24px: card internals and grid gutters
- 32–48px: page-section separation
- 64px and above: large showcase composition only

### Grid and breakpoints

Cortex uses a fluid 12-column grid with a capped content width. The named validation widths are:

| Name    |  Width | Expected behaviour                                       |
| ------- | -----: | -------------------------------------------------------- |
| Mobile  |  390px | Sidebar becomes a drawer; cards stack; controls may wrap |
| Tablet  |  768px | Compact grid; tables can scroll horizontally             |
| Laptop  | 1024px | Persistent or compact navigation; multi-column content   |
| Desktop | 1440px | Full navigation and information-dense dashboard grid     |

These values are validation anchors, not device detection. Components should respond to available space. Use `minmax()`, flexible wrapping, and container-friendly composition before adding a breakpoint.

### Radius and elevation

- `sm` / 7px: compact controls and chips
- `md` / 11px: inputs and buttons
- `lg` / 16px: cards, menus, and dialogs
- `xl` / 22px: prominent panels and showcase surfaces
- `2xl` / 28px: exceptional large-format composition
- `full`: avatars, dots, and pills

Borders provide most separation. Shadows are reserved for raised menus, overlays, and panels that temporarily sit above the page. Dark theme relies more on border and surface contrast than shadow.

### Motion

Motion durations are 140ms (fast), 220ms (standard), and 300ms (slow). Use the standard easing curve for most transitions, an enter curve for appearing overlays, and an exit curve for dismissal.

When `prefers-reduced-motion: reduce` is active, remove non-essential transforms and smooth scrolling, and shorten transition/animation duration to effectively instant. Never delay a state update until an animation completes.

### Iconography

Lucide icons use a 1.75px stroke by default. Standard sizes are 16, 20, 24, and 32px. An icon that performs an action requires an accessible name; decorative icons are hidden from assistive technology. Avoid mixing filled and outline styles without semantic reason.

### Focus

Interactive elements expose a high-contrast `:focus-visible` ring with an outer offset so it remains visible against adjacent content. Do not remove the outline unless an equally visible replacement is supplied. Composite widgets must preserve a predictable focus model and should not create multiple tab stops for decorative descendants.

## Component catalogue

Every interactive component must define default, hover, focus-visible, active, disabled, loading, and error states when those states apply.

### Actions

**Button.** Primary, secondary, subtle, and destructive variants; small, medium, and large sizes. Loading retains the accessible name and prevents duplicate submission.

**Icon button.** A square target with a tooltip for unfamiliar actions and an `aria-label`. Do not use an icon button when the text label carries important context.

### Form controls

**Input, search input, textarea, and date controls.** Always associate visible labels; supporting text and errors receive stable IDs referenced with `aria-describedby`.

**Select menu.** Native selects are preferred for straightforward choice sets. Custom popovers must reproduce keyboard and announced-state behaviour.

**Checkbox and radio.** The label and indicator share one comfortable hit area. Indeterminate checkbox state is announced programmatically.

**Toggle switch.** Use only for settings that take effect immediately. Use a checkbox when the choice is submitted with a form.

**Validated form.** React Hook Form handles field registration and Zod supplies shared validation constraints. Focus the first invalid field after unsuccessful submission and provide a concise error summary for longer forms.

### Data display

**Card and KPI card.** Cards group related information; avoid nesting more than one card level. KPI cards include metric label, value, unit, comparison period, direction icon, and text description.

**Table.** Headers use proper table semantics and sortable headers expose `aria-sort`. Filtering, pagination, row selection, empty/loading/error states, and horizontal overflow must remain operable by keyboard.

**Tabs.** The active tab exposes `aria-selected`; its panel is labelled by the tab. Arrow-key behaviour follows the chosen activation model.

**Badge and status indicator.** Use short text plus a shape or icon. Status values should remain understandable in monochrome.

**Charts and legends.** Titles, units, time ranges, tooltips, visible legends, and a nearby textual summary are part of the chart—not optional add-ons. Use stable colour assignment and never encode two unrelated variables with the same treatment.

**Breadcrumbs and pagination.** Breadcrumbs identify the current page with `aria-current="page"`. Pagination announces the current page and disables unavailable movement.

### Navigation and overlays

**Dropdown menu.** Appropriate for a short list of actions, not general navigation or complex forms. Keyboard focus moves into the menu and returns to the trigger on dismissal.

**Tooltip.** Supplemental only; never the sole home of essential information. It appears on keyboard focus and pointer hover and can be dismissed without moving focus.

**Modal and confirmation dialog.** Has an explicit accessible name, initial focus, contained tab order, Escape-key dismissal when safe, and trigger-focus restoration. Destructive confirmation names the object and consequence.

**Drawer.** Used for mobile navigation, filters, and secondary detail. Modal drawers follow dialog focus rules; persistent drawers remain in the document flow.

**Command palette.** A labelled dialog with a searchable action list, visible keyboard hints, focusable result actions, and Escape-key dismissal. If arrow-key navigation is presented in the UI, implement and announce the active-option model; otherwise document the native Tab/Enter model.

### Feedback

**Toast notification.** Status messages use a polite live region; urgent failures use assertive announcement sparingly. A toast cannot be the only record of an important result.

**Skeleton loader.** Mirrors expected content structure, is hidden from screen readers, and sits beneath a concise announced loading status. Skeletons do not animate under reduced motion.

**Empty, error, and success states.** Each state names what happened, provides context, and offers a valid next action. An error state does not blame the user or expose internal details.

## Theme implementation

Theme selection is applied at the document level so portals and overlays inherit the correct semantic variables. On first visit, the interface may use the operating-system preference; an explicit user choice takes precedence. Native controls receive a matching `color-scheme` declaration.

Before adding a new theme-specific selector, ask whether a semantic token is missing. Component rules should not hard-code light or dark primitives.

## Content standards

- Use sentence case for headings, buttons, tabs, and field labels.
- Lead with the object or outcome: “Export predictions,” not “Click here to export.”
- Include units and comparison periods with metrics.
- Use exact state language: “7 alerts need review,” not “Issues found.”
- Mark synthetic values with “Demo data” near the page or data region.
- Never imply that the demonstration runs production AI models or accesses private enterprise data.
- Do not use placeholder lorem ipsum or real customer identities.

## Adding or changing a component

1. Confirm that an existing pattern cannot satisfy the need through composition.
2. Define semantic tokens before adding hard-coded values.
3. Specify content, states, responsive behaviour, keyboard operation, and accessible name.
4. Implement the smallest reusable API; avoid visual props that bypass tokens.
5. Add the example to the interactive Design System section.
6. Test default, loading, empty, error, disabled, and long-content cases as applicable.
7. Test light/dark themes, keyboard-only use, reduced motion, and the four target widths.
8. Add focused unit or accessibility coverage for behaviour that can regress.
9. Update this document and `public/design-tokens.json` when the contract changes.

## Related documentation

- [Accessibility approach](./ACCESSIBILITY.md)
- [Figma recreation guide](./FIGMA_HANDOFF.md)
- [Frontend architecture](./ARCHITECTURE.md)
- [UX case study](./UX_CASE_STUDY.md)
