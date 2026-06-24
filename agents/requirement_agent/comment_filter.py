"""
Comment filtering utilities for Requirement Agent.
Reduces token usage by only sending relevant comments to the analysis pipeline.
"""
from typing import List

REQUIREMENT_KEYWORDS = [
    'requirement', 'must', 'should', 'feature', 'fix', 'bug',
    'acceptance', 'criteria', 'spec', 'api', 'database', 'schema',
    'user', 'flow', 'actor', 'goal', 'benefit', 'acceptance'
]


def is_relevant_comment(text: str) -> bool:
    if not text:
        return False
    lower = text.lower()
    for kw in REQUIREMENT_KEYWORDS:
        if kw in lower:
            return True
    return False


def filter_relevant_comments(comments: List[object], max_comments: int = 5) -> List[object]:
    """
    Filter GitHub issue comments to keep only relevant ones.

    Args:
        comments: list of comment objects (must have `.body` and `.user` attributes)
        max_comments: max number of comments to return

    Returns:
        list of comment objects (at most `max_comments`). Falls back to first 3 if none matched.
    """
    if not comments:
        return []

    relevant = []
    # Prefer issue author's comments first (assumes first comment is issue body)
    try:
        author_login = comments[0].user.login
    except Exception:
        author_login = None

    # Check up to the most recent 20 comments to limit work
    for c in comments[:20]:
        body = getattr(c, 'body', '') or ''
        user = getattr(c, 'user', None)
        is_author = (user is not None and getattr(user, 'login', None) == author_login)

        if is_author or is_relevant_comment(body):
            relevant.append(c)
            if len(relevant) >= max_comments:
                break

    # Fallback: if nothing relevant found, return first up to 3 comments
    if not relevant:
        return comments[:3]

    return relevant


# Example usage (agent):
# comments = issue.get_comments()  # GitHub API objects
# filtered = filter_relevant_comments(comments)
# analysis_input = [c.body for c in filtered]
