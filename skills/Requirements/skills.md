# Requirements Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- Requirements analysis and clarification
- Acceptance criteria definition and documentation
- User story writing and refinement
- Dependency and risk identification
- Design readiness assessment
- Implementation validation and acceptance testing
- Requirement traceability and change management
- Stakeholder communication and alignment

## Requirements Tools & Standards

- **Documentation:** GitHub Issues, Pull Requests, Architecture Decision Records (ADRs)
- **Collaboration:** GitHub Discussions, code review comments
- **Traceability:** Label-based tracking (`requirement:complete`, status labels)
- **Standards:** Follow repository coding and architecture standards
- **Communication:** Clear, testable acceptance criteria; explicit assumptions

## Requirements Best Practices

1. **Analysis & Clarification**
   - Understand context and business drivers
   - Identify affected components and systems
   - Ask clarifying questions about edge cases and error handling
   - Document assumptions explicitly
   - Consider security and compliance implications

2. **Acceptance Criteria Definition**
   - Write clear, testable acceptance criteria
   - Include success conditions and error cases
   - Document expected performance characteristics
   - Specify data integrity and consistency requirements
   - Include security and compliance checks

3. **User Story Writing**
   - Use format: "As a [user] I want [capability] so that [benefit]"
   - Define specific acceptance criteria, not vague goals
   - Include edge cases and error scenarios
   - Document dependencies on other work
   - Include estimated effort and risk indicators

4. **Design Readiness**
   - Verify design exists before implementation
   - Confirm architecture alignment
   - Check migration and rollback strategies
   - Review security boundaries and handling
   - Validate all components identified

5. **Implementation Validation**
   - Code changes must map to acceptance criteria
   - All acceptance criteria must have test coverage or justification
   - Design contracts must be followed or explicitly documented
   - Implementation must handle all documented edge cases
   - Performance and security requirements must be met

6. **Traceability & Tracking**
   - Use GitHub labels for requirement progression (`requirement:complete`, status)
   - Link issues to pull requests and implementation
   - Track requirements through to production
   - Maintain change log and deployment record

## Validation Rules for Requirements

- ✅ Acceptance criteria are clear, specific, and testable
- ✅ All edge cases and error scenarios documented
- ✅ Design readiness verified before implementation
- ✅ Security and compliance implications addressed
- ✅ Dependencies on other work identified
- ✅ Implementation validates against all criteria
- ✅ Changes are minimal and focused
- ✅ Traceability maintained from requirement to implementation
