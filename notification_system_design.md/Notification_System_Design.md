# Stage 1

## Goal
Show top unread notifications first using:
- Priority by type: `Placement > Result > Event`
- Recency within same type
- Configurable `topN` (default 10)

## API Integration
- Source API: `http://20.207.122.201/evaluation-service/notifications`
- Backend endpoint in this project: `GET /api/notifications?topN=10`
- Optional auth support: set `NOTIFICATIONS_API_TOKEN` for protected route access.

## Priority Strategy
1. Assign type weights:
   - Placement: 3
   - Result: 2
   - Event: 1
2. Compute recency from timestamp (newer notification is higher priority).
3. Compare two notifications by:
   1. Higher type weight
   2. Newer timestamp

## Efficient Maintenance for Continuous Notifications
To keep only top `N` notifications efficiently:
- Use a fixed-size shortlist of length `N`
- For each incoming notification:
  - If shortlist is not full, append it
  - Else compare with current lowest-priority item in shortlist
  - Replace only if incoming item has higher priority

This avoids sorting the full list repeatedly and keeps memory bounded by `N`.

## Files Implemented
- `notification_app_be/routes/notifications.js`
- `notification_app_be/services/priorityInbox.js`

## Run
From repository root:

```bash
npm test
npm start
```

Or from backend folder:

```bash
cd notification_app_be
npm test
npm start
```
