---
name: time-utility
description: helper for time conversion tasks. Use when the user asks for time conversions or time-related logic.
---

# Time Utility Skill

This skill helps with implementing time conversion logic.

## Common Time Concepts
- **Epoch**: Unix timestamp (seconds/milliseconds since Jan 1, 1970)
- **ISO 8601**: Standard date/time format (e.g., 2023-10-27T10:00:00Z)
- **Timezones**: Handling UTC vs Local time

## Implementation Guidelines
1. Always prefer using built-in `Date` objects or reliable libraries like `date-fns` or `moment.js` (if permitted).
2. Be careful with timezone offsets.
3. Validate user input formats before conversion.
