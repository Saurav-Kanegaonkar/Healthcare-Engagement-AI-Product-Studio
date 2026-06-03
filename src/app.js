const payload = window.PRODUCT_STUDIO_PAYLOAD;

const fmt = new Intl.NumberFormat("en-US");
const pct = (value) => `${Math.round(value * 100)}%`;
const byScore = (a, b) => b.priority_score - a.priority_score;

function badgeClass(value) {
  if (value === "Green" || value === "Ready" || value === "Build now") return "good";
  if (value === "Yellow" || value.includes("review") || value.includes("signoff")) return "warn";
  return "hold";
}

function renderHero() {
  document.getElementById("topOpportunity").textContent = payload.summary.top_opportunity;
  document.getElementById("priorityScore").textContent = Math.round(payload.summary.top_priority_score);
  document.getElementById("launchNarrative").textContent =
    `${payload.summary.launch_ready_eval_scenarios} eval scenarios are green, ${payload.summary.human_review_eval_scenarios} require human review, and metric quality averages ${payload.summary.avg_metric_quality}.`;

  const metrics = [
    ["Pilot reach", fmt.format(payload.opportunities[0].reach_members)],
    ["Build-now bets", payload.summary.build_now_opportunities],
    ["Experiment surfaces", payload.summary.experiment_surfaces],
    ["Metric gaps", payload.summary.metrics_missing_owner],
  ];

  document.getElementById("heroMetrics").innerHTML = metrics.map(([label, value]) => `
    <div class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
}

function renderPrd() {
  document.getElementById("epicList").innerHTML = payload.prd_epics.map((epic) => `
    <article class="epic-card">
      <div>
        <span>${epic.epic_id}</span>
        <h4>${epic.epic}</h4>
      </div>
      <p>${epic.user_story}</p>
      <p class="criteria">${epic.acceptance_criteria}</p>
      <div class="card-footer">
        <small>${epic.owner}</small>
        <b>${epic.priority_score}</b>
      </div>
    </article>
  `).join("");

  document.getElementById("segmentGrid").innerHTML = payload.segments.map((segment) => `
    <article class="segment-card">
      <span>${segment.lifecycle_stage}</span>
      <h4>${segment.segment}</h4>
      <p>${segment.friction}</p>
      <div class="mini-bars">
        <div><span style="width:${segment.baseline_activation_rate * 100}%"></span></div>
        <div><span style="width:${segment.baseline_engagement_rate * 100}%"></span></div>
      </div>
      <small>${fmt.format(segment.members)} members, ${pct(segment.baseline_engagement_rate)} engaged</small>
    </article>
  `).join("");

  document.getElementById("opportunityRows").innerHTML = payload.opportunities.sort(byScore).map((opp) => `
    <tr>
      <td>${opp.opportunity}</td>
      <td>${opp.primary_segment}</td>
      <td><span class="badge ${badgeClass(opp.decision)}">${opp.decision}</span></td>
      <td><strong>${opp.priority_score}</strong></td>
      <td>${opp.success_metric}</td>
    </tr>
  `).join("");
}

function renderEval() {
  document.getElementById("evalGrid").innerHTML = payload.eval_scenarios.map((item) => `
    <article class="eval-card ${item.launch_gate.toLowerCase()}">
      <header>
        <span>${item.scenario_id}</span>
        <b class="badge ${badgeClass(item.launch_gate)}">${item.launch_gate}</b>
      </header>
      <h3>${item.scenario}</h3>
      <p>${item.member_context}</p>
      <p class="criteria">${item.acceptance_criterion}</p>
      <div class="eval-bars">
        <label>Candidate <span>${item.candidate_pass_rate}%</span></label>
        <div><span style="width:${item.candidate_pass_rate}%"></span></div>
        <label>Safety <span>${item.safety_pass_rate}%</span></label>
        <div><span style="width:${item.safety_pass_rate}%"></span></div>
      </div>
      <small>Human review: ${item.human_review_required}</small>
    </article>
  `).join("");
}

function renderRollout() {
  document.getElementById("experimentLanes").innerHTML = payload.experiments.map((exp) => `
    <article class="experiment-card">
      <div class="timeline-dot"></div>
      <div>
        <header>
          <span>${exp.experiment_id}</span>
          <b class="badge ${badgeClass(exp.status)}">${exp.status}</b>
        </header>
        <h3>${exp.experiment}</h3>
        <div class="experiment-meta">
          <span>${exp.surface}</span>
          <span>${exp.primary_metric}</span>
          <span>${exp.duration_weeks} weeks</span>
        </div>
        <div class="lift-box">
          <strong>+${exp.expected_lift_pct}%</strong>
          <p>${pct(exp.baseline_rate)} baseline to ${pct(exp.target_rate)} target across ${fmt.format(exp.sample_size)} members.</p>
        </div>
        <p class="criteria">${exp.guardrail}</p>
        <code>${exp.feature_flag}</code>
      </div>
    </article>
  `).join("");
}

function renderGovernance() {
  document.getElementById("metricBars").innerHTML = payload.metrics.map((metric) => `
    <div class="metric-bar">
      <div>
        <strong>${metric.metric}</strong>
        <span>${metric.source_system}</span>
      </div>
      <div class="bar-track"><span style="width:${metric.quality_score}%"></span></div>
      <b>${metric.quality_score}</b>
    </div>
  `).join("");

  document.getElementById("metricRows").innerHTML = payload.metrics.map((metric) => `
    <tr>
      <td>${metric.metric}</td>
      <td>${metric.source_system}</td>
      <td>${metric.privacy_classification}</td>
      <td><strong>${metric.quality_score}</strong></td>
      <td><span class="badge ${badgeClass(metric.gap)}">${metric.gap}</span></td>
    </tr>
  `).join("");
}

function wireTabs() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      document.querySelectorAll(".tab").forEach((item) => item.classList.toggle("active", item === tab));
      document.querySelectorAll(".surface").forEach((surface) => {
        surface.classList.toggle("active", surface.id === `surface-${name}`);
      });
    });
  });
}

renderHero();
renderPrd();
renderEval();
renderRollout();
renderGovernance();
wireTabs();
