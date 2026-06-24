# Skills Framework

The Skills folder contains comprehensive, domain-specific engineering standards and best practices for the tropee_ai project. The framework is organized with **common shared standards** and **domain-specific skills**, allowing each domain to extend and customize the common foundations.

## Folder Structure

```
skills/
├── README.md (this file)
├── common/
│   ├── README.md
│   └── common-skills.md (universal standards for all domains)
├── Coding/
│   ├── README.md
│   └── skills.md (frontend, backend, database implementation)
├── Design/
│   ├── README.md
│   └── skills.md (architecture, API contracts, migrations)
├── Testing/
│   ├── README.md
│   └── skills.md (unit, integration, component testing)
├── Security/
│   ├── README.md
│   └── skills.md (threat analysis, vulnerability remediation)
├── DevOps/
│   ├── README.md
│   └── skills.md (CI/CD, infrastructure, deployment)
├── Monitoring/
│   ├── README.md
│   └── skills.md (logging, metrics, alerting, incident response)
├── Review/
│   ├── README.md
│   └── skills.md (code review, design review, quality checks)
└── Requirements/
    ├── README.md
    └── skills.md (analysis, acceptance criteria, validation)
```

## Key Concepts

### Common Skills
All common standards are defined in [`common/common-skills.md`](common/common-skills.md). These include:
- Preferred tech stack (React, Node.js, SQL Server, GitHub Actions)
- Universal best practices (code quality, error handling, testing, security)
- Naming conventions and architecture standards
- Validation rules that apply to all domains

### Domain-Specific Skills
Each domain extends the common skills and adds specialized knowledge:
- **Coding:** Implementation patterns for frontend, backend, and data access
- **Design:** Architecture, API contracts, migrations, and modeling
- **Testing:** Unit, integration, component, and regression testing strategies
- **Security:** Threat modeling, input validation, authentication, secret management
- **DevOps:** CI/CD pipelines, infrastructure, deployment, environment management
- **Monitoring:** Structured logging, metrics, alerting, incident response
- **Review:** Code review, design review, quality assessment
- **Requirements:** Analysis, acceptance criteria, implementation validation

## How Skills Are Used

Each domain skill file includes:
1. **References section** linking to common skills
2. **Capabilities** specific to that domain
3. **Tools & Standards** for that domain
4. **Best Practices** with step-by-step guidance
5. **Validation Rules** as checkpoints before completion

### Example: Adding a Feature

```markdown
# Typical Feature Workflow

1. **Requirements Phase** [Requirements Skills]
   - Clarify requirements and write acceptance criteria
   - Follow common architectural standards
   - Identify design needs

2. **Design Phase** [Design Skills]
   - Extend common architecture patterns
   - Design API contracts (extends Common)
   - Plan migration/rollback strategy

3. **Implementation Phase** [Coding Skills]
   - Follow common TypeScript standards
   - Implement following architecture
   - Write tests during implementation

4. **Testing Phase** [Testing Skills]
   - Add unit, integration, component tests
   - Follow common testing best practices
   - Ensure isolated, deterministic tests

5. **Security Review** [Security Skills]
   - Apply common security standards
   - Validate input handling
   - Check authorization and secret management

6. **Code Review** [Review Skills]
   - Apply common code quality standards
   - Verify test coverage and security
   - Check traceability to requirements

7. **Deployment** [DevOps Skills]
   - Extend common CI/CD standards
   - Run automated checks and tests
   - Execute protected environment deployment

8. **Monitoring** [Monitoring Skills]
   - Add structured logging (common standard)
   - Configure metrics and alerts
   - Set up incident response
```

## Getting Started

- **Read common skills first:** [`common/common-skills.md`](common/common-skills.md) — These apply everywhere
- **Find your domain:** Explore the domain folder relevant to your work (Coding, Design, Testing, etc.)
- **Reference specific skills:** Each domain has a `README.md` with quick links and a `skills.md` with detailed guidance
- **Check validation rules:** Before completing work, verify all validation rules are met

## Contributing

When updating skills:
1. Update the common skills first if it affects multiple domains
2. Keep domain skills focused and specific
3. Link to common skills using relative paths: `[Common Skills](../common/common-skills.md)`
4. Include specific validation rules and examples
5. Update README.md files to reflect structure changes
