# Design Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- Architecture decomposition and layered design
- API contract design (REST, events, webhooks)
- React UI flow and component hierarchy design
- Node.js service and module boundary design
- SQL Server schema design and migration strategy
- Data flow and sequence modeling
- Security boundary definition
- Observability and rollback planning

## Tools Used

- Markdown architecture records and ADRs (Architecture Decision Records)
- Mermaid or text-based sequence/flow diagrams
- OpenAPI-style contract descriptions
- SQL Server migration tooling and version control
- GitHub Issues and Pull Requests for requirements traceability
- GitHub Copilot Chat for design iteration

## Design Best Practices

1. **Architecture Alignment**
   - Keep designs aligned with existing repository patterns
   - Define clear component responsibilities and boundaries
   - Use stable contracts for APIs, events, schemas

2. **API Contract Design**
   - Include error behavior and status codes
   - Plan for backward compatibility and versioning
   - Document authentication and authorization requirements

3. **Database Design**
   - Design migrations for repeatability, safety, and rollback
   - Include rollback procedures
   - Plan for data consistency and transactions
   - Add indexes for foreign keys and high-cardinality filters

4. **Security & Observability**
   - Include authorization and audit expectations in sensitive workflows
   - Plan trust boundaries and input validation points
   - Make rollout and rollback part of design, not an afterthought
   - Include monitoring and debugging requirements

## Validation Rules

- ✅ Design must map back to all accepted requirements
- ✅ Design must identify all affected components and interfaces
- ✅ Database changes must include migration and rollback notes
- ✅ Security-sensitive changes must include trust boundaries
- ✅ Design output must include clear coding readiness decision
- ✅ Error paths and recovery strategies must be defined
- ✅ Architecture must follow layered architecture standards
