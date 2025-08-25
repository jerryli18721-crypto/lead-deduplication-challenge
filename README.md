# Lead Deduplication Challenge

This CLI tool processes a JSON file (`leads.json`) and removes duplicate records based on `_id` and `email`, preferring the most recent entry.

## Rules

- Duplicates are detected if `_id` or `email` are repeated.
- Most recent `entryDate` wins.
- If dates are equal, the later record in the array wins.
- A full change log is written to `change-log.json`.

## How to Use

```bash
# Install Node.js (if not installed)
node -v

# Run the script
node deduplicate.js
```

## Output

- `output.json`: deduplicated records
- `change-log.json`: detailed log of what changed
# lead-deduplication-challenge
