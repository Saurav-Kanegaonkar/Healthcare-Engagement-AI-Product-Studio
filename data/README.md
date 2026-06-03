# Data Sources

All datasets are synthetic and generated with seed `6032026` because real member health, benefits, guide-chat, reward, claims, and engagement data is sensitive.

The synthetic structure mirrors a digital health engagement product workflow:

- `member_segments.csv`: lifecycle segments with member counts, baseline activation, baseline engagement, and core friction.
- `product_opportunities.csv`: AI product opportunities with reach, impact, confidence, effort, safety risk, privacy risk, measurement readiness, eval readiness, and priority score.
- `ai_eval_scenarios.csv`: LLM evaluation cases with member context, acceptance criteria, baseline pass rate, candidate pass rate, safety pass rate, human-review need, and launch gate.
- `experiment_plan.csv`: feature-flagged experiment designs with primary metric, baseline, target, sample size, guardrail, and rollout status.
- `metric_governance.csv`: metric ownership and quality checks with source systems, required fields, privacy classification, quality score, and freshness SLA.

Generation assumptions:

- Activation rates are modeled around 9 to 52 percent depending on lifecycle segment.
- Engagement rates are modeled around 34 to 61 percent depending on journey maturity and channel friction.
- Opportunity scoring uses a weighted product model: reach, impact, confidence, effort, eval readiness, measurement readiness, data quality, clinical risk, and privacy risk.
- AI eval pass rates are intentionally varied so the artifact shows green, yellow, and review-required launch gates.
- Privacy classifications include PHI, PHI-adjacent, privacy-sensitive, financial-sensitive, and synthetic non-PHI eval records.
