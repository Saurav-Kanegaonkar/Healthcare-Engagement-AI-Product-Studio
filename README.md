# Healthcare Engagement AI Product Studio

An AI product management portfolio artifact for a digital health engagement platform. The studio turns synthetic member-engagement signals into a PRD, AI evaluation plan, experiment rollout plan, and metrics-governance package for an AI-assisted next-best-health-action feature.

The core product question: which AI-enabled engagement feature should a healthcare product team pilot first, and what must be true before it is safe, measurable, and operationally ready to launch?

## What This Demonstrates

- Product requirements for a member-facing AI engagement feature.
- Prioritization across reach, impact, confidence, effort, data quality, eval readiness, measurement readiness, clinical risk, and privacy risk.
- LLM evaluation scenarios with safety gates, human-review rules, and launch decisions.
- A/B experiment design with feature flags, primary metrics, sample sizes, and guardrails.
- HIPAA-aware instrumentation and metric governance for product analytics.

## Screenshots

![PRD command center](docs/images/prd-command-center.png)

**PRD command center:** translates the top AI product opportunity into epics, user stories, acceptance criteria, segment context, owners, and roadmap decisions.

![AI evaluation lab](docs/images/ai-eval-lab.png)

**AI evaluation lab:** defines LLM behavior scenarios, candidate pass rates, safety pass rates, human-review requirements, and launch gates.

![Experiment rollout planner](docs/images/experiment-rollout.png)

**Experiment rollout planner:** maps each feature flag to a primary metric, target lift, guardrail, pilot size, and rollout readiness state.

![Metrics governance queue](docs/images/metric-governance.png)

**Metrics governance queue:** tracks source systems, required instrumentation, privacy classification, quality score, freshness SLA, and ownership gaps.

## Data

All data is synthetic because real member health, benefits, claims, guide-chat, reward, and engagement data is sensitive. The generator uses seed `6032026` and models common digital health product structures:

- `data/member_segments.csv`: lifecycle segments with member counts, baseline activation, baseline engagement, and member friction.
- `data/product_opportunities.csv`: AI product opportunities with prioritization inputs and launch decisions.
- `data/ai_eval_scenarios.csv`: LLM eval cases with member context, acceptance criteria, pass rates, safety checks, and human-review needs.
- `data/experiment_plan.csv`: feature-flagged A/B tests with primary metric, baseline, target, sample size, guardrail, and status.
- `data/metric_governance.csv`: instrumentation and privacy readiness across product telemetry, guide operations, eval harnesses, reward ledgers, claims feeds, safety monitoring, and consent services.

The synthetic assumptions are documented in `data/README.md`. Activation rates are modeled around 9 to 52 percent by lifecycle segment. Engagement rates are modeled around 34 to 61 percent by journey maturity and channel friction. Opportunity scoring combines reach, impact, confidence, effort, eval readiness, measurement readiness, data quality, clinical risk, and privacy risk.

## Role Connection

This artifact is designed for a product manager responsible for AI-enabled healthcare engagement features. It shows how to move from product discovery into requirements, sprint-ready acceptance criteria, data-science collaboration, LLM evaluation, experimentation, analytics instrumentation, and HIPAA-aware launch governance.

## Scope

This project does:

- Build a static but interactive product decision artifact.
- Generate repeatable synthetic datasets and analysis outputs.
- Provide an explainable prioritization model.
- Document the launch, measurement, and safety logic a candidate could defend in an interview.

This project does not:

- Use real member, patient, claims, benefits, employer, or clinical data.
- Claim to represent any real healthcare platform performance.
- Provide medical advice or production clinical decision support.
- Train or deploy a production machine learning model.

## Run Locally

```bash
python3 -m http.server 4174
```

Open `http://localhost:4174`.

## Regenerate Data And Screenshots

```bash
python3 scripts/score_operating_data.py
node scripts/capture_screenshots.mjs
```
