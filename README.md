# Campus Notification System

## Features
- Stage 1 priority notification processing using weight + recency
- Stage 1 logging through `app.log`
- Stage 2 Next.js TypeScript dashboard
- Material UI notification cards
- Filter by notification type
- Pagination support
- Viewed/New status tracking via localStorage

## Technologies
- Next.js (App Router)
- TypeScript
- Material UI
- Axios
- GitHub
- Postman

## Project Structure
- `stage-1` - Node.js priority logic and logging
- `stage-2` - Next.js frontend application
- `screenshots` - submission screenshots
- `videos` - demo recording

## How To Run

### Stage 1
```bash
cd stage-1
npm install
node index.js
```

### Stage 2
```bash
cd stage-2
npm install
npm run dev
```

Open:
- `http://localhost:3000`

## Logging API Tested
- Postman log API payload used:
```json
{
  "stack": "frontend",
  "level": "info",
  "package": "component",
  "message": "Homepage loaded successfully"
}
```

## Authentication Integrated
- Bearer token flow verified in Postman for protected endpoints.
