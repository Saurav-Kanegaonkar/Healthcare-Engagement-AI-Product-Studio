-- Opportunity scoring inputs by lifecycle segment
select
  primary_segment,
  lifecycle_stage,
  avg(priority_score) as avg_priority_score,
  avg(eval_readiness) as avg_eval_readiness,
  avg(measurement_readiness) as avg_measurement_readiness,
  avg(clinical_risk) as avg_clinical_risk,
  avg(privacy_risk) as avg_privacy_risk
from product_opportunities
group by 1, 2
order by avg_priority_score desc;

-- AI eval launch gates
select
  launch_gate,
  human_review_required,
  count(*) as scenarios,
  avg(candidate_pass_rate) as avg_candidate_pass_rate,
  avg(safety_pass_rate) as avg_safety_pass_rate
from ai_eval_scenarios
group by 1, 2;

-- Experiment guardrail readiness
select
  experiment_id,
  experiment,
  primary_metric,
  expected_lift_pct,
  sample_size,
  guardrail,
  status
from experiment_plan
where status not in ('Ready for pilot');

-- Metric governance gaps before scaled rollout
select
  metric,
  source_system,
  privacy_classification,
  quality_score,
  freshness_sla,
  gap
from metric_governance
where gap <> 'Ready'
   or privacy_classification in ('PHI', 'PHI-adjacent')
order by quality_score asc;
