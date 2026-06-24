# DevOps Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- GitHub Actions CI/CD pipeline design and implementation
- Container (Docker) setup and configuration
- Container orchestration (Docker Compose, Kubernetes patterns)
- Infrastructure as Code (IaC) implementation
- Deployment automation and release strategies
- Environment configuration and secret management
- Monitoring and alerting setup
- Disaster recovery and rollback procedures

## Tools & Framework Standards

- **CI/CD:** GitHub Actions, protected environments, deployment approvals
- **Infrastructure:** Docker, Docker Compose, cloud deployment via GitHub Actions
- **Scanning:** CodeQL, dependency review, container scanning
- **Configuration:** Environment variables, GitHub Secrets
- **Monitoring:** Structured logging, correlation IDs, alerts
- **Version Control:** Git, semantic versioning, release notes

## DevOps Best Practices

1. **CI/CD Pipeline Design**
   - Automate lint, typecheck, and test execution
   - Gate production deployments through protected environments
   - Require approvals for sensitive deployments
   - Use semantic versioning for releases
   - Maintain clear build and deployment logs

2. **Container & Infrastructure**
   - Keep Dockerfiles minimal and security-focused
   - Use container scanning in CI
   - Implement infrastructure as code for consistency
   - Store credentials in GitHub Secrets, never in code
   - Test deployment procedures regularly

3. **Deployment Strategies**
   - Document rollout and rollback procedures
   - Use gradual rollout strategies (blue-green, canary)
   - Maintain database migration strategy with rollback support
   - Plan for zero-downtime deployments when possible
   - Keep deployment configurations in version control

4. **Environment Management**
   - Use environment variables for all configuration
   - Separate dev, test, staging, and production configs
   - Document environment-specific behavior
   - Implement environment-specific logging and monitoring
   - Regularly audit environment access and permissions

## Validation Rules

- ✅ CI/CD must run lint, typecheck, and tests before merge
- ✅ Production deployments require protected environment approval
- ✅ No secrets, credentials, or PII in code or CI logs
- ✅ Container images scanned for vulnerabilities
- ✅ Deployment procedures documented and tested
- ✅ Rollback strategy defined for all production changes
- ✅ Database migrations reversible and tested
- ✅ Monitoring and alerting configured for production systems
