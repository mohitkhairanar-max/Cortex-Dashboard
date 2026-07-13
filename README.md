<div align="center">
  <img src="public/cortex-logo.svg" alt="Cortex Dashboard" width="260" />

# Cortex Dashboard

**Enterprise AI Analytics UI**

A responsive, interactive frontend demonstration for monitoring models, predictions, datasets, experiments, incidents, usage, and cost.

[Live demo](https://mohitkhairanar-max.github.io/Cortex-Dashboard/) · [Source](https://github.com/mohitkhairanar-max/Cortex-Dashboard) · [Screen Library](https://mohitkhairanar-max.github.io/Cortex-Dashboard/#/screens) · [Design system](https://mohitkhairanar-max.github.io/Cortex-Dashboard/#/design-system) · [UX case study](docs/UX_CASE_STUDY.md)

[![Deploy to GitHub Pages](https://github.com/mohitkhairanar-max/Cortex-Dashboard/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/mohitkhairanar-max/Cortex-Dashboard/actions/workflows/deploy-pages.yml)
[![CI](https://github.com/mohitkhairanar-max/Cortex-Dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/mohitkhairanar-max/Cortex-Dashboard/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-4F46E5.svg)](LICENSE)
</div>

![Cortex Dashboard project cover](public/og-cover.svg)

> **Demo boundary:** Cortex Dashboard is a frontend UI/UX demonstration. All people, organisations, models, predictions, incidents, costs, and metrics are fictional synthetic data. The project does not run production AI models, authenticate real users, connect to customer systems, or process private enterprise data.

## Product overview

Cortex consolidates the main workflows of an enterprise AI operations platform into one coherent product experience. Decision-makers can scan model health and spend, engineers can investigate drift and deployment behaviour, reviewers can inspect predictions, and administrators can explore reports, roles, integrations, and workspace settings.

The experience is intentionally broad: 90 meaningful screens and application states are represented through routes and explicit interactive triggers. A searchable Screen Library makes the complete inventory reviewable without duplicating the same page under different names.

## Key features

- Executive overview with model health, performance, prediction volume, latency, usage, cost, and active alerts
- Model registry, version history, performance, lineage, deployment, endpoint, access, documentation, and comparison views
- Prediction explorer, detail, batch processing, review queue, structured human feedback, export, and failure states
- Dataset catalogue, schema, preview, upload/import progress, quality, validation, history, and permissions
- Experiment comparison, hyperparameter configuration, training progress, pipeline builder, run detail, and failure diagnosis
- Monitoring for live metrics, data drift, concept drift, bias/fairness, and model degradation
- Alert centre, alert-rule configuration, alert detail, and incident timeline
- Reports, team, roles, audit logs, API usage, integrations, billing, limits, preferences, notifications, and security
- Collapsible desktop navigation and a responsive mobile drawer
- Global search, command palette, breadcrumbs, notifications, workspace simulation, and theme switching
- Sortable/filterable/paginated tables, local row selection, CSV export, dialogs, drawers, toasts, and validated forms
- User-controlled loading, empty, error, success, and confirmation states
- Dedicated interactive Design System and Screen Library sections
- Original SVG wordmark, favicon, and social cover with no stock imagery

## Screens and flows

| Group                         | Screens/states | Examples                                                             |
| ----------------------------- | -------------: | -------------------------------------------------------------------- |
| Authentication and onboarding |              8 | Sign in, MFA, workspace creation, data-source connection             |
| Executive and analytics       |             10 | Executive overview, accuracy, latency, cost, geography               |
| Models                        |             12 | Registry, performance, versions, lineage, access, comparison         |
| Predictions                   |              8 | Explorer, detail, batch progress, review, feedback, error            |
| Datasets                      |             10 | Catalogue, schema, preview, quality, validation, permissions         |
| Experiments and pipelines     |             10 | Comparison, configuration, training, builder, failed run             |
| Monitoring and incidents      |             10 | Live metrics, drift, fairness, alerts, incident timeline             |
| Reports and administration    |             22 | Reports, team, audit, integrations, billing, settings, help          |
| **Total**                     |         **90** | Every item has a unique ID, purpose, route/state trigger, and status |

Review the canonical list in [`docs/SCREEN_INVENTORY.md`](docs/SCREEN_INVENTORY.md) or use the in-app [Screen Library](https://mohitkhairanar-max.github.io/Cortex-Dashboard/#/screens) to search by name and filter by group. Each inventory destination resolves through `#/screen/:id`.

## Design system

The interface is built from semantic design tokens and reusable patterns rather than page-specific styling. The system includes:

- Light and dark colour roles, data-series colours, typography, spacing, grids, breakpoints, radii, elevation, motion, icon sizes, and focus styles
- Buttons and icon buttons
- Inputs, search, date controls, selects, checkboxes, radios, switches, text areas, and accessible validation
- Cards, KPI cards, tables, tabs, breadcrumbs, pagination, badges, and status indicators
- Tooltips, toasts, dropdowns, modals, confirmation dialogs, drawers, and command palette
- Skeletons and purpose-built loading, empty, error, and success states
- Chart frames, visible legends, units, time ranges, tooltips, and textual summaries

The runtime foundations live in `src/styles/`; a tool-neutral handoff is published at [`public/design-tokens.json`](public/design-tokens.json). See [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) for usage guidance.

[`docs/FIGMA_HANDOFF.md`](docs/FIGMA_HANDOFF.md) explains how to recreate the tokens and components in Figma. **No Figma file is included or claimed by this repository.**

## Accessibility

**Designed and tested with WCAG 2.1 AA-oriented accessibility practices.**

The implementation includes semantic landmarks, a skip-to-content link, visible focus styles, keyboard-operable navigation and overlays, labelled controls and errors, announced feedback, reduced-motion support, redundant status cues, comfortable interaction targets, and chart summaries.

Representative axe-based automated tests help catch common regressions. Automation cannot establish full WCAG conformance; manual keyboard, zoom/reflow, contrast, theme, and assistive-technology testing remains necessary. The review matrix and limitations are documented in [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md).

## Responsive design

The layout is designed around content and validated at these anchor widths:

| Viewport | Layout behaviour                                                                         |
| -------: | ---------------------------------------------------------------------------------------- |
|    390px | Single-column content, mobile navigation drawer, wrapped actions, viewport-safe overlays |
|    768px | Compact grid, stacked comparisons, horizontally contained data tables                    |
|   1024px | Multi-column dashboard with compact navigation and responsive charts                     |
|   1440px | Expanded application shell and full information-dense grid                               |

Cards reflow in reading order, charts resize to their container, focus remains visible, and wide tables use deliberate overflow instead of unreadably small text.

## Technology stack

- React 19 and TypeScript 5
- Vite 7
- React Router with `HashRouter` for static-host route compatibility
- Recharts for data visualisation
- Lucide React for icons
- React Hook Form and Zod for validated forms
- date-fns for date formatting
- Plain CSS with custom properties
- Vitest, React Testing Library, jest-dom, axe-core, and vitest-axe
- ESLint and Prettier
- GitHub Actions and GitHub Pages

Exact resolved versions are recorded in `package-lock.json`.

## Architecture

```text
src/
├── app/                 application composition and providers
├── components/          charts, common UI, data display, layout, overlays
├── hooks/               reusable browser and interaction behaviour
├── lib/                 pure transforms, formatting, and export helpers
├── mocks/               typed synthetic domain data and screen inventory
├── pages/               route-level and catalogue page composition
├── styles/              tokens, global rules, and shared component CSS
├── tests/               setup and behaviour/accessibility tests
├── types/               shared domain contracts
└── main.tsx              browser entry point
```

Feature pages compose reusable components and typed mock data. Cross-route preferences and overlays are coordinated through application providers; table, filter, tab, and form state remains local to the owning feature.

The production build uses `/Cortex-Dashboard/` as the Vite base. `HashRouter` keeps routes after `#/`, allowing GitHub Pages to serve every entry through the static `index.html` without rewrite rules.

Read the full rationale in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Local installation

Prerequisites:

- Node.js 20.19 or newer
- npm 10 or newer

```bash
git clone https://github.com/mohitkhairanar-max/Cortex-Dashboard.git
cd Cortex-Dashboard
npm install
npm run dev
```

Vite prints the local URL in the terminal. Stop the development server with `Ctrl+C` when finished.

## Development commands

| Command                 | Purpose                                             |
| ----------------------- | --------------------------------------------------- |
| `npm run dev`           | Start the Vite development server                   |
| `npm run lint`          | Run ESLint across the project                       |
| `npm run format`        | Apply Prettier formatting                           |
| `npm run format:check`  | Verify formatting without writing files             |
| `npm run typecheck`     | Run the TypeScript project build in check mode      |
| `npm run test -- --run` | Run the test suite once                             |
| `npm run test`          | Run Vitest in watch mode locally                    |
| `npm run build`         | Type-check and build production assets into `dist/` |
| `npm run preview`       | Serve the production build locally                  |
| `npm run ci`            | Run lint, formatting, tests, and build in sequence  |

## Testing and quality checks

Before submitting a change, run:

```bash
npm run lint
npm run format:check
npm run test -- --run
npm run build
npm audit --audit-level=high
```

The suite covers representative application rendering, navigation and sidebar behaviour, theme controls, command palette behaviour, filters and tables, modal interaction, validation, Screen Library search, responsive navigation logic, CSV export, accessibility smoke checks, and loading/empty/error states.

Do not interpret a passing automated suite as complete accessibility or browser certification. Report audit output honestly and do not use `npm audit fix --force` as a substitute for dependency review.

## Production build

```bash
npm ci
npm run build
npm run preview
```

The static site is written to `dist/`. Verify the preview, light/dark themes, navigation, Screen Library count, console, and asset loading before publishing. Generated `dist/` content is intentionally ignored by Git.

## GitHub Pages deployment

The deployment target is:

**<https://mohitkhairanar-max.github.io/Cortex-Dashboard/>**

`.github/workflows/deploy-pages.yml` runs on pushes to `main` and can also be dispatched manually. It:

1. Installs locked dependencies with `npm ci`.
2. Runs lint and formatting checks.
3. Runs the test suite.
4. Produces the Vite build.
5. Uploads `dist/` through the official Pages artifact action.
6. Deploys through the official Pages deployment action.

The badge at the top of this README reflects the workflow result. A configured Pages environment and a successful workflow run are required before the live-demo URL is considered deployed.

## Screenshots

The original SVG project cover at the top of this README represents the visual direction without copyrighted imagery. For the complete product at desktop, tablet, mobile, light, dark, loading, empty, and error states, use the live application and its Screen Library; static captures can become stale as the coded prototype evolves.

## Mock-data disclaimer

All values are authored for demonstration. Names, identifiers, organisations, model outputs, datasets, locations, usage, cost, billing, audit events, alerts, incidents, and report content do not refer to real customers or systems.

Local role, workspace, authentication, integration, export, notification, and billing interactions simulate presentation states only. They do not establish access control, transmit a secret, create a remote resource, charge an account, or persist enterprise records.

## Known limitations

- No backend, database, real authentication, model inference, data ingestion, billing processor, or live telemetry service is included.
- Local role and workspace switching is demonstrative and is not a security boundary.
- Browser state and deterministic mocks cannot reproduce production latency, concurrency, partial failure, streaming updates, or enterprise-scale volumes.
- Recharts visualisations rely on nearby text and table summaries; deeper screen-reader exploration of complex plots needs further research.
- Accessibility tests cover representative workflows and do not constitute a formal WCAG conformance audit.
- Hash-based URLs favour reliable static hosting over clean server-rewritten paths.
- A Figma reconstruction guide is included, but there is no Figma file or published Figma library.
- GitHub Pages and portfolio publication depend on external repository settings and successful GitHub Actions runs; consult the workflow badges and repository history for current status.

## Future improvements

- Validate information architecture and terminology with representative ML, data, operations, finance, and administration users
- Add a typed service adapter and query/cache boundary for a separately secured backend
- Research streaming updates, stale-data communication, partial failures, and concurrent incident collaboration
- Expand assistive-technology testing for data tables, chart exploration, and dense comparison workflows
- Add localisation, regional number/date formats, longer-content testing, and right-to-left layout support
- Add saved views and configurable dashboards while preserving predictable navigation
- Establish production threat modelling, tenant isolation, authorisation, privacy, retention, and audit controls before using real data

## Documentation

- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — foundations, components, content standards, and contribution contract
- [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md) — accessibility scope, testing matrix, and known limitations
- [`docs/FIGMA_HANDOFF.md`](docs/FIGMA_HANDOFF.md) — honest, step-by-step Figma recreation guidance
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — routing, state, data, testing, deployment, and extension boundaries
- [`docs/UX_CASE_STUDY.md`](docs/UX_CASE_STUDY.md) — users, flows, decisions, challenges, outcomes, and research roadmap
- [`docs/SCREEN_INVENTORY.md`](docs/SCREEN_INVENTORY.md) — canonical 90-screen implementation inventory

## Author

**Mohit Khairanar**<br>
GitHub: [@mohitkhairanar-max](https://github.com/mohitkhairanar-max)

## License

Released under the [MIT License](LICENSE).
