# Cortex Dashboard screen inventory

This document is the human-readable companion to `src/mocks/screenInventory.ts`.
It lists exactly **90 implemented screens and interactive states**. Each item is
reachable through its canonical route or from the dedicated Screen Library. The
product uses realistic, clearly labelled demo data; it does not run production AI
models or process private enterprise data.

## Coverage summary

| Group                       | Screens |
| --------------------------- | ------: |
| Authentication & onboarding |       8 |
| Executive & analytics       |      10 |
| Models                      |      12 |
| Predictions                 |       8 |
| Datasets                    |      10 |
| Experiments & pipelines     |      10 |
| Monitoring & incidents      |      10 |
| Reports & administration    |      22 |
| **Total**                   |  **90** |

Status values describe implementation completion, not production service
availability. Every item is `implemented` as an interactive frontend demo.

## Authentication & onboarding (8)

|   # | ID                                 | Screen                      | Route                                  | State trigger                                           | Status      | Content type |
| --: | ---------------------------------- | --------------------------- | -------------------------------------- | ------------------------------------------------------- | ----------- | ------------ |
|   1 | `auth-sign-in`                     | Sign in                     | `/auth/sign-in`                        | Open the signed-out entry route                         | implemented | form         |
|   2 | `auth-forgot-password`             | Forgot password             | `/auth/forgot-password`                | Select Forgot password on the sign-in form              | implemented | form         |
|   3 | `auth-password-reset-confirmation` | Password reset confirmation | `/auth/password-reset?state=confirmed` | Submit a valid password reset request                   | implemented | detail       |
|   4 | `auth-multi-factor-verification`   | Multi-factor verification   | `/auth/mfa`                            | Complete primary credentials for an MFA-enabled account | implemented | form         |
|   5 | `onboarding-create-workspace`      | Create workspace            | `/onboarding/workspace`                | Start the first-run onboarding flow                     | implemented | wizard       |
|   6 | `onboarding-invite-team`           | Invite team                 | `/onboarding/team`                     | Continue from workspace creation                        | implemented | wizard       |
|   7 | `onboarding-connect-data-source`   | Connect data source         | `/onboarding/data-source`              | Continue from the team invitation step                  | implemented | wizard       |
|   8 | `onboarding-completion`            | Onboarding completion       | `/onboarding/complete`                 | Finish workspace, team, and data-source setup           | implemented | detail       |

## Executive & analytics (10)

|   # | ID                                   | Screen                      | Route                          | State trigger                             | Status      | Content type |
| --: | ------------------------------------ | --------------------------- | ------------------------------ | ----------------------------------------- | ----------- | ------------ |
|   9 | `executive-overview`                 | Executive overview          | `/overview`                    | Choose Overview in the primary navigation | implemented | dashboard    |
|  10 | `analytics-performance-overview`     | Performance overview        | `/analytics/performance`       | Choose Analytics, then Performance        | implemented | analytics    |
|  11 | `analytics-model-health-overview`    | Model health overview       | `/analytics/model-health`      | Choose Analytics, then Model health       | implemented | dashboard    |
|  12 | `analytics-prediction-volume`        | Prediction volume analytics | `/analytics/prediction-volume` | Choose Analytics, then Prediction volume  | implemented | analytics    |
|  13 | `analytics-accuracy-trends`          | Accuracy trends             | `/analytics/accuracy`          | Choose Analytics, then Accuracy trends    | implemented | analytics    |
|  14 | `analytics-latency`                  | Latency analytics           | `/analytics/latency`           | Choose Analytics, then Latency            | implemented | analytics    |
|  15 | `analytics-cost`                     | Cost analytics              | `/analytics/cost`              | Choose Analytics, then Cost               | implemented | analytics    |
|  16 | `analytics-usage`                    | Usage analytics             | `/analytics/usage`             | Choose Analytics, then Usage              | implemented | analytics    |
|  17 | `analytics-geographic`               | Geographic analytics        | `/analytics/geographic`        | Choose Analytics, then Geography          | implemented | analytics    |
|  18 | `analytics-custom-dashboard-builder` | Custom dashboard builder    | `/analytics/dashboards/new`    | Select New dashboard from Analytics       | implemented | builder      |

## Models (12)

|   # | ID                             | Screen                       | Route                                                 | State trigger                                    | Status      | Content type |
| --: | ------------------------------ | ---------------------------- | ----------------------------------------------------- | ------------------------------------------------ | ----------- | ------------ |
|  19 | `models-registry`              | Model registry               | `/models`                                             | Choose Models in the primary navigation          | implemented | table        |
|  20 | `models-grid-view`             | Model grid view              | `/models?view=grid`                                   | Select the grid-view control in Model registry   | implemented | grid         |
|  21 | `model-details-overview`       | Model details overview       | `/models/churn-sentinel`                              | Open Churn Sentinel from the model registry      | implemented | detail       |
|  22 | `model-performance`            | Model performance            | `/models/churn-sentinel/performance`                  | Select Performance on a model detail page        | implemented | analytics    |
|  23 | `model-versions`               | Model versions               | `/models/churn-sentinel/versions`                     | Select Versions on a model detail page           | implemented | table        |
|  24 | `model-lineage`                | Model lineage                | `/models/churn-sentinel/lineage`                      | Select Lineage on a model detail page            | implemented | detail       |
|  25 | `model-deployment-history`     | Model deployment history     | `/models/churn-sentinel/deployments`                  | Select Deployments on a model detail page        | implemented | timeline     |
|  26 | `model-endpoint-configuration` | Model endpoint configuration | `/models/churn-sentinel/endpoint`                     | Select Endpoint on a model detail page           | implemented | settings     |
|  27 | `model-access-controls`        | Model access controls        | `/models/churn-sentinel/access`                       | Select Access on a model detail page             | implemented | settings     |
|  28 | `model-documentation`          | Model documentation          | `/models/churn-sentinel/documentation`                | Select Documentation on a model detail page      | implemented | detail       |
|  29 | `model-comparison`             | Model comparison             | `/models/compare?ids=churn-sentinel,revenue-forecast` | Select two or more registry rows, then Compare   | implemented | comparison   |
|  30 | `model-archive-confirmation`   | Archive model confirmation   | `/models/churn-sentinel?dialog=archive`               | Choose Archive model from the model actions menu | implemented | modal        |

## Predictions (8)

|   # | ID                           | Screen                    | Route                                          | State trigger                                        | Status      | Content type |
| --: | ---------------------------- | ------------------------- | ---------------------------------------------- | ---------------------------------------------------- | ----------- | ------------ |
|  31 | `predictions-explorer`       | Prediction explorer       | `/predictions`                                 | Choose Predictions in the primary navigation         | implemented | table        |
|  32 | `prediction-detail`          | Prediction detail         | `/predictions/prd-8492`                        | Open prediction PRD-8492 from the explorer           | implemented | detail       |
|  33 | `predictions-batch-upload`   | Batch prediction upload   | `/predictions/batch/new`                       | Select New batch prediction from Predictions         | implemented | form         |
|  34 | `predictions-batch-progress` | Batch processing progress | `/predictions/batch/run-4821`                  | Start a valid batch prediction job                   | implemented | progress     |
|  35 | `predictions-review-queue`   | Prediction review queue   | `/predictions/review`                          | Choose Review queue from Predictions                 | implemented | table        |
|  36 | `predictions-human-feedback` | Human feedback form       | `/predictions/review/prd-8492?drawer=feedback` | Select Give feedback on a queued prediction          | implemented | form         |
|  37 | `predictions-export`         | Prediction export         | `/predictions?dialog=export`                   | Select Export in the prediction explorer             | implemented | modal        |
|  38 | `predictions-error-state`    | Prediction error state    | `/predictions?state=error`                     | Use the error-state simulator in Prediction explorer | implemented | error        |

## Datasets (10)

|   # | ID                           | Screen                     | Route                                       | State trigger                                    | Status      | Content type |
| --: | ---------------------------- | -------------------------- | ------------------------------------------- | ------------------------------------------------ | ----------- | ------------ |
|  39 | `datasets-catalogue`         | Dataset catalogue          | `/datasets`                                 | Choose Datasets in the primary navigation        | implemented | table        |
|  40 | `dataset-details`            | Dataset details            | `/datasets/customer-signals`                | Open Customer Signals from the dataset catalogue | implemented | detail       |
|  41 | `dataset-schema`             | Dataset schema             | `/datasets/customer-signals/schema`         | Select Schema on a dataset detail page           | implemented | table        |
|  42 | `dataset-preview`            | Dataset preview            | `/datasets/customer-signals/preview`        | Select Preview on a dataset detail page          | implemented | table        |
|  43 | `dataset-upload`             | Dataset upload             | `/datasets/new/upload`                      | Choose Add dataset, then Upload file             | implemented | form         |
|  44 | `dataset-import-progress`    | Dataset import progress    | `/datasets/imports/imp-2048`                | Start a valid dataset upload or connector import | implemented | progress     |
|  45 | `dataset-quality-report`     | Data quality report        | `/datasets/customer-signals/quality`        | Select Quality on a dataset detail page          | implemented | report       |
|  46 | `dataset-validation-issues`  | Data validation issues     | `/datasets/customer-signals/quality/issues` | Select View issues from a data quality report    | implemented | table        |
|  47 | `dataset-version-history`    | Dataset version history    | `/datasets/customer-signals/versions`       | Select Versions on a dataset detail page         | implemented | timeline     |
|  48 | `dataset-access-permissions` | Dataset access permissions | `/datasets/customer-signals/access`         | Select Access on a dataset detail page           | implemented | settings     |

## Experiments & pipelines (10)

|   # | ID                             | Screen                       | Route                                                   | State trigger                                               | Status      | Content type |
| --: | ------------------------------ | ---------------------------- | ------------------------------------------------------- | ----------------------------------------------------------- | ----------- | ------------ |
|  49 | `experiments-list`             | Experiment list              | `/experiments`                                          | Choose Experiments in the primary navigation                | implemented | table        |
|  50 | `experiment-detail`            | Experiment detail            | `/experiments/churn-threshold-v4`                       | Open Churn threshold v4 from the experiment list            | implemented | detail       |
|  51 | `experiment-comparison`        | Experiment comparison        | `/experiments/compare?runs=run-318,run-322,run-329`     | Select experiment runs, then choose Compare                 | implemented | comparison   |
|  52 | `experiment-create`            | Create experiment            | `/experiments/new`                                      | Select Create experiment from the experiment list           | implemented | form         |
|  53 | `experiment-hyperparameters`   | Hyperparameter configuration | `/experiments/churn-threshold-v4/hyperparameters`       | Select Configure hyperparameters on an experiment           | implemented | settings     |
|  54 | `experiment-training-progress` | Training progress            | `/experiments/churn-threshold-v4/runs/run-329`          | Open an active experiment run                               | implemented | progress     |
|  55 | `pipelines-list`               | Pipeline list                | `/pipelines`                                            | Choose Pipelines in the primary navigation                  | implemented | table        |
|  56 | `pipeline-builder`             | Pipeline builder             | `/pipelines/new`                                        | Select Create pipeline from the pipeline list               | implemented | builder      |
|  57 | `pipeline-run-details`         | Pipeline run details         | `/pipelines/retrain-churn/runs/run-7184`                | Open a successful pipeline run                              | implemented | timeline     |
|  58 | `pipeline-failed-run`          | Failed pipeline run          | `/pipelines/feature-refresh/runs/run-7191?state=failed` | Open a failed pipeline run or use the error-state simulator | implemented | error        |

## Monitoring & incidents (10)

|   # | ID                             | Screen                   | Route                       | State trigger                                      | Status      | Content type |
| --: | ------------------------------ | ------------------------ | --------------------------- | -------------------------------------------------- | ----------- | ------------ |
|  59 | `monitoring-overview`          | Monitoring overview      | `/monitoring`               | Choose Monitoring in the primary navigation        | implemented | dashboard    |
|  60 | `monitoring-live-metrics`      | Live metrics             | `/monitoring/live`          | Select Live metrics from Monitoring                | implemented | analytics    |
|  61 | `monitoring-data-drift`        | Data drift report        | `/monitoring/drift/data`    | Select Data drift from Monitoring                  | implemented | report       |
|  62 | `monitoring-concept-drift`     | Concept drift report     | `/monitoring/drift/concept` | Select Concept drift from Monitoring               | implemented | report       |
|  63 | `monitoring-bias-fairness`     | Bias and fairness report | `/monitoring/fairness`      | Select Bias and fairness from Monitoring           | implemented | report       |
|  64 | `monitoring-model-degradation` | Model degradation view   | `/monitoring/degradation`   | Select Model degradation from Monitoring           | implemented | analytics    |
|  65 | `alerts-centre`                | Alert centre             | `/alerts`                   | Choose Alerts in the primary navigation            | implemented | table        |
|  66 | `alert-details`                | Alert details            | `/alerts/alt-1842`          | Open alert ALT-1842 from the Alert centre          | implemented | detail       |
|  67 | `incident-timeline`            | Incident timeline        | `/alerts/incidents/inc-204` | Open the linked incident from an alert detail page | implemented | timeline     |
|  68 | `alerts-create-rule`           | Create alert rule        | `/alerts/rules/new`         | Select Create alert rule from Alert centre         | implemented | form         |

## Reports & administration (22)

|   # | ID                                  | Screen                    | Route                                     | State trigger                                         | Status      | Content type |
| --: | ----------------------------------- | ------------------------- | ----------------------------------------- | ----------------------------------------------------- | ----------- | ------------ |
|  69 | `reports-library`                   | Reports library           | `/reports`                                | Choose Reports in the primary navigation              | implemented | grid         |
|  70 | `reports-builder`                   | Report builder            | `/reports/new`                            | Select Create report from the Reports library         | implemented | builder      |
|  71 | `reports-scheduled`                 | Scheduled reports         | `/reports/schedules`                      | Select Scheduled reports from Reports                 | implemented | table        |
|  72 | `report-preview`                    | Report preview            | `/reports/executive-ai-portfolio/preview` | Select Preview from the Report builder or library     | implemented | report       |
|  73 | `team-members`                      | Team members              | `/team`                                   | Choose Team in the primary navigation                 | implemented | table        |
|  74 | `roles-permissions`                 | Roles and permissions     | `/team/roles`                             | Select Roles and permissions from Team                | implemented | settings     |
|  75 | `team-invite-member-modal`          | Invite member modal       | `/team?dialog=invite`                     | Select Invite member from the Team members page       | implemented | modal        |
|  76 | `audit-logs`                        | Audit logs                | `/audit-logs`                             | Choose Audit logs in the primary navigation           | implemented | table        |
|  77 | `usage-api`                         | API usage                 | `/usage/api`                              | Choose Usage & Costs, then API usage                  | implemented | analytics    |
|  78 | `integrations-catalogue`            | Integrations catalogue    | `/integrations`                           | Choose Integrations in the primary navigation         | implemented | grid         |
|  79 | `integration-setup`                 | Integration setup         | `/integrations/snowflake/setup`           | Select Connect on the Snowflake integration card      | implemented | wizard       |
|  80 | `billing-overview`                  | Billing overview          | `/usage/billing`                          | Choose Usage & Costs, then Billing                    | implemented | dashboard    |
|  81 | `usage-limits`                      | Usage limits              | `/usage/limits`                           | Choose Usage & Costs, then Usage limits               | implemented | settings     |
|  82 | `settings-organisation`             | Organisation settings     | `/settings/organisation`                  | Choose Settings, then Organisation                    | implemented | settings     |
|  83 | `settings-personal-preferences`     | Personal preferences      | `/settings/preferences`                   | Choose Settings, then Personal preferences            | implemented | settings     |
|  84 | `settings-notifications`            | Notification settings     | `/settings/notifications`                 | Choose Settings, then Notifications                   | implemented | settings     |
|  85 | `settings-security`                 | Security settings         | `/settings/security`                      | Choose Settings, then Security                        | implemented | settings     |
|  86 | `help-centre`                       | Help centre               | `/help`                                   | Choose Help in the primary navigation or top-bar menu | implemented | grid         |
|  87 | `keyboard-shortcuts`                | Keyboard shortcuts        | `/help/keyboard-shortcuts`                | Press ? or select Keyboard shortcuts from Help        | implemented | modal        |
|  88 | `design-system`                     | Design system             | `/design-system`                          | Choose Design system in the primary navigation        | implemented | gallery      |
|  89 | `design-system-loading-gallery`     | Loading-state gallery     | `/design-system/states?view=loading`      | Select Loading states in the Design system            | implemented | gallery      |
|  90 | `design-system-empty-error-gallery` | Empty/error-state gallery | `/design-system/states?view=empty-error`  | Select Empty and error states in the Design system    | implemented | gallery      |

## Implementation notes

- The TypeScript inventory also provides a tailored description, metric labels
  and values, available actions, and search keywords for every item.
- Modal, wizard, progress, loading, empty, and error entries are deliberate
  application states. Their canonical URLs make them directly reviewable while
  `stateTrigger` documents the normal in-product interaction.
- `name`/`status` and `title`/`implementationStatus` are equivalent typed fields
  in the exported inventory, allowing different UI consumers to use their
  preferred naming convention without transforming the data.
- `SCREEN_COUNT`, `SCREEN_INVENTORY`, `getScreenById`, and
  `getScreensByGroup` are named exports for routing, filters, and automated checks.
