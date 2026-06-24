# Common Skills

This folder contains shared engineering standards, patterns, and best practices that apply across all domains (Coding, Design, DevOps, Testing, Security, Monitoring, and Review).

## Contents

- **common-skills.md** - Shared standards for all skills
- **architecture-standards.md** - Layered architecture and design patterns
- **coding-standards.md** - TypeScript, naming conventions, and code organization
- **error-handling-standards.md** - Logging, error handling, and diagnostic output
- **security-standards.md** - Input validation, least privilege, and secret management

## How Other Skills Reference Common Skills

Each domain-specific skill (e.g., `Design/skills.md`, `Coding/skills.md`) includes references to applicable common skills:

```markdown
Extends: [Common Skills](../common/common-skills.md)
```

This ensures consistency while allowing domain-specific customization.
