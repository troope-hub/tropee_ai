# Product Owner Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

### Story Authoring
- Write user stories in "As a `<persona>`, I want `<goal>`, so that `<value>`" format.
- Define personas based on user research, job titles, or system actors.
- Identify non-functional requirements (performance, accessibility, security) per story.
- Distinguish functional requirements from UX preferences.
- Split epics into independently deliverable stories (INVEST criteria).

### Acceptance Criteria
- Write AC in Given/When/Then (BDD) or numbered checklist form.
- Ensure each AC is testable, unambiguous, and binary (pass/fail).
- Link AC to business value; reject vague AC like "it should be fast."
- Coordinate with Testing Agent to confirm AC is automatable.

### Backlog Management
- Apply MoSCoW (Must / Should / Could / Won't) to prioritize backlog.
- Use WSJF (Weighted Shortest Job First) for value/risk-adjusted ordering.
- Map story dependencies to avoid sprint blockers.
- Identify and remove or archive stale backlog items (>90 days unchanged).
- Maintain Definition of Ready (DoR): story pointed, AC written, dependencies clear.

### Sprint Planning
- Commit to stories that fit within team velocity ± 10%.
- Set a single, motivating sprint goal that unifies committed stories.
- Flag stories with unresolved dependencies before sprint start.
- Define sprint scope boundary: what is NOT in this sprint.

### Feature Acceptance
- Review delivered features against each AC, not implementation details.
- Run or observe demos; do not accept on trust alone.
- Apply Definition of Done (DoD): AC met, tested, reviewed, deployed to staging.
- Log rejection reasons as new stories or bugs, never verbal feedback only.

## Tools & Standards

- **Story format:** "As a / I want / So that" (Connextra template)
- **AC format:** Given/When/Then (Cucumber/Gherkin) or numbered checklist
- **Prioritization:** MoSCoW, WSJF
- **Estimation:** Story points (Fibonacci: 1, 2, 3, 5, 8, 13, 21)
- **Tracking:** GitHub Issues / Projects, or linked work-item system
- **Definition of Ready (DoR):** Story written, AC defined, dependency-free, pointed
- **Definition of Done (DoD):** AC passed, code reviewed, tests green, deployed to staging

## Best Practices

1. **Before Grooming:**
   - Review business goals from BO Agent for alignment.
   - Check velocity from Manager Agent before committing sprint scope.

2. **During Story Authoring:**
   - Write from the user's perspective, not the implementation's.
   - One story = one deliverable slice of value (vertical slice, not layer).
   - Every story must have at least one AC before it leaves `draft` status.

3. **During Sprint Planning:**
   - Leave 10–15% capacity for unplanned work and bug fixes.
   - Never commit stories with open design questions (escalate to Design Agent).

4. **During Feature Acceptance:**
   - Accept per story, not per PR.
   - Rejection must produce a new backlog item — never leaves work in limbo.

## Validation Rules

- ✅ Every story has at least one AC in testable form before `ready` status.
- ✅ Sprint commitment does not exceed team velocity.
- ✅ All committed stories meet Definition of Ready.
- ✅ Accepted features meet all AC and Definition of Done.
- ✅ Rejected features have a follow-up story or bug logged.
- ✅ Backlog is ordered at all times (no unordered pile).
