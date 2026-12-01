# Batch autopilot profile

This repository ships with a profile matching the requested channel workflow.

## Apply the profile

Run once after installing dependencies:

```bash
npm run autopilot:apply
```

The script updates the existing SQLite database and channel strategy. It does not create a separate service or SaaS.

## Applied settings

- Approval mode: batch. The API accepts up to five reviewed items in one request; every item still requires explicit factual-review and media-rights confirmations.
- Daily production cap: 5 videos.
- Niches: technology, finance, AI, business, coding, and Workflow.
- Formats: short and long. The channel strategy uses long-form as its default; use the Shorts repurposing workflow for short-form derivatives.
- Timezone: Asia/Kolkata.
- Autonomous cadence: up to five videos per run, seven days per week.
- Publishing remains approval-gated.

## Batch approval API

Send a POST request to `/api/operator/batch-approve` with the normal API authentication and a JSON body:

```json
{
  "items": [
    {
      "productionId": "CONTENT_ID_1",
      "factChecked": true,
      "rightsConfirmed": true
    },
    {
      "productionId": "CONTENT_ID_2",
      "factChecked": true,
      "rightsConfirmed": true
    }
  ]
}
```

The endpoint accepts 1–5 items and returns an individual result for each item. It calls the existing approval routine for every item, so quality checks, real-MP4 validation, and rights/fact confirmation are not bypassed. Failed items remain unapproved and are reported in the response.

## Important platform constraints

YouTube publishing uses the configured YouTube API credentials. Instagram/Facebook, TikTok, X, and other destinations still require their own official API access, scopes, app review, and platform-specific eligibility. Export packs are not evidence of automatic publishing access. The workflow must not scrape credentials, bypass review, or publish media without appropriate rights.
