# Campus Lost & Found

A beginner MERN app (MongoDB, Express, React, Node) for a campus noticeboard. Students post Lost or Found reports, search them, mark them returned, and delete them. Use fictional sample data only.

## Features

- Post a Lost or Found report with an item name and location
- Search reports by item or location
- Mark a report returned, or reopen it
- Delete a report (with a confirmation box)
- Open reports counter
- Server-side validation and readable error messages
- Automated API check script

## Technologies

MongoDB, Express 5, React 19, Node.js 24, Mongoose 9, Vite 7.

## Project structure

```
campus-board/
  server/
    index.js        starts Express and connects to MongoDB
    routes.js       the four API routes
    Report.js       the data model
    check.js        automated API checks
    .env.example    example settings
  client/
    index.html
    vite.config.js  dev server and API proxy
    src/
      main.jsx
      App.jsx       state, loading, add, return, delete, search
      ReportCard.jsx
      api.js        one helper for all API requests
      style.css
```

## What you need installed

1. Node.js 24 LTS or newer (check with `node -v`)
2. MongoDB Community Server running locally on port 27017 (MongoDB Compass is optional, for viewing data)
3. VS Code, or any editor

## Setup

Open the project folder in a terminal.

### 1. Install the API libraries

```
cd server
npm install
```

### 2. Create the settings file

In the `server` folder, copy `.env.example` to a new file named `.env`. In PowerShell:

```
Copy-Item .env.example .env
```

The file should contain one line:

```
MONGO_URI=mongodb://127.0.0.1:27017/campus_board
```

### 3. Install the frontend libraries

```
cd ../client
npm install
```

## Run the app

Use two terminals and keep both open.

Terminal 1, the API:

```
cd server
npm run dev
```

Wait for: `Database connected. API at http://127.0.0.1:5000/api/reports`

Terminal 2, the website:

```
cd client
npm run dev
```

Open http://127.0.0.1:5173 in your browser.

Visiting http://127.0.0.1:5000/api/reports shows the raw JSON list. A new board shows `[]`.

## Run the tests

With the API running in Terminal 1, open a third terminal:

```
cd server
npm test
```

Expected status order: 400, 400, 201, 200, 400, 200, 200, 404, then `All checks passed`. The test creates one temporary report and deletes it.

To check that the React code compiles:

```
cd client
npm run build
```

## API

| Action | Method and path | Success |
| --- | --- | --- |
| Read all reports | GET /api/reports | 200 and an array |
| Create a report | POST /api/reports | 201 and the saved report |
| Change returned status | PATCH /api/reports/:id | 200 and the updated report |
| Delete a report | DELETE /api/reports/:id | 200 and the deleted ID |

Invalid input returns 400, a missing record returns 404, and unexpected failures return 500.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `node: .env: not found` | The `.env` file must be inside the `server` folder. Create it from `.env.example`. |
| `Connection failed` | Start the MongoDB service, or check the address in `.env`. |
| Page says the API is not running | Start Terminal 1, then refresh the page. |
| Port already in use | Close the older copy of the server or website before starting a new one. |
| `&&` error in older PowerShell | Run commands one at a time, or use `;` instead. |

## Known limitations

- No user accounts or login. Anyone using the app can change any report.
- All reports load at once, with no pagination.
- Search runs in the browser, not in the database.
- Reports cannot be edited after posting, only returned or deleted.
- Meant for local use only. The API listens on 127.0.0.1.

## Manual test results

Fill these in with your own results before publishing.

| Test | Expected | My result |
| --- | --- | --- |
| Post a report | Card appears, status 201 |  |
| Refresh the page | Card is still there |  |
| Search for part of a name | Matching cards stay |  |
| Mark returned, refresh | Status stays returned |  |
| Delete, then Cancel | Nothing is deleted |  |
| Delete, then OK | Card is removed |  |
| Stop the API, then post | Red error, no fake card |  |

## AI development notes

Describe your own Code0 activities here. For each one, write what you asked, what it answered, what you checked yourself, and the result.
