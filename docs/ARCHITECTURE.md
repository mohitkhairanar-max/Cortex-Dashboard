# Frontend architecture

## Overview

Cortex Dashboard is a static React single-page application for demonstrating an enterprise AI analytics experience. It visualises **synthetic local data** and simulates workflows in browser state. It does not run AI models, call a production inference service, authenticate real users, or process private enterprise data.

The architecture prioritises four concerns:

1. A stable application shell shared by many routes and states.
2. Reusable feature and design-system primitives.
3. Typed, deterministic mock data that keeps the demonstration deployable as static files.
4. GitHub Pages compatibility without a server-side route fallback.

## Runtime stack

| Concern             | Choice                                                   | Reason                                                         |
| ------------------- | -------------------------------------------------------- | -------------------------------------------------------------- |
| UI                  | React + TypeScript                                       | Component composition and type-safe feature contracts          |
| Build               | Vite                                                     | Fast development server and efficient static production output |
| Routing             | React Router `HashRouter`                                | Deep-link-safe navigation on GitHub Pages                      |
| Charts              | Recharts                                                 | Responsive SVG data visualisations with composable primitives  |
| Icons               | Lucide React                                             | Consistent, lightweight outline icon set                       |
| Forms               | React Hook Form + Zod                                    | Performant field state with reusable validation schemas        |
| Dates               | date-fns                                                 | Focused date formatting and range calculations                 |
| Tests               | Vitest + React Testing Library + jest-dom                | Behaviour-oriented component and integration tests             |
| Accessibility tests | axe-core integration                                     | Automated smoke checks for representative rendered views       |
| Styling             | CSS custom properties and organised global/component CSS | Themeable tokens with no runtime styling dependency            |

## Directory responsibilities

```text
src/
├── app/                 # Root application, route definitions, providers
├── components/          # Reusable charts, data display, layout and overlays
├── hooks/               # Reusable UI and browser-state hooks
├── lib/                 # Pure utilities such as CSV export and formatting
├── mocks/               # Typed synthetic entities and screen inventory
├── pages/               # Overview, Screen Library, screen and design-system pages
├── styles/              # Tokens, global rules and shared component styles
├── tests/               # Test setup and cross-feature tests
├── types/               # Shared domain and UI types
└── main.tsx             # Browser entry point
```

Not every folder needs an index barrel. Prefer direct imports when a barrel would hide dependencies or create cycles.

## Layering model

Dependencies should point inward toward stable, reusable layers:

```text
pages and route states
        ↓
feature compositions
        ↓
shared components and hooks
        ↓
types, pure utilities, tokens, mock data
```

- **Pages** own route-level headings, navigation context, domain language, and the composition of feature sections.
- **Screen inventory data** supplies the unique domain content for the shared screen renderer while dedicated overview, library, and design-system pages provide richer compositions.
- **Shared components** own generic behaviour such as table controls, dialog focus handling, chart framing, and feedback.
- **Utilities and types** are framework-light and have no dependency on feature pages.

Avoid importing a page from a generic component. When two pages need the same behaviour, extract the smallest stable contract rather than creating page-to-page coupling.

## Application composition

`main.tsx` mounts the application and global styles. The application layer supplies cross-cutting providers and the router. Auth/onboarding experiences use a focused layout, while signed-in demonstration routes share the application shell.

The shell owns:

- Skip-to-content and main landmark
- Desktop sidebar and mobile navigation drawer
- Top navigation and breadcrumbs
- Workspace, date range, theme, help, notifications, and profile controls
- Global search and command-palette entry points
- Responsive content boundary

Route pages receive shell context through composition rather than duplicating navigation markup.

## Routing

The router uses `HashRouter`. A route such as the model registry is represented after `#/`, so GitHub Pages always serves the same `index.html` and the client resolves the route. This avoids server rewrite requirements.

The production Vite base is `/Cortex-Dashboard/`. Asset URLs should be generated through Vite or be relative to that base. Do not hard-code `/src/` paths in rendered markup.

The Screen Library at `#/screens` is the review index for the 90 required screens and states. Individual entries resolve at `#/screen/:id`. An inventory item can target:

- A distinct route
- A route plus selected tab
- A route plus query/hash state
- A documented modal, drawer, loading, empty, error, or confirmation trigger

Each item requires a unique ID, group, name, route/state trigger, and implementation status. Reuse of layout primitives is expected; duplicate screens with renamed headings are not.

## State model

Cortex separates three types of state:

### URL state

Navigation identity and shareable view selection belong in the route when practical. Examples include the current section, entity detail, or screen-library destination.

### Application state

Theme, sidebar display, workspace/role simulation, notifications, favourites, and global overlays are coordinated near the shell so controls remain consistent across routes. Persist only harmless preferences when useful; never store credentials or sensitive data.

### Local feature state

Sort direction, table page, selected rows, temporary filters, tab selection, form drafts, and state simulators remain close to the feature that owns them. Derived values are calculated from source state rather than duplicated.

This demonstration does not require a server-state cache. If a real API is introduced later, add a typed service boundary and a query/cache layer without changing presentational component contracts.

## Data model

Typed mock modules represent models, datasets, predictions, experiments, alerts, incidents, team members, usage, costs, audit logs, reports, and integrations. All identities and organisations are fictional.

Mock data follows these rules:

- Deterministic enough for stable tests and screenshots
- Explicit units, timestamps, and status vocabularies
- Cross-entity IDs where lineage or drill-down is shown
- No copied customer records, credentials, or API keys
- “Demo data” labelling in the surrounding UI

Filtering, sorting, pagination, comparison, export, and chart transforms run locally. CSV export serialises the current demo view and must prevent spreadsheet-formula injection when user-controlled values are ever introduced.

## Component contracts

Shared components use semantic props and native HTML behaviour wherever possible. A button exposes intent and state, not arbitrary colours. A chart card receives labelled series and a textual summary, not an unlabeled SVG. A table receives typed columns and sort metadata, not feature-specific branching.

Interactive components document:

- Accessible name and description
- Keyboard interaction and focus behaviour
- Default, hover, focus, active, disabled, loading, empty, error, and success states as applicable
- Light and dark theme rendering
- Narrow-container behaviour
- Announced state changes

See `docs/DESIGN_SYSTEM.md` for the visual and behavioural contract.

## Styling and themes

CSS custom properties form the theme boundary. Primitive values feed semantic roles such as canvas, surface, text, border, primary, focus, and status. Components consume semantic roles and therefore do not need separate light/dark rules in most cases.

Global styles cover document defaults and accessibility foundations. Shared component rules cover repeated patterns. Feature rules should stay near their feature and avoid selectors that reach into unrelated pages.

The public JSON token file is a handoff artifact, not a runtime JavaScript dependency. Keep it aligned with `src/styles/tokens.css` when foundations change.

## Forms

Forms with meaningful validation use React Hook Form for field state and Zod schemas for constraints. Validation messages remain user-oriented even when the schema is technical.

Submission is simulated locally. The architecture preserves separate pending, success, and error states so a future API adapter can replace the simulation without rewriting the form presentation.

## Charts

Recharts components live behind shared chart framing: heading, explanatory copy, range control, legend, plot, tooltip, loading/empty/error handling, and accessible summary. Feature pages provide domain-specific series and interpretation.

Charts resize with their container. Essential values are repeated in prose, KPI blocks, or tables. Data-series colours come from the design tokens and remain stable across comparable views.

## Error and feedback strategy

This frontend demonstration distinguishes:

- **Input errors:** associated with the invalid control and described inline
- **Empty results:** valid state with filter-reset or creation action
- **Recoverable feature errors:** local message plus retry/reset action
- **Route errors:** page-level recovery and route back to a known destination
- **Action completion:** persistent local state where needed, with a supplementary toast announcement

Errors do not expose stack traces or imitate real security incidents. Buttons without a connected demo interaction are disabled with a reason rather than appearing to succeed.

## Testing architecture

Tests should exercise behaviour through roles, names, visible content, and user interaction:

- Application render and representative routes
- Main and responsive navigation
- Sidebar and theme controls
- Command palette open/search/close behaviour
- Dashboard date/range filtering
- Table sort, filter, selection, and pagination
- Dialog focus/dismissal behaviour
- Form schema validation and error association
- Screen Library search and group filter
- CSV export utility
- Loading, empty, and error states
- axe smoke checks for representative pages

Pure transforms and exports can be tested directly. Component tests should avoid asserting internal class names or implementation details.

## Build and deployment

The production sequence is:

```text
npm ci → lint → tests → vite build → upload dist artifact → deploy GitHub Pages
```

The deploy workflow is expected to run from `main` with Pages read/write permissions scoped to the job. Pull-request CI can run checks without deployment permissions.

`dist/` is generated output and should not be committed. GitHub Actions publishes the artifact through the official Pages actions. Hash-based routes keep direct navigation within the static host boundary.

## Performance

- SVG is used for the original logo, favicon, and social cover.
- The project avoids large background images and a runtime CSS framework.
- Route-level splitting is appropriate for genuinely heavy or infrequently visited sections; avoid hundreds of tiny chunks.
- Memoisation is reserved for measured expensive transforms or stable chart inputs, not applied by default.
- Table pagination and filtered derived data bound the amount of rendered content.
- Motion uses opacity and transform where practical and honours reduced-motion preferences.

Production build output should be reviewed for critical warnings and unexpectedly large chunks before deployment.

## Security and privacy boundary

The current application is a static public demo. It must never contain GitHub tokens, API keys, passwords, connection strings, real customer data, or private model inputs. `.env` files and generated output are not deployment content.

If the prototype becomes a production product, it will require, at minimum, server-enforced authentication and authorisation, tenant isolation, secure API transport, input/output validation, audit integrity, secrets management, retention controls, dependency monitoring, abuse controls, and a threat model. UI role switching is demonstrative and is not an access-control boundary.

## Extension points

### Add a real data service

Define a typed repository interface per domain, implement an HTTP adapter, validate payloads at the boundary, and keep mock implementations for tests and Storybook-like review. Do not call remote endpoints directly from visual components.

### Add authentication

Introduce an authorised session provider and protected-route boundary. Treat server responses as the authority. Remove any implication that local role/workspace selection grants privileges.

### Add a new screen

Add the unique inventory record, map it to a route or explicit state trigger, compose existing patterns, add the path to search/command navigation if appropriate, and cover the new behaviour with proportional tests.

### Change tokens

Update runtime CSS, `public/design-tokens.json`, the interactive design-system example, affected screenshots, and the Figma recreation notes in one reviewed change.

## Known architectural limitations

- Browser state and deterministic mocks cannot represent production latency, concurrency, partial failure, data volume, or streaming behaviour.
- Hash routes are optimal for static hosting but are less conventional than clean server-rewritten URLs.
- Client-side role and workspace switching demonstrates UI states only; it provides no security enforcement.
- Accessibility automation samples representative screens and cannot prove complete conformance.
- No backend, real authentication, persistent database, model inference, billing processor, or production telemetry service is included.
