# Cortex Dashboard UX case study

## Project summary

Cortex Dashboard is a coded UI/UX demonstration for an enterprise AI analytics platform. It brings model monitoring, prediction review, datasets, experiments, incidents, usage, reports, and administration into one responsive interface.

The experience uses original synthetic data and local interactions. It does **not** operate production AI models, connect to customer systems, or process private enterprise data. “Demo data” labels keep that boundary visible during review.

## Problem statement

AI operations are rarely understood through one metric. A reliability issue may span model quality, data drift, endpoint latency, prediction errors, cost, ownership, and an incident timeline. When these signals are split across disconnected tools, operators spend time reconstructing context before they can decide what to do.

The design challenge was to make a broad, technical domain feel coherent without reducing it to an executive-only dashboard. The interface needed to support quick scanning, careful diagnosis, configuration, and documented handoff—across 90 distinct screens and states and four responsive validation widths.

## Target users

### ML platform lead

Needs a portfolio view of health, risk, deployment status, ownership, and platform adoption. They move between executive summaries and technical evidence.

### ML engineer

Compares versions and experiments, checks lineage, inspects failures, and monitors deployment behaviour. They value precise units and nearby context more than decorative reporting.

### Data scientist

Explores prediction quality, dataset versions, drift, fairness, and feedback. They need to move from an aggregate anomaly to representative records.

### Reliability or incident responder

Triage alerts, establish severity, understand an incident timeline, and coordinate remediation. They need status and ownership to remain obvious under time pressure.

### Product, finance, or executive stakeholder

Tracks adoption, quality, usage, and cost without needing to interpret every model-level diagnostic. They need summaries that make uncertainty and comparison periods explicit.

### Organisation administrator

Manages members, roles, integrations, notification preferences, usage limits, and security settings. They need predictable forms and clear consequences.

## User goals

- Understand system health within seconds, including which signals need attention.
- Trace a change from high-level metric to model, dataset, prediction, or incident evidence.
- Compare models or experiments using consistent definitions and time ranges.
- Review predictions and record human feedback without losing queue context.
- Identify drift, fairness, degradation, latency, and error-rate risk before it becomes an incident.
- Control alerting, reports, teams, roles, and integrations with explicit validation and confirmation.
- Explain usage and cost by model and period.
- Find any workflow quickly through navigation, global search, command palette, or Screen Library.

## Information architecture

The product groups work by user intent rather than implementation system:

| Area                      | Questions it answers                                                 |
| ------------------------- | -------------------------------------------------------------------- |
| Overview and analytics    | What changed, how large is it, and where should I look next?         |
| Models                    | What is deployed, how does it perform, and how did it evolve?        |
| Predictions               | What did the system return, and which outputs need human review?     |
| Datasets                  | What data supports the system, and is its quality acceptable?        |
| Experiments and pipelines | What was tried, what ran, and why did it succeed or fail?            |
| Monitoring and alerts     | Is behaviour drifting or degrading, and what needs intervention?     |
| Reports and usage         | How is the platform being consumed, communicated, and budgeted?      |
| Team and settings         | Who can do what, and how is the workspace configured?                |
| Design System and Help    | How does the interface work, and how can reviewers find every state? |

The persistent shell provides global context: workspace, role simulation, date range, notifications, help, theme, profile, search, and route location. Local page controls then narrow the current task.

## Primary user flows

### 1. Triage a model-health warning

1. Scan the overview for a warning with metric, direction, and comparison period.
2. Open Model health or the alert detail.
3. Review accuracy, latency, error rate, and drift over the same date range.
4. Open the affected model and compare its current version with history.
5. Check related dataset quality and deployment events.
6. Record ownership or move into the incident timeline simulation.

Design implication: context, severity, time range, and entity identity must survive drill-down.

### 2. Investigate drift

1. Start from Monitoring overview.
2. Choose data drift or concept drift depending on the changed signal.
3. Compare current distribution with the baseline and read the textual summary.
4. Inspect the most affected feature or cohort.
5. Cross-reference dataset version and model deployment history.
6. Create or refine a demo alert rule.

Design implication: charts require stable legends, units, thresholds, and a non-visual explanation.

### 3. Review predictions

1. Filter the Prediction explorer by model, confidence, status, and date.
2. Open a prediction record without losing query context.
3. Inspect input/output summary and confidence information.
4. Submit structured human feedback through a validated form.
5. Return to the review queue and see the local state update.

Design implication: dense tables need strong filtering, keyboard operation, and a readable mobile strategy.

### 4. Compare experiments

1. Select experiments from the list.
2. Open comparison and align metrics by definition and dataset version.
3. Review hyperparameters and training progress/history.
4. Identify a candidate while preserving uncertainty and trade-offs.

Design implication: comparison layouts should highlight differences without declaring a universal “winner.”

### 5. Configure an integration

1. Browse the integrations catalogue.
2. Open a setup flow with its permissions and expected data boundary.
3. Complete locally validated configuration fields.
4. Review the confirmation and see a simulated success state.

Design implication: the demo must never request a real secret or imply that a connection was actually created.

## Design decisions

### One calm shell for a broad domain

A consistent left navigation and top bar reduce reorientation across deep workflows. The desktop sidebar can collapse when horizontal space matters; on mobile it becomes a dismissible drawer so page content retains the full viewport.

### Summary first, evidence nearby

KPI cards expose label, value, unit, direction, and period. Charts sit beside interpretation and tables. This creates a deliberate progression: detect, compare, inspect, act.

### Semantic colour, restrained emphasis

Navy/slate surfaces establish a professional analytics foundation. Indigo identifies primary interaction, cyan highlights data, and status colours are reserved for their meaning. Text, icons, and labels repeat status so colour is never the only signal.

### Time range as shared context

Analytics without a period are misleading. A visible date-range control and range labels make comparison context part of the page rather than an implicit chart setting.

### State completeness

The Screen Library treats loading, empty, error, confirmation, modal, drawer, and progress views as first-class designs. This prevents “happy path only” presentation and gives reviewers a direct route to each state.

### Honest prototyping

Actions update local state and synthetic records. Where an operation cannot be meaningfully simulated, it should be disabled with an explanation. Copy avoids suggesting that an API, model, payment, or identity action occurred outside the browser.

### Light and dark as semantic modes

Both themes use the same hierarchy and component contracts with different semantic token mappings. Dark theme is not a simple inversion; surfaces, borders, focus, text, and status foregrounds are tuned for the new context.

## Design-system rationale

Ninety screens create a consistency problem before they create a component problem. The system therefore starts with semantic foundations—surface, text, border, focus, status, spacing, type, radius, and motion—then builds predictable actions, fields, data display, overlays, and feedback.

The design system reduces three kinds of drift:

- **Visual drift:** one-off colours, spacing, radii, and shadows
- **Interaction drift:** menus, tabs, dialogs, and forms behaving differently by feature
- **Content drift:** inconsistent names, units, statuses, and demo disclaimers

The JSON handoff gives designers and developers a shared vocabulary. It is not evidence of an existing Figma file; a detailed reconstruction process is documented separately.

## Accessibility considerations

The project is designed and tested with WCAG 2.1 AA-oriented accessibility practices. Key decisions include semantic landmarks and tables, a skip link, visible focus, keyboard-operable navigation and overlays, labelled form errors, status text beyond colour, reduced-motion support, and chart summaries.

Automated axe smoke tests can identify common regressions, but they cannot prove full conformance. Manual keyboard, zoom/reflow, theme, high-contrast, and assistive-technology review remains necessary. See `docs/ACCESSIBILITY.md` for the review matrix and known limitations.

## Responsive strategy

The interface is validated at 1440, 1024, 768, and 390px, then allowed to flow between those anchors.

- **1440px:** expanded navigation, multi-column KPI and chart composition, high scan density
- **1024px:** compact navigation and reduced grid span while preserving comparisons
- **768px:** wrapped toolbars, fewer columns, contained table overflow
- **390px:** navigation drawer, single-column card flow, viewport-safe overlays, prioritised labels

Responsive change preserves task order. Content does not simply disappear on mobile; secondary detail moves below the primary decision or into an explicit disclosure.

## Challenges

### Breadth without duplication

The 90-screen requirement could easily become repeated shells with different headings. The solution was an inventory-led approach: every item needs a purpose, route/state trigger, domain content, and implementation status, while stable patterns remain reusable.

### Dense data on small screens

Complex tables and comparison charts do not always collapse cleanly. The strategy combines card reflow, wrapped filters, responsive charts, selective horizontal scrolling, and concise summaries instead of shrinking text beyond comfortable reading.

### Accessible charts

SVG plots communicate shape efficiently but can be difficult to interpret non-visually. Each important chart therefore needs a title, legend, units, period, tooltips, and nearby prose or tabular values.

### Realistic but unambiguous simulation

Enterprise dashboards gain credibility from realistic details, yet fake success claims can mislead. Synthetic names, explicit Demo data labels, local state changes, and limitations documentation keep the prototype useful and honest.

## Outcomes

The project delivers a coherent coded prototype spanning executive analytics, technical model operations, data and experiment workflows, incident response, reporting, administration, onboarding, and system states. Reviewers can navigate normally or use the Screen Library to inspect the complete inventory.

The strongest outcome is structural: the same semantic foundations and interaction patterns support both overview and specialist workflows, light and dark themes, and desktop through mobile layouts. The repository also includes the implementation guidance needed for continued code work and a future Figma recreation.

No production adoption, task-completion improvement, accessibility certification, or usability metric is claimed; those would require research with representative participants and a deployed product context.

## Future research

1. Run moderated task studies with ML engineers, data scientists, incident responders, executives, and administrators.
2. Measure time-to-triage, navigation recovery, filter comprehension, and chart interpretation—not only preference.
3. Test screen-reader workflows for complex data tables and comparison charts with disabled participants.
4. Validate severity, drift, fairness, and model-lifecycle terminology across organisations with different operating models.
5. Explore saved views and personal dashboards without fragmenting the shared information architecture.
6. Test how much detail users need to trust synthetic explanations and model comparisons without overstating certainty.
7. Prototype live/streaming updates, partial failure, stale-data warnings, and concurrent incident changes.
8. Evaluate localisation, longer labels, regional date/number formats, and right-to-left layouts.
9. Establish production security, privacy, retention, governance, and audit requirements before any real data integration.
10. Conduct an independent accessibility audit once final content, APIs, and supported browser/assistive-technology matrices are known.
