# Monitoring Templates

Use these templates to define observable signals, smoke checks, and runbooks for new features.

---

## Template 1: Smoke Check Set

Define the minimum signals that prove the feature is healthy post-deploy.

```markdown
### Smoke Check Set for {FEATURE_NAME}

| # | Signal | Type | Expected Value | Tool |
|---|--------|------|---------------|------|
| 1 | `{feature}_requests_total` | Counter | > 0 within 5 min | Prometheus |
| 2 | `{feature}_error_rate` | Gauge | < 1% | Prometheus |
| 3 | `{feature}_p99_latency_ms` | Histogram | < {N} ms | Grafana |
| 4 | `{AUDIT_LOG_EVENT}` log event | Log | Present in first user action | Datadog / CloudWatch |

Observation window: 15–60 min after deployment
Pass criteria: all 4 signals within expected bounds
```

---

## Template 2: Alert Definitions

```yaml
# alert: {FEATURE}_error_rate_high
name: "{FEATURE} Error Rate High"
condition: rate(http_requests_total{route="{ROUTE}", status=~"5.."}[5m]) / rate(http_requests_total{route="{ROUTE}"}[5m]) > 0.01
severity: critical
runbook: "agents/monitoring_agent/runbooks/{feature}_error_rate.md"
for: 2m

# alert: {FEATURE}_latency_p99_high
name: "{FEATURE} P99 Latency High"
condition: histogram_quantile(0.99, http_request_duration_ms_bucket{route="{ROUTE}"}) > {THRESHOLD_MS}
severity: warning
runbook: "agents/monitoring_agent/runbooks/{feature}_latency.md"
for: 5m

# alert: {FEATURE}_unavailable
name: "{FEATURE} Endpoint Unavailable"
condition: probe_success{job="{FEATURE}_healthcheck"} == 0
severity: critical
runbook: "agents/monitoring_agent/runbooks/{feature}_unavailable.md"
for: 1m
```

---

## Template 3: Runbook

```markdown
# Runbook: {FEATURE} {ALERT_NAME}

## Alert Summary
- **Alert:** {ALERT_NAME}
- **Severity:** {critical | warning}
- **Trigger:** {condition description}

## Immediate Actions (< 5 min)

1. Check `/health` endpoint: `curl -s https://{HOST}/health | jq .`
2. Check recent deployments: look for deploy in last 30 min.
3. Check error logs: `{LOG_QUERY}` — look for spike in `{ERROR_EVENT}`.

## Diagnostic Steps

4. Check database connectivity: `{DB_HEALTH_QUERY}`.
5. Check external dependency `{SERVICE}` status page or health endpoint.
6. Check rate limiting: look for 429s in `{LOG_QUERY}`.

## Resolution

| Root Cause | Action |
|-----------|--------|
| Bad deployment | Rollback to `{PREV_TAG}` — see `agents/devops_agent/playbooks/rollback_playbooks.md` |
| DB connectivity | Restart connection pool; escalate to DBA if pool errors persist |
| External service down | Enable fallback mode (if available); notify stakeholders |
| Traffic spike | Scale up replicas; check if rate limiter is misconfigured |

## Escalation

- If not resolved in 30 min: page on-call engineer.
- If data integrity suspected: escalate to DBA immediately.
```

---

## Template 4: Feature Telemetry Checklist

When shipping a new feature, confirm each telemetry item is in place before deploy:

| Item | Owner | Status |
|------|-------|--------|
| Structured log event on each user action | Dev | |
| Counter metric for requests to new endpoint | Dev | |
| Histogram metric for endpoint latency | Dev | |
| Error rate alert configured | DevOps | |
| Latency P99 alert configured | DevOps | |
| Runbook written for each new alert | DevOps | |
| Dashboard panel added for new feature | DevOps | |
| Smoke check set defined | DevOps | |
