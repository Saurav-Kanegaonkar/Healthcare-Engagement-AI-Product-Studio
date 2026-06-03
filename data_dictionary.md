# Data Dictionary

## `member_segments.csv`

- `segment_id`: stable segment identifier.
- `segment`: member cohort used for product planning.
- `lifecycle_stage`: journey stage such as activation, adherence, navigation, or reactivation.
- `friction`: primary product or behavior-change barrier.
- `members`: synthetic reachable member count.
- `baseline_activation_rate`: baseline first-action completion rate.
- `baseline_engagement_rate`: baseline sustained engagement rate.

## `product_opportunities.csv`

- `opportunity_id`: product opportunity identifier.
- `opportunity`: feature or workflow candidate.
- `description`: product intent.
- `primary_segment`: member segment most affected.
- `product_owner`: cross-functional accountable team.
- `reach_members`, `impact_score`, `confidence_score`, `effort_weeks`: prioritization inputs.
- `eval_readiness`, `measurement_readiness`, `data_quality_score`: launch-readiness inputs.
- `clinical_risk`, `privacy_risk`: safety and compliance risk inputs.
- `priority_score`: explainable weighted score used for roadmap sequencing.

## `ai_eval_scenarios.csv`

- `scenario`: LLM behavior being evaluated.
- `member_context`: synthetic scenario context.
- `acceptance_criterion`: shippable behavior requirement.
- `baseline_pass_rate`, `candidate_pass_rate`, `safety_pass_rate`: synthetic eval results.
- `human_review_required`: whether clinical, guide, or privacy review is required.
- `launch_gate`: green, yellow, or red readiness state.

## `experiment_plan.csv`

- `primary_metric`: success metric for the test.
- `baseline_rate`, `target_rate`, `expected_lift_pct`: measurement assumptions.
- `feature_flag`: rollout-control flag.
- `guardrail`: metric or rule that can stop the launch.
- `status`: readiness state.

## `metric_governance.csv`

- `source_system`: system expected to produce the metric.
- `required_fields`: minimum instrumentation payload.
- `privacy_classification`: synthetic privacy class.
- `quality_score`: synthetic source quality score.
- `freshness_sla`: expected refresh cadence.
- `gap`: unresolved governance issue.
