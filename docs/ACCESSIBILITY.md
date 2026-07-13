# Accessibility approach

> Designed and tested with WCAG 2.1 AA-oriented accessibility practices.

Cortex Dashboard treats accessibility as an interaction and content requirement, not a final visual check. The project targets WCAG 2.1 Level AA-oriented practices for a responsive frontend demonstration.

This wording is deliberate: automated checks and project-level manual review do **not** establish complete WCAG conformance or certification. A production release would require broader assistive-technology testing, user research with disabled participants, and an audit of real content and integrations.

## Scope

The review surface includes the application shell, navigation, representative analytics views, tables, forms, dialogs and drawers, command palette, theme switching, state galleries, and the Screen Library. Data is synthetic, and no private enterprise data or live AI service is involved.

## Implemented practices

### Structure and landmarks

- A skip link moves keyboard focus to the main content region.
- Header, navigation, main, aside, footer, form, and table semantics are used according to purpose.
- Page titles and headings follow a logical hierarchy; cards do not create artificial heading levels.
- Breadcrumbs and navigation identify the current location programmatically.
- Lists of navigation links, alerts, and search results use list semantics where appropriate.

### Keyboard operation

- All product actions are intended to be reachable without a pointer.
- Focus order follows the visual and reading order.
- `:focus-visible` treatment is not removed and remains visible in both themes.
- Sidebar controls, tabs, menus, pagination, filters, and row actions use native controls or documented keyboard patterns.
- Dialogs and modal drawers contain focus while open, dismiss with Escape when dismissal is safe, and return focus to their trigger.
- The command palette supports keyboard entry, result traversal, activation, and dismissal.
- No function relies only on drag, hover, or a fine pointer.

### Names, descriptions, and status

- Icon-only controls have accessible names; adjacent decorative icons are hidden from assistive technology.
- Fields use visible labels, not placeholder-only labels.
- Help text and validation messages connect to fields with `aria-describedby`.
- Current, expanded, selected, pressed, checked, sorted, busy, and invalid states are exposed where applicable.
- Asynchronous feedback uses a polite live region; urgent failures use assertive announcement only when immediate interruption is justified.
- Loading, empty, error, and success states include text and an actionable recovery path.

### Forms and validation

- Validation runs on meaningful boundaries and does not erase user input.
- Error copy identifies the field and explains how to fix it.
- Invalid state is not communicated by colour alone.
- The first invalid field receives focus after an unsuccessful submission when that is the clearest recovery path.
- Destructive actions use a confirmation dialog that names both the affected object and the consequence.
- Disabled controls retain readable labels; explanatory text is provided when the reason is not evident.

### Colour and themes

- Semantic text and surface tokens are selected to support AA-oriented contrast targets for normal and large text.
- Focus indicators and meaningful component boundaries use strong non-text contrast.
- Success, warning, error, information, trend, and chart-series meaning includes a text label, icon, pattern, position, or other redundant signal.
- Light and dark themes use separate semantic mappings instead of mechanically inverting colours.
- Token or component changes that affect foreground/background pairs require a fresh contrast check.

### Data visualisation

Charts include a title, unit, time range, visible legend, and tooltip where useful. Essential conclusions are repeated in nearby prose, KPI values, or a table so a visual plot is not the only route to the information.

Categorical series keep stable labels and colours. Status colours are not reused as the only categorical key. Animation is presentational; the final state does not depend on seeing the transition.

### Responsive content

- Text reflows without requiring two-dimensional page scrolling at the target mobile width.
- Wide data tables are contained in labelled horizontal-scroll regions when a stacked presentation would lose meaning.
- Cards stack and chart containers resize without clipping labels or focus outlines.
- Dialogs and drawers fit within the viewport and allow internal scrolling.
- Touch targets aim for at least 44 by 44 CSS pixels where space permits, without shrinking keyboard focus treatment.

### Motion and time

- `prefers-reduced-motion: reduce` removes non-essential animation, transforms, and smooth scrolling.
- No content flashes, autoplays, or requires a rapid timed response.
- Loading simulators are user-controlled demonstrations and do not trap interaction.

## Keyboard reference

| Context                       | Keys                  | Result                                                      |
| ----------------------------- | --------------------- | ----------------------------------------------------------- |
| Document                      | `Tab`, `Shift+Tab`    | Move through interactive elements                           |
| Skip link                     | `Enter`               | Move to main content                                        |
| Button or link                | `Enter`               | Activate                                                    |
| Button, checkbox, switch      | `Space`               | Activate or toggle                                          |
| Dialog, drawer, menu, palette | `Escape`              | Dismiss when safe                                           |
| Tabs                          | Arrow keys            | Move among tabs according to the component activation model |
| Menu or palette results       | `Tab`, `Shift+Tab`    | Move among focusable actions in the current implementation  |
| Select                        | Arrow keys, typeahead | Change or locate an option using native behaviour           |

Keyboard hints shown in the interface supplement accessible labels; they do not replace them.

## Automated checks

Representative tests use React Testing Library, `jest-dom`, and axe-based assertions. Automated coverage is intended to catch regressions such as missing names, invalid ARIA, landmark problems, and common contrast metadata issues.

Run the accessibility checks with the full test suite:

```bash
npm run test -- --run
```

Also run static and production checks:

```bash
npm run lint
npm run build
```

Automated tools cannot evaluate whether copy is understandable, focus order is sensible, chart summaries are adequate, or a workflow is usable with an assistive technology. Those remain manual responsibilities.

## Manual review matrix

Before a public release, review the following in both themes and at 390px, 768px, 1024px, and 1440px:

- [ ] Complete the primary navigation flow with keyboard only.
- [ ] Open, use, and dismiss the global search and command palette.
- [ ] Collapse the desktop sidebar and use the mobile navigation drawer.
- [ ] Sort, filter, select, paginate, and horizontally scroll a table.
- [ ] Submit one valid form and each documented invalid state.
- [ ] Open a modal and drawer; confirm initial focus, contained tab order, Escape behaviour, and focus restoration.
- [ ] Trigger toast, loading, empty, error, and success feedback.
- [ ] Confirm current route, selected tab, sort direction, and expanded state are announced.
- [ ] Zoom browser content to 200% and inspect reflow and clipping.
- [ ] Enable reduced motion and confirm non-essential movement stops.
- [ ] Enable forced colours/high-contrast mode and verify controls remain identifiable.
- [ ] Inspect chart legends, tooltips, units, and text/table summaries.
- [ ] Run axe against representative pages with no known serious or critical violations.
- [ ] Perform at least one screen-reader pass with a current browser/reader pairing.

## Recommended assistive-technology coverage

A production-quality audit should include current versions of NVDA with Firefox or Chrome on Windows, VoiceOver with Safari on macOS and iOS, and TalkBack with Chrome on Android. Browser zoom, text spacing overrides, forced colours, reduced motion, keyboard-only use, and touch exploration should also be included.

## Known limitations

- Accessibility smoke tests cover representative flows, not every combination among the Screen Library states.
- Recharts renders visual SVG content; accessible textual summaries remain essential, and complex exploratory chart interaction would need further assistive-technology research.
- Mocked loading and real-time updates do not reproduce every timing condition of a production networked application.
- Operating-system, browser, extension, and assistive-technology combinations can expose issues not covered by the local test matrix.
- No independent third-party accessibility audit or formal conformance assessment is included.

## Reporting an issue

Open a GitHub issue with the route, theme, viewport, browser, assistive technology (if any), steps to reproduce, expected result, and observed result. Do not include private or sensitive data in the report.
