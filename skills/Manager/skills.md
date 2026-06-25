# Manager / PM Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

### Sprint Tracking
- Calculate velocity from completed story points per sprint (trailing 3-sprint average).
- Read burndown charts: identify behind/on-track/ahead status by day 3 of sprint.
- Distinguish scope added mid-sprint from original commitment to track true velocity.
- Identify carry-over stories and root-cause why they were not completed.

### Risk Management
- Maintain a risk register with: ID, description, probability (L/M/H), impact (L/M/H), owner, mitigation, and status.
- Calculate risk score: probability × impact (1=Low, 2=Med, 3=High → scores 1–9).
- Escalate risk score ≥ 6 to BO Agent; score ≥ 4 to PO Agent.
- Convert realized risks into issues and link to affected backlog items.
- Review risk register every sprint and close resolved risks.

### Status Reporting
- Apply RAG status: Green (on track), Amber (at risk but recoverable), Red (blocked or off track).
- Write executive summaries: one paragraph, three metrics, one ask.
- Include milestone forecast (on-time / at-risk / delayed) with date deltas.
- Never bury Red status — lead with the problem, not the progress.

### Capacity Planning
- Maintain team roster with capacity % per person per sprint.
- Calculate effective sprint capacity: sum of (capacity_pct × sprint_days) per team member.
- Flag when PO sprint commitment exceeds 90% of effective capacity.
- Track planned leave, onboarding overhead, and meeting load as capacity deductions.

### Retrospective Facilitation
- Use Keep / Drop / Try format to surface team sentiment.
- Assign an owner and due date to every "Try" action item.
- Track action items across sprints; close or re-schedule, never silently drop.
- Summarize retrospective themes into a team health trend.

### Milestone Management
- Track milestones with: name, due date, owner, % complete, forecast date.
- Forecast slip using current velocity vs. remaining backlog.
- Surface scope/date/resource trade-off options when milestone is at risk.
- Never adjust a milestone date without BO approval and written rationale.

## Tools & Standards

- **Velocity metric:** Story points per sprint (trailing 3-sprint average)
- **Risk format:** ID, description, probability, impact, score, owner, mitigation, status
- **RAG criteria:** Green = forecast ≤ 5% over baseline; Amber = 5–15%; Red = >15% or blocked
- **Status report cadence:** Weekly for Amber/Red; bi-weekly for Green
- **Retrospective format:** Keep / Drop / Try with owners and due dates
- **Capacity unit:** Developer-day (1 person × 1 day at 100% capacity)

## Best Practices

1. **Before Sprint Planning:**
   - Provide velocity (trailing 3 sprints) and capacity to PO Agent.
   - Flag team members with reduced capacity (leave, onboarding).
   - Review open risks that may affect sprint execution.

2. **During Sprint:**
   - Check burndown on days 1, 3, and 5 of a 10-day sprint.
   - Surface new blockers to PO Agent within 24 hours of identification.
   - Update risk register when new information changes probability or impact.

3. **At Sprint End:**
   - Record actual velocity before starting retrospective.
   - Compare forecast vs. actual milestone progress.
   - Carry retrospective action items into next sprint backlog (via PO Agent).

4. **Escalation Rules:**
   - Milestone slipping > 1 sprint → notify BO Agent with trade-off options.
   - Team capacity < 70% for 2+ sprints → request resource review from BO Agent.
   - 3+ consecutive Red sprints → trigger project health review.

## Validation Rules

- ✅ Risk register reviewed and updated every sprint.
- ✅ Status report issued on schedule with accurate RAG rating.
- ✅ Sprint commitment was validated against effective capacity before lock.
- ✅ All retrospective action items have an owner and due date.
- ✅ Milestone forecast reflects current velocity, not original plan.
- ✅ Red status escalated to BO Agent in the same reporting cycle.
