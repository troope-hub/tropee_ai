# Supply Chain Security Checklist

Run when any of the following occur: new npm/pip/nuget dependency added, existing dependency version changed, GitHub Actions workflow added or modified, Docker base image changed.

---

## 1. New Dependency Review

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 1.1 | No known critical CVEs in the new package version | `npm audit` / Dependabot | |
| 1.2 | Package publisher is a known, reputable maintainer (check npm/PyPI profile) | Manual | |
| 1.3 | Download count > 10k/week (low-traffic packages carry higher typosquatting risk) | npm / PyPI stats | |
| 1.4 | Package repository is public, actively maintained (last commit < 12 months) | GitHub | |
| 1.5 | No suspicious `preinstall`, `install`, or `postinstall` scripts | `npm pack` / manual | |
| 1.6 | License is compatible with project requirements | `license-checker` / FOSSA | |
| 1.7 | Package name does not closely resemble a popular package (typosquatting check) | Manual | |

---

## 2. Dependency Version Update Review

| # | Check | Pass / Fail |
|---|---|---|
| 2.1 | Changelog reviewed for breaking changes between old and new version | |
| 2.2 | No new CVEs introduced in the version range being updated | |
| 2.3 | No new transitive dependencies with high/critical CVEs added | |
| 2.4 | `package-lock.json` / `yarn.lock` committed alongside `package.json` | |

---

## 3. GitHub Actions Workflow Review

| # | Check | Pass / Fail |
|---|---|---|
| 3.1 | All third-party actions pinned to a full commit SHA (not a mutable tag like `@v3`) | |
| 3.2 | No `pull_request_target` trigger with `actions/checkout` of PR head — this allows fork code to run with repo secrets | |
| 3.3 | Workflow permissions declared explicitly; `permissions: write-all` not used | |
| 3.4 | Secrets are not echoed via `echo ${{ secrets.X }}` in any step | |
| 3.5 | No `curl | bash` or `wget | sh` patterns fetching and running remote scripts | |
| 3.6 | New actions not from untrusted publishers (check GitHub marketplace reviews) | |

---

## 4. Container Base Image Review

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 4.1 | Base image is an official or verified publisher image | Docker Hub | |
| 4.2 | Image tag is specific (not `latest`) and pinned to a digest | Manual | |
| 4.3 | No known critical CVEs in the base image OS packages | Trivy / Grype | |
| 4.4 | Image does not run as root (`USER` directive set in Dockerfile) | `docker inspect` | |
| 4.5 | Minimal base image used (`-alpine` or `distroless` preferred) | Manual | |

---

## 5. SBOM (Software Bill of Materials)

Generate an SBOM for each release artifact. Attach to the release record.

| # | Step | Tool | Done |
|---|---|---|---|
| 5.1 | Generate SBOM in CycloneDX or SPDX format | `syft`, `cdxgen` | |
| 5.2 | Attach SBOM to GitHub release as an artifact | CI workflow | |
| 5.3 | Scan SBOM against vulnerability database | `grype sbom:./sbom.json` | |
| 5.4 | No critical vulnerabilities in SBOM scan result | Grype output | |

---

## Severity Guide

| Severity | Required Action |
|---|---|
| Critical CVE in direct dependency | Block PR; must update or replace package |
| High CVE in direct dependency | Block PR unless BO risk-accepted with timeline |
| Critical CVE in transitive dependency | Fix within 7 days; block next release if unresolved |
| Suspicious install script | Block PR; escalate to Security Agent for manual review |
| Workflow SHA unpinned | Flag as Medium; fix before next deploy |

---

## Sign-Off

| Field | Value |
|---|---|
| PR / Release | |
| Date | |
| Reviewer | |
| New Dependencies Added | list |
| Workflow Changes | yes / no |
| Image Changes | yes / no |
| Critical Findings | count |
| Decision | Pass / Fail |
