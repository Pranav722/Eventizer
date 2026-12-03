# Gatherly

Gatherly is a full-stack event platform prototype for publishing, browsing, and finding events. The React interface includes event detail, creation, and search screens. The Express API handles accounts, event submissions, poster uploads, and event queries.

## Project structure

| Folder | Contents |
| --- | --- |
| [gatherly](gatherly/) | React application with routes for discovery, account access, and event management |
| [backend](backend/) | Express server with MongoDB persistence and email support |
| [figma_files](figma_files/) | Original Eventizer design prototype |

## Run locally

To start the frontend, run these commands from the repository root.

~~~bash
cd gatherly
npm ci
npm start
~~~

The frontend runs at [localhost:3000](http://localhost:3000). For event creation and search, review the database and mail configuration in [backend/server.js](backend/server.js), point it at development services you control, and start the API in a second terminal.

~~~bash
cd backend
npm ci
node server.js
~~~
