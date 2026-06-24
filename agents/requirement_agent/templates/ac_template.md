# Acceptance Criteria Template

Use this concise format when generating acceptance criteria to reduce token usage.

Format:

✓ AC{N}: {brief action} ({2-3 options/constraints})
✓ AC{N}: {output/result} ({format/count})

Example (2FA):

✓ AC1: Enable 2FA (SMS/Email/TOTP options)
✓ AC2: Generate QR code + 8 backup codes
✓ AC3: Verify OTP during login
✓ AC4: Disable 2FA with security verification
✓ AC5: Rate limit: 5 OTP failures = session lockout
✓ AC6: Backward compatible (non-2FA users unchanged)

Guidelines:
- Keep each AC to 1-2 short lines.
- Use parentheses for options and constraints.
- Number sequentially (AC1, AC2, ...).
- Add edge cases as separate ACs when necessary.
