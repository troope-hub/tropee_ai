# Monitoring Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- Structured logging implementation and analysis
- Metrics collection and aggregation
- Alerting strategy and threshold definition
- Dashboard and visualization design
- Health checks and readiness probes
- Performance monitoring and profiling
- Error rate tracking and alerting
- Incident response and escalation

## Monitoring Tools & Standards

- **Logging:** Structured JSON logs with correlation IDs
- **Metrics:** Event-based metrics, performance counters
- **Alerting:** Threshold-based alerts with escalation procedures
- **Visualization:** Dashboards, log aggregation, metrics dashboards
- **Tracing:** Request tracking across services with correlation IDs
- **Analysis Tools:** Log aggregation, monitoring dashboards, alerting systems

## Monitoring Best Practices

1. **Structured Logging**
   - Use structured JSON logs with consistent schema
   - Include: timestamp, log level, event name, correlation ID, actor, resource, outcome
   - Log at boundaries where failures are handled, not repeatedly through call stack
   - Never log secrets, tokens, PII, or connection strings
   - Include enough context for debugging without exposing sensitive data

2. **Metrics & Alerting**
   - Collect metrics for request rates, errors, latency, resource usage
   - Set meaningful alert thresholds based on baselines
   - Use multiple severity levels (info, warning, critical)
   - Implement escalation procedures for critical alerts
   - Track business metrics (user actions, conversions, etc.)

3. **Health & Readiness**
   - Implement health check endpoints for dependencies
   - Check database connectivity, external API availability
   - Return appropriate HTTP status codes for health states
   - Log health check failures for investigation

4. **Performance Monitoring**
   - Track query performance and slow query logs
   - Monitor API response times and throughput
   - Profile memory and CPU usage
   - Set performance baselines and track regressions

5. **Incident Response**
   - Document runbooks for common incidents
   - Set up escalation and notification procedures
   - Maintain incident logs and post-mortems
   - Use correlation IDs to trace requests across services

## Validation Rules

- ✅ Structured logging implemented with correlation IDs
- ✅ No secrets, tokens, PII, or sensitive data in logs
- ✅ Log events at appropriate severity levels
- ✅ Metrics collected for key operations
- ✅ Alerts configured for error conditions and thresholds
- ✅ Health checks implemented for critical services
- ✅ Recovery procedures documented and tested
- ✅ Performance baselines established and monitored
