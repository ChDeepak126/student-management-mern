# Student Management MERN Application

## Overview

This is a full-stack student management application using the MERN architecture:

- MongoDB for storage
- Express.js for REST API routes
- React for the browser interface
- Node.js for the backend runtime

The React frontend uses a table to display students. The Express backend exposes a versioned REST API, and Mongoose performs MongoDB operations.

## Features

- Create a student
- Retrieve all students
- Retrieve a single student
- Edit a student
- Delete a student
- React routing for list and form pages
- Table-based student display
- Separate frontend and backend development servers

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router, Vite |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Styling | CSS |

## Project Structure

```text
student-management-mern/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddEditStudent.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Student.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Key Files

### Backend

- `backend/server.js` - Configures Express, CORS, JSON parsing, MongoDB, the Mongoose model, and REST endpoints.
- `backend/.env` - Backend port and MongoDB configuration.
- `backend/.env.example` - Safe starter settings to copy to `backend/.env`.
- `backend/package.json` - Backend scripts and dependencies.
- `.gitignore` - Excludes local environment files, dependencies, and generated output from Git.

### Frontend

- `frontend/src/main.jsx` - React application entry point.
- `frontend/src/App.jsx` - Defines browser routes.
- `frontend/src/components/Home.jsx` - Displays the student management page and Add button.
- `frontend/src/components/Student.jsx` - Fetches students and renders the table.
- `frontend/src/components/AddEditStudent.jsx` - Handles both add and edit forms.
- `frontend/src/App.css` - Application styling.

## Student Data Model

| Field | Type | Example |
| --- | --- | --- |
| `name` | String | Deepak |
| `rollNo` | String | 101 |
| `course` | String | Computer Science |
| `age` | Number | 21 |

## How the Project Works

1. MongoDB stores student documents.
2. The backend loads variables from `backend/.env`.
3. `server.js` connects to MongoDB using Mongoose.
4. Express starts on port `3000` and enables CORS.
5. The React frontend starts on Vite's default port, normally `5173`.
6. `Student.jsx` sends a `GET` request to the backend.
7. Express queries MongoDB and returns JSON.
8. React stores the response in component state and renders a table.
9. The add form sends `POST` data in JSON format.
10. The edit form loads one student using `GET /api/v1/students/:id`, then sends `PUT`.
11. The delete button sends `DELETE /api/v1/students/:id`.
12. React reloads the table after mutations.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB or Docker

Check the required tools:

```bash
node --version
npm --version
```

## MongoDB Setup

Copy the safe example to create your local backend configuration:

```bash
cd backend
cp -n .env.example .env
```

Run this from the project root. The example points to a local MongoDB instance without authentication. Adjust `MONGO_URI` and `DB_NAME` in `backend/.env` for your setup. Do not commit `.env`.

For a local MongoDB container:

```bash
docker run --name student-management-mern-mongo \
  -p 27017:27017 \
  -d mongo
```

Keep the database running while using the application.

## Run the Backend

Open a terminal:

```bash
cd backend
npm install
npm run dev
```

Create `backend/.env` from `backend/.env.example` once before starting the backend; `cp -n` preserves an existing local `.env`.

The backend runs at:

```text
http://localhost:3000
```

The `dev` script restarts the server when `server.js` changes.

## Run the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173
```

Both terminals must remain running.

## REST API

Base URL:

```text
http://localhost:3000/api/v1/students
```

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/students` | Create a student |
| GET | `/api/v1/students` | Retrieve all students |
| GET | `/api/v1/students/:id` | Retrieve one student |
| PUT | `/api/v1/students/:id` | Update a student |
| DELETE | `/api/v1/students/:id` | Delete a student |

## Frontend Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `Home` / `Student` | Table of all students |
| `/add` | `AddEditStudent` | Add a student |
| `/edit/:id` | `AddEditStudent` | Edit a student |

## Build the Frontend

```bash
cd frontend
npm run build
```

This creates a production bundle in `frontend/dist`.

## Troubleshooting

### Frontend cannot access the API

- Confirm the backend is running on port `3000`.
- Open `http://localhost:3000/api/v1/students` in a browser.
- Confirm CORS middleware is active.

### Backend cannot connect to MongoDB

- Confirm MongoDB is running.
- Verify `MONGO_URI` and `DB_NAME` in `backend/.env`.
- If Docker is used, verify the container port and credentials.

### Port 3000 is already in use

Stop the conflicting process or change `PORT` in `backend/.env`.

### Port 5173 is already in use

Allow Vite to select another port or explicitly start it on an available port.

```bash
npm run dev -- --port 5174
```

## Security Note

The local `.env` file is ignored by Git. Keep credentials out of source control and use environment-specific configuration, strong credentials, restricted database access, validation, authentication, and authorization in production.
