"""
Risk Classification Pre-filter for Requirement Agent.
Classifies issue risk BEFORE deep analysis so that only HIGH-risk items
receive detailed write-up, saving 200-300 tokens per low-risk feature.
"""

from typing import Literal, NamedTuple

RiskLevel = Literal['HIGH', 'MEDIUM', 'LOW']

RISK_KEYWORDS: dict[RiskLevel, list[str]] = {
    'HIGH': [
        'auth', 'authentication', 'authorization', 'security', 'permission',
        'payment', 'billing', 'credential', 'secret', 'token', 'password',
        'pii', 'gdpr', 'compliance', 'encryption', 'data loss', 'migration',
        'breaking change', 'delete', 'drop', 'purge',
    ],
    'MEDIUM': [
        'performance', 'integration', 'external api', 'webhook', 'third-party',
        'database', 'schema', 'index', 'cache', 'queue', 'async', 'job',
        'email', 'sms', 'notification', 'search',
    ],
    'LOW': [
        'ui', 'frontend', 'styling', 'label', 'copy', 'documentation',
        'readme', 'comment', 'rename', 'typo', 'format', 'sort', 'filter',
        'optional', 'nice to have',
    ],
}


class RiskClassification(NamedTuple):
    level: RiskLevel
    matched_keywords: list[str]
    depth: str  # 'deep-review' | 'standard-review' | 'automated-check'


def classify_risk(issue_title: str, issue_body: str) -> RiskClassification:
    """
    Classify the risk level of a GitHub issue from title + body.

    Returns:
        RiskClassification with level, matched keywords, and recommended review depth.

    Token saving:
        HIGH   → deep review required (~3,500 tokens, current behaviour)
        MEDIUM → standard review (~2,000 tokens, skip edge-case risk prose)
        LOW    → automated check (~800 tokens, skip risk section entirely)
    """
    text = (issue_title + ' ' + issue_body).lower()

    for level, keywords in RISK_KEYWORDS.items():
        matched = [kw for kw in keywords if kw in text]
        if matched:
            depth_map: dict[RiskLevel, str] = {
                'HIGH': 'deep-review',
                'MEDIUM': 'standard-review',
                'LOW': 'automated-check',
            }
            return RiskClassification(
                level=level,
                matched_keywords=matched,
                depth=depth_map[level],
            )

    # Default: MEDIUM if no keywords matched (safe fallback)
    return RiskClassification(level='MEDIUM', matched_keywords=[], depth='standard-review')


# Usage in agent:
# classification = classify_risk(issue.title, issue.body)
#
# if classification.level == 'HIGH':
#     # Full analysis: problem statement, stories, ACs, risks, assumptions
# elif classification.level == 'MEDIUM':
#     # Standard analysis: problem statement, stories, ACs (skip detailed risk prose)
# else:
#     # Minimal: problem statement + ACs only (skip stories, risks, open questions)
